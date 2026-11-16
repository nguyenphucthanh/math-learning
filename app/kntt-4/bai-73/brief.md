# Brief — Bài 73. Ôn tập chung

- SGK: Toán 4 KNTT tập hai, trang 116-118, chủ đề 13 (Ôn tập cuối năm). Bài cuối của tập hai.
- Route: `/kntt-4/bai-73`
- Trạng thái: đã viết nội dung (viết một lượt theo yêu cầu, không chờ duyệt).

## Đánh giá

- Vị trí: bài cuối chủ đề 13, sau Bài 67-72 (ôn số tự nhiên, phép tính, phân số, hình học-đo lường, thống kê-xác suất). Không có bài sau.
- Bài nguồn (= kiến thức cần có): 10-14 (số nhiều chữ số), 17-19 (yến tạ tấn, diện tích, giây), 22-25 (cộng, trừ, tổng và hiệu), 27-32 (vuông góc, song song, hình thoi), 38-46 (nhân, chia, trung bình cộng), 49-52 (biểu đồ cột), 53-66 (phân số).
- Cấu trúc SGK: tr.116 Luyện tập 1 (viết/đọc số, đặt tính bốn phép, sắp xếp, trung bình cộng, chu vi và diện tích) → tr.117 Luyện tập 1 (chọn hình 3/5, rút gọn, bốn phép phân số, tổng-hiệu, kho muối) và Luyện tập 2 bài 1 (đặt tính) → tr.118 Luyện tập 2 bài 2-5 (biểu đồ cột, so sánh thời gian, vuông góc-song song, dầu).
- Điểm mấu chốt: tr.117 bài 5 trộn đơn vị (tấn, tạ) nên phải đổi ra tạ trước. tr.118 bài 3 so sánh thời gian phải đổi cùng đơn vị. Tr.118 bài 4 dễ nghĩ hình thoi có góc vuông.
- Số liệu đọc từ ảnh: biểu đồ cột 120, 140, 100 người (đỉnh cột chạm đúng vạch, khá chắc); hình D (dấu cộng 5 ô, tô 3) là đáp án 3/5. **Cần đối chiếu sách**: hai chỗ này, và số ô tô của bài 3 (1/5 giờ, 780 giây, 1/6 giờ, 11 phút).
- Bài tập trong app đổi số liệu. Hình chọn 3/5 của SGK không vẽ lại; app vẽ bốn hình khác bằng `HinhPhanSo` (tái dùng).

## Lỗi con hay mắc

| Lỗi | Ví dụ sai (đúng) | Cách xử lý |
|---|---|---|
| Quên 0 ở hàng trống, đọc thiếu "linh" | 90 265 viết 9 265 (đúng 90 265) | `viet-so-*`, `doc-so-*` |
| Tích riêng thứ hai không lùi cột | 417 × 23 | `nc-2`, `thu-nhan` |
| Chia cho số có hai chữ số | ước lượng sai thương | `nc-4`, `sn-2` |
| Trung bình cộng chia sai số số hạng | (12 + 18 + 30) : 2 (đúng : 3) | `tb`, `sn-1` |
| Tổng-hiệu: cộng hiệu vào nửa tổng | 30 : 2 + 4 = 19 (đúng 17) | `tong-hieu`, `sn-4` |
| Cộng cả tử và mẫu, quên rút gọn | 2/7 + 5/14 | `ps-1`, `rg-*` |
| So sánh thời gian khi chưa đổi đơn vị | 960 giây "lớn" hơn 14 phút (đúng 16 > 14 phút) | `oto`, `sn-3` |
| Hình thoi có góc vuông | KL vuông góc LM | `hh-4` |
| Lẫn chu vi và diện tích | quên nhân 2 | `manh-dat`, `thu-chu-vi` |

## Tư duy

| Yếu tố | Mức độ | Phục vụ |
|---|---|---|
| Kiểm tra đầu vào | Dùng | 16 câu `quickChecks` ở Nhắc lại nhanh, thay khởi động |
| Câu tư duy (tìm lỗi, ước lượng) | Dùng | `sn-1` đến `sn-4`, vượt SGK |
| So sánh | Dùng một phần | `oto`, `sn-1` (trung bình cộng không vượt số lớn nhất) |
| Tách | Dùng một phần | `muoi`, `dau` chia từng bước |
| Bốn kênh | Dùng một phần | Hình (biểu đồ, hình thoi), viết, nói trong Phụ huynh |
| Đếm | Không dùng | Bài ôn tổng hợp, không có quy luật bước |

Suy nghĩ thêm (nhóm cuối, vượt SGK: SGK không có câu tìm lỗi hay ước lượng):

| Id | Dạng | Câu | Đáp án |
|---|---|---|---|
| sn-1 | trac-nghiem | trung bình của 12, 18, 30 chia cho 2 | **Phải chia cho 3 (đúng 20)** |
| sn-2 | trac-nghiem | ước lượng 4 872 : 14 | **300** (đúng 348) |
| sn-3 | trac-nghiem | 1/5 giờ = 5 phút | **60 : 5 = 12 phút** |
| sn-4 | trac-nghiem | nam = 30 : 2 + 4 = 19 | **tổng 34 ≠ 30; đúng 17 và 13** |

## Phần Phụ huynh

Mục "Lỗi con hay gặp" ghi bài nào cần xem lại theo từng nhóm sai (đọc viết số, đặt tính, trung bình-tổng hiệu, phân số, đơn vị, vuông góc-song song, chu vi-diện tích, biểu đồ). Hoạt động ôn: chợ tại nhà, đo phòng, chia nước, con ra đề biểu đồ. Có đáp án SGK tr.116-118 (tính lại trong test), ghi chú hai chỗ đọc từ ảnh.

## Phần Lý thuyết

Nhắc lại nhanh, không có animation. Tái dùng `BieuDoCot`, `HinhPhanSo` (không import bài khác). Hình chữ nhật-hình thoi viết riêng trong `_illustrations/hinh.tsx`.

| Điểm cần nhắc | Bài gốc | Cách nhắc |
|---|---|---|
| Hàng, lớp; viết số có hàng 0 | 11 | `KeyFact` + `QuickCheck` |
| Cộng, trừ, thử lại | 23 | `KeyFact` + `QuickCheck` |
| Nhân hai chữ số (lùi cột) | 43 | `KeyFact` + `QuickCheck` |
| Chia hai chữ số | 44 | `KeyFact` + `QuickCheck` |
| Trung bình cộng; tổng và hiệu | 46, 25 | `KeyFact` + 2 `QuickCheck` |
| Rút gọn | 56 | `KeyFact` + `QuickCheck` |
| Cộng, trừ phân số | 57, 60, 61 | `KeyFact` + `QuickCheck` |
| Nhân, chia phân số | 63, 64 | `KeyFact` + 2 `QuickCheck` |
| Phân số của một số | 65 | `KeyFact` + `QuickCheck` |
| Vuông góc, song song, hình thoi | 27, 29, 31 | `KeyFact` + `QuickCheck` có hình |
| Chu vi, diện tích | 18 | `KeyFact` + `QuickCheck` |
| Đổi đơn vị thời gian, khối lượng | 17, 19 | `KeyFact` + 2 `QuickCheck` |
| Đọc biểu đồ cột | 50 | `KeyFact` + `QuickCheck` có biểu đồ |

Bốn phần: số tự nhiên (5 điểm), phân số (4), hình học-đo lường (3), thống kê (1).

## Phần Bài tập

Nhóm theo bài nguồn. Đáp án in đậm, tính lại trong test.

| Nhóm | Câu | Dạng | Đáp án |
|---|---|---|---|
| Đọc, viết số | số gồm 6 chục nghìn..., 9 chục nghìn..., 4 triệu...; đọc 90 265, 4 158 702 | dien-so, trac-nghiem | **64 371; 90 265; 4 158 702** |
| Bốn phép tính | 57 483 + 26 958; 81 604 − 27 359; 52 138 × 4; 417 × 23; 86 472 : 8; 4 872 : 14 | dat-tinh, dien-so | **84 441; 54 245; 208 552; 9 591; 10 809; 348** |
| So sánh, trung bình, tổng-hiệu | xếp 4 số tăng, giảm; 56, 41, 62 m; 36 bạn hơn 6 | dien-so, loi-van | **53 m; 21 nam, 15 nữ** |
| Phân số | chọn hình 3/4; rút gọn 14/35, 32/40, 27/63, 45/60; 4 phép tính; kho 28 tấn 5 tạ; dầu 90 l | trac-nghiem, dien-so, loi-van | **hình C; 2/5, 4/5, 3/7, 3/4; 9/14, 8/15, 5/21, 3/5; 209 tạ; 48 l** |
| Hình học, đo lường | mảnh đất rộng 12 m dài gấp 3; ô tô; 4 câu vuông góc-song song | loi-van, trac-nghiem | **chu vi 96 m, diện tích 432 m²; ô tô xanh (16 phút); FG; GH; KN và LM; không có** |
| Biểu đồ cột | 3 đội 160, 80, 120 | dien-so, trac-nghiem | **120 trung bình; đội Một nhiều nhất; hơn kém 80** |
| Suy nghĩ thêm | bốn câu tìm lỗi, ước lượng (vượt SGK) | trac-nghiem | xem bảng Tư duy |

Chữ (đọc số, tên đội, tên ô tô) dùng `trac-nghiem` vì ô trống chỉ nhận số.

## Kỹ thuật

Không cần thứ mới. Biểu đồ dùng `BieuDoCot` với `hideValue` (con đọc theo vạch), hình tô màu dùng `HinhPhanSo`. Test kiểm tra quan hệ song song, vuông góc bằng tọa độ. Hàm `docSoLon` (đọc số đến lớp triệu) nằm trong `bai-tap.ts`, được test với ví dụ SGK. `available` của Bài 73 trong `lib/lessons.ts` đặt `true`.

## Tiêu chí duyệt nội dung

- Thuật ngữ SGK: trung bình cộng, tổng và hiệu, chu vi, diện tích, vuông góc, song song, hình thoi, biểu đồ cột.
- Số có NBSP: 84 441, 208 552. Đọc số theo SGK: linh, mốt, lăm.
- Không dạy hỗn số; kết quả phân số lớn hơn 1 giữ dạng phân số.

## Câu hỏi cần chốt

1. Số liệu biểu đồ (120, 140, 100) và hình D đọc từ ảnh. Đề xuất: người dùng đối chiếu sách; bài tập trong app không phụ thuộc vì dùng số khác.
2. Đọc số làm trắc nghiệm vì ô trống chỉ nhận số. Đề xuất: giữ.
3. Bài 4 tr.118 (nêu cặp cạnh vuông góc, song song) làm trắc nghiệm trên hình EFGH-KLMN, không bắt liệt kê hết cặp cạnh. Đề xuất: giữ; SGK liệt kê đầy đủ ở Phụ huynh.
4. Bài này chỉ có 4 câu phép tính phân số ở tr.117; bài 70 đã ôn kỹ. Đề xuất: giữ ít, đủ để chốt cuối năm.

## Phụ lục: đáp án SGK

Tr.116: 1) 27 544; 80 525; 3 246 304. 2) 6 492; 3 758; 4 536; 14 833. 3) 2 413 < 2 431 < 3 142 < 3 421. 4) 45 m. 5) chu vi 90 m, diện tích 450 m².
Tr.117: 1) D. 2) 3/5; 6/7; 6/11; 1/3. 3) 22/25; 5/33; 16/35; 18/41. 4) 17 nam, 13 nữ. 5) 261 tạ. LT2: 60 492; 45 131; 138 375; 313.
Tr.118: 2) 120; 140; 100 người, trung bình 120, hơn kém 40. 3) ô tô xanh. 4) hình chữ nhật: 4 cặp vuông góc, 2 cặp song song; hình thoi: không vuông góc, 2 cặp song song. 5) 15 l.
