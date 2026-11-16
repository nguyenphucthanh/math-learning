export type KetQuaHang = { label: string; letter: string; count: number };

/** Bảng ghi kết quả các lần lấy bóng như SGK: mỗi hàng một màu, mỗi ô một lần lấy được màu đó. Server Component. */
export function BangKetQua({ rows }: { rows: KetQuaHang[] }) {
  const total = rows.reduce((a, r) => a + r.count, 0);
  return (
    <div className="mx-auto max-w-sm rounded-2xl bg-white p-3" role="img" aria-label={`Bảng kết quả ${total} lần lấy bóng. ${rows.map((r) => `${r.label}: ${r.count} ô ghi ${r.letter}`).join("; ")}.`}>
      {rows.map((r) => (
        <div key={r.letter} className="mb-2 last:mb-0" aria-hidden="true">
          <p className="mb-1 text-base font-extrabold text-ink">{r.label}</p>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: r.count }, (_, i) => (
              <span key={i} className="flex size-8 items-center justify-center rounded-md border-2 border-input text-base font-extrabold text-ink">
                {r.letter}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
