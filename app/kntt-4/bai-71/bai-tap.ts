import type { ChoiceQuestion, ExerciseGroup, FillQuestion, Question, WordQuestion } from "@/components/exercises/types";
import { conversionHint, explainConversion, formatNumber, type AreaUnit } from "@/lib/area-units";
import { explainMass, massHint, type MassUnit } from "@/lib/mass-units";
import { explainTime, timeHint, type TimeUnit } from "@/lib/time-units";
import { createElement } from "react";
import { BacThang, HinhBinhHanhMN, HinhThoiABCD, TamGiacABM } from "./_illustrations/hinh";

const n = formatNumber;
const nb = (answer: number) => ({ answer });
const AREA_UNITS: string[] = ["m²", "dm²", "cm²", "mm²"];
const MASS_UNITS: string[] = ["kg", "yến", "tạ", "tấn"];

/** Câu đổi đơn vị. Thư viện đơn vị được chọn theo đơn vị đích; test tính lại đáp án bằng chính thư viện đó. */
function conv(id: string, source: string, to: AreaUnit | MassUnit | TimeUnit, answer: number): FillQuestion {
  const [hint, explanation] = AREA_UNITS.includes(to)
    ? [conversionHint(source, to as AreaUnit), explainConversion(source, to as AreaUnit)]
    : MASS_UNITS.includes(to)
      ? [massHint(source, to as MassUnit), explainMass(source, to as MassUnit)]
      : [timeHint(source, to as TimeUnit), explainTime(source, to as TimeUnit)];
  return { id, kind: "dien-so", parts: [`${source} =`, nb(answer), to], conversion: { source, to }, hint, explanation };
}
function fill(id: string, prompt: string, parts: FillQuestion["parts"], hint: string, explanation: string, illustration?: FillQuestion["illustration"]): FillQuestion {
  return { id, kind: "dien-so", prompt, parts, hint, explanation, illustration };
}
function choice(id: string, prompt: string, options: string[], answerIndex: number, hint: string, explanation: string, illustration?: ChoiceQuestion["illustration"]): ChoiceQuestion {
  return { id, kind: "trac-nghiem", prompt, options, answerIndex, hint, explanation, illustration };
}
function words(id: string, prompt: string, lines: WordQuestion["lines"], hint: string, explanation: string): WordQuestion {
  return { id, kind: "loi-van", prompt, lines, hint, explanation };
}

/** Số liệu bài toán lời văn (đổi so với SGK). Test tính lại đáp án từ các số này. */
export const gao = { tongKg: 1260, tu: 4, mau: 9 }; // 1 tấn 260 kg gạo tẻ, gạo nếp bằng 4/9 số gạo tẻ
export const tuoi = { nam: 2026, tuoiCon: 9, kem: 31 };
export const gach = { dai: 8, rong: 6, canhCm: 40 };
/** Hình thoi thứ hai (suy nghĩ thêm): góc M = 80°. */
export const thoiM = 80;

const loaiGoc = {
  nhon: "Góc nhọn bé hơn 90°.",
  vuong: "Góc vuông bằng 90°.",
  tu: "Góc tù lớn hơn 90° và bé hơn 180°.",
};

/** Câu thử trong phần Nhắc lại nhanh, cũng là kiểm tra đầu vào. Không tính vào tiến độ. */
export const quickChecks = {
  goc: choice("thu-goc", "Góc 120° là góc gì?", ["Góc nhọn", "Góc vuông", "Góc tù", "Góc bẹt"], 2, "So với 90° và 180°.", `120° lớn hơn 90° và bé hơn 180°. ${loaiGoc.tu}`),
  binhHanh: choice("thu-binh-hanh", "Hình bình hành ABCD luôn có điều nào sau đây?", ["Các cạnh đối diện song song và bằng nhau", "Bốn cạnh bằng nhau", "Bốn góc vuông"], 0, "Nhớ lại hai cặp cạnh đối diện.", "Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau. Bốn cạnh bằng nhau là hình thoi, không phải hình bình hành nào cũng vậy."),
  thoi: fill("thu-thoi", "Hình thoi có cạnh dài 9 cm. Chu vi của hình thoi là bao nhiêu?", ["Chu vi:", nb(36), "cm"], "Hình thoi có bốn cạnh bằng nhau.", "Hình thoi có bốn cạnh bằng nhau, nên chu vi là 9 × 4 = 36 cm."),
  mass: conv("thu-khoi-luong", "4 tạ 30 kg", "kg", 430),
  area: conv("thu-dien-tich", "6 m²", "dm²", 600),
  time: conv("thu-thoi-gian", "3 phút 5 giây", "giây", 185),
  phanSo: fill("thu-phan-so", "Tìm 1/4 của 1 giờ. Số ?", ["1/4 giờ =", nb(15), "phút"], "Đổi 1 giờ ra phút trước (1 giờ = 60 phút), rồi lấy 1/4 của 60.", "1 giờ = 60 phút. 60 : 4 = 15, nên 1/4 giờ = 15 phút."),
  theKi: fill("thu-the-ki", "Năm 1905 thuộc thế kỉ nào? Số ?", ["Thế kỉ", nb(20)], "Thế kỉ 20 gồm các năm từ 1901 đến 2000.", "1905 nằm giữa 1901 và 2000 nên thuộc thế kỉ 20 (thế kỉ XX)."),
};

const hinhHoc: Question[] = [
  fill("goc-1", "Hình có đỉnh A, B, C và điểm M trên cạnh AC (góc ABC vuông). Không tính góc bẹt. Hình có bao nhiêu góc nhọn, góc tù, góc vuông? Số ?", ["Góc nhọn:", nb(5), "; góc tù:", nb(1), "; góc vuông:", nb(1)], "Các góc: góc ở đỉnh A, góc ở đỉnh C, góc ABM, góc MBC, góc AMB, góc BMC, góc ABC. Hai góc ở đỉnh M có tổng bằng góc bẹt.", "Góc vuông: ABC. Góc nhọn: ở đỉnh A, ở đỉnh C, ABM, MBC và AMB (5 góc). Góc tù: BMC. Góc AMB và BMC kề bù nên một góc nhọn, một góc tù.", createElement(TamGiacABM)),
  choice("goc-2", "Góc đỉnh M, cạnh MB và MC là góc gì?", ["Góc nhọn", "Góc vuông", "Góc tù", "Góc bẹt"], 2, "Góc AMB là góc nhọn. Hai góc AMB và BMC ghép lại thành góc bẹt.", "Hai góc AMB và BMC ghép thành góc bẹt (180°). Góc AMB nhọn nên góc BMC lớn hơn 90°, là góc tù.", createElement(TamGiacABM)),
  fill("thoi-1", "Dùng thước đo góc, Lan đo các góc của hình thoi ABCD và ghi lại trên hình. Hình thoi có bao nhiêu góc nhọn, bao nhiêu góc tù? Số ?", ["Góc nhọn:", nb(2), "; góc tù:", nb(2)], "So từng số đo với 90°.", "70° bé hơn 90° nên là góc nhọn (đỉnh A và C). 110° lớn hơn 90° và bé hơn 180° nên là góc tù (đỉnh B và D).", createElement(HinhThoiABCD)),
  fill("thoi-2", "Hình thoi ABCD có cạnh AB dài 6 cm. Chu vi của hình thoi là bao nhiêu? Số ?", ["Chu vi:", nb(24), "cm"], "Hình thoi có bốn cạnh bằng nhau.", "AB = BC = CD = DA = 6 cm. Chu vi: 6 × 4 = 24 cm."),
  choice("bh-1", "Hình bên có bao nhiêu hình bình hành?", ["2", "3", "4", "5"], 1, "Tìm các hình có hai cặp cạnh đối diện song song: ABCD, rồi các hình nhỏ bị đoạn MN chia ra.", "Có 3 hình bình hành: ABCD, AMND và MBCN. Đoạn MN song song với AD và BC nên chia ABCD thành hai hình bình hành.", createElement(HinhBinhHanhMN)),
  choice("bh-2", "Cạnh AD song song và bằng những cạnh nào?", ["MN và BC", "AB và DC", "MB và NC", "AM và DN"], 0, "Trong hình bình hành, cạnh AD có cạnh đối diện BC. Đoạn MN cũng song song với AD.", "AD song song và bằng BC (hình bình hành ABCD), AD song song và bằng MN (hình bình hành AMND).", createElement(HinhBinhHanhMN)),
  choice("khoi-1", "Số khối lập phương nhỏ dùng để xếp thành hình bên là bao nhiêu?", ["9", "13", "14", "20"], 2, "Đếm từng tầng, từ trên xuống. Đừng quên các khối bị che khuất ở phía sau.", "Tầng trên cùng 1 khối (1 × 1), tầng giữa 4 khối (2 × 2), tầng dưới cùng 9 khối (3 × 3). Tổng: 1 + 4 + 9 = 14 khối. Chọn 9 là chỉ đếm tầng dưới, chọn 13 là bỏ sót một khối.", createElement(BacThang, { levels: 3 })),
];

const khoiLuong: Question[] = [
  conv("kl-1", "5 yến", "kg", 50),
  conv("kl-2", "3 tạ", "yến", 30),
  conv("kl-3", "4 tấn", "kg", 4000),
  conv("kl-4", "6 tấn", "tạ", 60),
  conv("kl-5", "70 kg", "yến", 7),
  conv("kl-6", "300 kg", "tạ", 3),
  conv("kl-7", "9 000 kg", "tấn", 9),
  conv("kl-8", "3 tấn 5 tạ", "tạ", 35),
  conv("kl-9", "2 tạ 8 kg", "kg", 208),
  conv("kl-10", "4 tấn 200 kg", "kg", 4200),
];

const thoiGian: Question[] = [
  conv("tg-1", "5 giờ", "phút", 300),
  conv("tg-2", "8 phút", "giây", 480),
  conv("tg-3", "4 thế kỉ", "năm", 400),
  conv("tg-4", "2 giờ 35 phút", "phút", 155),
  conv("tg-5", "6 giờ 7 phút", "phút", 367),
  conv("tg-6", "12 phút 40 giây", "giây", 760),
  fill("tg-7", "Đổi ra phút. Số ?", ["1/6 giờ =", nb(10), "phút"], "1 giờ = 60 phút. Lấy 60 chia cho mẫu số 6.", "1 giờ = 60 phút. 60 : 6 = 10, nên 1/6 giờ = 10 phút."),
  fill("tg-8", "Đổi ra giây. Số ?", ["1/3 phút =", nb(20), "giây"], "1 phút = 60 giây. Lấy 60 chia cho mẫu số 3.", "1 phút = 60 giây. 60 : 3 = 20, nên 1/3 phút = 20 giây."),
  fill("tg-9", "Đổi ra năm. Số ?", ["1/5 thế kỉ =", nb(20), "năm"], "1 thế kỉ = 100 năm. Lấy 100 chia cho mẫu số 5.", "1 thế kỉ = 100 năm. 100 : 5 = 20, nên 1/5 thế kỉ = 20 năm."),
];

const dienTich: Question[] = [
  conv("dt-1", "3 m²", "dm²", 300),
  conv("dt-2", "15 cm²", "mm²", 1500),
  conv("dt-3", "9 dm²", "cm²", 900),
  conv("dt-4", "500 cm²", "dm²", 5),
  conv("dt-5", "70 000 cm²", "dm²", 700),
  conv("dt-6", "2 800 mm²", "cm²", 28),
  conv("dt-7", "6 m² 35 dm²", "dm²", 635),
  conv("dt-8", "4 cm² 9 mm²", "mm²", 409),
  conv("dt-9", "5 dm² 25 cm²", "cm²", 525),
];

const loiVan: Question[] = [
  (() => {
    const nep = (gao.tongKg / gao.mau) * gao.tu;
    return words(
      "gao",
      `Một cửa hàng có 1 tấn 260 kg gạo tẻ và số gạo nếp bằng ${gao.tu}/${gao.mau} số gạo tẻ. Hỏi cửa hàng đó có tất cả bao nhiêu ki-lô-gam gạo tẻ và gạo nếp?`,
      [["1 tấn 260 kg =", nb(gao.tongKg), "kg (gạo tẻ)"], [`Gạo nếp: ${n(gao.tongKg)} : ${gao.mau} × ${gao.tu} =`, nb(nep), "kg"], [`Cả hai loại: ${n(gao.tongKg)} + ${n(nep)} =`, nb(gao.tongKg + nep), "kg"]],
      "Đổi 1 tấn 260 kg ra ki-lô-gam trước. Tìm 4/9 của một số: chia cho 9 rồi nhân với 4.",
      `1 tấn = 1 000 kg nên 1 tấn 260 kg = 1 260 kg. Gạo nếp: 1 260 : 9 × 4 = 140 × 4 = 560 kg. Tất cả: 1 260 + 560 = 1 820 kg.`,
    );
  })(),
  (() => {
    const me = tuoi.tuoiCon + tuoi.kem;
    const sinh = tuoi.nam - me;
    return words(
      "tuoi",
      `Năm ${tuoi.nam}, Nam ${tuoi.tuoiCon} tuổi, Nam kém mẹ ${tuoi.kem} tuổi. Hỏi mẹ của Nam sinh năm nào và năm đó thuộc thế kỉ bao nhiêu?`,
      [[`Tuổi mẹ: ${tuoi.tuoiCon} + ${tuoi.kem} =`, nb(me), "tuổi"], [`Mẹ sinh năm: ${tuoi.nam} − ${me} =`, { answer: sinh, year: true }], [`Năm ${sinh} thuộc thế kỉ`, nb(Math.ceil(sinh / 100))]],
      "Nam kém mẹ 31 tuổi nghĩa là mẹ hơn Nam 31 tuổi. Tìm tuổi mẹ, rồi lấy năm nay trừ tuổi mẹ.",
      `Mẹ ${tuoi.tuoiCon} + ${tuoi.kem} = ${me} tuổi. Mẹ sinh năm ${tuoi.nam} − ${me} = ${sinh}. Thế kỉ 20 gồm các năm 1901 đến 2000 nên năm ${sinh} thuộc thế kỉ 20.`,
    );
  })(),
  (() => {
    const phong = gach.dai * 100 * gach.rong * 100;
    const vien = gach.canhCm * gach.canhCm;
    return words(
      "gach",
      `Người ta dùng loại gạch men hình vuông có cạnh ${gach.canhCm} cm để lát nền một phòng học hình chữ nhật có chiều dài ${gach.dai} m, chiều rộng ${gach.rong} m. Hỏi cần bao nhiêu viên gạch men loại đó để vừa đủ lát kín nền phòng học? (Diện tích phần mạch vữa không đáng kể.)`,
      [[`Diện tích phòng: ${gach.dai * 100} × ${gach.rong * 100} =`, nb(phong), "cm²"], [`Diện tích một viên gạch: ${gach.canhCm} × ${gach.canhCm} =`, nb(vien), "cm²"], [`Số viên gạch: ${n(phong)} : ${n(vien)} =`, nb(phong / vien), "viên"]],
      "Đổi chiều dài, chiều rộng ra xăng-ti-mét. Số viên gạch = diện tích phòng : diện tích một viên.",
      `8 m = 800 cm, 6 m = 600 cm. Diện tích phòng: 800 × 600 = 480 000 cm². Một viên: 40 × 40 = 1 600 cm². Cần 480 000 : 1 600 = 300 viên.`,
    );
  })(),
];

const suyNghi: Question[] = [
  choice("sn-1", "Vượt SGK, tìm lỗi sai. Nam đổi 2 giờ 15 phút = 215 phút. Nam sai ở đâu?", ["Nam đổi đúng", "Phải đổi 2 giờ = 120 phút rồi cộng 15 phút, được 135 phút", "Phải lấy 2 × 15 = 30 phút"], 1, "1 giờ bằng bao nhiêu phút? Số 215 có phải là 2 giờ 15 phút không?", "Không viết dính hai số. 2 giờ = 2 × 60 = 120 phút. 120 + 15 = 135 phút. 215 phút là hơn 3 giờ rưỡi, quá nhiều so với 2 giờ 15 phút."),
  choice("sn-2", "Vượt SGK, tìm lỗi sai. Hà đổi 3 m² = 30 dm². Hà sai ở đâu?", ["Hà đổi đúng", "Mỗi bậc đơn vị diện tích gấp 100 lần bậc liền sau nên 3 m² = 300 dm²", "Phải đổi thành 3 000 dm²"], 1, "Đơn vị diện tích nhảy 100, không nhảy 10 như khối lượng.", "1 m² = 100 dm² nên 3 m² = 3 × 100 = 300 dm². Hà nhân với 10 là nhầm với yến, tạ, tấn."),
  words("sn-3", "Vượt SGK. Các khối lập phương xếp thành hình bậc thang theo cách đó, nhưng có 5 tầng: tầng trên 1 × 1, tầng kế 2 × 2, ... tầng dưới cùng 5 × 5. Cần bao nhiêu khối lập phương?", [["1 + 4 + 9 + 16 + 25 =", nb(55)]], "Mỗi tầng là một hình vuông: số khối của tầng là cạnh × cạnh.", "Tầng 1: 1 × 1 = 1; tầng 2: 2 × 2 = 4; tầng 3: 9; tầng 4: 16; tầng 5: 25. Tổng: 1 + 4 + 9 + 16 + 25 = 55 khối."),
  fill("sn-4", "Vượt SGK, bẫy năm tròn. Năm 1900 thuộc thế kỉ nào? Số ?", ["Thế kỉ", nb(19)], "Năm tròn trăm là năm cuối của thế kỉ.", "Thế kỉ 19 gồm các năm từ 1801 đến 1900. Năm 1900 là năm cuối của thế kỉ 19, không phải thế kỉ 20."),
  fill("sn-5", `Vượt SGK. Hình thoi MNPQ có góc M = ${thoiM}°. Hai góc kề nhau của hình thoi (như M và N) có tổng bằng 180°. Góc N bằng bao nhiêu độ? Số ?`, ["Góc N =", nb(180 - thoiM), "°"], "Lấy 180° trừ đi số đo góc M.", `180° − ${thoiM}° = ${180 - thoiM}°. Góc M nhọn thì góc kề M phải là góc tù: ${180 - thoiM}° lớn hơn 90° và bé hơn 180°.`),
];

export const exerciseGroups: ExerciseGroup[] = [
  { id: "hinh-hoc", title: "Hình học: góc, hình thoi, hình bình hành, khối lập phương", questions: hinhHoc },
  { id: "khoi-luong", title: "Khối lượng: yến, tạ, tấn (Bài 17)", unit: "ta", questions: khoiLuong },
  { id: "thoi-gian", title: "Thời gian: giờ, phút, giây, thế kỉ (Bài 19)", unit: "second", questions: thoiGian },
  { id: "dien-tich", title: "Diện tích: m², dm², cm², mm² (Bài 18)", unit: "m2", questions: dienTich },
  { id: "loi-van", title: "Bài toán có lời văn", questions: loiVan },
  { id: "suy-nghi-them", title: "Suy nghĩ thêm", questions: suyNghi },
];
