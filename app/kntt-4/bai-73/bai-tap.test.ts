import type { FillQuestion, Question } from "@/components/exercises/types";
import { describe, expect, it } from "vitest";
import {
  datTinhSpec, doiDongDien, docSoLon, docSoSpecs, exerciseGroups, gcd, hinhHocSpecs, hinhTo, khoMuoi, manhDat, nhanChiaSpecs, otoSpecs,
  phepTinhPs, quickChecks, rutGonSpecs, sapXep, soValue, thungDau, tongHieu, trungBinh, vietSoSpecs, type F,
} from "./bai-tap";
import { toaDo } from "./_illustrations/hinh";

const questions: Question[] = [...Object.values(quickChecks), ...exerciseGroups.flatMap((g) => g.questions)];
function find<K extends Question["kind"]>(id: string, kind: K) {
  const q = questions.find((item) => item.id === id);
  if (q?.kind !== kind) throw new Error(`Không tìm thấy ${kind} ${id}`);
  return q as Extract<Question, { kind: K }>;
}
const blanks = (parts: FillQuestion["parts"]) => parts.flatMap((p) => (typeof p === "string" ? [] : [p.answer]));
const answers = (id: string) => blanks(find(id, "dien-so").parts);
const lineAnswers = (id: string) => find(id, "loi-van").lines.map(blanks);
const frac = (got: number[]): F => (got.length === 1 ? [got[0], 1] : [got[0], got[1]]);
/** Đáp án phân số: bằng nhau theo nhân chéo và tối giản. */
const okF = (got: number[], want: F) => {
  const f = frac(got);
  expect(f[0] * want[1]).toBe(f[1] * want[0]);
  expect(gcd(f[0], f[1])).toBe(1);
  if (want[0] % want[1] === 0) expect(got.length).toBe(1);
};
const addF = (a: F, b: F): F => [a[0] * b[1] + b[0] * a[1], a[1] * b[1]];
const subF = (a: F, b: F): F => [a[0] * b[1] - b[0] * a[1], a[1] * b[1]];
const mulF = (a: F, b: F): F => [a[0] * b[0], a[1] * b[1]];
const divF = (a: F, b: F): F => [a[0] * b[1], a[1] * b[0]];
const eq = (got: F, want: F) => expect(got[0] * want[1]).toBe(got[1] * want[0]);
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

describe("dữ liệu bài tập", () => {
  it("không trùng id, có gợi ý và giải thích", () => {
    const ids = questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of questions) {
      expect(q.hint.length, q.id).toBeGreaterThan(10);
      expect(q.explanation.length, q.id).toBeGreaterThan(10);
    }
  });

  it("trắc nghiệm hợp lệ", () => {
    for (const q of questions) {
      if (q.kind !== "trac-nghiem") continue;
      expect(q.answerIndex, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex, q.id).toBeLessThan(q.options.length);
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
    }
  });

  it("đọc số đúng như SGK", () => {
    expect(docSoLon(4256)).toBe("bốn nghìn hai trăm năm mươi sáu");
    expect(docSoLon(27544)).toBe("hai mươi bảy nghìn năm trăm bốn mươi bốn");
    expect(docSoLon(80525)).toBe("tám mươi nghìn năm trăm hai mươi lăm");
    expect(docSoLon(3246304)).toBe("ba triệu hai trăm bốn mươi sáu nghìn ba trăm linh bốn");
    expect(docSoLon(4005)).toBe("bốn nghìn không trăm linh năm");
    expect(docSoLon(21)).toBe("hai mươi mốt");
  });

  it("viết, đọc số", () => {
    expect(vietSoSpecs.map(soValue)).toEqual([64371, 90265, 4158702]);
    vietSoSpecs.forEach((s, i) => expect(answers(`viet-so-${i + 1}`)).toEqual([soValue(s)]));
    expect(docSoLon(90265)).toBe("chín mươi nghìn hai trăm sáu mươi lăm");
    expect(docSoLon(4158702)).toBe("bốn triệu một trăm năm mươi tám nghìn bảy trăm linh hai");
    docSoSpecs.forEach(({ n, answerIndex, wrong }, i) => {
      const q = find(`doc-so-${i + 1}`, "trac-nghiem");
      expect(q.options[q.answerIndex]).toBe(docSoLon(n));
      expect(q.answerIndex).toBe(answerIndex);
      expect(wrong).not.toContain(n);
      expect(q.options.filter((o) => o === docSoLon(n))).toHaveLength(1);
    });
    expect(answers("thu-viet-so")).toEqual([5 * 10000 + 3 * 1000 + 4 * 100 + 7]);
  });

  it("đặt tính", () => {
    const [ca, cb] = datTinhSpec.cong;
    const [ta, tb] = datTinhSpec.tru;
    expect(ca + cb).toBe(84441);
    expect(ta - tb).toBe(54245);
    expect(ca).toBeGreaterThanOrEqual(cb);
    expect(ta).toBeGreaterThanOrEqual(tb);
    const want = [52138 * 4, 417 * 23, 86472 / 8, 4872 / 14];
    expect(want).toEqual([208552, 9591, 10809, 348]);
    nhanChiaSpecs.forEach(({ op, a, b }, i) => {
      if (op === ":") expect(a % b).toBe(0);
      expect(answers(`nc-${i + 1}`)).toEqual([want[i]]);
    });
    expect(answers("thu-tru")).toEqual([6000 - 2745]);
    expect(answers("thu-nhan")).toEqual([214 * 12]);
    expect(answers("thu-chia")).toEqual([936 / 12]);
    expect(78 * 12).toBe(936);
  });

  it("sắp xếp, trung bình, tổng hiệu", () => {
    expect(answers("sx-tang")).toEqual([5027, 5072, 5207, 5720]);
    expect(answers("sx-giam")).toEqual([6381, 6318, 6183, 6138]);
    expect(new Set(sapXep.tang).size).toBe(4);
    expect(sum(trungBinh) % 3).toBe(0);
    expect(answers("tb")).toEqual([sum(trungBinh) / 3]);
    expect(answers("tb")).toEqual([53]);
    const [nam, nu] = lineAnswers("tong-hieu");
    expect(nam[0] + nu[0]).toBe(tongHieu.tong);
    expect(nam[0] - nu[0]).toBe(tongHieu.hieu);
    expect(answers("thu-trung-binh")).toEqual([(12 + 15 + 21) / 3]);
    const lon = answers("thu-tong-hieu")[0];
    expect(lon + (lon - 4)).toBe(20);
  });

  it("phân số: hình, rút gọn, bốn phép tính", () => {
    const q = find("hinh-to", "trac-nghiem");
    const val = hinhTo.hinh.map((h) => {
      const to = typeof h.to === "number" ? h.to : h.to.length;
      return to / h.mau;
    });
    const good = val.map((v, i) => (Math.abs(v - 3 / 4) < 1e-9 ? i : -1)).filter((i) => i >= 0);
    expect(good).toEqual([q.answerIndex]);
    rutGonSpecs.forEach((f, i) => {
      const [a, b] = answers(`rg-${i + 1}`);
      expect(a * f[1]).toBe(b * f[0]);
      expect(gcd(a, b)).toBe(1);
      expect(gcd(f[0], f[1])).toBeGreaterThan(1);
    });
    const calc = { "+": addF, "−": subF, "×": mulF, ":": divF };
    phepTinhPs.forEach(({ op, a, b }, i) => okF(answers(`ps-${i + 1}`), calc[op](a, b)));
    expect(phepTinhPs.map(({ op }) => op)).toEqual(["+", "−", "×", ":"]);
    okF(answers("thu-cong-ps"), addF([1, 2], [1, 3]));
    okF(answers("thu-nhan-ps"), mulF([3, 4], [8, 9]));
    okF(answers("thu-chia-ps"), divF([2, 5], [4, 15]));
    expect(answers("thu-rut-gon")).toEqual([2, 3]);
    expect(24 / 12).toBe(2);
    expect(answers("thu-phan-so-cua")).toEqual([(30 * 2) / 5]);
  });

  it("bài toán kho muối và thùng dầu", () => {
    const tong = khoMuoi.tan * 10 + khoMuoi.ta;
    expect(tong).toBe(285);
    const [doi, d1, d2, cai] = lineAnswers("muoi");
    expect(doi).toEqual([285]);
    expect((tong * khoMuoi.dot1[0]) % khoMuoi.dot1[1]).toBe(0);
    expect((tong * khoMuoi.dot2[0]) % khoMuoi.dot2[1]).toBe(0);
    expect(d1).toEqual([(tong * 2) / 5]);
    expect(d2).toEqual([tong / 3]);
    expect(cai).toEqual([114 + 95]);
    expect(cai[0]).toBeLessThan(tong);
    const [lay, can, kq] = lineAnswers("dau");
    expect(lay).toEqual([(thungDau.lit * 2) / 3]);
    expect(can).toEqual([lay[0] / thungDau.can]);
    expect(lay[0] % thungDau.can).toBe(0);
    expect(kq).toEqual([(can[0] * thungDau.hoi)]);
    expect(kq).toEqual([48]);
  });

  it("thời gian ô tô: đổi ra giây, đúng một lớn nhất", () => {
    const giay = [3600 / 4, 960, 3600 / 5, 14 * 60];
    expect(otoSpecs.map((o) => o.giay)).toEqual(giay);
    const q = find("oto", "trac-nghiem");
    expect(giay.filter((g) => g === Math.max(...giay))).toHaveLength(1);
    expect(q.answerIndex).toBe(giay.indexOf(Math.max(...giay)));
    expect(q.options[q.answerIndex]).toContain("xanh");
    expect(answers("thu-gio")).toEqual([3600 / 4 / 60]);
  });

  it("chu vi, diện tích", () => {
    const dai = manhDat.rong * manhDat.lan;
    const [d, cv, dt] = lineAnswers("manh-dat");
    expect(d).toEqual([dai]);
    expect(cv).toEqual([2 * (dai + manhDat.rong)]);
    expect(dt).toEqual([dai * manhDat.rong]);
    expect(answers("thu-chu-vi")).toEqual([2 * (8 + 5)]);
    expect(answers("thu-tan")).toEqual([3 * 10 + 2]);
  });

  it("hình thoi và hình chữ nhật: tính từ tọa độ", () => {
    const P = toaDo;
    const vec = (a: keyof typeof P, b: keyof typeof P) => ({ x: P[b].x - P[a].x, y: P[b].y - P[a].y });
    const par = (a: [keyof typeof P, keyof typeof P], b: [keyof typeof P, keyof typeof P]) => {
      const u = vec(...a);
      const v = vec(...b);
      return u.x * v.y - u.y * v.x === 0;
    };
    const perp = (a: [keyof typeof P, keyof typeof P], b: [keyof typeof P, keyof typeof P]) => {
      const u = vec(...a);
      const v = vec(...b);
      return u.x * v.x + u.y * v.y === 0;
    };
    const side = (s: string): [keyof typeof P, keyof typeof P] => [s[0] as keyof typeof P, s[1] as keyof typeof P];
    const byId = (id: string) => hinhHocSpecs.find((s) => s.id === id)!;
    // hh-1: đúng một cạnh vuông góc với EF
    const s1 = byId("hh-1");
    expect(s1.options.filter((o) => perp(side("EF"), side(o)))).toEqual([s1.options[s1.answerIndex]]);
    const s2 = byId("hh-2");
    expect(s2.options.filter((o) => par(side("EF"), side(o)))).toEqual([s2.options[s2.answerIndex]]);
    const s3 = byId("hh-3");
    const good3 = s3.options.filter((o) => {
      const [x, y] = o.split(" và ");
      return par(side(x), side(y));
    });
    expect(good3).toEqual([s3.options[s3.answerIndex]]);
    // hình thoi: bốn cạnh bằng nhau, không có góc vuông
    const len = (s: string) => Math.hypot(vec(...side(s)).x, vec(...side(s)).y);
    expect(new Set(["KL", "LM", "MN", "NK"].map((s) => len(s).toFixed(6))).size).toBe(1);
    for (const [a, b] of [["KL", "LM"], ["LM", "MN"], ["MN", "NK"], ["NK", "KL"]]) expect(perp(side(a), side(b))).toBe(false);
    expect(hinhHocSpecs[3].options[hinhHocSpecs[3].answerIndex]).toContain("Không");
    // hình chữ nhật có 4 góc vuông, cạnh đối song song
    expect(perp(side("EF"), side("FG"))).toBe(true);
    expect(par(side("EF"), side("HG"))).toBe(true);
    expect(find("thu-vuong-goc", "trac-nghiem").answerIndex).toBe(1);
  });

  it("biểu đồ cột", () => {
    const v = doiDongDien.map((d) => d.value);
    expect(v.every((x) => x % 20 === 0 && x <= 180)).toBe(true);
    expect(answers("bd-1")).toEqual(v);
    expect(sum(v) % 3).toBe(0);
    expect(answers("bd-2")).toEqual([sum(v) / 3]);
    const q = find("bd-3", "trac-nghiem");
    expect(q.options[q.answerIndex]).toBe(doiDongDien.find((d) => d.value === Math.max(...v))!.label);
    expect(v.filter((x) => x === Math.max(...v))).toHaveLength(1);
    expect(v.filter((x) => x === Math.min(...v))).toHaveLength(1);
    expect(answers("bd-4")).toEqual([Math.max(...v) - Math.min(...v)]);
    expect(answers("thu-bieu-do")).toEqual([160 - 80]);
  });

  it("suy nghĩ thêm: lỗi sai thật sự sai", () => {
    expect((12 + 18 + 30) / 2).toBe(30);
    expect((12 + 18 + 30) / 2).toBeGreaterThan(30 - 1);
    expect((12 + 18 + 30) / 3).toBe(20);
    const q2 = find("sn-2", "trac-nghiem");
    const thuong = 4872 / 14;
    const opts = [30, 300, 3000];
    const gan = opts.reduce((best, o) => (Math.abs(o - thuong) < Math.abs(best - thuong) ? o : best));
    expect(opts[q2.answerIndex]).toBe(gan);
    expect(3600 / 5).toBe(720);
    expect(720 / 60).toBe(12);
    expect(30 / 2 + 4 + 15).toBe(34);
    expect(34).not.toBe(30);
    expect((30 + 4) / 2).toBe(17);
    expect(17 - 13).toBe(4);
    for (const id of ["sn-1", "sn-3", "sn-4"]) expect(find(id, "trac-nghiem").answerIndex).toBe(0);
  });

  it("đáp án SGK tr.116-118 (phụ huynh) tính lại", () => {
    expect(2 * 10000 + 7 * 1000 + 5 * 100 + 4 * 10 + 4).toBe(27544);
    expect(8 * 10000 + 5 * 100 + 2 * 10 + 5).toBe(80525);
    expect(3e6 + 2e5 + 4e4 + 6e3 + 3e2 + 4).toBe(3246304);
    expect(2667 + 3825).toBe(6492);
    expect(8274 - 4516).toBe(3758);
    expect(324 * 14).toBe(4536);
    expect(74165 / 5).toBe(14833);
    expect([3142, 2413, 2431, 3421].sort((a, b) => a - b)).toEqual([2413, 2431, 3142, 3421]);
    expect((45 + 38 + 52) / 3).toBe(45);
    expect(((15 * 2) + 15) * 2).toBe(90);
    expect(30 * 15).toBe(450);
    eq(divF([15, 25], [1, 1]), [3, 5]);
    eq([24, 28], [6, 7]);
    eq([18, 33], [6, 11]);
    eq([12, 36], [1, 3]);
    eq(addF([3, 5], [7, 25]), [22, 25]);
    eq(subF([8, 11], [19, 33]), [5, 33]);
    eq(mulF([16, 21], [3, 5]), [16, 35]);
    eq(divF([14, 41], [7, 9]), [18, 41]);
    expect((30 + 4) / 2).toBe(17);
    expect(30 - 17).toBe(13);
    const kho = 31 * 10 + 5;
    expect((kho * 2) / 5).toBe(126);
    expect((kho * 3) / 7).toBe(135);
    expect(126 + 135).toBe(261);
    expect(34187 + 26305).toBe(60492);
    expect(73506 - 28375).toBe(45131);
    expect(46125 * 3).toBe(138375);
    expect(3756 / 12).toBe(313);
    expect((120 + 140 + 100) / 3).toBe(120);
    expect(140 - 100).toBe(40);
    expect([3600 / 5, 780, 3600 / 6, 11 * 60].map((s) => s / 60)).toEqual([12, 13, 10, 11]);
    expect(((100 * 2) / 5 / 8) * 3).toBe(15);
  });
});
