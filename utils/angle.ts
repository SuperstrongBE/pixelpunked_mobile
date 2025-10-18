type Point = {x: number; y: number};

type CircleLayoutOptions = {
  center: Point;
  radius: number;
  count: number;
  startAngle?: number; // deg, default -90 (top)
  span?: number; // deg, default 360
  clockwise?: boolean; // default true
  closed?: boolean; // default false
};

type CircleItem = Point & {angleDeg: number; index: number};

/**
 * Compute position for a single child on a circular/arc layout.
 * Returns null if index is out of range or count <= 0.
 */
export function circleItemAt(
  index: number,
  {
    center,
    radius,
    count,
    startAngle = -90,
    span = 360,
    clockwise = true,
    closed = false,
  }: CircleLayoutOptions
): CircleItem | null {
  if (count <= 0 || index < 0 || index >= count) return null;

  // Avoid divide-by-zero when count === 1
  const dir = clockwise ? 1 : -1;
  const step =
    count === 1 ? 0 : (closed ? span / count : span / (count - 1)) * dir;

  const angleDeg = startAngle + index * step;
  const rad = (angleDeg * Math.PI) / 180;

  return {
    index,
    angleDeg,
    x: center.x + radius * Math.cos(rad),
    y: center.y + radius * Math.sin(rad),
  };
}
