# Brief — Bài 71. Ôn tập hình học và đo lường

- SGK: Toán 4 KNTT tập hai, tr.112-113, chủ đề 13 Ôn tập cuối năm.
- Route: `/kntt-4/bai-71`
- Trạng thái: đã viết nội dung (bỏ bước duyệt theo yêu cầu của người dùng, lượt này làm một mạch)

## Đánh giá

**Vị trí.** Sau Bài 70 (Ôn tập phép tính với phân số), trước Bài 72 (Ôn tập thống kê, xác suất). Là bài ôn tập, nên dùng mẫu "Nhắc lại nhanh".

**Cấu trúc SGK.** Chỉ có Luyện tập: tr.112 gồm 5 bài (góc, đổi khối lượng, đo góc hình thoi, bài toán gạo, đếm khối lập phương), tr.113 gồm 5 bài (hình bình hành, đổi thời gian, tuổi và thế kỉ, đổi diện tích, lát gạch).

**Bài nguồn.**

| Nhóm | Bài nguồn |
|---|---|
| Góc | Bài 8 |
| Hình bình hành, hình thoi | Bài 31 |
| Khối lượng | Bài 17 |
| Diện tích | Bài 18 |
| Giây, thế kỉ | Bài 19 |
| Phân số của một số (1/3 giờ, 1/4 thế kỉ, 2/7 số gạo) | Bài 65 |

Khối lập phương nhỏ không có bài nguồn riêng trong registry: SGK chỉ yêu cầu đếm, không có bài dạy.

**Điểm mấu chốt.**

- Đếm góc: góc ở đỉnh M có hai góc kề bù (một nhọn, một tù), dễ bỏ sót.
- Khối lập phương: phải đếm cả khối bị che.
- Số đo ghép: đổi từng phần rồi cộng.
- Năm tròn trăm thuộc thế kỉ trước (1900 thuộc thế kỉ 19).
- Khối lượng nhảy 10, diện tích nhảy 100.

## Cần người dùng đối chiếu với SGK (không đoán)

- **Tr.112 bài 5 (khối lập phương):** ảnh không đủ chắc để đếm trực tiếp. Suy ra hình là bậc thang bốn tầng, tầng k là hình vuông k × k, tổng 1 + 4 + 9 + 16 = 30, trùng đáp án C. Cần đối chiếu đáp án sách.
- **Tr.112 bài 3 (hình thoi):** ước lượng từ ảnh: góc A và C khoảng 60°, góc B và D khoảng 120°. Con tự đo; trong bài tập dùng số đo cho sẵn (70°/110°).
- **Tr.113 bài 1:** ảnh cho thấy hình ABCD, M thuộc AB, N thuộc DC, MN song song AD; ba hình bình hành là ABCD, AMND, MBCN (không phải "ABNM").
- **Tr.113 bài 3:** SGK không cho năm hiện tại; đáp án phụ huynh để "năm nay − 40", ví dụ năm 2025 thì 1985, thế kỉ 20. Bài của app cho rõ năm 2026.

## Lỗi con hay mắc

| Lỗi | Ví dụ sai (đúng) | Cách xử lý |
|---|---|---|
| Bỏ sót góc ở đỉnh M | Chỉ đếm 1 góc ở M (nhọn 1, tù 1) | Câu goc-1, goc-2; giải thích hai góc kề bù |
| Đếm thiếu hình bình hành | Chỉ nói ABCD (có 3 hình) | Câu bh-1 |
| Chỉ đếm khối nhìn thấy | 9 khối thay vì 14 | Câu khoi-1, lựa chọn nhiễu 9 và 13; sn-3 đếm theo tầng |
| Nhầm bậc diện tích với khối lượng | 3 m² = 30 dm² (300) | Câu sn-2, nhóm Diện tích |
| Viết dính số đo ghép | 2 giờ 15 phút = 215 phút (135) | Câu sn-1, nhóm Thời gian |
| Năm tròn trăm | 1900 thuộc thế kỉ 20 (19) | Câu sn-4 |
| Quên đổi đơn vị trước khi tính | 1 tấn 260 kg: dùng 1 và 260 lẫn | Dòng đầu của bài gạo là phép đổi |

## Tư duy

| Yếu tố | Mức độ | Phục vụ |
|---|---|---|
| Kiểm tra đầu vào | Có, 8 câu thử trong Nhắc lại nhanh | Bài dựa vào kiến thức cũ |
| Tách | Có | Số đo ghép, 1/3 giờ = 60 : 3 |
| Đếm | Có | Đếm khối theo tầng, bậc 10 và bậc 100 |
| Câu tư duy | Có, nhóm Suy nghĩ thêm | Lỗi hay mắc ở bảng trên |
| So sánh | Không dùng | Bài không có quan hệ hơn/kém |
| Bốn kênh | Đủ nói, hình, nhẩm, viết | Không cần bù thêm |

**Suy nghĩ thêm (vượt SGK, ghi rõ trong đề).**

| Id | Dạng | Câu | Đáp án |
|---|---|---|---|
| sn-1 | trac-nghiem | Tìm lỗi: 2 giờ 15 phút = 215 phút | 135 phút |
| sn-2 | trac-nghiem | Tìm lỗi: 3 m² = 30 dm² | 300 dm² |
| sn-3 | loi-van | Bậc thang 5 tầng | 55 khối |
| sn-4 | dien-so | Năm 1900 thuộc thế kỉ | 19 |
| sn-5 | dien-so | Hình thoi, góc M = 80°, hai góc kề có tổng 180°: góc N | 100° |

## Phần Phụ huynh

Theo mẫu 6 mục. Mục 1 nêu rõ không có kiến thức mới. Mục 4 chia theo nhóm sai và bài nên xem lại. Hoạt động ôn: giờ học, đi chợ (kg), tìm hình trong nhà, xếp khối. Đáp án SGK nằm trong khối thu gọn (đã tự tính lại).

## Phần Lý thuyết

Nhắc lại nhanh, không animation.

| Điểm cần nhắc | Bài gốc | Cách nhắc |
|---|---|---|
| Góc nhọn, vuông, tù | 8 | KeyFact + QuickCheck |
| Hình bình hành | 31 | KeyFact + QuickCheck |
| Hình thoi (4 cạnh bằng nhau) | 31 | KeyFact + QuickCheck |
| Khối lượng nhảy 10 | 17 | KeyFact đơn vị `ta` + QuickCheck |
| Diện tích nhảy 100 | 18 | KeyFact đơn vị `m2` + QuickCheck |
| Giờ, phút, giây, thế kỉ | 19 | KeyFact đơn vị `second` + 2 QuickCheck (đổi, thế kỉ) |
| Phân số của một đơn vị | 65 | KeyFact + QuickCheck |

## Phần Bài tập

Nhóm theo chủ đề; số liệu khác SGK, giữ dạng và độ khó.

- **Hình học:** goc-1 (dien-so, **5 nhọn, 1 tù, 1 vuông**), goc-2 (trac-nghiem, **góc tù**), thoi-1 (dien-so, **2 nhọn, 2 tù**), thoi-2 (dien-so, **24 cm**), bh-1 (trac-nghiem, **3**), bh-2 (trac-nghiem, **MN và BC**), khoi-1 (trac-nghiem, **14**).
- **Khối lượng:** 10 câu đổi (kl-1 đến kl-10).
- **Thời gian:** 6 câu đổi và 3 câu phân số của đơn vị (tg-1 đến tg-9).
- **Diện tích:** 9 câu đổi (dt-1 đến dt-9).
- **Lời văn:** gao (**1 260; 560; 1 820 kg**), tuoi (**40; 1986; thế kỉ 20**), gach (**480 000; 1 600; 300 viên**).
- **Suy nghĩ thêm:** như bảng ở mục Tư duy.

Đo góc bằng thước thật được thay bằng số đo cho sẵn trên hình. Đáp án được tính lại trong `bai-tap.test.ts` bằng `lib/hinh`, `convertMass`, `convertArea`, `convertTime`, `centuryOf`.

## Kỹ thuật

- `lib/lessons.ts`: đặt `available` của Bài 71 thành `true`.
- Hình SVG riêng của bài trong `_illustrations/hinh.tsx` (tam giác, hình thoi, hình bình hành, bậc thang khối lập phương); chưa có bài khác dùng chung.
- Không thêm dạng bài, đơn vị hay token mới.

## Tiêu chí duyệt nội dung

- Thuật ngữ: góc nhọn, góc tù, góc vuông, góc bẹt; hình bình hành, hình thoi; ki-lô-gam, yến, tạ, tấn; thế kỉ.
- Số lượng tách lớp bằng NBSP (1 260, 480 000); năm viết liền (1986).
- Không dạy: tính chất góc của hình thoi (chỉ có ở sn-5, đã ghi vượt SGK), công thức thể tích.

## Câu hỏi cần chốt

1. **Đáp án khối lập phương (30) và số đo hình thoi (60°/120°) là suy từ ảnh.** Đề xuất: đối chiếu đáp án sách; nếu khác thì sửa phụ lục phụ huynh (bài tập của app không phụ thuộc).
2. **Năm hiện tại ở bài tuổi mẹ.** App dùng năm 2026 cố định. Đề xuất giữ, vì đáp án phải cố định; phụ huynh có công thức "năm nay − 40".
3. **Câu sn-5 (hai góc kề của hình thoi tổng 180°) vượt SGK.** Đề xuất giữ trong "Suy nghĩ thêm" vì nhóm này không tính vào mục tiêu; bỏ nếu muốn bám SGK tuyệt đối.
4. **Khối lập phương không có bài nguồn.** Đề xuất không thêm animation, chỉ có hình bậc thang trong bài tập.

## Phụ lục: đáp án SGK

Xem mục "Đáp án bài trong sách" trong `phu-huynh.mdx` (tr.112-113, đã tính lại trong test; các điểm chưa chắc ở trên).
