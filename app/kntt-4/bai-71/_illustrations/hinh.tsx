import { Khung, RightMark } from "@/components/math/khung";
import type { Point } from "@/lib/hinh";

const f = (n: number) => Math.round(n * 10) / 10;
const pts = (points: Point[]) => points.map((p) => `${f(p.x)},${f(p.y)}`).join(" ");
const label = (name: string, x: number, y: number) => (
  <text key={name} x={x} y={y} textAnchor="middle" fontSize={16} fontWeight={800} fill="var(--ink)">
    {name}
  </text>
);

/** Tam giác ABC vuông tại B, M là trung điểm cạnh AC, nối B với M. */
export const tamGiac = { A: { x: 0, y: 0 }, B: { x: 0, y: 130 }, C: { x: 200, y: 130 }, M: { x: 100, y: 65 } };

export function TamGiacABM() {
  const { A, B, C, M } = tamGiac;
  return (
    <Khung maxWidth={320}>
      <svg viewBox="-34 -24 280 190" role="img" aria-label="Tam giác ABC có góc vuông ở đỉnh B. Điểm M nằm trên cạnh AC. Nối B với M." className="block w-full">
        <polygon points={pts([A, B, C])} fill="var(--unit-yen-soft)" stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round" />
        <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke="var(--ink)" strokeWidth={3} />
        <RightMark at={B} toward1={A} toward2={C} />
        {label("A", A.x - 6, A.y - 10)}
        {label("B", B.x - 16, B.y + 8)}
        {label("C", C.x + 16, C.y + 8)}
        {label("M", M.x + 18, M.y - 6)}
      </svg>
    </Khung>
  );
}

/** Hình thoi ABCD, AB nằm ngang, góc A khoảng 70 độ (AD = (34, 94)). */
export const thoi = [
  { x: 30, y: 10 },
  { x: 130, y: 10 },
  { x: 164, y: 104 },
  { x: 64, y: 104 },
];
export const thoiGoc = [70, 110, 70, 110];

export function HinhThoiABCD() {
  const names = ["A", "B", "C", "D"];
  const offsets = [
    [-14, -8],
    [14, -8],
    [14, 22],
    [-14, 22],
  ];
  return (
    <Khung maxWidth={340}>
      <svg viewBox="-10 -20 210 150" role="img" aria-label="Hình thoi ABCD. Số đo góc: đỉnh A 70 độ, đỉnh B 110 độ, đỉnh C 70 độ, đỉnh D 110 độ." className="block w-full">
        <polygon points={pts(thoi)} fill="var(--unit-yen-soft)" stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round" />
        {thoi.map((p, i) => label(names[i], p.x + offsets[i][0], p.y + offsets[i][1]))}
        {thoi.map((p, i) => (
          <text key={`g${i}`} x={p.x + (i === 0 ? 30 : i === 1 ? -28 : i === 2 ? -30 : 28)} y={p.y + (i < 2 ? 22 : -10)} textAnchor="middle" fontSize={14} fontWeight={800} fill="var(--unit-ta)">
            {thoiGoc[i]}°
          </text>
        ))}
      </svg>
    </Khung>
  );
}

/** Hình ABCD, M thuộc AB, N thuộc DC, MN song song AD. */
export const binhHanh = {
  A: { x: 60, y: 20 },
  B: { x: 300, y: 20 },
  C: { x: 260, y: 130 },
  D: { x: 20, y: 130 },
  M: { x: 210, y: 20 },
  N: { x: 170, y: 130 },
};

export function HinhBinhHanhMN() {
  const { A, B, C, D, M, N } = binhHanh;
  return (
    <Khung maxWidth={380}>
      <svg viewBox="-10 -12 340 170" role="img" aria-label="Hình bình hành ABCD. M nằm trên cạnh AB, N nằm trên cạnh DC, đoạn MN song song với cạnh AD." className="block w-full">
        <polygon points={pts([A, B, C, D])} fill="var(--unit-yen-soft)" stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round" />
        <line x1={M.x} y1={M.y} x2={N.x} y2={N.y} stroke="var(--ink)" strokeWidth={3} />
        {label("A", A.x - 6, A.y - 8)}
        {label("M", M.x, M.y - 8)}
        {label("B", B.x + 6, B.y - 8)}
        {label("D", D.x - 8, D.y + 22)}
        {label("N", N.x, N.y + 22)}
        {label("C", C.x + 8, C.y + 22)}
      </svg>
    </Khung>
  );
}

/** Các khối lập phương xếp thành bậc: tầng k (từ trên xuống) là hình vuông k × k, mọi tầng dựa vào góc trong cùng. */
export const soKhoi = (levels: number) => Array.from({ length: levels }, (_, i) => (i + 1) ** 2).reduce((a, b) => a + b, 0);

type Cube = { x: number; y: number; z: number };
export function cubesOf(levels: number): Cube[] {
  const cubes: Cube[] = [];
  for (let z = 0; z < levels; z++) {
    const side = levels - z;
    for (let x = 0; x < side; x++) for (let y = 0; y < side; y++) cubes.push({ x, y, z });
  }
  // Vẽ khối ở sau trước, khối ở trước sau.
  return cubes.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
}

const W = 24;
const H = 14;
const S = 28;

export function BacThang({ levels }: { levels: number }) {
  const cubes = cubesOf(levels);
  const half = levels * W;
  return (
    <Khung maxWidth={320}>
      <svg
        viewBox={`${-half - 10} ${-(levels - 1) * S - 6} ${half * 2 + 20} ${levels * (S + 2 * H) + 12}`}
        role="img"
        aria-label={`Các khối lập phương nhỏ xếp thành hình bậc thang ${levels} tầng. Tầng trên cùng có 1 khối, mỗi tầng dưới nhiều hơn, tầng dưới cùng là hình vuông ${levels} nhân ${levels}.`}
        className="block w-full"
      >
        {cubes.map(({ x, y, z }) => {
          const bx = (x - y) * W;
          const by = (x + y) * H - z * S;
          const top = `${bx},${by} ${bx + W},${by + H} ${bx},${by + 2 * H} ${bx - W},${by + H}`;
          const left = `${bx - W},${by + H} ${bx},${by + 2 * H} ${bx},${by + 2 * H + S} ${bx - W},${by + H + S}`;
          const right = `${bx},${by + 2 * H} ${bx + W},${by + H} ${bx + W},${by + H + S} ${bx},${by + 2 * H + S}`;
          return (
            <g key={`${x}-${y}-${z}`} stroke="var(--ink)" strokeWidth={1.5} strokeLinejoin="round">
              <polygon points={top} fill="var(--unit-m2-soft)" />
              <polygon points={left} fill="var(--unit-m2)" fillOpacity={0.55} />
              <polygon points={right} fill="var(--unit-m2)" fillOpacity={0.85} />
            </g>
          );
        })}
      </svg>
    </Khung>
  );
}
