# Brief — Bài 72. Ôn tập một số yếu tố thống kê và xác suất

- SGK: Toán 4 KNTT tập hai, tr.114-115, chủ đề Ôn tập cuối năm (3 bài luyện tập)
- Route: `/kntt-4/bai-72`
- Trạng thái: đã viết nội dung (bỏ bước duyệt theo yêu cầu lượt này)

## Đánh giá

**Vị trí.** Bài trước: Bài 71 (Ôn tập hình học và đo lường). Bài sau: Bài 73 (Ôn tập chung). Bài nguồn được ôn: Bài 49 (dãy số liệu), Bài 46 (trung bình cộng), Bài 50 (biểu đồ cột), Bài 51 (số lần xuất hiện của một sự kiện), Bài 52 (luyện tập chung).

**Cấu trúc SGK.** Chỉ có phần Luyện tập, 3 bài: Bài 1 dãy số liệu (a điền bảng, b sắp xếp, c so sánh), Bài 2 biểu đồ cột (a số lớp, b nhiều nhất / ít nhất / bằng nhau, c trung bình), Bài 3 hộp 3 quả bóng, 30 lần lấy (a số lần mỗi màu, b nhiều nhất / ít nhất).

**Bài nguồn (thay mục tiêu).** Bài 49, 46, 50, 51, 52.

**Điểm mấu chốt.** Số trung bình chia hết trong cả ba bài của SGK. Ở Bài 2 cột Võ và Múa bằng nhau (45), cột 45 nằm giữa vạch 40 và 50. Bài 3 chỉ hỏi số lần, không hỏi khả năng.

**Điểm chưa chắc khi đọc ảnh (cần đối chiếu SGK).**
- Bài 1: dãy 180, 175, 182, 178, 168, 185 ứng với Thắng, Hùng, Bình, Trung, Lợi, Dũng. Bảng trong ảnh xếp cột theo thứ tự khác (Hùng, Lợi, Thắng, Bình, Dũng, Trung). Suy ra Thắng 180, Bình 182, Dũng 185, Trung 178.
- Bài 2: Bơi 60, Võ 45, Cờ 30, Múa 45. Võ, Múa có đường nét đứt ở 45 nên chắc chắn. Tổng 180, trung bình 45.
- Bài 3: đếm ô chữ trong ảnh: Đ 10, X 12, V 8, tổng 30 (khớp 30 lần). Đã tự đếm hai lần, vẫn nên đối chiếu.

## Lỗi con hay mắc

| Lỗi | Ví dụ sai (kèm đúng) | Cách xử lý |
|---|---|---|
| Ghép sai số với tên khi điền bảng | Gán 182 cho Thắng (đúng Thắng 180) | `ds-1`: dãy ghi theo thứ tự tên |
| Chia trung bình cho số khác số số hạng | 100 : 5 = 20 (đúng 100 : 4 = 25) | `sn-1`, `kh-2`, nhắc lại Bài 46 |
| Đọc cột giữa hai vạch lệch | Cột giữa 30 và 40 đọc 40 (đúng 35) | `thu-dinh-cot`, `bd-5` |
| Nhầm “nhiều nhất” (số) với “lớp nào” (tên) | Trả lời 50 thay vì Vẽ | Câu hỏi `bd-2`, `bd-3` chọn tên |
| Bỏ sót cặp bằng nhau | Chỉ nêu một lớp | `bd-4` |
| Tính cả giá trị bằng mức trung bình vào “nhiều hơn” | Đàn (35) tính là nhiều hơn 35 | `kh-3` |
| Cho rằng màu xuất hiện nhiều nhất thì lần sau chắc chắn ra | Lần sau chắc ra xanh | `sn-3` |

## Tư duy

| Yếu tố | Mức độ | Phục vụ |
|---|---|---|
| Kiểm tra đầu vào | Dùng | Nhắc lại nhanh thay khởi động |
| So sánh | Dùng | Nhiều hơn / ít hơn, thấp hơn / cao hơn (`ds-3`, `ds-4`, `kh-3`, `kh-4`) |
| Tách | Dùng nhẹ | Cột ở giữa hai vạch: vạch dưới cộng một nửa (`bd-5`) |
| Bốn kênh | Dùng | Có hình (biểu đồ, bảng), viết số, nhẩm; thiếu kênh “nói” nên có câu giải thích ở nhóm cuối |
| Câu tư duy | Dùng ở nhóm cuối | Tìm lỗi sai, ý nghĩa của trung bình, “không chắc chắn” |
| Đếm | Không dùng | Bài ôn không có quy luật theo bước |

**Suy nghĩ thêm (vượt SGK, nhẹ).** Phần này vượt SGK ở cách hỏi, không có kiến thức mới; chưa có xác suất dạng phân số hay tỉ lệ.

| Id | Dạng | Câu | Đáp án |
|---|---|---|---|
| sn-1 | trac-nghiem | Tìm lỗi chia trung bình của 10, 20, 30, 40 cho 5 | **chia cho 4: 100 : 4 = 25** |
| sn-2 | trac-nghiem | Trung bình 35 thì lớp nào cũng đúng 35? | **chưa đúng** |
| sn-3 | trac-nghiem | Xanh nhiều nhất thì lần sau chắc chắn ra xanh? | **chưa đúng** |
| sn-4 | dien-so | Trung bình 4 số là 8, tổng? | **32** |
| sn-5 | dien-so | Trung bình 4 lớp là 35, ba lớp 50, 35, 20; lớp thứ tư? | **140; 105; 35** |

## Phần Phụ huynh

Theo mẫu bài tổng hợp: mục “Con học gì” thay bằng danh sách bài nên xem lại theo nhóm sai (49, 46, 50, 51-52). Lỗi hay gặp như bảng trên. Hoạt động ôn: lấy 3 vật khác màu trong túi, lấy 20 lần, kiểm đếm; đo chiều cao mọi người rồi sắp xếp và vẽ biểu đồ. Dấu hiệu: sắp xếp và so sánh đúng, trung bình đúng, đọc cột giữa hai vạch, tổng số lần bằng số lần thực hiện.

## Phần Lý thuyết (Nhắc lại nhanh)

| Điểm cần nhắc | Bài gốc | Cách nhắc |
|---|---|---|
| Đếm số số hạng, lớn nhất, nhỏ nhất | 49 | `KeyFact` + `QuickCheck` `thu-day` |
| Sắp xếp từ bé đến lớn | 49 | `QuickCheck` `thu-sap-xep` |
| Trung bình = tổng : số số hạng | 46 | `KeyFact` + `QuickCheck` `thu-trung-binh` |
| Đọc đỉnh cột, cột giữa hai vạch | 50 | `KeyFact` + `QuickCheck` `thu-dinh-cot` (tái dùng `BieuDoCot`, vạch cách 10) |
| Kiểm đếm theo nhóm 5 | 51 | `QuickCheck` `thu-kiem-dem` (tái dùng `BangKiemDem`) |
| Tổng số lần = số lần thực hiện | 51, 52 | `QuickCheck` `thu-tong-lan` |

Không có animation. Mỗi chương có `ReviewLink` về bài gốc.

## Phần Bài tập

Số liệu đổi so với SGK, giữ dạng và độ khó. Đáp án in đậm, đều tính lại trong `bai-tap.test.ts`.

**Dãy số liệu, so sánh số đo (Bài 49)** — chiều cao 6 bạn Nam 142, Hà 138, Lâm 145, Mai 140, Việt 135, Sơn 147.
- `ds-1` dien-so: điền bảng cho Nam, Lâm, Mai, Sơn: **142, 145, 140, 147**.
- `ds-2` dien-so: sắp xếp Nam, Lâm, Hà, Mai từ thấp đến cao: **138, 140, 142, 145**.
- `ds-3` trac-nghiem: thấp hơn Mai: **Hà và Việt**.
- `ds-4` trac-nghiem: cao hơn Nam: **Lâm và Sơn**.

**Biểu đồ cột (Bài 50)** — Vẽ 50, Đàn 35, Cờ 20, Hát 35; vạch cách 10, tối đa 60.
- `bd-1` dien-so: số lớp **4**. `bd-2` trac-nghiem: nhiều nhất **Vẽ**. `bd-3` trac-nghiem: ít nhất **Cờ**. `bd-4` trac-nghiem: bằng nhau **Đàn và Hát**. `bd-5` dien-so: lớp Đàn **35** (cột giữa 30 và 40).

**Số lần xuất hiện (Bài 51)** — lấy 30 lần: đỏ 9, xanh 13, vàng 8.
- `sk-1` trac-nghiem: các sự kiện có thể xảy ra: **đỏ, vàng, xanh**.
- `sk-2` dien-so: **9, 13, 8**. `sk-3` trac-nghiem: nhiều nhất **bóng xanh**. `sk-4` trac-nghiem: ít nhất **bóng vàng**. `sk-5` dien-so: tổng **30**.

**Kết hợp (Bài 46, 50)** — dùng biểu đồ trên.
- `kh-1` dien-so: tổng **140**. `kh-2` dien-so: trung bình 140 : 4 = **35**. `kh-3` trac-nghiem: nhiều hơn 35 có **1 lớp** (Vẽ), Đàn và Hát đúng bằng 35 không tính. `kh-4` dien-so: Vẽ hơn Cờ **30**.

**Suy nghĩ thêm** — như bảng ở mục Tư duy.

## Kỹ thuật

Không cần thành phần mới. Tái dùng `BieuDoCot`, `BangKiemDem` (`components/math/`). Mới trong bài: `_illustrations/bang-ket-qua.tsx` (bảng ô chữ Đ/X/V như SGK). `BangKiemDemHinh` đã bị lặp ở bai-51 và bai-52; bài này bọc ngay trong `bai-tap.ts` bằng `createElement`, chưa gộp lên `components/` vì không sửa bài khác trong lượt này. Đặt `available` của Bài 72 thành `true` trong `lib/lessons.ts`.

## Tiêu chí duyệt nội dung

- Dùng đúng từ SGK: dãy số liệu, biểu đồ cột, số trung bình cộng, bảng kiểm đếm, sự kiện, số lần xuất hiện.
- Số lớn viết tách lớp bằng NBSP khi cần (bài này chỉ dùng số nhỏ).
- Không dạy xác suất dạng phân số, tỉ lệ hay “khả năng cao hơn”; chỉ so sánh số lần.

## Câu hỏi cần chốt

1. **Gộp `BangKiemDemHinh` lên `components/math/`?** Đề xuất: có, ở lượt dọn chung (bai-51, bai-52, bai-72 dùng chung). Lý do: quy tắc từ 2 bài trở lên; lượt này không được sửa bài khác.
2. **Bảng Bài 3 vẽ theo hàng màu như SGK (ô chữ), hay thêm hình hộp bóng và Rô-bốt?** Đề xuất: giữ ô chữ, không thêm hình hộp. Lý do: không thêm kiến thức, SGK có hình riêng.
3. **Có giữ nhóm “Suy nghĩ thêm” gồm `sn-5` (tìm số hạng khi biết trung bình)?** Đề xuất: giữ, vì vượt SGK nhẹ và dạng này xuất hiện ở bài ôn tập chung. Cần đối chiếu Bài 73 trước khi chốt.
4. **Số liệu SGK đọc từ ảnh (Bài 1 tên - số, Bài 3 đếm ô)** cần phụ huynh đối chiếu sách trước khi cho con dùng đáp án mục Phụ huynh.

## Phụ lục: đáp án SGK

- Bài 1: a) Thắng 180, Bình 182, Dũng 185, Trung 178. b) 175, 178, 180, 182 (cm). c) Thấp hơn Hùng: Lợi. Cao hơn Bình: Dũng.
- Bài 2: a) 4 lớp: Bơi, Võ, Cờ, Múa. b) Nhiều nhất Bơi (60), ít nhất Cờ (30), bằng nhau Võ và Múa (45). c) (60 + 45 + 30 + 45) : 4 = 45 học sinh.
- Bài 3: a) đỏ 10, xanh 12, vàng 8 (tổng 30). b) Nhiều nhất bóng xanh, ít nhất bóng vàng.
