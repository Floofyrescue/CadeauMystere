// Shared parser: reads equations.txt and turns each line into
// a drawable shape plus a nicely formatted LaTeX string.
(function () {
  const NUM = "-?\\d+(?:\\.\\d+)?";
  const COEF_RE = new RegExp("\\*\\s*(" + NUM + ")", "g");
  const LINE_RE = new RegExp(
    "y\\s*=\\s*(" + NUM + ")\\s*x\\s*\\+?\\s*(" + NUM + ")" +
      ".*?\\{\\s*(" + NUM + ")\\s*\\\\leq?\\s*x\\s*\\\\leq?\\s*(" + NUM + ")"
  );

  function prettyLatex(raw, decimals) {
    let s = raw.trim();
    // round long decimals, then drop trailing ".0" / ".00"
    s = s.replace(/-?\d+\.\d{5,}/g, (m) => String(+parseFloat(m).toFixed(decimals)));
    s = s.replace(/(\d+)\.0+(?!\d)/g, "$1");
    s = s.replace(/\+\s*-/g, "-");
    // 3*t -> 3t, t^2*(1-t) -> t^2(1-t), but keep a dot before numbers
    s = s.replace(/\*\s*(?=[t(])/g, "");
    s = s.replace(/\s*\*\s*(-\d+(?:\.\d+)?)/g, " \\cdot ($1)");
    s = s.replace(/\s*\*\s*/g, " \\cdot ");
    s = s.replace(/\s+/g, " ");
    return s;
  }

  function parseLine(raw, decimals) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("%")) return null;

    const lm = line.match(LINE_RE);
    if (/^y\s*=/.test(line) && lm) {
      const [m, b, x0, x1] = lm.slice(1).map(Number);
      return {
        type: "line",
        pts: [[x0, m * x0 + b], [x1, m * x1 + b]],
        latex: prettyLatex(line, decimals),
      };
    }

    const nums = [...line.matchAll(COEF_RE)].map((r) => Number(r[1]));
    if (nums.length === 8) {
      const [x0, x1, x2, x3, y0, y1, y2, y3] = nums;
      const steps = 40;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        const a = u * u * u, c = 3 * t * u * u, d = 3 * t * t * u, e = t * t * t;
        pts.push([a * x0 + c * x1 + d * x2 + e * x3, a * y0 + c * y1 + d * y2 + e * y3]);
      }
      return { type: "bezier", pts, latex: prettyLatex(line, decimals) };
    }

    return { type: "unknown", pts: [], latex: prettyLatex(line, decimals) };
  }

  async function loadEquations(decimals) {
    const res = await fetch("equations.txt", { cache: "no-store" });
    if (!res.ok) throw new Error("Could not load equations.txt");
    const text = await res.text();
    return text.split(/\r?\n/).map((l) => parseLine(l, decimals)).filter(Boolean);
  }

  window.Equations = { loadEquations, parseLine, prettyLatex };
})();
