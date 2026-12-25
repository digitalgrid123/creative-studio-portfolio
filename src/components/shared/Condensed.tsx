// The SF Pro files we ship are not condensed, so the Figma "condensed bold"
// titles are approximated by squeezing the text horizontally.
export default function Condensed({
  scale,
  center = false,
  children,
}: {
  scale: number;
  center?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`condensed-text inline-block whitespace-nowrap ${center ? "origin-center" : "origin-left"}`}
      style={{ transform: `scaleX(${scale})` }}
    >
      {children}
    </span>
  );
}
