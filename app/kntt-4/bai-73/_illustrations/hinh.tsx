import { HinhPhanSo, type HinhPhanSoProps } from "@/components/math/phan-so";

/** Bốn hình A-D để chọn hình đã tô màu một phân số. */
export function CacHinhTo({ hinh }: { hinh: HinhPhanSoProps[] }) {
  return (
    <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
      {hinh.map((h, i) => (
        <div key={i} className="text-center">
          <HinhPhanSo {...h} />
          <p className="mt-1 text-lg font-extrabold text-ink">{String.fromCharCode(65 + i)}</p>
        </div>
      ))}
    </div>
  );
}

/** Tọa độ hình chữ nhật EFGH và hình thoi KLMN (đỉnh hình thoi là trung điểm các cạnh). */
export const toaDo = {
  E: { x: 60, y: 30 },
  F: { x: 300, y: 30 },
  G: { x: 300, y: 150 },
  H: { x: 60, y: 150 },
  K: { x: 180, y: 30 },
  L: { x: 300, y: 90 },
  M: { x: 180, y: 150 },
  N: { x: 60, y: 90 },
};

const labelAt: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  E: { dx: -8, dy: -6, anchor: "end" },
  F: { dx: 8, dy: -6, anchor: "start" },
  G: { dx: 8, dy: 18, anchor: "start" },
  H: { dx: -8, dy: 18, anchor: "end" },
  K: { dx: 0, dy: -8, anchor: "middle" },
  L: { dx: 10, dy: 5, anchor: "start" },
  M: { dx: 0, dy: 22, anchor: "middle" },
  N: { dx: -10, dy: 5, anchor: "end" },
};

export function ChuNhatThoi() {
  const p = (k: keyof typeof toaDo) => `${toaDo[k].x},${toaDo[k].y}`;
  return (
    <svg viewBox="0 0 360 185" role="img" aria-label="Hình chữ nhật EFGH. Hình thoi KLMN có bốn đỉnh K, L, M, N lần lượt nằm giữa các cạnh EF, FG, GH, HE" className="mx-auto block w-full max-w-md">
      <polygon points={`${p("E")} ${p("F")} ${p("G")} ${p("H")}`} fill="none" stroke="var(--unit-ta)" strokeWidth={2.5} />
      <polygon points={`${p("K")} ${p("L")} ${p("M")} ${p("N")}`} fill="var(--unit-m2-soft)" stroke="var(--ink)" strokeWidth={2.5} />
      <g fontWeight={800} fontSize={16} fill="var(--foreground)">
        {(Object.keys(toaDo) as (keyof typeof toaDo)[]).map((k) => (
          <text key={k} x={toaDo[k].x + labelAt[k].dx} y={toaDo[k].y + labelAt[k].dy} textAnchor={labelAt[k].anchor}>
            {k}
          </text>
        ))}
      </g>
    </svg>
  );
}
