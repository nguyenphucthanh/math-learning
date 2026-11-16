import type { ChoiceQuestion, FillQuestion, Question, WordQuestion } from "@/components/exercises/types";
import { convertArea } from "@/lib/area-units";
import { angleAt, angleKind, isParallel, isParallelogram, lengthOf, type Point } from "@/lib/hinh";
import { centuryOf, convertTime, type TimeUnit } from "@/lib/time-units";
import { convertMass, type MassUnit } from "@/lib/mass-units";
import { describe, expect, it } from "vitest";
import { binhHanh, cubesOf, soKhoi, thoi, thoiGoc, tamGiac } from "./_illustrations/hinh";
import { exerciseGroups, gach, gao, quickChecks, thoiM, tuoi } from "./bai-tap";

const questions: Question[] = [...Object.values(quickChecks), ...exerciseGroups.flatMap((group) => group.questions)];
const find = <K extends Question["kind"]>(id: string, kind: K) => {
  const question = questions.find((item) => item.id === id);
  if (question?.kind !== kind) throw new Error(`Không tìm thấy ${kind} ${id}`);
  return question as Extract<Question, { kind: K }>;
};
const blanksOf = (parts: FillQuestion["parts"]) => parts.flatMap((part) => (typeof part === "string" ? [] : [part.answer]));
const blanks = (id: string) => blanksOf(find(id, "dien-so").parts);
const lines = (id: string) => find(id, "loi-van").lines.map(blanksOf);
const chosen = (id: string) => {
  const q: ChoiceQuestion = find(id, "trac-nghiem");
  return q.options[q.answerIndex];
};
const MASS = ["kg", "yến", "tạ", "tấn"];
const AREA = ["m²", "dm²", "cm²", "mm²"];
const seg = (a: Point, b: Point): [Point, Point] => [a, b];

describe("dữ liệu bài tập", () => {
  it("không trùng id, có gợi ý và giải thích", () => {
    const ids = questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of questions) {
      expect(q.hint.length, q.id).toBeGreaterThan(5);
      expect(q.explanation.length, q.id).toBeGreaterThan(10);
    }
  });

  it("trắc nghiệm hợp lệ", () => {
    for (const q of questions) {
      if (q.kind !== "trac-nghiem") continue;
      expect(q.options[q.answerIndex], q.id).toBeDefined();
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
    }
  });

  it("câu đổi đơn vị: ô cuối bằng kết quả của thư viện đơn vị", () => {
    const conversions = questions.filter((q): q is FillQuestion => q.kind === "dien-so" && !!q.conversion);
    expect(conversions.length).toBe(3 + 10 + 6 + 9);
    for (const q of conversions) {
      const { source, to } = q.conversion!;
      const last = blanksOf(q.parts).at(-1);
      if (MASS.includes(to)) expect(last, q.id).toBe(convertMass(source, to as MassUnit));
      else if (AREA.includes(to)) expect(last, q.id).toBe(convertArea(source, to as "cm²"));
      else expect(last, q.id).toBe(convertTime(source, to as TimeUnit));
    }
  });
});

describe("hình học", () => {
  it("tam giác ABC: đếm góc nhọn, tù, vuông từ tọa độ", () => {
    const { A, B, C, M } = tamGiac;
    const kinds = [angleKind(angleAt(B, A, C)), angleKind(angleAt(B, C, A)), angleKind(angleAt(A, B, M)), angleKind(angleAt(M, B, C)), angleKind(angleAt(A, M, B)), angleKind(angleAt(B, M, C)), angleKind(angleAt(A, B, C))];
    const count = (k: string) => kinds.filter((x) => x === k).length;
    expect(blanks("goc-1")).toEqual([count("nhọn"), count("tù"), count("vuông")]);
    expect(blanks("goc-1")).toEqual([5, 1, 1]);
    // M thuộc AC: A, M, C thẳng hàng; hai góc ở M kề bù.
    expect(angleAt(A, M, C)).toBeCloseTo(180, 5);
    expect(chosen("goc-2")).toBe(angleKind(angleAt(B, M, C)) === "tù" ? "Góc tù" : "?");
    expect(chosen("thu-goc")).toBe(angleKind(120) === "tù" ? "Góc tù" : "?");
  });

  it("hình thoi: số đo ghi trên hình khớp tọa độ, đếm nhọn và tù", () => {
    thoi.forEach((p, i) => {
      const angle = angleAt(thoi[(i + 3) % 4], p, thoi[(i + 1) % 4]);
      expect(Math.abs(angle - thoiGoc[i]), `đỉnh ${i}`).toBeLessThan(0.5);
    });
    const sides = thoi.map((p, i) => lengthOf([p, thoi[(i + 1) % 4]]));
    expect(Math.max(...sides) - Math.min(...sides)).toBeLessThan(0.5);
    expect(isParallelogram(thoi)).toBe(true);
    const kinds = thoiGoc.map(angleKind);
    expect(blanks("thoi-1")).toEqual([kinds.filter((k) => k === "nhọn").length, kinds.filter((k) => k === "tù").length]);
    expect(blanks("thoi-1")).toEqual([2, 2]);
    expect(blanks("thoi-2")).toEqual([6 * 4]);
    expect(blanks("thu-thoi")).toEqual([9 * 4]);
  });

  it("hình bình hành: 3 hình, AD song song và bằng MN, BC", () => {
    const { A, B, C, D, M, N } = binhHanh;
    const ds = [[A, B, C, D], [A, M, N, D], [M, B, C, N]];
    for (const quad of ds) expect(isParallelogram(quad)).toBe(true);
    expect(isParallelogram([A, B, N, M])).toBe(false);
    expect(chosen("bh-1")).toBe(String(ds.length));
    expect(chosen("bh-2")).toBe("MN và BC");
    for (const other of [seg(M, N), seg(B, C)]) {
      expect(isParallel(seg(A, D), other)).toBe(true);
      expect(lengthOf(other)).toBeCloseTo(lengthOf(seg(A, D)), 9);
    }
    // AM không song song với AD.
    expect(isParallel(seg(A, D), seg(A, M))).toBe(false);
  });

  it("khối lập phương: đếm bằng cách liệt kê từng khối", () => {
    expect(cubesOf(3)).toHaveLength(14);
    expect(chosen("khoi-1")).toBe(String(cubesOf(3).length));
    expect(soKhoi(3)).toBe(14);
    expect(lines("sn-3")).toEqual([[cubesOf(5).length]]);
    expect(lines("sn-3")).toEqual([[55]]);
    // SGK: 4 tầng cho 30 (đáp án C).
    expect(cubesOf(4)).toHaveLength(30);
    // Không có hai khối trùng chỗ.
    const keys = cubesOf(5).map((c) => `${c.x},${c.y},${c.z}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("đo lường và lời văn", () => {
  it("phân số của đơn vị", () => {
    expect(blanks("thu-phan-so")).toEqual([convertTime("1 giờ", "phút") / 4]);
    expect(blanks("tg-7")).toEqual([convertTime("1 giờ", "phút") / 6]);
    expect(blanks("tg-8")).toEqual([convertTime("1 phút", "giây") / 3]);
    expect(blanks("tg-9")).toEqual([convertTime("1 thế kỉ", "năm") / 5]);
  });

  it("thế kỉ", () => {
    expect(blanks("thu-the-ki")).toEqual([centuryOf(1905)]);
    expect(blanks("sn-4")).toEqual([centuryOf(1900)]);
    expect(centuryOf(1900)).toBe(19);
  });

  it("gạo", () => {
    expect(gao.tongKg).toBe(convertMass("1 tấn 260 kg", "kg"));
    expect(gao.tongKg % gao.mau).toBe(0);
    const nep = (gao.tongKg / gao.mau) * gao.tu;
    expect(lines("gao")).toEqual([[1260], [nep], [gao.tongKg + nep]]);
    expect(nep * gao.mau).toBe(gao.tongKg * gao.tu);
    expect(lines("gao")[2]).toEqual([1820]);
  });

  it("tuổi mẹ và thế kỉ", () => {
    const [me, sinh, theKi] = lines("tuoi");
    expect(me).toEqual([tuoi.tuoiCon + tuoi.kem]);
    expect(sinh).toEqual([tuoi.nam - me[0]]);
    expect(theKi).toEqual([centuryOf(sinh[0])]);
    expect(sinh).toEqual([1986]);
    const part = (find("tuoi", "loi-van") as WordQuestion).lines[1][1];
    expect(typeof part !== "string" && part.year).toBe(true);
  });

  it("gạch lát nền: diện tích phòng chia diện tích viên gạch, khớp cách đếm theo hàng", () => {
    const [phong, vien, soVien] = lines("gach");
    const dai = convertArea(`${gach.dai} m²`, "cm²") / 1; // m² → cm² để dùng thư viện: 1 m² = 10 000 cm²
    expect(dai).toBe(gach.dai * 10000);
    expect(phong).toEqual([gach.dai * 100 * gach.rong * 100]);
    expect(phong[0]).toBe(convertArea(`${gach.dai * gach.rong} m²`, "cm²"));
    expect(vien).toEqual([gach.canhCm ** 2]);
    expect(soVien).toEqual([phong[0] / vien[0]]);
    expect((gach.dai * 100) % gach.canhCm).toBe(0);
    expect((gach.rong * 100) % gach.canhCm).toBe(0);
    expect(soVien).toEqual([(gach.dai * 100) / gach.canhCm * ((gach.rong * 100) / gach.canhCm)]);
    expect(soVien).toEqual([300]);
  });

  it("suy nghĩ thêm", () => {
    expect(chosen("sn-1")).toContain("135");
    expect(2 * convertTime("1 giờ", "phút") + 15).toBe(135);
    expect(chosen("sn-2")).toContain("300 dm²");
    expect(convertArea("3 m²", "dm²")).toBe(300);
    expect(blanks("sn-5")).toEqual([180 - thoiM]);
    // Hình thoi 70°: hai góc kề có tổng 180°.
    expect(thoiGoc[0] + thoiGoc[1]).toBe(180);
  });

  it("đáp án SGK tr.112-113 (phụ huynh) tính lại", () => {
    expect([convertMass("3 yến", "kg"), convertMass("5 tạ", "kg"), convertMass("6 tấn", "kg"), convertMass("4 tạ", "yến"), convertMass("2 tấn", "tạ"), convertMass("3 tấn", "yến")]).toEqual([30, 500, 6000, 40, 20, 300]);
    expect([convertMass("40 kg", "yến"), convertMass("200 kg", "tạ"), convertMass("7 000 kg", "tấn"), convertMass("2 tấn 4 tạ", "tạ"), convertMass("4 tạ 5 kg", "kg"), convertMass("5 tấn 300 kg", "kg")]).toEqual([4, 2, 7, 24, 405, 5300]);
    // 1 tấn 540 kg gạo tẻ, gạo nếp bằng 2/7 số gạo tẻ.
    const te = convertMass("1 tấn 540 kg", "kg");
    expect(te).toBe(1540);
    const nep = (te / 7) * 2;
    expect([nep, te + nep]).toEqual([440, 1980]);
    expect([convertTime("4 giờ", "phút"), convertTime("12 phút", "giây"), convertTime("3 thế kỉ", "năm"), convertTime("3 giờ 25 phút", "phút"), convertTime("10 giờ 4 phút", "phút"), convertTime("15 phút 20 giây", "giây")]).toEqual([240, 720, 300, 205, 604, 920]);
    expect([60 / 3, 60 / 5, 100 / 4]).toEqual([20, 12, 25]);
    expect([convertArea("4 m²", "dm²"), convertArea("25 cm²", "mm²"), convertArea("12 dm²", "cm²"), convertArea("200 cm²", "dm²"), convertArea("80 000 cm²", "dm²"), convertArea("3 400 mm²", "cm²"), convertArea("5 m² 52 dm²", "dm²"), convertArea("7 cm² 6 mm²", "mm²"), convertArea("6 dm² 15 cm²", "cm²")]).toEqual([400, 2500, 1200, 2, 800, 34, 552, 706, 615]);
    expect((800 / 50) * (600 / 50)).toBe(192);
    expect((800 * 600) / (50 * 50)).toBe(192);
    expect(10 + 30).toBe(40);
    expect(soKhoi(4)).toBe(30);
    expect([soKhoi(4), 16, 29, 20].indexOf(30)).toBe(0); // 30 có trong các lựa chọn A.16 B.29 C.30 D.20
    expect([16, 29, 30, 20][2]).toBe(30);
  });
});
