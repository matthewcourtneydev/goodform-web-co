// The five curve compositions of the consolidated refinement, rebuilt from the
// owner's drawings (2026-12-04) as clean geometry. Points are measured on the
// drawings (2732 × 2048 px iPad captures of a 1728px-wide page) and converted
// to reference units (CSS px at 1728 wide). Sketch marks and wobble are left
// out: only broad key points are kept, and the spline does the rest.
//
//   IMG_0532  homepage hero          heroWaves
//   IMG_0533  Charlotte / Valley     locationBands
//   IMG_0535  case-study hero        caseCurve
//   IMG_0537  homepage contact       contactCurve
//   IMG_0539  homepage process river riverBands
//
// fx / fy: the largest drift (reference units) a layer may move during the
// subtle scroll animation. Static compositions have none.

import { band, fillFrom, sampler } from "./curves.js";

const K = 1728 / 2732;
const draw = (pts, y0) => pts.map(([x, y]) => [x * K, (y - y0) * K]);

export const REF_WIDTH = 1728;

// IMG_0532: forest above; a cream band that is wide at both edges and pinched
// under the otter; a sage band that peaks at different points from the cream.
const H0 = 880;
const heroForestEdge = draw(
  [[0, 972], [272, 1124], [544, 1197], [850, 1232], [1150, 1212], [1420, 1150], [1632, 1082], [1904, 991], [2176, 931], [2448, 920], [2732, 975]],
  H0,
);
const heroSageTop = draw(
  [[0, 1217], [272, 1291], [600, 1315], [900, 1305], [1150, 1268], [1460, 1186], [1700, 1112], [1950, 1066], [2176, 1059], [2448, 1095], [2732, 1180]],
  H0,
);
const heroSageBottom = draw(
  [[0, 1449], [300, 1455], [620, 1436], [900, 1398], [1200, 1330], [1500, 1252], [1780, 1172], [2040, 1141], [2260, 1152], [2500, 1215], [2732, 1352]],
  H0,
);

export const heroWaves = {
  viewBox: `0 0 ${REF_WIDTH} 373`,
  aspect: REF_WIDTH / 373,
  layers: [
    { fill: "var(--cream)", d: fillFrom(heroForestEdge, 1400), fx: 0, fy: 10 },
    { fill: "var(--sage)", d: band(heroSageTop, heroSageBottom), fx: 18, fy: 14 },
  ],
};

// IMG_0533: cream hero above; a forest band thin on the left and broad on the
// right; a sage band that does the opposite; light sage below.
const L0 = 900;
// Location pages: broad, smooth, independently shaped bands.
// Forest widens toward the right while sage narrows.

export const locationBands = {
  viewBox: `0 0 ${REF_WIDTH} 285`,
  aspect: REF_WIDTH / 285,
  layers: [
    {
      fill: "var(--forest)",
      d: `
        M 0 109
        C 180 62, 330 37, 510 37
        C 760 37, 1090 154, 1315 154
        C 1500 154, 1635 91, 1728 22
        L 1728 600
        L 0 600
        Z
      `,
    },
    {
      fill: "var(--sage)",
      d: `
        M 0 163
        C 180 110, 320 89, 480 89
        C 720 89, 1090 244, 1370 244
        C 1510 244, 1635 224, 1728 193
        L 1728 600
        L 0 600
        Z
      `,
    },
    {
      fill: "var(--sage-l)",
      d: `
        M 0 183
        C 180 139, 320 120, 455 120
        C 690 120, 1080 273, 1305 273
        C 1490 273, 1635 235, 1728 204
        L 1728 600
        L 0 600
        Z
      `,
    },
  ],
};

// IMG_0535: client colour above, neutral below. The low point is hidden
// behind the desktop screenshot; both ends rise to frame the devices.
// The viewBox bottom is the bottom of the desktop presentation.
const C0 = 1060;
export const caseCurve = {
  viewBox: `0 0 ${REF_WIDTH} 410`,
  aspect: REF_WIDTH / 410,
  layers: [
    {
      fill: "var(--cs)",
      d: fillFrom(draw([[0, 1383], [150, 1452], [330, 1500], [650, 1545], [1050, 1528], [1450, 1450], [1850, 1345], [2176, 1268], [2448, 1180], [2732, 1100]], C0), 900),
    },
  ],
};

// IMG_0537: one continuous boundary over the forest / light sage split. It
// rises to a crest over the forest column, falls across the split and lifts
// again at the right edge. Cream is drawn above it; the colours below are the
// section's own columns, so the split stays clean.
const T0 = 770;
export const contactCurve = {
  viewBox: `0 0 ${REF_WIDTH} 202`,
  aspect: REF_WIDTH / 202,
  layers: [
    {
      fill: "var(--cream)",
      d: fillFrom(draw([[0, 896], [200, 818], [420, 790], [640, 806], [880, 872], [1140, 985], [1360, 1040], [1640, 1068], [1880, 1078], [2140, 1060], [2400, 1022], [2600, 962], [2732, 905]], T0), -400),
      fx: -12,
      fy: 5,
    },
  ],
};

// IMG_0539: a full-width river, forest with a sage bank on its upper side.
// Both edges are independent: the river narrows in the middle and opens at
// both ends; the bank thickens towards the right.
const R0 = 940;
const riverSageTop = draw(
  [[0, 1138], [272, 1070], [680, 1044], [1088, 1081], [1496, 1139], [1904, 1168], [2176, 1158], [2448, 1083], [2732, 955]],
  R0,
);
const riverTop = draw(
  [[0, 1173], [272, 1100], [680, 1075], [1088, 1114], [1496, 1166], [1904, 1206], [2176, 1193], [2448, 1137], [2732, 1020]],
  R0,
);
const riverBottom = draw(
  [[0, 1305], [272, 1215], [680, 1150], [950, 1152], [1250, 1180], [1600, 1236], [1904, 1263], [2176, 1262], [2448, 1229], [2732, 1138]],
  R0,
);

export const riverBands = {
  viewBox: `0 0 ${REF_WIDTH} 240`,
  aspect: REF_WIDTH / 240,
  layers: [
    { fill: "var(--sage)", d: band(riverSageTop, riverTop) },
    { fill: "var(--forest)", d: band(riverTop, riverBottom) },
  ],
  // Centre of the forest river at x (reference units), for the milestones.
  centre: (() => {
    const a = sampler(riverTop);
    const b = sampler(riverBottom);
    return (x) => (a(x) + b(x)) / 2;
  })(),
};

// Phones: the river turns and runs down the left of the steps. No drawing
// exists for this; it follows the same rules (independent edges, a bank that
// widens and narrows) on a vertical axis. Units: 100 wide × 1000 tall,
// stretched to the list's height.
const vLeft = [[30, -40], [22, 160], [34, 360], [26, 560], [38, 760], [28, 1040]];
const vRight = [[62, -40], [72, 180], [58, 380], [70, 600], [60, 800], [74, 1040]];
const vBank = [[70, -40], [80, 190], [64, 400], [78, 610], [66, 820], [80, 1040]];
const swap = (pts) => pts.map(([x, y]) => [y, x]);

export const riverVertical = {
  viewBox: "0 0 100 1000",
  // Drawn as horizontal curves on swapped axes, then rotated back by transform.
  layers: [
    { fill: "var(--sage)", d: band(swap(vRight), swap(vBank), 0) },
    { fill: "var(--forest)", d: band(swap(vLeft), swap(vRight), 0) },
  ],
  centre: (() => {
    const a = sampler(swap(vLeft));
    const b = sampler(swap(vRight));
    return (y) => (a(y) + b(y)) / 2;
  })(),
};

// Homepage What We Do: the forest shelf. Not from a drawing; built on the same
// rules. The top edge is a low, uneven rise the illustrations stand on (kept
// gentle so all four share a ground line); the bottom edge pairs the forest
// with a sage band of changing width.
export const shelfTop = {
  viewBox: `0 0 ${REF_WIDTH} 80`,
  aspect: REF_WIDTH / 80,
  layers: [
    { fill: "var(--forest)", d: fillFrom([[0, 60], [320, 40], [700, 26], [1040, 34], [1330, 50], [1560, 40], [1728, 22]], 400) },
  ],
};

export const shelfBottom = {
  viewBox: `0 0 ${REF_WIDTH} 120`,
  aspect: REF_WIDTH / 120,
  layers: [
    { fill: "var(--sage)", d: fillFrom([[0, 104], [300, 114], [640, 106], [980, 82], [1280, 70], [1540, 84], [1728, 106]], -400) },
    { fill: "var(--forest)", d: fillFrom([[0, 90], [280, 100], [600, 86], [920, 56], [1220, 36], [1500, 46], [1728, 76]], -400) },
  ],
};
