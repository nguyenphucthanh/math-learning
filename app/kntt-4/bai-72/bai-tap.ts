import type { ChoiceQuestion, ExerciseGroup, FillQuestion, Question } from "@/components/exercises/types";
import { BieuDoCot, type BieuDoCotProps, type Cot } from "@/components/math/bieu-do-cot";
import { BangKiemDem } from "@/components/math/kiem-dem";
import { createElement } from "react";
import { BangKetQua, type KetQuaHang } from "./_illustrations/bang-ket-qua";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const chart = (props: BieuDoCotProps) => createElement(BieuDoCot, props);
const hideAll = (data: Cot[]): Cot[] => data.map((d) => ({ ...d, hideValue: true }));
const values = (data: Cot[]) => data.map((d) => d.value!);
const ketQuaBang = (rows: KetQuaHang[]) => createElement(BangKetQua, { rows });
const tally = (count: number) => createElement("div", { className: "mx-auto max-w-sm" }, createElement(BangKiemDem, { rows: [{ label: "Số nét", count }] }));

function choice(id: string, prompt: string, options: string[], answerIndex: number, hint: string, explanation: string, illustration?: ChoiceQuestion["illustration"]): ChoiceQuestion {
  return { id, kind: "trac-nghiem", prompt, options, answerIndex, hint, explanation, illustration };
}

function fill(id: string, prompt: string, parts: FillQuestion["parts"], hint: string, explanation: string, illustration?: FillQuestion["illustration"]): FillQuestion {
  return { id, kind: "dien-so", prompt, parts, hint, explanation, illustration };
}

/** Số liệu các câu (đổi so với SGK). Đáp án mọi câu đều tính lại từ đây. */

// Bài 1 SGK: chiều cao 6 bạn, theo thứ tự các tên.
export const tenBan = ["Nam", "Hà", "Lâm", "Mai", "Việt", "Sơn"];
export const chieuCao = [142, 138, 145, 140, 135, 147];
const cao = (ten: string) => chieuCao[tenBan.indexOf(ten)];
const thapHon = (ten: string) => tenBan.filter((t) => cao(t) < cao(ten));
const caoHon = (ten: string) => tenBan.filter((t) => cao(t) > cao(ten));
const noi = (xs: string[]) => (xs.length === 1 ? `Chỉ ${xs[0]}` : `${xs.slice(0, -1).join(", ")} và ${xs[xs.length - 1]}`);
const bonBan = ["Nam", "Lâm", "Hà", "Mai"];
const bonXep = bonBan.map(cao).sort((a, b) => a - b);

// Bài 2 SGK: biểu đồ số học sinh các lớp ngoại khoá, vạch cách 10; có cột nằm giữa hai vạch (35).
export const ngoaiKhoa: BieuDoCotProps = {
  title: "SỐ HỌC SINH THAM GIA CÁC LỚP NGOẠI KHOÁ",
  axisLabel: "Học sinh",
  step: 10,
  max: 60,
  data: [
    { label: "Vẽ", value: 50 },
    { label: "Đàn", value: 35 },
    { label: "Cờ", value: 20 },
    { label: "Hát", value: 35 },
  ],
};
const nk = ngoaiKhoa.data;
const tenLop = nk.map((d) => d.label);
const tongNk = sum(values(nk));
const tbNk = tongNk / nk.length;
const lopMax = nk.reduce((a, b) => (b.value! > a.value! ? b : a));
const lopMin = nk.reduce((a, b) => (b.value! < a.value! ? b : a));
const lopBang = nk.filter((d, i) => nk.some((e, j) => j !== i && e.value === d.value)).map((d) => d.label);

// Bài 3 SGK: hộp 3 quả bóng (đỏ, xanh, vàng), lấy 30 lần. Số lần mỗi màu.
export const ketQuaLay: KetQuaHang[] = [
  { label: "Bóng màu đỏ", letter: "Đ", count: 9 },
  { label: "Bóng màu xanh", letter: "X", count: 13 },
  { label: "Bóng màu vàng", letter: "V", count: 8 },
];
const tongLay = sum(ketQuaLay.map((r) => r.count));
const nhieuNhat = ketQuaLay.reduce((a, b) => (b.count > a.count ? b : a));
const itNhat = ketQuaLay.reduce((a, b) => (b.count < a.count ? b : a));
const mauOptions = ["Bóng màu đỏ", "Bóng màu xanh", "Bóng màu vàng"];

/** Nhắc lại nhanh: mỗi câu thử một ý. Không tính vào tiến độ. */
export const quickChecks = {
  day: fill("thu-day", "Dãy số liệu: 4, 7, 7, 9, 12. Điền theo dãy.", ["Dãy có", { answer: 5 }, "số; số lớn nhất là", { answer: 12 }, "; số nhỏ nhất là", { answer: 4 }], "Đếm từng số, kể cả hai số 7. Lớn nhất, nhỏ nhất là hai số ở hai đầu dãy xếp theo thứ tự.", "Có 5 số (hai số 7 đếm hai lần). Lớn nhất là 12, nhỏ nhất là 4."),
  sapXep: fill("thu-sap-xep", "Sắp xếp các số 9, 4, 7 theo thứ tự từ bé đến lớn.", [{ answer: 4 }, ",", { answer: 7 }, ",", { answer: 9 }], "Tìm số bé nhất trước, rồi số bé tiếp theo.", "Bé nhất là 4, rồi 7, lớn nhất là 9: 4, 7, 9."),
  trungBinh: fill("thu-trung-binh", "Trung bình cộng của 5, 7 và 9 là mấy?", ["(5 + 7 + 9) :", { answer: 3 }, "=", { answer: 7 }], "Cộng các số rồi chia cho số các số hạng. Có 3 số thì chia cho 3.", "Tổng 5 + 7 + 9 = 21. Có 3 số nên 21 : 3 = 7."),
  dinhCot: choice(
    "thu-dinh-cot",
    "Mỗi vạch cách nhau 10. Đỉnh cột của lớp Hát nằm đúng giữa vạch 20 và vạch 30. Lớp Hát có bao nhiêu học sinh?",
    ["20 học sinh", "25 học sinh", "30 học sinh", "35 học sinh"],
    1,
    "Từ vạch 20 lên vạch 30 là 10 đơn vị. Đúng giữa là một nửa của 10.",
    "Một nửa của 10 là 5, nên đỉnh cột ở 20 + 5 = 25. Lớp Hát có 25 học sinh.",
    chart({ title: "SỐ HỌC SINH CÁC LỚP", axisLabel: "Học sinh", step: 10, max: 40, data: hideAll([{ label: "Vẽ", value: 30 }, { label: "Hát", value: 25 }, { label: "Cờ", value: 10 }]) }),
  ),
  kiemDem: fill("thu-kiem-dem", "Đếm nét kiểm đếm rồi điền số lần.", ["Có", { answer: 9 }, "nét."], "Mỗi nhóm có nét chéo là 5 nét. Đếm 5 rồi đếm tiếp các nét lẻ.", "Có 1 nhóm đủ là 5 nét và 4 nét lẻ: 5 + 4 = 9.", tally(9)),
  tongLan: fill("thu-tong-lan", "Rô-bốt lấy bóng 20 lần. Bóng đỏ xuất hiện 8 lần, bóng xanh 7 lần. Bóng vàng xuất hiện mấy lần?", ["20 − 8 − 7 =", { answer: 5 }, "lần."], "Tổng số lần của các màu bằng số lần lấy bóng.", "Đỏ và xanh là 8 + 7 = 15 lần. Bóng vàng xuất hiện 20 − 15 = 5 lần."),
} satisfies Record<string, Question>;

const dayLieu: Question[] = [
  fill("ds-1", `Chiều cao lần lượt của 6 bạn ${tenBan.join(", ")} là: ${chieuCao.join(" cm, ")} cm. Điền chiều cao vào bảng (cm). Hà và Việt đã có sẵn.`, ["Nam", { answer: cao("Nam") }, "; Lâm", { answer: cao("Lâm") }, "; Mai", { answer: cao("Mai") }, "; Sơn", { answer: cao("Sơn") }, `(Hà ${cao("Hà")}, Việt ${cao("Việt")})`], "Dãy ghi theo thứ tự tên: số thứ nhất của Nam, số thứ hai của Hà,... Đọc đúng vị trí.", `Theo thứ tự tên: Nam ${cao("Nam")}, Hà ${cao("Hà")}, Lâm ${cao("Lâm")}, Mai ${cao("Mai")}, Việt ${cao("Việt")}, Sơn ${cao("Sơn")}.`),
  fill("ds-2", `Sắp xếp chiều cao của bốn bạn ${bonBan.join(", ")} theo thứ tự từ thấp đến cao.`, bonXep.flatMap((v, i) => (i ? [",", { answer: v }] : [{ answer: v }])), "Tìm số bé nhất trước. Gạch số đã chọn rồi tìm số bé nhất trong các số còn lại.", `Bốn số ${bonBan.map(cao).join(", ")} xếp từ bé đến lớn: ${bonXep.join(", ")}.`),
  choice("ds-3", `Những bạn nào thấp hơn Mai (${cao("Mai")} cm)?`, [noi(thapHon("Mai")), noi(["Việt"]), noi(["Hà", "Việt", "Nam"]), noi(["Lâm", "Sơn"])], 0, "Thấp hơn nghĩa là số đo bé hơn. So từng bạn với 140.", `Bé hơn ${cao("Mai")}: ${thapHon("Mai").map((t) => `${t} (${cao(t)})`).join(", ")}.`),
  choice("ds-4", `Những bạn nào cao hơn Nam (${cao("Nam")} cm)?`, [noi(["Lâm"]), noi(caoHon("Nam")), noi(["Lâm", "Mai", "Sơn"]), noi(["Hà", "Việt"])], 1, "Cao hơn nghĩa là số đo lớn hơn. So từng bạn với 142.", `Lớn hơn ${cao("Nam")}: ${caoHon("Nam").map((t) => `${t} (${cao(t)})`).join(", ")}.`),
];

const bieuDo: Question[] = [
  fill("bd-1", "Biểu đồ cho biết số học sinh các lớp ngoại khoá. Có mấy lớp ngoại khoá?", ["Có", { answer: nk.length }, "lớp."], "Đếm số cột, mỗi cột là một lớp.", `Có ${nk.length} cột: ${tenLop.join(", ")}. Vậy có ${nk.length} lớp.`, chart({ ...ngoaiKhoa, data: hideAll(nk) })),
  choice("bd-2", "Lớp ngoại khoá nào có số học sinh nhiều nhất?", tenLop, tenLop.indexOf(lopMax.label), "Tìm cột cao nhất rồi đọc tên ở dưới cột.", `Cột lớp ${lopMax.label} cao nhất, ${lopMax.value} học sinh.`, chart({ ...ngoaiKhoa, data: hideAll(nk) })),
  choice("bd-3", "Lớp ngoại khoá nào có số học sinh ít nhất?", tenLop, tenLop.indexOf(lopMin.label), "Tìm cột thấp nhất rồi đọc tên ở dưới cột.", `Cột lớp ${lopMin.label} thấp nhất, ${lopMin.value} học sinh.`, chart({ ...ngoaiKhoa, data: hideAll(nk) })),
  choice("bd-4", "Hai lớp ngoại khoá nào có số học sinh bằng nhau?", ["Vẽ và Đàn", "Đàn và Hát", "Cờ và Hát", "Vẽ và Cờ"], ["Vẽ và Đàn", "Đàn và Hát", "Cờ và Hát", "Vẽ và Cờ"].indexOf(lopBang.join(" và ")), "Tìm hai cột có đỉnh cao bằng nhau.", `Cột ${lopBang.join(" và ")} cao bằng nhau, cùng ${nk.find((d) => d.label === lopBang[0])!.value} học sinh.`, chart({ ...ngoaiKhoa, data: hideAll(nk) })),
  fill("bd-5", "Lớp Đàn có bao nhiêu học sinh? Đỉnh cột nằm giữa vạch 30 và vạch 40.", ["Lớp Đàn có", { answer: nk[1].value! }, "học sinh."], "Mỗi vạch cách 10. Đỉnh cột ở đúng giữa hai vạch thì cộng thêm một nửa của 10 vào vạch dưới.", `Giữa vạch 30 và 40 là 30 + 5 = ${nk[1].value}. Lớp Đàn có ${nk[1].value} học sinh.`, chart({ ...ngoaiKhoa, data: hideAll(nk) })),
];

const suKien: Question[] = [
  choice("sk-1", "Trong hộp có 3 quả bóng: 1 quả màu đỏ, 1 quả màu vàng và 1 quả màu xanh. Không nhìn vào hộp, Rô-bốt lấy ra 1 quả bóng. Các sự kiện có thể xảy ra là gì?", ["Lấy được bóng đỏ; lấy được bóng vàng; lấy được bóng xanh", "Chỉ lấy được bóng đỏ", "Lấy được 3 quả bóng"], 0, "Hỏi mình: lấy 1 quả thì có thể được màu nào?", "Hộp có đủ ba màu, nên lấy 1 quả có thể được bóng đỏ, bóng vàng hoặc bóng xanh."),
  fill("sk-2", `Rô-bốt lấy 1 quả, ghi màu rồi trả lại vào hộp. Rô-bốt làm ${tongLay} lần. Điền số lần xuất hiện của mỗi màu.`, ["Đỏ:", { answer: ketQuaLay[0].count }, "lần; xanh:", { answer: ketQuaLay[1].count }, "lần; vàng:", { answer: ketQuaLay[2].count }, "lần."], "Đếm từng hàng của bảng, mỗi ô là một lần.", `Đếm từng hàng: đỏ ${ketQuaLay[0].count}, xanh ${ketQuaLay[1].count}, vàng ${ketQuaLay[2].count}.`, ketQuaBang(ketQuaLay)),
  choice("sk-3", "Bóng màu nào xuất hiện nhiều lần nhất?", mauOptions, mauOptions.indexOf(nhieuNhat.label), "So ba số lần, chọn số lớn nhất.", `${nhieuNhat.label} xuất hiện ${nhieuNhat.count} lần, nhiều nhất.`, ketQuaBang(ketQuaLay)),
  choice("sk-4", "Bóng màu nào xuất hiện ít lần nhất?", mauOptions, mauOptions.indexOf(itNhat.label), "So ba số lần, chọn số bé nhất.", `${itNhat.label} xuất hiện ${itNhat.count} lần, ít nhất.`, ketQuaBang(ketQuaLay)),
  fill("sk-5", "Cộng số lần của ba màu. Tổng đó bằng số lần Rô-bốt lấy bóng không?", ["Tổng:", { answer: tongLay }, "lần."], "Cộng ba số lần. Kết quả phải bằng số lần lấy bóng.", `${ketQuaLay.map((r) => r.count).join(" + ")} = ${tongLay}, đúng bằng ${tongLay} lần lấy bóng.`, ketQuaBang(ketQuaLay)),
];

const ketHop: Question[] = [
  fill("kh-1", "Cả bốn lớp ngoại khoá có tất cả bao nhiêu học sinh?", ["Tất cả:", { answer: tongNk }, "học sinh."], "Đọc số học sinh của từng lớp rồi cộng cả bốn số.", `${values(nk).join(" + ")} = ${tongNk}.`, chart(ngoaiKhoa)),
  fill("kh-2", "Trung bình mỗi lớp ngoại khoá có bao nhiêu học sinh?", [`${tongNk} :`, { answer: nk.length }, "=", { answer: tbNk }, "học sinh."], `Chia tổng cho số lớp, có ${nk.length} lớp nên chia cho ${nk.length}.`, `Tổng ${tongNk} học sinh, ${nk.length} lớp: ${tongNk} : ${nk.length} = ${tbNk}.`, chart(ngoaiKhoa)),
  choice("kh-3", `Có mấy lớp có số học sinh nhiều hơn mức trung bình (${tbNk} học sinh)?`, ["1 lớp", "2 lớp", "3 lớp", "4 lớp"], nk.filter((d) => d.value! > tbNk).length - 1, "So số học sinh từng lớp với trung bình. Lớp đúng bằng trung bình thì không tính.", `Nhiều hơn ${tbNk}: ${nk.filter((d) => d.value! > tbNk).map((d) => `${d.label} (${d.value})`).join(", ")}. Lớp Đàn và lớp Hát đúng bằng ${tbNk}, không tính.`, chart(ngoaiKhoa)),
  fill("kh-4", "Lớp Vẽ có nhiều hơn lớp Cờ bao nhiêu học sinh?", ["Nhiều hơn", { answer: nk[0].value! - nk[2].value! }, "học sinh."], "Đọc số học sinh của hai lớp, rồi lấy số lớn trừ số bé.", `Lớp Vẽ ${nk[0].value}, lớp Cờ ${nk[2].value}: ${nk[0].value} − ${nk[2].value} = ${nk[0].value! - nk[2].value!}.`, chart(ngoaiKhoa)),
];

/** Vượt SGK: tìm lỗi sai, ý nghĩa của trung bình, “không chắc chắn”, tìm số hạng khi biết trung bình. */
const suyNghi: Question[] = [
  choice("sn-1", "An tính trung bình cộng của 10, 20, 30, 40 như sau: (10 + 20 + 30 + 40) : 5 = 20. An sai ở đâu?", ["Cộng sai, tổng phải là 90", "Dãy có 4 số nên phải chia cho 4: 100 : 4 = 25", "An tính đúng"], 1, "Chia cho mấy? Đếm xem dãy có bao nhiêu số.", `10 + 20 + 30 + 40 = ${10 + 20 + 30 + 40}. Dãy có 4 số nên chia cho 4: ${10 + 20 + 30 + 40} : 4 = ${(10 + 20 + 30 + 40) / 4}. An đã chia cho 5.`),
  choice("sn-2", `Trung bình mỗi lớp ngoại khoá có ${tbNk} học sinh. Bạn Mai nói: “Vậy lớp nào cũng có đúng ${tbNk} học sinh”. Mai nói có đúng không?`, ["Đúng", `Chưa đúng: lớp Vẽ có ${nk[0].value} học sinh, lớp Cờ có ${nk[2].value} học sinh`], 1, "Nhìn biểu đồ xem các cột có cao bằng nhau không.", `Trung bình cộng chỉ là số “chia đều” cho các lớp. Thực tế lớp Vẽ có ${nk[0].value}, lớp Cờ có ${nk[2].value}, không lớp nào bắt buộc đúng ${tbNk}.`, chart(ngoaiKhoa)),
  choice("sn-3", "Rô-bốt lấy bóng 30 lần, bóng xanh xuất hiện nhiều lần nhất. Nam nói: “Lần lấy tiếp theo chắc chắn ra bóng xanh”. Nam nói có đúng không?", ["Đúng", "Chưa đúng: lần lấy tiếp theo vẫn có thể ra bóng đỏ hoặc bóng vàng"], 1, "Mỗi lần lấy, hộp vẫn có đủ ba màu.", "Mỗi lần lấy đều không nhìn vào hộp, và hộp có đủ ba màu, nên lần sau có thể ra bóng đỏ, vàng hoặc xanh. Không thể nói chắc chắn."),
  fill("sn-4", "Trung bình cộng của 4 số là 8. Tổng của 4 số đó là bao nhiêu?", ["8 × 4 =", { answer: 8 * 4 }], "Trung bình = tổng : số số hạng, nên tổng = trung bình × số số hạng.", "Trung bình bằng 8, có 4 số nên tổng là 8 × 4 = 32. Thử lại: 32 : 4 = 8."),
  fill("sn-5", "Trung bình số học sinh của 4 lớp là 35. Ba lớp có 50, 35 và 20 học sinh. Lớp thứ tư có bao nhiêu học sinh?", ["35 × 4 =", { answer: 35 * 4 }, "; 50 + 35 + 20 =", { answer: 50 + 35 + 20 }, "; lớp thứ tư:", { answer: 35 * 4 - (50 + 35 + 20) }], "Tìm tổng của cả 4 lớp, rồi trừ đi tổng của ba lớp đã biết.", `Tổng 4 lớp là ${35 * 4}. Ba lớp đã biết có ${50 + 35 + 20}. Lớp thứ tư có ${35 * 4} − ${50 + 35 + 20} = ${35 * 4 - (50 + 35 + 20)} học sinh.`),
];

export const exerciseGroups: ExerciseGroup[] = [
  { id: "day-so-lieu", title: "Dãy số liệu, so sánh số đo (Bài 49)", questions: dayLieu },
  { id: "bieu-do-cot", title: "Biểu đồ cột (Bài 50)", questions: bieuDo },
  { id: "su-kien", title: "Số lần xuất hiện của sự kiện (Bài 51)", questions: suKien },
  { id: "ket-hop", title: "Kết hợp: tổng, trung bình, so sánh", questions: ketHop },
  { id: "suy-nghi-them", title: "Suy nghĩ thêm", questions: suyNghi },
];
