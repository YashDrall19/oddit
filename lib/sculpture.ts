import {
  BufferGeometry,
  Float32BufferAttribute,
  Vector3,
  Curve,
  Quaternion,
} from "three";
const { cos, sin, PI } = Math;
class Thread extends Curve<Vector3> {
  variant: number;
  constructor(variant: number) {
    super();
    this.variant = variant;
  }
  getPoint(u: number) {
    const t = u * 2 * PI;
    if (this.variant === 1)
      return new Vector3(2.5 * cos(t), 1.45 * sin(2 * t), 1.1 * sin(t));
    if (this.variant === 2)
      return new Vector3(2 * cos(t), 2 * sin(t), 0.96 * sin(4 * t));
    return new Vector3(
      2.02 * cos(2 * t) + 1.12 * sin(t),
      2.02 * sin(2 * t) + 1.12 * cos(t),
      1.22 * cos(3 * t),
    );
  }
}
export function sculpture(variant: number, small = false) {
  const path = new Thread(variant);
  const n = small ? 240 : 440,
    m = small ? 88 : 164;
  const frame = path.computeFrenetFrames(n, true);
  const positions: number[] = [],
    idx: number[] = [],
    shades: number[] = [];
  const centers = path.getSpacedPoints(n);
  const q = new Quaternion().setFromAxisAngle(
    new Vector3(0, 0, 1),
    [0.29, 0.52, 0.22][variant],
  );
  for (let i = 0; i < n; i++) {
    const t = (i * 2 * PI) / n;
    const a = frame.normals[i]
      .clone()
      .applyAxisAngle(
        frame.tangents[i],
        t * (variant === 2 ? 2 : 1) + 0.46 * sin(3 * t) + 0.6,
      );
    const b = new Vector3().crossVectors(frame.tangents[i], a);
    for (let j = 0; j < m; j++) {
      const v = (j * 2 * PI) / m;
      const r =
        (variant === 0 ? 0.73 : variant === 2 ? 0.76 : 0.8) *
        (1 +
          0.13 * cos(t * 3 + 0.5) +
          0.068 * sin(3 * v + t * 2) +
          0.025 * sin(v * 5 - t * 3));
      const p = centers[i]
        .clone()
        .addScaledVector(a, r * cos(v) * 1.14)
        .addScaledVector(b, r * sin(v) * 0.79);
      let d = 5;
      for (let k = 0; k < n; k += 2)
        if (Math.abs(k - i) > n / 7 && Math.abs(k - i) < (n * 6) / 7)
          d = Math.min(d, p.distanceToSquared(centers[k]));
      shades.push(Math.min(1, Math.max(0.12, (Math.sqrt(d) - 0.61) * 0.82)));
      p.applyQuaternion(q);
      positions.push(p.x, p.y, p.z);
      const x = i * m + j,
        y = ((i + 1) % n) * m + j,
        l = ((j + 1) % m) - j;
      idx.push(x, x + l, y, y, x + l, y + l);
    }
  }
  const geo = new BufferGeometry();
  geo.setIndex(idx);
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("shade", new Float32BufferAttribute(shades, 1));
  geo.computeVertexNormals();
  geo.center();
  const size = geo.boundingBox!.getSize(new Vector3());
  const scale = 1.86 / Math.max(size.x, size.y);
  return geo.scale(scale, scale, scale);
}
