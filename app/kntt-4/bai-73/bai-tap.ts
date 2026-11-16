import type { ChoiceQuestion, ExerciseGroup, FillQuestion, Question, WordQuestion } from "@/components/exercises/types";
import type { HinhPhanSoProps } from "@/components/math/phan-so";
import { BieuDoCot } from "@/components/math/bieu-do-cot";
import { createElement } from "react";
import { CacHinhTo, ChuNhatThoi } from "./_illustrations/hinh";

/** Phân số [tử số, mẫu số]. */
export type F = [number, number];
export const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
export const lowest = ([t, m]: F): F => [t / gcd(t, m), m / gcd(t, m)];
const mul = (a: F, b: F): F => lowest([a[0] * b[0], a[1] * b[1]]);
const div = (a: F, b: F): F => mul(a, [b[1], b[0]]);
const add = (a: F, b: F): F => lowest([a[0] * b[1] + b[0] * a[1], a[1] * b[1]]);
const sub = (a: F, b: F): F => lowest([a[0] * b[1] - b[0] * a[1], a[1] * b[1]]);
const text = ([t, m]: F) => (m === 1 ? `${t}` : `${t}/${m}`);
const fr = ([t, m]: F) => `${t}/${m}`;
const NB = " ";
export const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const nb = (answer: number) => ({ answer });
const ans = (f: F, head = "", tail = ""): FillQuestion["parts"] => (f[1] === 1 ? [head, nb(f[0]), tail] : [head, nb(f[0]), "/", nb(f[1]), tail]);

function fill(id: string, prompt: string, parts: FillQuestion["parts"], hint: string, explanation: string, illustration?: FillQuestion["illustration"]): FillQuestion {
  return { id, kind: "dien-so", prompt, parts, hint, explanation, illustration };
}
function choice(id: string, prompt: string, options: string[], answerIndex: number, hint: string, explanation: string, illustration?: ChoiceQuestion["illustration"]): ChoiceQuestion {
  return { id, kind: "trac-nghiem", prompt, options, answerIndex, hint, explanation, illustration };
}
function words(id: string, prompt: string, lines: WordQuestion["lines"], hint: string, explanation: string, illustration?: WordQuestion["illustration"]): WordQuestion {
  return { id, kind: "loi-van", prompt, lines, hint, explanation, illustration };
}

// ---------- Số tự nhiên ----------
/** Đọc số tự nhiên đến lớp triệu như SGK (linh, mốt, lăm). */
export function docSoLon(n: number): string {
  const ones = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  const group = (g: number, full: boolean) => {
    const h = Math.floor(g / 100);
    const t = Math.floor(g / 10) % 10;
    const u = g % 10;
    const out: string[] = [];
    if (h > 0 || full) out.push(`${ones[h]} trăm`);
    if (t > 1) out.push(`${ones[t]} mươi`);
    else if (t === 1) out.push("mười");
    else if (u > 0 && (h > 0 || full)) out.push("linh");
    if (u > 0) out.push(t > 1 && u === 1 ? "mốt" : u === 5 && t > 0 ? "lăm" : ones[u]);
    return out.join(" ");
  };
  const gs = [Math.floor(n / 1e6), Math.floor(n / 1000) % 1000, n % 1000];
  const names = ["triệu", "nghìn", ""];
  const parts: string[] = [];
  gs.forEach((g, i) => {
    if (g === 0) return;
    parts.push(`${group(g, parts.length > 0)} ${names[i]}`.trim());
  });
  return parts.join(" ");
}

export type SoSpec = { trieu?: number; tramNghin?: number; chucNghin?: number; nghin?: number; tram?: number; chuc?: number; donVi?: number };
const places: [keyof SoSpec, number, string][] = [
  ["trieu", 1_000_000, "triệu"],
  ["tramNghin", 100_000, "trăm nghìn"],
  ["chucNghin", 10_000, "chục nghìn"],
  ["nghin", 1000, "nghìn"],
  ["tram", 100, "trăm"],
  ["chuc", 10, "chục"],
  ["donVi", 1, "đơn vị"],
];
export const soValue = (s: SoSpec) => places.reduce((sum, [k, w]) => sum + (s[k] ?? 0) * w, 0);
const mota = (s: SoSpec) => {
  const items = places.filter(([k]) => (s[k] ?? 0) > 0).map(([k, , name]) => `${s[k]} ${name}`);
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} và ${items[items.length - 1]}` : items[0];
};
export const vietSoSpecs: SoSpec[] = [
  { chucNghin: 6, nghin: 4, tram: 3, chuc: 7, donVi: 1 },
  { chucNghin: 9, tram: 2, chuc: 6, donVi: 5 },
  { trieu: 4, tramNghin: 1, chucNghin: 5, nghin: 8, tram: 7, donVi: 2 },
];
/** Đọc số: số cần đọc, vị trí đáp án, ba số gây nhầm. */
export const docSoSpecs = [
  { n: 90265, answerIndex: 1, wrong: [92065, 9265, 90625] },
  { n: 4158702, answerIndex: 2, wrong: [4158072, 4158720, 4185702] },
];
export const datTinhSpec = { cong: [57483, 26958], tru: [81604, 27359] } as const;
export const nhanChiaSpecs: { op: "×" | ":"; a: number; b: number }[] = [
  { op: "×", a: 52138, b: 4 },
  { op: "×", a: 417, b: 23 },
  { op: ":", a: 86472, b: 8 },
  { op: ":", a: 4872, b: 14 },
];
export const sapXep = { tang: [5207, 5027, 5720, 5072], giam: [6318, 6183, 6381, 6138] };
export const trungBinh = [56, 41, 62];
export const tongHieu = { tong: 36, hieu: 6 };

// ---------- Phân số ----------
export const hinhTo: { target: F; hinh: HinhPhanSoProps[]; answerIndex: number } = {
  target: [3, 4],
  hinh: [
    { kieu: "bang", mau: 5, to: 3 },
    { kieu: "bang", mau: 8, cot: 4, to: 3 },
    { kieu: "tron", mau: 4, to: 3 },
    { kieu: "bang", mau: 6, cot: 3, to: 4 },
  ],
  answerIndex: 2,
};
export const rutGonSpecs: F[] = [[14, 35], [32, 40], [27, 63], [45, 60]];
export const phepTinhPs: { op: "+" | "−" | "×" | ":"; a: F; b: F }[] = [
  { op: "+", a: [2, 7], b: [5, 14] },
  { op: "−", a: [9, 10], b: [11, 30] },
  { op: "×", a: [15, 28], b: [4, 9] },
  { op: ":", a: [21, 50], b: [7, 10] },
];
/** Kho muối: số tấn, tạ; hai đợt chuyển. */
export const khoMuoi = { tan: 28, ta: 5, dot1: [2, 5] as F, dot2: [1, 3] as F };
export const thungDau = { lit: 90, lay: [2, 3] as F, can: 5, hoi: 4 };

// ---------- Hình học, đo lường ----------
/** Bốn ô tô: thời gian đổi ra giây. */
export const otoSpecs = [
  { ten: "đỏ", giay: 3600 / 4 },
  { ten: "xanh", giay: 960 },
  { ten: "đen", giay: 3600 / 5 },
  { ten: "trắng", giay: 14 * 60 },
];
export const manhDat = { rong: 12, lan: 3 };
export const hinhHocSpecs = [
  { id: "hh-1", prompt: "Hình chữ nhật EFGH. Cạnh nào vuông góc với cạnh EF?", options: ["FG", "GH", "KL", "LM"], answerIndex: 0 },
  { id: "hh-2", prompt: "Cạnh nào song song với cạnh EF của hình chữ nhật EFGH?", options: ["FG", "GH", "KL", "NK"], answerIndex: 1 },
  { id: "hh-3", prompt: "Hình thoi KLMN. Cặp cạnh nào sau đây song song?", options: ["KL và LM", "KN và LM", "KL và KN", "LM và MN"], answerIndex: 1 },
  { id: "hh-4", prompt: "Hình thoi KLMN có cặp cạnh nào vuông góc không?", options: ["Có, KL vuông góc với LM", "Không có cặp cạnh nào vuông góc", "Có, KL vuông góc với MN"], answerIndex: 1 },
];

// ---------- Thống kê ----------
export const doiDongDien = [
  { label: "Đội Một", value: 160 },
  { label: "Đội Hai", value: 80 },
  { label: "Đội Ba", value: 120 },
];
const bieuDo = (data: { label: string; value: number }[]) =>
  createElement(BieuDoCot, { title: "Số người tham gia đồng diễn trong một hội thao", axisLabel: "Người", step: 20, max: 180, data: data.map((d) => ({ ...d, hideValue: true })) });

// ---------- Câu thử trong Nhắc lại nhanh ----------
export const quickChecks = {
  vietSo: fill("thu-viet-so", "Viết số gồm 5 chục nghìn, 3 nghìn, 4 trăm và 7 đơn vị.", ["Số đó là", nb(53407)], "Hàng nào thiếu thì viết 0. Ở đây thiếu hàng chục.", "5 chục nghìn = 50 000; 3 nghìn = 3 000; 4 trăm = 400; 7 đơn vị = 7. Cộng lại được 53 407 (hàng chục là 0)."),
  tru: fill("thu-tru", "Đặt tính rồi tính.", ["6 000 − 2 745 =", nb(3255)], "Hàng đơn vị 0 không trừ được 5, mượn ở hàng bên trái.", "6 000 − 2 745 = 3 255. Thử lại: 3 255 + 2 745 = 6 000."),
  nhan: fill("thu-nhan", "Đặt tính rồi tính.", ["214 × 12 =", nb(2568)], "Tích riêng thứ nhất: 214 × 2. Tích riêng thứ hai: 214 × 1 chục, viết lùi sang trái một cột.", "214 × 2 = 428. 214 × 10 = 2 140. 428 + 2 140 = 2 568."),
  chia: fill("thu-chia", "Đặt tính rồi tính.", ["936 : 12 =", nb(78)], "Ước lượng: 93 : 12 được khoảng 7.", "93 : 12 = 7 (dư 9), hạ 6 được 96. 96 : 12 = 8. Vậy 936 : 12 = 78. Thử lại: 78 × 12 = 936."),
  trungBinh: fill("thu-trung-binh", "Tìm số trung bình cộng của 12, 15 và 21.", ["(12 + 15 + 21) : 3 =", nb(16)], "Cộng các số rồi chia cho số các số hạng.", "12 + 15 + 21 = 48. 48 : 3 = 16."),
  tongHieu: fill("thu-tong-hieu", "Tổng hai số là 20, hiệu là 4. Tìm số lớn.", ["Số lớn là", nb(12)], "Số lớn = (tổng + hiệu) : 2.", "(20 + 4) : 2 = 12. Số bé là 8. Thử lại: 12 + 8 = 20 và 12 − 8 = 4."),
  rutGon: fill("thu-rut-gon", "Rút gọn phân số. Số ?", ["24/36 =", nb(2), "/", nb(3)], "Chia cả tử số và mẫu số cho 12.", "24 : 12 = 2 và 36 : 12 = 3. Vậy 24/36 = 2/3, đã tối giản."),
  congPs: fill("thu-cong-ps", "Tính.", ans(add([1, 2], [1, 3]), "1/2 + 1/3 ="), "Khác mẫu số thì quy đồng: mẫu số chung là 6.", "1/2 = 3/6 và 1/3 = 2/6. 3/6 + 2/6 = 5/6."),
  nhanPs: fill("thu-nhan-ps", "Tính (rút gọn kết quả).", ans(mul([3, 4], [8, 9]), "3/4 × 8/9 ="), "Tử nhân tử, mẫu nhân mẫu. Rồi rút gọn.", "3/4 × 8/9 = 24/36 = 2/3."),
  chiaPs: fill("thu-chia-ps", "Tính (rút gọn kết quả).", ans(div([2, 5], [4, 15]), "2/5 : 4/15 ="), "Nhân với phân số đảo ngược của số chia.", "2/5 : 4/15 = 2/5 × 15/4 = 30/20 = 3/2."),
  phanSoCua: fill("thu-phan-so-cua", "2/5 của 30 kg gạo là bao nhiêu ki-lô-gam?", ["30 × 2/5 =", nb(12), "kg"], "Tìm phân số của một số: nhân số đó với phân số.", "30 × 2/5 = 60/5 = 12 (kg). Cách khác: 30 : 5 = 6, rồi 6 × 2 = 12."),
  vuongGoc: choice("thu-vuong-goc", "Trong hình chữ nhật EFGH, hai cạnh nào song song với nhau?", ["EF và FG", "EF và GH", "FG và GH"], 1, "Hai cạnh đối diện của hình chữ nhật thì song song. Hai cạnh kề nhau thì vuông góc.", "EF và GH là hai cạnh đối diện, song song. EF và FG kề nhau nên vuông góc.", createElement(ChuNhatThoi)),
  chuVi: fill("thu-chu-vi", "Hình chữ nhật dài 8 cm, rộng 5 cm. Tính chu vi.", ["(8 + 5) × 2 =", nb(26), "cm"], "Chu vi = (dài + rộng) × 2.", "(8 + 5) × 2 = 26 (cm). Diện tích 8 × 5 = 40 (cm²)."),
  gio: fill("thu-gio", "1 giờ = 60 phút. Vậy 1/4 giờ là bao nhiêu phút?", ["1/4 giờ =", nb(15), "phút"], "Tìm 1/4 của 60 phút.", "60 : 4 = 15 (phút)."),
  tan: fill("thu-tan", "Đổi 3 tấn 2 tạ ra tạ. Số ?", ["3 tấn 2 tạ =", nb(32), "tạ"], "1 tấn = 10 tạ.", "3 tấn = 30 tạ. 30 + 2 = 32 (tạ)."),
  bieuDo: fill("thu-bieu-do", "Nhìn biểu đồ: đội có nhiều người nhất hơn đội ít người nhất bao nhiêu người?", ["Hơn kém nhau", nb(80), "người"], "Đọc số ở đỉnh cột cao nhất và cột thấp nhất, rồi trừ.", "Đội Một 160 người, đội Hai 80 người. 160 − 80 = 80 (người).", bieuDo(doiDongDien)),
};

// ---------- Nhóm bài tập ----------
const vietSoGroup: Question[] = vietSoSpecs.map((s, i) =>
  fill(`viet-so-${i + 1}`, `Viết số gồm ${mota(s)}.`, ["Số đó là", nb(soValue(s))], "Hàng nào không có thì viết 0.", `${places.filter(([k]) => (s[k] ?? 0) > 0).map(([k, w]) => `${s[k]} × ${fmt(w)}`).join(" + ")} = ${fmt(soValue(s))}.`),
);
const docSoGroup: Question[] = docSoSpecs.map(({ n, answerIndex, wrong }, i) => {
  const options = wrong.map(docSoLon);
  options.splice(answerIndex, 0, docSoLon(n));
  return choice(`doc-so-${i + 1}`, `Số ${fmt(n)} đọc là:`, options, answerIndex, "Đọc từ lớp cao nhất sang lớp thấp: lớp triệu, lớp nghìn, lớp đơn vị. Hàng chục bằng 0 thì đọc linh.", `${fmt(n)} đọc là ${docSoLon(n)}.`);
});
const [ca, cb] = datTinhSpec.cong;
const [ta, tb] = datTinhSpec.tru;
const phepTinhGroup: Question[] = [
  { id: "dt-cong", kind: "dat-tinh", a: ca, b: cb, hint: "Cộng từ phải sang trái, đủ 10 thì nhớ 1 sang hàng bên trái.", explanation: `${fmt(ca)} + ${fmt(cb)} = ${fmt(ca + cb)}.` },
  { id: "dt-tru", kind: "dat-tinh", op: "-", a: ta, b: tb, hint: "Hàng nào không trừ được thì mượn 1 ở hàng bên trái. Thử lại: hiệu cộng số trừ.", explanation: `${fmt(ta)} − ${fmt(tb)} = ${fmt(ta - tb)}. Thử lại: ${fmt(ta - tb)} + ${fmt(tb)} = ${fmt(ta)}.` },
  ...nhanChiaSpecs.map(({ op, a, b }, i) => {
    const r = op === "×" ? a * b : a / b;
    const hint =
      op === "×"
        ? b < 10
          ? "Nhân từng hàng từ phải sang trái, nhớ sang hàng bên trái."
          : "Hai tích riêng: tích riêng thứ hai lùi sang trái một cột. Rồi cộng."
        : b < 10
          ? "Chia từ hàng cao nhất sang thấp. Hàng nào chia không được thì viết 0 ở thương rồi hạ chữ số tiếp."
          : "Ước lượng thương bằng cách lấy chữ số đầu chia chữ số đầu. Thử lại bằng phép nhân.";
    return fill(`nc-${i + 1}`, "Đặt tính rồi tính.", [`${fmt(a)} ${op} ${b} =`, nb(r)], hint, `${fmt(a)} ${op} ${b} = ${fmt(r)}.${op === ":" ? ` Thử lại: ${fmt(r)} × ${b} = ${fmt(a)}.` : ""}`);
  }),
];

const tang = [...sapXep.tang].sort((x, y) => x - y);
const giam = [...sapXep.giam].sort((x, y) => y - x);
const blanksSep = (xs: number[]) => xs.flatMap((v, i) => (i === 0 ? [nb(v)] : [";", nb(v)]));
const tongTB = trungBinh.reduce((a, b) => a + b, 0);
const soSanhGroup: Question[] = [
  fill("sx-tang", `Sắp xếp các số ${sapXep.tang.map(fmt).join("; ")} theo thứ tự từ bé đến lớn.`, blanksSep(tang), "So sánh từ hàng cao nhất: cùng chữ số thì so sang hàng bên phải.", `Cả bốn số cùng có 5 nghìn. So hàng trăm: 0 < 2 < 7. Hai số cùng 0 trăm là 5 027 và 5 072, so hàng chục: 2 < 7. Thứ tự: ${tang.map(fmt).join(" < ")}.`),
  fill("sx-giam", `Sắp xếp các số ${sapXep.giam.map(fmt).join("; ")} theo thứ tự từ lớn đến bé.`, blanksSep(giam), "So sánh từ hàng cao nhất. Từ lớn đến bé thì số lớn nhất viết trước.", `Thứ tự: ${giam.map(fmt).join(" > ")}.`),
  fill("tb", `Ba ngày, mỗi ngày cửa hàng bán được ${trungBinh.join(" m, ")} m vải. Trung bình mỗi ngày bán được bao nhiêu mét vải?`, [`(${trungBinh.join(" + ")}) : 3 =`, nb(tongTB / 3), "m"], "Trung bình cộng = tổng : số ngày.", `${trungBinh.join(" + ")} = ${tongTB}. ${tongTB} : 3 = ${tongTB / 3} (m).`),
  (() => {
    const nam = (tongHieu.tong + tongHieu.hieu) / 2;
    const nu = tongHieu.tong - nam;
    return words("tong-hieu", `Đội văn nghệ có ${tongHieu.tong} bạn. Số bạn nam hơn số bạn nữ là ${tongHieu.hieu} bạn. Hỏi có bao nhiêu bạn nam, bao nhiêu bạn nữ?`, [[`Bạn nam: (${tongHieu.tong} + ${tongHieu.hieu}) : 2 =`, nb(nam), "bạn"], [`Bạn nữ: ${tongHieu.tong} − ${nam} =`, nb(nu), "bạn"]], "Số lớn = (tổng + hiệu) : 2. Số bé = tổng − số lớn.", `Số bạn nam: (${tongHieu.tong} + ${tongHieu.hieu}) : 2 = ${nam}. Số bạn nữ: ${tongHieu.tong} − ${nam} = ${nu}. Thử lại: ${nam} − ${nu} = ${tongHieu.hieu}.`);
  })(),
];

const khoSo = khoMuoi.tan * 10 + khoMuoi.ta;
const phanSoGroup: Question[] = [
  choice("hinh-to", `Đã tô màu ${fr(hinhTo.target)} hình nào?`, hinhTo.hinh.map((_, i) => `Hình ${String.fromCharCode(65 + i)}`), hinhTo.answerIndex, "Mẫu số là tổng số phần bằng nhau của cả hình, tử số là số phần đã tô.", "Hình C chia 4 phần bằng nhau, tô 3 phần, được 3/4. Hình A được 3/5, hình B được 3/8, hình D được 4/6.", createElement(CacHinhTo, { hinh: hinhTo.hinh })),
  ...rutGonSpecs.map((f, i) => {
    const r = lowest(f);
    return fill(`rg-${i + 1}`, "Rút gọn phân số. Số ?", [`${fr(f)} =`, nb(r[0]), "/", nb(r[1])], "Tìm số lớn nhất chia hết cả tử số và mẫu số.", `${f[0]} : ${gcd(f[0], f[1])} = ${r[0]} và ${f[1]} : ${gcd(f[0], f[1])} = ${r[1]}. Vậy ${fr(f)} = ${fr(r)}.`);
  }),
  ...phepTinhPs.map(({ op, a, b }, i) => {
    const r = op === "+" ? add(a, b) : op === "−" ? sub(a, b) : op === "×" ? mul(a, b) : div(a, b);
    const m = (a[1] * b[1]) / gcd(a[1], b[1]);
    const cong = op === "+" || op === "−";
    return fill(
      `ps-${i + 1}`,
      "Tính (rút gọn kết quả).",
      ans(r, `${fr(a)} ${op} ${fr(b)} =`),
      cong ? "Khác mẫu số thì quy đồng trước, rồi cộng hoặc trừ hai tử số." : op === "×" ? "Tử nhân tử, mẫu nhân mẫu, rồi rút gọn." : "Nhân với phân số đảo ngược của số chia.",
      cong ? `Mẫu số chung ${m}: ${(a[0] * m) / a[1]}/${m} ${op} ${(b[0] * m) / b[1]}/${m} = ${text(r)}.` : op === "×" ? `${fr(a)} × ${fr(b)} = ${a[0] * b[0]}/${a[1] * b[1]} = ${text(r)}.` : `${fr(a)} : ${fr(b)} = ${fr(a)} × ${b[1]}/${b[0]} = ${text(r)}.`,
    );
  }),
  (() => {
    const d1 = mul([khoSo, 1], khoMuoi.dot1);
    const d2 = mul([khoSo, 1], khoMuoi.dot2);
    const tong = d1[0] + d2[0];
    return words("muoi", `Một kho có ${khoMuoi.tan} tấn ${khoMuoi.ta} tạ muối. Đợt một chuyển đi ${fr(khoMuoi.dot1)} số muối trong kho, đợt hai chuyển đi ${fr(khoMuoi.dot2)} số muối trong kho. Hỏi cả hai đợt chuyển đi bao nhiêu tạ muối?`, [[`${khoMuoi.tan} tấn ${khoMuoi.ta} tạ =`, nb(khoSo), "tạ"], [`Đợt một: ${khoSo} × ${fr(khoMuoi.dot1)} =`, nb(d1[0]), "tạ"], [`Đợt hai: ${khoSo} × ${fr(khoMuoi.dot2)} =`, nb(d2[0]), "tạ"], ["Cả hai đợt:", nb(tong), "tạ"]], "Đổi ra tạ trước (1 tấn = 10 tạ). Rồi tìm phân số của số muối trong kho.", `${khoMuoi.tan} tấn ${khoMuoi.ta} tạ = ${khoSo} tạ. Đợt một ${khoSo} × ${fr(khoMuoi.dot1)} = ${d1[0]} tạ, đợt hai ${khoSo} × ${fr(khoMuoi.dot2)} = ${d2[0]} tạ. ${d1[0]} + ${d2[0]} = ${tong} tạ (${Math.floor(tong / 10)} tấn ${tong % 10} tạ).`);
  })(),
  (() => {
    const lay = mul([thungDau.lit, 1], thungDau.lay);
    const moiCan = div(lay, [thungDau.can, 1]);
    const kq = mul(moiCan, [thungDau.hoi, 1]);
    return words("dau", `Trong thùng có ${thungDau.lit} l dầu. Người ta lấy ${fr(thungDau.lay)} số lít dầu trong thùng rót đều ra ${thungDau.can} can. Hỏi ${thungDau.hoi} can như vậy có bao nhiêu lít dầu?`, [[`Số dầu lấy ra: ${thungDau.lit} × ${fr(thungDau.lay)} =`, nb(lay[0]), "l"], [`Mỗi can: ${lay[0]} : ${thungDau.can} =`, nb(moiCan[0]), "l"], [`${thungDau.hoi} can: ${moiCan[0]} × ${thungDau.hoi} =`, nb(kq[0]), "l"]], "Tìm số lít dầu lấy ra, chia đều cho các can, rồi nhân với số can cần tìm.", `${thungDau.lit} × ${fr(thungDau.lay)} = ${lay[0]} l. ${lay[0]} : ${thungDau.can} = ${moiCan[0]} l mỗi can. ${moiCan[0]} × ${thungDau.hoi} = ${kq[0]} l.`);
  })(),
];

const dai = manhDat.rong * manhDat.lan;
const giaiHinh: Record<string, string> = {
  "hh-1": "EF và FG kề nhau, tạo góc vuông ở đỉnh F nên vuông góc. GH song song với EF. Các cạnh KL, LM của hình thoi không vuông góc với EF.",
  "hh-2": "GH và EF là hai cạnh đối diện của hình chữ nhật nên song song. FG vuông góc với EF.",
  "hh-3": "Hình thoi có hai cặp cạnh đối diện song song: KL song song MN, KN song song LM. Hai cạnh kề nhau thì không song song.",
  "hh-4": "Các góc của hình thoi KLMN không phải góc vuông, nên hình thoi này không có cặp cạnh vuông góc. Hình chữ nhật mới có bốn góc vuông.",
};
const hinhHocGroup: Question[] = [
  words("manh-dat", `Một mảnh đất hình chữ nhật có chiều rộng ${manhDat.rong} m, chiều dài gấp ${manhDat.lan} lần chiều rộng. Tính chu vi và diện tích mảnh đất.`, [[`Chiều dài: ${manhDat.rong} × ${manhDat.lan} =`, nb(dai), "m"], [`Chu vi: (${dai} + ${manhDat.rong}) × 2 =`, nb((dai + manhDat.rong) * 2), "m"], [`Diện tích: ${dai} × ${manhDat.rong} =`, nb(dai * manhDat.rong), "m²"]], "Chu vi = (dài + rộng) × 2. Diện tích = dài × rộng.", `Chiều dài ${dai} m. Chu vi (${dai} + ${manhDat.rong}) × 2 = ${(dai + manhDat.rong) * 2} m. Diện tích ${dai} × ${manhDat.rong} = ${dai * manhDat.rong} m².`),
  choice("oto", "Cùng đi một quãng đường, ô tô đỏ đi hết 1/4 giờ, ô tô xanh đi hết 960 giây, ô tô đen đi hết 1/5 giờ, ô tô trắng đi hết 14 phút. Ô tô nào đi hết nhiều thời gian nhất?", otoSpecs.map((o) => `Ô tô màu ${o.ten}`), otoSpecs.reduce((best, o, i, all) => (o.giay > all[best].giay ? i : best), 0), "Đổi về cùng một đơn vị rồi so sánh. 1 giờ = 60 phút, 1 phút = 60 giây.", "1/4 giờ = 15 phút; 960 giây = 16 phút; 1/5 giờ = 12 phút; 14 phút. Nhiều nhất là 16 phút, ô tô màu xanh."),
  ...hinhHocSpecs.map((s) =>
    choice(s.id, s.prompt, s.options, s.answerIndex, s.id === "hh-4" ? "Cạnh vuông góc tạo thành góc vuông. Nhìn góc ở các đỉnh của hình thoi." : "Cạnh đối diện của hình chữ nhật và hình thoi thì song song. Hai cạnh kề của hình chữ nhật thì vuông góc.", giaiHinh[s.id], createElement(ChuNhatThoi)),
  ),
];

const thongKeGroup: Question[] = (() => {
  const values = doiDongDien.map((d) => d.value);
  const tong = values.reduce((s, v) => s + v, 0);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const ill = bieuDo(doiDongDien);
  return [
    fill("bd-1", "Mỗi đội có bao nhiêu người tham gia đồng diễn? Đọc theo vạch của biểu đồ.", doiDongDien.flatMap((d, i) => [`${d.label}:`, nb(d.value), i < doiDongDien.length - 1 ? "người;" : "người"]), "Nhìn đỉnh cột, dóng ngang sang trục đứng để đọc số.", `${doiDongDien.map((d) => `${d.label} ${d.value} người`).join(", ")}.`, ill),
    fill("bd-2", "Trung bình mỗi đội có bao nhiêu người tham gia đồng diễn?", [`(${values.join(" + ")}) : 3 =`, nb(tong / 3), "người"], "Trung bình cộng = tổng số người : số đội.", `${values.join(" + ")} = ${tong}. ${tong} : 3 = ${tong / 3} (người).`, ill),
    choice("bd-3", "Đội nào có số người tham gia nhiều nhất?", doiDongDien.map((d) => d.label), values.indexOf(max), "Cột cao nhất là đội có nhiều người nhất.", `Cột cao nhất ứng với ${doiDongDien[values.indexOf(max)].label}, ${max} người.`, ill),
    fill("bd-4", "Đội có ít người nhất và đội có nhiều người nhất hơn kém nhau bao nhiêu người?", ["Hơn kém nhau", nb(max - min), "người"], "Lấy số người của đội nhiều nhất trừ số người của đội ít nhất.", `${max} − ${min} = ${max - min} (người).`, ill),
  ];
})();

const suyNghi: Question[] = [
  choice("sn-1", "Vượt SGK, tìm lỗi sai. An tính trung bình cộng của 12, 18 và 30: (12 + 18 + 30) : 2 = 30. An sai ở đâu?", ["Có ba số nên phải chia cho 3, không phải chia cho 2", "An tính đúng", "Phải nhân tổng với 3"], 0, "Trung bình cộng của ba số có thể lớn hơn cả ba số không?", "Trung bình cộng nằm giữa số bé nhất và số lớn nhất. 30 không bé hơn số lớn nhất nên sai. Đúng là (12 + 18 + 30) : 3 = 60 : 3 = 20."),
  choice("sn-2", "Vượt SGK, ước lượng. Không đặt tính, 4 872 : 14 gần với số nào nhất?", ["30", "300", "3 000"], 1, "Làm tròn: 4 872 gần 5 000, 14 gần 10 hoặc 15. Thử 5 000 : 15.", "Ước lượng 4 800 : 16 = 300. Đáp án gần nhất là 300. Đặt tính đúng được 348."),
  choice("sn-3", "Vượt SGK, tìm lỗi sai. Nam nói 1/5 giờ bằng 5 phút. Nam sai ở đâu?", ["1 giờ = 60 phút nên 1/5 giờ = 60 : 5 = 12 phút", "Nam nói đúng", "1/5 giờ = 50 phút"], 0, "1/5 giờ là một phần năm của 60 phút.", "Nam lấy mẫu số 5 làm số phút. 1/5 giờ phải là 1/5 của 60 phút: 60 : 5 = 12 phút."),
  choice("sn-4", "Vượt SGK, kiểm tra lại. Có 30 bạn, nam hơn nữ 4 bạn. Hà nghĩ: nam = 30 : 2 + 4 = 19, nữ = 15. Hà sai ở đâu?", ["19 + 15 = 34, không bằng 30. Đúng là (30 + 4) : 2 = 17 nam và 13 nữ", "Hà tính đúng", "Nam là 30 − 4 = 26"], 0, "Cộng số nam và số nữ của Hà xem có bằng 30 không.", "19 + 15 = 34 khác 30, nên sai. Số nam = (tổng + hiệu) : 2 = (30 + 4) : 2 = 17. Nữ = 13. Thử lại: 17 + 13 = 30 và 17 − 13 = 4."),
];

export const exerciseGroups: ExerciseGroup[] = [
  { id: "doc-viet-so", title: "Đọc, viết số (Bài 10-12)", questions: [...vietSoGroup, ...docSoGroup] },
  { id: "phep-tinh", title: "Bốn phép tính số tự nhiên (Bài 22, 23, 38-44)", questions: phepTinhGroup },
  { id: "so-sanh-tb", title: "So sánh, trung bình cộng, tổng và hiệu (Bài 14, 25, 46)", questions: soSanhGroup },
  { id: "phan-so", title: "Phân số (Bài 53-66)", questions: phanSoGroup },
  { id: "hinh-hoc", title: "Hình học và đo lường (Bài 17-19, 27-32)", questions: hinhHocGroup },
  { id: "thong-ke", title: "Biểu đồ cột (Bài 49-52)", questions: thongKeGroup },
  { id: "suy-nghi-them", title: "Suy nghĩ thêm", questions: suyNghi },
];
