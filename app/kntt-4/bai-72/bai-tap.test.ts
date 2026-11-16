import type { Question } from "@/components/exercises/types";
import type { BieuDoCotProps } from "@/components/math/bieu-do-cot";
import { describe, expect, it } from "vitest";
import type { KetQuaHang } from "./_illustrations/bang-ket-qua";
import { chieuCao, exerciseGroups, ketQuaLay, ngoaiKhoa, quickChecks, tenBan } from "./bai-tap";

const questions: Question[] = [...Object.values(quickChecks), ...exerciseGroups.flatMap((g) => g.questions)];
const byId = (id: string) => questions.find((q) => q.id === id)!;
const blanks = (id: string) => {
  const q = byId(id);
  if (q.kind !== "dien-so") throw new Error(id);
  return q.parts.flatMap((p) => (typeof p === "string" ? [] : [p.answer]));
};
const chosen = (id: string) => {
  const q = byId(id);
  if (q.kind !== "trac-nghiem") throw new Error(id);
  return q.options[q.answerIndex];
};
const props = <T>(id: string): T => {
  const q = byId(id);
  if (q.kind === "noi-cap" || q.kind === "so-sanh" || q.kind === "dat-tinh" || !q.illustration) throw new Error(id);
  return (q.illustration as { props: T }).props;
};
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const vals = (c: BieuDoCotProps) => c.data.map((d) => d.value!);
const h = (t: string) => chieuCao[tenBan.indexOf(t)];

describe("dữ liệu bài tập", () => {
  it("không trùng id, có gợi ý và giải thích", () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    for (const q of questions) {
      expect(q.hint.length, q.id).toBeGreaterThan(10);
      expect(q.explanation.length, q.id).toBeGreaterThan(10);
    }
  });

  it("trắc nghiệm có đáp án hợp lệ, lựa chọn không trùng", () => {
    for (const q of questions) {
      if (q.kind !== "trac-nghiem") continue;
      expect(q.answerIndex, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex, q.id).toBeLessThan(q.options.length);
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
    }
  });

  it("các nhóm", () => {
    expect(exerciseGroups.map((g) => [g.id, g.questions.length])).toEqual([
      ["day-so-lieu", 4],
      ["bieu-do-cot", 5],
      ["su-kien", 5],
      ["ket-hop", 4],
      ["suy-nghi-them", 5],
    ]);
  });
});

describe("số liệu SGK (tính lại)", () => {
  it("Bài 1: sắp xếp 4 bạn, thấp hơn Hùng, cao hơn Bình", () => {
    const d: Record<string, number> = { Thắng: 180, Hùng: 175, Bình: 182, Trung: 178, Lợi: 168, Dũng: 185 };
    expect(["Thắng", "Hùng", "Bình", "Trung"].map((k) => d[k]).sort((a, b) => a - b)).toEqual([175, 178, 180, 182]);
    expect(Object.keys(d).filter((k) => d[k] < d.Hùng)).toEqual(["Lợi"]);
    expect(Object.keys(d).filter((k) => d[k] > d.Bình)).toEqual(["Dũng"]);
  });
  it("Bài 2: 4 lớp, nhiều nhất Bơi, ít nhất Cờ, Võ = Múa, trung bình 45", () => {
    const d: Record<string, number> = { Bơi: 60, Võ: 45, Cờ: 30, Múa: 45 };
    const v = Object.values(d);
    expect(v).toHaveLength(4);
    expect(Object.keys(d).find((k) => d[k] === Math.max(...v))).toBe("Bơi");
    expect(Object.keys(d).find((k) => d[k] === Math.min(...v))).toBe("Cờ");
    expect(d.Võ).toBe(d.Múa);
    expect(sum(v)).toBe(180);
    expect(sum(v) / v.length).toBe(45);
  });
  it("Bài 3: đỏ 10, xanh 12, vàng 8, tổng 30", () => {
    const counts = [10, 12, 8];
    expect(sum(counts)).toBe(30);
    expect(Math.max(...counts)).toBe(12);
    expect(Math.min(...counts)).toBe(8);
  });
});

describe("Nhắc lại nhanh", () => {
  it("dãy, sắp xếp, trung bình, đỉnh cột, kiểm đếm", () => {
    const day = [4, 7, 7, 9, 12];
    expect(blanks("thu-day")).toEqual([day.length, Math.max(...day), Math.min(...day)]);
    expect(blanks("thu-sap-xep")).toEqual([9, 4, 7].sort((a, b) => a - b));
    const tb = [5, 7, 9];
    expect(blanks("thu-trung-binh")).toEqual([tb.length, sum(tb) / tb.length]);
    expect(chosen("thu-dinh-cot")).toBe(`${(20 + 30) / 2} học sinh`);
    expect(props<BieuDoCotProps>("thu-dinh-cot").data[1].value).toBe(25);
    expect(blanks("thu-kiem-dem")).toEqual([5 + 4]);
    expect(blanks("thu-tong-lan")).toEqual([20 - 8 - 7]);
  });
});

describe("Dãy số liệu (Bài 49)", () => {
  it("ds-1 đến ds-4", () => {
    expect(blanks("ds-1")).toEqual([h("Nam"), h("Lâm"), h("Mai"), h("Sơn")]);
    expect(blanks("ds-1")).toEqual([142, 145, 140, 147]);
    expect(new Set(chieuCao).size).toBe(chieuCao.length);
    const bon = ["Nam", "Lâm", "Hà", "Mai"].map(h);
    expect(blanks("ds-2")).toEqual([...bon].sort((a, b) => a - b));
    expect(blanks("ds-2")).toEqual([138, 140, 142, 145]);
    const names = (xs: string[]) => xs.join(", ");
    expect(names(tenBan.filter((t) => h(t) < h("Mai")))).toBe("Hà, Việt");
    expect(chosen("ds-3")).toBe("Hà và Việt");
    expect(names(tenBan.filter((t) => h(t) > h("Nam")))).toBe("Lâm, Sơn");
    expect(chosen("ds-4")).toBe("Lâm và Sơn");
  });
});

describe("Biểu đồ cột (Bài 50)", () => {
  const v = vals(ngoaiKhoa);
  const names = ngoaiKhoa.data.map((d) => d.label);
  it("bd-1 đến bd-5", () => {
    expect(blanks("bd-1")).toEqual([v.length]);
    expect(chosen("bd-2")).toBe(names[v.indexOf(Math.max(...v))]);
    expect(chosen("bd-2")).toBe("Vẽ");
    expect(chosen("bd-3")).toBe(names[v.indexOf(Math.min(...v))]);
    expect(chosen("bd-3")).toBe("Cờ");
    expect(v[1]).toBe(v[3]);
    expect(chosen("bd-4")).toBe("Đàn và Hát");
    expect(blanks("bd-5")).toEqual([v[1]]);
    expect(v[1]).toBe(35);
    expect(v[1] % ngoaiKhoa.step).not.toBe(0);
    for (const id of ["bd-1", "bd-2", "bd-3", "bd-4", "bd-5"]) expect(props<BieuDoCotProps>(id).data.every((d) => d.hideValue)).toBe(true);
    expect(ngoaiKhoa.max % ngoaiKhoa.step).toBe(0);
  });
});

describe("Số lần xuất hiện (Bài 51)", () => {
  it("sk-1 đến sk-5", () => {
    const c = ketQuaLay.map((r) => r.count);
    expect(blanks("sk-2")).toEqual(c);
    expect(c).toEqual([9, 13, 8]);
    expect(sum(c)).toBe(30);
    expect(chosen("sk-3")).toBe(ketQuaLay[c.indexOf(Math.max(...c))].label);
    expect(chosen("sk-3")).toBe("Bóng màu xanh");
    expect(chosen("sk-4")).toBe(ketQuaLay[c.indexOf(Math.min(...c))].label);
    expect(chosen("sk-4")).toBe("Bóng màu vàng");
    expect(blanks("sk-5")).toEqual([30]);
    expect(props<{ rows: KetQuaHang[] }>("sk-2").rows.map((r) => r.count)).toEqual(c);
    expect(new Set(c).size).toBe(3);
  });
});

describe("Kết hợp", () => {
  it("kh-1 đến kh-4", () => {
    const v = vals(ngoaiKhoa);
    expect(blanks("kh-1")).toEqual([sum(v)]);
    expect(sum(v)).toBe(140);
    expect(blanks("kh-2")).toEqual([v.length, sum(v) / v.length]);
    expect(sum(v) % v.length).toBe(0);
    expect(sum(v) / v.length).toBe(35);
    expect(chosen("kh-3")).toBe(`${v.filter((x) => x > 35).length} lớp`);
    expect(v.filter((x) => x > 35)).toEqual([50]);
    expect(blanks("kh-4")).toEqual([v[0] - v[2]]);
    expect(v[0] - v[2]).toBe(30);
  });
});

describe("Suy nghĩ thêm", () => {
  it("sn-1 đến sn-5", () => {
    expect(chosen("sn-1")).toContain(`${10 + 20 + 30 + 40} : 4 = ${(10 + 20 + 30 + 40) / 4}`);
    expect((10 + 20 + 30 + 40) / 4).toBe(25);
    expect((10 + 20 + 30 + 40) / 5).toBe(20);
    expect(chosen("sn-2")).toContain("Chưa đúng");
    expect(chosen("sn-3")).toContain("Chưa đúng");
    expect(blanks("sn-4")).toEqual([8 * 4]);
    expect(32 / 4).toBe(8);
    const [tong4, tong3, thuTu] = blanks("sn-5");
    expect(tong4).toBe(140);
    expect(tong3).toBe(105);
    expect(thuTu).toBe(tong4 - tong3);
    expect((tong3 + thuTu) / 4).toBe(35);
  });
});
