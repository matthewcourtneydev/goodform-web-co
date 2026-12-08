// The soft rise that opens a closing section (the sage closing band, the
// case-study next project). One asymmetric curve, broad on the left and
// lifting again at the right, shared so every page ends the same way.
// `fill` is the colour of the section it opens.
export default function CurveEdge({ fill, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 70V34C180 6 380 0 620 18 860 36 1100 52 1440 22V70Z" style={{ fill }} />
    </svg>
  );
}
