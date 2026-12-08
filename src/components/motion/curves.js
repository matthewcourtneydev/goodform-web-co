// Organic curve primitives (consolidated refinement, 2026-12-04).
//
// Each boundary is a short list of key points, drawn through with a smooth
// Catmull-Rom spline converted to cubic Béziers. Bands are built from two
// independently defined boundaries, so they can widen, narrow and peak at
// different places. Nothing here is an offset copy of another curve.
//
// Coordinates are in "reference units": CSS pixels at a 1728px-wide
// viewport, the width of the owner's annotated screenshots.

const f = (n) => Math.round(n * 10) / 10;

// Continue a boundary a short way past both edges along its own slope, so
// the spline leaves the frame without a hook; a flat run then carries it on.
function extend(pts) {
  const [a, b] = pts;
  const [y, z] = pts.slice(-2);
  const lead = [a[0] - (b[0] - a[0]) * 0.6, a[1] - (b[1] - a[1]) * 0.6];
  const tail = [z[0] + (z[0] - y[0]) * 0.6, z[1] + (z[1] - y[1]) * 0.6];
  return [lead, ...pts, tail];
}

// Smooth open curve through the points (Catmull-Rom → cubic Bézier).
export function spline(pts, move = true) {
  let d = move ? `M${f(pts[0][0])} ${f(pts[0][1])}` : `L${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(
      p2[1] - (p3[1] - p1[1]) / 6,
    )} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

// Region from a boundary down to `to` (or up to it, when `to` is above).
export function fillFrom(pts, to, pad = 600) {
  const e = extend(pts);
  const first = e[0];
  const last = e[e.length - 1];
  const x0 = f(first[0] - pad);
  const x1 = f(last[0] + pad);
  return `M${x0} ${f(first[1])} L${f(first[0])} ${f(first[1])} ${spline(e, false).replace(/^L[^C]*/, "")} L${x1} ${f(last[1])} L${x1} ${to} L${x0} ${to} Z`;
}

// Region between two boundaries (top and bottom), a band of varying width.
export function band(top, bottom, pad = 600) {
  const t = extend(top);
  const b = extend(bottom).reverse();
  const tl = t[0];
  const tr = t[t.length - 1];
  const br = b[0];
  const bl = b[b.length - 1];
  const strip = (d) => d.replace(/^[ML][^C]*/, "");
  return `M${f(tl[0] - pad)} ${f(tl[1])} L${f(tl[0])} ${f(tl[1])} ${strip(spline(t))} L${f(tr[0] + pad)} ${f(tr[1])} L${f(br[0] + pad)} ${f(br[1])} L${f(br[0])} ${f(br[1])} ${strip(spline(b))} L${f(bl[0] - pad)} ${f(bl[1])} Z`;
}

// y on a boundary at x, from a dense sample of the same spline, so markers
// and artwork can sit exactly on a curve.
export function sampler(pts) {
  const table = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let s = 0; s < 40; s++) {
      const t = s / 40;
      const u = 1 - t;
      table.push([
        u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
        u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1],
      ]);
    }
  }
  table.push(pts[pts.length - 1]);
  return (x) => {
    if (x <= table[0][0]) return table[0][1];
    for (let i = 1; i < table.length; i++) {
      if (table[i][0] >= x) {
        const [x0, y0] = table[i - 1];
        const [x1, y1] = table[i];
        return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
      }
    }
    return table[table.length - 1][1];
  };
}
