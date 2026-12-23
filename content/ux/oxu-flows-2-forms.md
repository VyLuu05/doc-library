---
title: "OXU Design System: Flows (2) — Forms"
category: OXU Design System
description: Sáu flow nhập liệu trong OXU gồm Code confirmation, Date input, File input, Multi-select input, Search field và Tag input. Mỗi flow có khi nào dùng và nên/không nên.
updatedAt: 2026-12-22
tags: [Design system, OXU, User flow, Form]
status: published
order: 11
readTime: 12
series: OXU Design System
---

## Bài này gồm những gì?

Nhóm **Forms** gồm sáu kiểu nhập liệu đặc biệt, vượt ra ngoài một ô text thông thường:

1. **Code confirmation:** nhập mã OTP ngắn.
2. **Date input:** nhập một ngày đã biết.
3. **File input:** chọn và tải file lên.
4. **Multi-select input:** chọn nhiều giá trị từ một danh sách có sẵn.
5. **Search field:** tìm nội dung hoặc lệnh.
6. **Tag input:** gõ từ khoá tự do rồi biến thành tag.

Khác với nhóm Authentication, các flow này **không có bảng các bước và edge case** trong trang gốc. Mỗi flow gồm định nghĩa, khi nào dùng / không dùng, và bảng nên / không nên. Bảng nên / không nên ở đây chi tiết hơn, nhất là phần accessibility.

Quy tắc chung của form (một cột, validation khi rời trường, giữ dữ liệu khi lỗi) nằm ở bài UX Patterns.

## Code confirmation

Code confirmation xác minh người dùng bằng **mã OTP ngắn** gửi qua SMS, email hoặc authenticator app. Các ô nhập tách riêng cho từng ký tự giúp người dùng nhập đúng và xác minh nhanh hơn.

**Khi nào dùng:**

- **2FA:** mã SMS hoặc TOTP dùng cùng với mật khẩu.
- **Xác minh email:** xác nhận quyền sở hữu tài khoản sau khi đăng ký.
- **Đặt lại mật khẩu:** mã ngắn gửi qua SMS hoặc email để cho phép đặt lại.
- **Xác nhận giao dịch:** PIN hoặc mã trước các hành động tài chính nhạy cảm.
- **Mã truy cập:** mã mời hoặc mã quà tặng ngắn để mở khoá nội dung.

**Khi nào không dùng:**

- **Mật khẩu dài hoặc passphrase:** dùng trường mật khẩu thường. Ô tách ký tự chỉ dành cho mã ngắn, có cấu trúc.
- **Nhập chữ tự do:** dùng text field.
- **Mã không rõ độ dài hoặc độ dài thay đổi:** dùng một input một dòng thường.
- **Mã dài hơn 8 số:** tải nhận thức tăng mạnh. Cân nhắc text field có che ký tự.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content & usability** | Autofill SMS bằng `autocomplete="one-time-code"`. Tự nhảy sang ô tiếp theo sau mỗi số. Cho dán cả mã. Backspace để lùi lại. Ô dễ chạm: tối thiểu 44×44px, khuyến nghị 48×48px. Hiện Resend sau 30–60 giây. Nói rõ mã dài bao nhiêu ký tự. | Chặn dán hoặc autofill. Tự submit trước khi người dùng kịp xem lại. Dùng `type="number"` cho ô nhập mã. Xoá hết các số khi có lỗi. Bắt chờ quá lâu mới cho gửi lại. |
| **Accessibility** | Gom các ô bằng `fieldset` và `legend`. Gắn `aria-label` cho từng ô. Thông báo lỗi bằng `aria-live`. Báo tiến độ trong live region. Hỗ trợ autofill OTP. Focus bàn phím di chuyển dễ đoán. | Ẩn ô nhập bằng `aria-hidden`. Chỉ dùng focus để thể hiện tiến độ. Chặn di chuyển bằng Tab. Giữ chặt focus. |
| **Visual design** | Viền ô rõ ràng. Trạng thái focus đậm. Đánh dấu ô đã điền. Các ô đều nhau và thẳng hàng. Thêm dấu ngăn nhóm cho mã dài. | Thu nhỏ vùng chạm. Chỉ dựa vào màu. Để các ô cách nhau quá xa. |
| **Layout & positioning** | Trên mobile, nhóm ô căn giữa, dễ bấm bằng ngón cái. Helper text (thông tin nơi nhận mã) đặt dưới các ô. Lỗi hiện ngay dưới nhóm ô. Resend đặt gần helper text hoặc lỗi. | Kéo giãn nhóm ô trên layout rộng. Đặt nhãn xa các ô nhập. |

## Date input

Date input cho phép nhập nhanh **một ngày đã biết**, bằng trường ngày native hoặc định dạng có cấu trúc như MM/DD/YYYY. Dùng khi gõ bằng bàn phím nhanh hơn chọn trên lịch, ví dụ ngày sinh hoặc ngày hết hạn.

> Lưu ý: trang gốc lấy MM/DD/YYYY làm ví dụ. Bài UX Writing (2) quy định OXU viết tháng bằng chữ, và chỉ dùng dd/mm/yyyy trong bảng dữ liệu và file export. Khi thiết kế ô nhập ngày cho OXU, nên thống nhất định dạng với nhóm UX Writing trước.

**Khi nào dùng:**

- **Ngày đã biết chính xác:** ngày sinh, ngày hết hạn hộ chiếu, ngày hết hạn thẻ.
- **Ngày trong quá khứ xa:** sự kiện hoặc hồ sơ cũ, nơi lật lịch rất mất công.
- **Nhập tuổi hoặc khoảng thời gian:** khi người dùng biết chính xác ngày, không cần xem lịch.
- **Nhập liệu nhiều lần:** form có nhiều ngày cần nhập nhanh.
- **Ngày sinh:** người dùng luôn biết, không cần lịch.

**Khi nào không dùng:**

- **Lên lịch và đặt hẹn:** dùng Date picker để thấy lịch trống và ngữ cảnh.
- **Chọn ngày tương đối** ("Next Monday", "In 3 weeks"): dùng ngôn ngữ tự nhiên hoặc date picker.
- **Khoảng ngày:** dùng component Date range.
- **Cần nhìn thấy các ngày xung quanh:** dạng lịch hữu ích hơn.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content & usability** | Hiện định dạng mong đợi gần trường nhập. Dùng `<input type="date">` khi phù hợp với quy trình. Đặt giới hạn min và max rõ ràng. Với ô nhập tách phần, tự nhảy ô và kiểm tra cả ngày. | Bắt người dùng đoán định dạng. Bắt nhập YYYY-MM-DD trong form thông thường. Chặn gõ ngày trực tiếp. Dùng lịch cho ngày đã biết như ngày sinh. |
| **Accessibility** | Gắn nhãn bằng thuộc tính `for`. Gom các phần bằng `<fieldset>` và `<legend>`. Thêm `aria-label` cho từng phần. Thông báo lỗi bằng `aria-live="polite"`. Hỗ trợ di chuyển bằng phím mũi tên. | Chỉ để định dạng trong placeholder. Ẩn ký tự ngăn cách với công nghệ hỗ trợ. Tự nhảy ô mà focus không đoán được. |
| **Visual design** | Giống style text field của hệ thống. Dấu gạch chéo hoặc chấm rõ nhưng nhẹ. Làm nổi phần đang được nhập. Lỗi dùng màu kèm icon hoặc chữ. | Ẩn nút xoá native. Cỡ chữ dưới 16px trên mobile. |
| **Layout & positioning** | Gợi ý định dạng đặt dưới trường. Các phần ngày nằm trên một dòng. Lỗi hiện dưới ô nhập. | Để ô năm rộng bằng ô ngày và tháng. Gắn nhãn riêng cho từng phần (dùng một legend cho cả nhóm). |

## File input

File input cho phép người dùng chọn và tải lên **một hoặc nhiều file** từ thiết bị một cách an toàn. Dùng cho tải tài liệu, ảnh đại diện, ảnh sản phẩm và tệp đính kèm trong quy trình B2B.

**Khi nào dùng:**

- **Ảnh đại diện:** người dùng chọn ảnh cho tài khoản.
- **Nộp tài liệu:** form cần đính kèm PDF, hợp đồng hoặc giấy tờ tuỳ thân.
- **Tải media:** ảnh hoặc video cho mạng xã hội, sản phẩm thương mại điện tử, thư viện ảnh.
- **Import hàng loạt:** file CSV hoặc JSON để nhập dữ liệu.
- **Đính kèm email:** ứng dụng web mail.

**Khi nào không dùng:**

- **Chụp ảnh trên mobile:** dùng `<input type="file" capture="environment">` hoặc `capture="user"` để mở camera trực tiếp.
- **Chọn file trên cloud:** trình chọn của Google Drive hay Dropbox cần SDK riêng.
- **File rất lớn:** cân nhắc API upload chia nhỏ thay vì input file của form.
- **Nội dung phát trực tiếp:** không phù hợp cho luồng âm thanh, video trực tiếp.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content & usability** | Hiện loại file và giới hạn dung lượng ngay từ đầu. Liệt kê file đã chọn với tên, dung lượng và nút xoá. Có xem trước cho ảnh. Hiện tiến độ với upload lâu. Cho xoá file trước khi gửi. Kiểm tra loại và dung lượng ngay trên trình duyệt. Kéo thả là phần bổ sung, không phải cách duy nhất. | Ẩn tên file đã chọn. Tự upload trước khi người dùng xem lại. Bỏ `<input type="file">` native làm phương án dự phòng. Đợi đến lúc submit mới báo file quá lớn. Bỏ lựa chọn bấm để duyệt file. |
| **Accessibility** | Nhãn nhìn thấy được, gắn với input file. Vùng thả dùng được bằng bàn phím. Thông báo tên file đã chọn bằng `aria-live`. Dùng progressbar truy cập được cho trạng thái upload. Thông báo hoàn tất và lỗi. Nút xoá có nhãn "Remove [filename]". | Chỉ dựa vào kéo thả. Tách nút ra khỏi hỗ trợ bàn phím. Thông báo tiến độ quá dày. |
| **Visual design** | Vùng thả có viền nét đứt rõ ràng. Làm nổi vùng thả khi đang kéo. Icon file cho PDF, ảnh và tài liệu. Trạng thái thành công rõ sau khi upload. Trạng thái lỗi có retry. | Để vùng thả là hành động duy nhất. Viền tương phản thấp. Vùng thả quá nhỏ, khó dùng. |
| **Layout & positioning** | Danh sách file đặt dưới vùng thả. Loại file và giới hạn dung lượng đặt gần input. Với ảnh, hiện ảnh hiện tại cùng các control. | Đặt nút xoá xa từng file. Chỉ hiện số lượng file (phải hiện tên file). |

## Multi-select input

Multi-select input cho phép chọn **nhiều giá trị có sẵn** từ một danh sách được kiểm soát. Các mục đã chọn thường hiện thành tag hoặc chip có thể xoá, các lựa chọn còn lại nằm trong dropdown.

**Khi nào dùng:**

- **Gán category và tag:** gắn tag, nhãn hoặc danh mục cho nội dung.
- **Quản lý quyền và vai trò:** chọn nhiều vai trò cho một người dùng.
- **Bảng lọc:** áp dụng nhiều bộ lọc cùng lúc.
- **Chọn người nhận:** chọn nhiều người nhận email từ danh bạ.
- **Chọn tính năng:** cấu hình module nào được bật.

**Khi nào không dùng:**

- **Chữ tự do có gợi ý:** dùng Autocomplete.
- **Chọn một giá trị trong danh sách nhỏ:** dùng Select/Dropdown hoặc Radio group.
- **Lựa chọn có/không:** dùng Checkbox.
- **Danh sách rất lớn (hơn 1000 mục):** dùng danh sách ảo hoá hoặc cách tìm kiếm trước.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content & usability** | Hiện mục đã chọn thành tag có thể xoá. Thêm ô tìm khi có hơn 10 lựa chọn. Có Select all khi người dùng hay chọn hàng loạt. Hiện số lượng đã chọn với danh sách dài. Xoá tag ngay khi bấm ×. Backspace xoá tag cuối khi ô tìm đang trống. Làm nổi lựa chọn đang focus trong dropdown. Đóng dropdown khi bấm ra ngoài hoặc nhấn Escape. | Dùng `<select multiple>` (Ctrl+click rất khó dùng). Bỏ ô tìm với danh sách hơn 10 mục. Chặn bỏ chọn mà không hướng dẫn rõ. Đóng dropdown sau mỗi lần chọn. Hiện hơn năm tag (dùng badge "+N" cho phần dư). |
| **Accessibility** | Input là combobox với đúng các ARIA state. Dropdown là listbox cho phép chọn nhiều. Mỗi lựa chọn có `aria-selected`. Theo dõi focus bằng `aria-activedescendant`. Thông báo thay đổi lựa chọn bằng `aria-live`. | Ẩn tag đã chọn với trình đọc màn hình. Bỏ `aria-selected` trên các lựa chọn. Chỉ thể hiện trạng thái chọn bằng hình ảnh. |
| **Visual design** | Tag rõ ràng, tương phản cao. Lựa chọn đã chọn có dấu tick nhẹ. Trạng thái đã chọn khác biệt rõ. Màu của tag và dropdown thống nhất. | Thu nhỏ nút xoá dưới kích thước chạm. Chỉ dùng màu để thể hiện đã chọn. Tag quá nặng nề về thị giác. |
| **Layout & positioning** | Tag tự xuống dòng khi chọn thêm. Dropdown căn dưới input. Lật dropdown lên trên để không tràn màn hình. Dùng bottom sheet trên mobile. | Để vùng tag cao mãi không có giới hạn. Hiện dropdown thành danh sách ngang. |

## Search field

Search field giúp người dùng **tìm nhanh nội dung hoặc lệnh**, với ô nhập rõ ràng và lối thoát khi không tìm thấy. Dùng cho tìm kiếm toàn trang, nơi tốc độ, sự rõ ràng và khả năng kiểm soát quan trọng.

**Khi nào dùng:**

- Tìm nội dung trên toàn trang.
- Lọc trong phạm vi một bảng hoặc danh sách.
- Tra nhanh một lệnh hoặc đối tượng.

**Khi nào không dùng:**

- Danh sách ngắn (dưới khoảng 10 mục) mà người dùng lướt mắt là thấy.
- Lọc theo danh mục cố định: dùng Filter panel.
- Chọn một giá trị trong form: dùng dropdown hoặc combobox.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Placeholder có ví dụ rõ ràng, như "Search orders, customers…". Hiện tìm kiếm gần đây và gợi ý khi ô trống. Thông báo không có kết quả kèm bước tiếp theo. | Dùng placeholder làm nhãn duy nhất. Hiện màn hình trống khi không có kết quả. Xoá từ khoá sau khi kết quả tải xong. |
| **Accessibility** | Dùng `role="search"` và input có nhãn. Hỗ trợ phím mũi tên trong danh sách gợi ý và Esc để đóng. Thông báo số lượng kết quả. | Bỏ trạng thái focus. Chuyển focus đi chỗ khác khi người dùng đang gõ. Nút tìm chỉ có icon mà không có tên truy cập được. |
| **Visual design** | Có icon tìm kiếm và nút xoá (×). Làm nổi phần chữ khớp trong gợi ý. Trạng thái loading khi kết quả chậm. | Ô quá hẹp so với từ khoá thường gặp. Nhồi quá nhiều icon hoặc badge vào ô. |
| **Behavior** | Debounce tìm kiếm trực tiếp (khoảng 300ms). Enter để tìm. Giữ bộ lọc và từ khoá khi người dùng quay lại. | Tìm sau mỗi lần gõ phím mà không debounce. Reset bộ lọc khi từ khoá thay đổi. |
| **Layout & positioning** | Tìm kiếm toàn cục đặt ở header. Tìm trong phạm vi đặt ngay trên danh sách được lọc. Mở màn hình tìm kiếm toàn màn hình trên mobile. | Giấu tìm kiếm toàn cục sau nhiều lần bấm. Đổi vị trí ô tìm giữa các breakpoint mà không có lý do. |

## Tag input

Tag input cho phép gõ **từ khoá tự do** rồi biến chúng thành tag có thể xoá. Dùng cho nhãn, kỹ năng, người nhận hoặc từ khoá, khi giá trị không đến từ một danh sách cố định.

**Khi nào dùng:**

- Từ khoá tự do do người dùng tạo, như nhãn hoặc kỹ năng.
- Người nhận email hoặc các danh sách giá trị ngắn khác.
- Từ khoá tìm kiếm kết hợp nhiều từ.

**Khi nào không dùng:**

- Chọn từ danh sách cố định: dùng Multi-select input.
- Chỉ một giá trị: dùng text input.
- Chữ dài hoặc cả câu: dùng text area.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content & usability** | Tạo tag khi nhấn Enter hoặc dấu phẩy. Gợi ý tag đã có khi người dùng gõ. Hiện giới hạn từ đầu, như số tag hoặc số ký tự tối đa. | Tạo tag trùng lặp. Tự ý thay đổi những gì người dùng đã gõ. Cho phép tag rỗng. |
| **Accessibility** | Gắn nhãn cho input và thông báo tag được thêm hoặc xoá bằng live region. Mỗi nút xoá có nhãn như "Remove tag: Design". Backspace xoá tag cuối khi ô nhập đang trống. | Chỉ cho thao tác với tag bằng chuột. Ẩn tag với trình đọc màn hình. |
| **Visual design** | Chip đồng nhất, có icon xoá (×) rõ ràng. Tag không hợp lệ có style lỗi và thông báo. | Chỉ dùng màu để báo tag không hợp lệ. Thu nhỏ nút xoá dưới kích thước chạm. |
| **Layout & positioning** | Tag xuống dòng bên trong trường nhập. Gợi ý hiện dưới input. Đặt chiều cao tối đa và cho cuộn khi có nhiều tag. | Để trường nhập cao mãi không giới hạn. Đặt tag bên ngoài trường mà không có liên kết rõ ràng. |

## Tóm tắt

- **Chọn đúng kiểu input:** mã ngắn thì dùng Code confirmation, ngày đã biết thì dùng Date input (không dùng lịch), danh sách có sẵn thì dùng Multi-select, giá trị tự do thì dùng Tag input.
- **Không bao giờ chặn đường tắt của người dùng:** cho dán, cho autofill, cho gõ trực tiếp, cho bấm để duyệt file song song với kéo thả.
- **Accessibility là phần lớn nhất** của mỗi bảng: nhãn thật, `fieldset`/`legend`, `aria-live`, điều hướng bằng bàn phím, không chỉ dựa vào màu.
- Bài tiếp theo: **Flows (3) — Navigation**: Back to top, Hamburger menu, Load more, Megamenu và Sidebar.
