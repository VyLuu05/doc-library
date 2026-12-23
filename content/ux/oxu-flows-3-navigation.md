---
title: "OXU Design System: Flows (3) — Navigation"
category: OXU Design System
description: Năm flow điều hướng trong OXU gồm Back to top, Hamburger menu, Load more, Megamenu và Sidebar. Mỗi flow có khi nào dùng và nên/không nên.
updatedAt: 2026-12-23
tags: [Design system, OXU, User flow, Navigation]
status: published
order: 12
readTime: 9
series: OXU Design System
---

## Bài này gồm những gì?

Nhóm **Navigation** gồm năm cách giúp người dùng di chuyển trong sản phẩm:

1. **Back to top:** quay lại đầu trang dài.
2. **Hamburger menu:** menu thu gọn trên màn hình nhỏ.
3. **Load more:** tải thêm nội dung khi người dùng yêu cầu.
4. **Megamenu:** bảng điều hướng lớn, chia nhóm.
5. **Sidebar:** điều hướng cố định bên trái cho sản phẩm có nhiều tầng.

Giống nhóm Forms, các flow này không có bảng các bước và edge case trong trang gốc. Mỗi flow gồm định nghĩa, khi nào dùng / không dùng, và bảng nên / không nên.

Quy tắc điều hướng tổng thể của OXU (header, app rail, sidebar tối đa hai cấp, breadcrumbs) nằm ở bài UX Patterns. Bài này đi sâu vào từng component điều hướng.

> Lưu ý: trang gốc viết nhãn nút Load more theo kiểu Title Case ("Load More", "Show More"). Theo quy tắc sentence case ở bài UX Writing (2), trên giao diện OXU nên viết "Load more", "Show more". Bài này dùng sentence case.

## Back to top

Back to top giúp người dùng **quay lại đầu trang nhanh** sau khi đọc nội dung dài hoặc liên tục. Đặt nút nổi ở **góc dưới bên phải**, cố định một vị trí, để điều hướng dễ hơn và giảm ma sát.

**Khi nào dùng:** giảm công cuộn trên trang dài và giúp người dùng không bị lạc.

- Trang nhiều nội dung, cuộn sâu.
- Cần quay nhanh về header hoặc menu điều hướng.
- Trang tài liệu, blog hoặc trang danh mục.

**Khi nào không dùng:**

- Trang ngắn, ít cuộn.
- Đã có sticky navigation để quay lại.
- Độ dài trang không gây khó khăn khi cuộn.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Dùng mũi tên lên rõ ràng. Chỉ hiện nút sau khi đã cuộn một đoạn đáng kể. Ẩn nút khi ở gần đầu trang. Thêm nhãn truy cập được, như `aria-label="Back to top"`, khi không có chữ. | Luôn hiện nút trên trang ngắn. Dùng icon hoặc nhãn mơ hồ. Để nút nổi đè lên control khác. Chỉ dựa vào màu để thể hiện trạng thái. |
| **Accessibility** | Hỗ trợ bàn phím với Enter và Space. Độ tương phản màu cao. Có `aria-label` rõ ràng hoặc chữ hiển thị. Giữ focus hợp lý sau khi cuộn. | Dùng animation phức tạp hoặc tương tác ẩn. Đè lên các phần giao diện quan trọng. Bỏ trạng thái focus. |
| **Visual design** | Icon hoặc nhãn dễ nhận ra. Style thống nhất với design system. Có trạng thái hover và focus rõ ràng. Vị trí cố định ở góc dưới bên phải. | Che nội dung chính. Vùng chạm nhỏ hơn 44×44px. Dùng icon khó hiểu thay cho mũi tên lên. |
| **Mobile & touch** | Vùng chạm 44×44px. Đặt trong vùng ngón cái dễ với tới. Không đè lên navigation hoặc nút chat. Chừa khoảng cách an toàn với mép màn hình. | Đặt ở góc khó với trên màn hình lớn. Dựa vào hover trên mobile. Nhồi nhiều icon nổi ở phần dưới màn hình. |
| **Layout & positioning** | Cố định nút theo viewport khi người dùng cuộn. Khoảng cách với mép nhất quán để căn chỉnh gọn gàng. Không đè lên sticky footer hoặc widget chat. | Để nút xê dịch khi cuộn. Gắn nút vào nội dung có thể bị cuộn khuất. |

## Hamburger menu

Hamburger menu là **icon điều hướng gọn (☰)** dùng để mở hoặc đóng một menu ẩn trên mobile và màn hình nhỏ. Nó giúp người dùng B2B truy cập điều hướng chính mà không chiếm diện tích màn hình quý giá.

**Khi nào dùng:** layout mobile và responsive cần truy cập gọn vào điều hướng chính.

- Màn hình nhỏ, ít chỗ theo chiều ngang.
- Điều hướng phức tạp, không vừa một hàng.
- Sản phẩm responsive, dashboard hoặc web app có nhiều section.

**Khi nào không dùng:** khi điều hướng cần luôn hiện ra và dễ thấy ngay.

- Điều hướng đơn giản, chỉ 3–4 mục hiển thị.
- Trải nghiệm chỉ dành cho desktop hoặc màn hình lớn.
- Tác vụ cần dễ tìm thấy, nơi điều hướng bị ẩn có thể làm người dùng chậm lại.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Dùng icon ba gạch (☰) dễ nhận ra hoặc nút có chữ ("Menu"). Điều hướng cấp cao ngắn, dễ lướt. Nhóm các mục liên quan theo cấu trúc rõ ràng. Làm nổi trang hoặc section đang xem. | Giấu hành động quan trọng trong menu. Lồng điều hướng sâu hơn hai cấp. Dùng icon khó hiểu mà không có nhãn. |
| **Accessibility** | Dùng `<button>` native với ARIA state. Giữ focus bên trong panel menu khi đang mở. Đóng bằng Escape và trả focus về nút. Nhãn mở/đóng rõ ràng. | Dùng `<div>` hoặc `<span>` làm nút bật tắt. Để focus thoát ra ngoài lớp phủ đang mở. Bỏ trạng thái focus. Chỉ dựa vào icon. |
| **Visual design** | Trạng thái mở/đóng rõ ràng. Vị trí nút nhất quán. Làm tối nền phía sau để tập trung vào panel. Thống nhất với design system. | Vùng chạm nhỏ hơn 44×44px. Chuyển cảnh chậm hoặc giật. Che nội dung cố định quan trọng. |
| **Mobile & touch** | Vùng chạm tối thiểu 44×44px. Hỗ trợ thao tác vuốt tự nhiên. Khoá cuộn trang khi menu mở. Link dễ chạm. | Đặt nút ở chỗ khó với. Dựa vào hover. Cắt cụt menu dài (hãy cho cuộn). |
| **Layout & positioning** | Nút luôn hiện trên header. Panel dùng vị trí cố định. Hướng chuyển động theo hướng đọc. | Xung đột với sticky header hoặc footer. Để nút xê dịch khi người dùng cuộn. |

## Load more

Load more cho phép người dùng **yêu cầu thêm nội dung** thay vì tải tất cả ngay từ đầu. Cách này giúp trang tải lần đầu nhanh hơn và cho người dùng thêm nội dung khi họ cần.

**Khi nào dùng:** khi người dùng cần truy cập thêm nội dung từng bước, có kiểm soát, mà không làm trang quá tải. Khi đã tải hết, **bỏ nút Load more** hoặc hiện "No more results".

- Tập nội dung lớn cần tải theo đợt.
- Hiệu năng tốt hơn khi tải ít mục trước.
- Người dùng nên được kiểm soát, thay vì infinite scroll.

**Khi nào không dùng:**

- Danh sách nhỏ, tải hết từ đầu được.
- Cần so sánh các mục: dùng phân trang.
- Nội dung thời gian thực cần cập nhật liên tục.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Báo hiệu rõ là còn nội dung. Dùng nhãn trực tiếp: Load more, Show more hoặc See more results. Chuyển cảnh khi tải mượt mà. | Dùng nhãn mơ hồ như Click here. Tải quá nhiều mục trong một đợt. Để layout bị xáo trộn khi nội dung được tải. |
| **Accessibility** | Hỗ trợ bàn phím với Tab và Enter. Thông báo cập nhật bằng `aria-live`. Phản hồi loading rõ ràng. Chuyển focus tới nội dung vừa tải. | Giữ chặt focus ở nút. Dùng infinite scroll mà không có Load more dự phòng. Chỉ dựa vào màu. |
| **Visual design** | Đặt Load more dưới nội dung. Phản hồi loading rõ ràng. Khoảng cách và căn chỉnh nhất quán. | Nút khó bấm trên mobile. Layout bị nhảy đột ngột. |
| **Layout & positioning** | Đặt Load more ở các điểm ngắt hợp lý. Thêm mục mới **sau** nội dung hiện có. Giữ nguyên vị trí đang xem trong danh sách. | Chèn nội dung **phía trên** vùng đang xem. Tải nội dung ngoài màn hình mà không có xác nhận bằng hình ảnh. |

## Megamenu

Megamenu cho người dùng truy cập nhanh vào **điều hướng đã chia nhóm** từ một panel mở rộng. Dùng cho sản phẩm B2B có danh mục phức tạp, cấu trúc nhiều tầng hoặc hành trình nhiều nội dung.

**Khi nào dùng:** điều hướng B2B phức tạp, cần truy cập nhanh và có cấu trúc vào các lựa chọn đã nhóm.

- Nền tảng doanh nghiệp, tính năng chia theo lĩnh vực.
- Sản phẩm SaaS có hành trình sản phẩm hoặc dịch vụ nhiều lớp.
- Trang nhiều nội dung, cấu trúc danh mục rõ ràng.

**Khi nào không dùng:**

- Điều hướng đơn giản, ít link.
- Flow chỉ dành cho mobile, màn hình hạn chế.
- Hành trình dựa vào tìm kiếm, người dùng bỏ qua bước duyệt.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Nhóm link theo danh mục kinh doanh rõ ràng. Panel có 3–5 cột. Nhãn ngắn gọn, khớp với tiêu đề trang. | Dùng danh sách link không sắp xếp. Gọi tên danh mục khác nhau giữa menu và trang. Nhồi quá nhiều link vào mỗi cột. |
| **Accessibility** | Đặt ARIA state trên nút kích hoạt. Hỗ trợ điều hướng bằng bàn phím và đóng bằng Escape. Mọi link đều tới được bằng Tab. | Chỉ mở được bằng hover. Giữ chặt focus trong panel. Cho focus vào tiêu đề danh mục tĩnh. |
| **Visual design** | Thứ bậc và khoảng cách rõ ràng. Tách panel bằng viền hoặc bóng nhẹ. Độ rộng các cột nhất quán. | Panel cao hơn viewport. Chữ quá nhỏ. Panel tách rời khỏi nút kích hoạt. |
| **Mobile & touch** | Dùng accordion hoặc danh sách xếp chồng trên mobile. Chạm để mở, không dùng hover. Vùng chạm tối thiểu 44×44px. | Layout nhiều cột trên màn hình hẹp. Dựa vào hover trên mobile. Giấu lối vào sau thao tác cử chỉ phức tạp. |
| **Layout & positioning** | Panel đặt ngay dưới thanh điều hướng, không có khe hở. Định vị absolute hoặc fixed theo container điều hướng. Căn theo mép thanh điều hướng, giữ đường di chuột rõ ràng. | Để panel tràn ra ngoài màn hình (hãy cho cuộn khi cần). Để khe hở giữa nút kích hoạt và panel. |

## Sidebar

Sidebar cho phép **truy cập cố định** vào điều hướng chính trong sản phẩm B2B phức tạp. Dùng để tổ chức cấu trúc nhiều tầng mà vẫn giữ các section cốt lõi luôn hiện và dễ tới.

**Khi nào dùng:** truy cập cố định vào điều hướng B2B có cấu trúc và cây sản phẩm nhiều tầng.

- Nền tảng admin có nhiều module và settings.
- Trung tâm tài liệu, điều hướng theo chương.
- Sản phẩm SaaS có báo cáo, file hoặc workspace.

**Khi nào không dùng:**

- Điều hướng đơn giản, ít hơn sáu mục.
- Flow ưu tiên mobile, phù hợp hơn với bottom tabs.
- Nội dung cần đắm chìm, điều hướng nên được ẩn đi.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Nhóm mục theo lĩnh vực kinh doanh, nhãn section ngắn. Nhãn khớp với tiêu đề trang. Mục hay dùng nhất đặt lên đầu. | Liệt kê mục không nhóm. Dùng tên khác nhau ở sidebar và trên trang. Lồng sâu hơn hai cấp. |
| **Accessibility** | Bọc sidebar trong thẻ `nav` có nhãn. Đánh dấu mục hiện tại bằng `aria-current="page"`. Thông báo trạng thái mở/thu gọn của các nhóm. | Chỉ dựa vào icon khi sidebar thu gọn (hãy thêm tooltip). Bỏ trạng thái focus. |
| **Visual design** | Làm nổi rõ mục đang chọn. Icon nhất quán cho các mục cấp cao. Tách nhóm bằng khoảng cách hoặc đường kẻ. | Dùng hơn một kiểu làm nổi. Chữ tương phản thấp cho các mục không chọn. |
| **Mobile & touch** | Chuyển sidebar thành drawer hoặc hamburger menu trên màn hình nhỏ. Vùng chạm tối thiểu 44×44px. | Hiện sidebar cố định trên mobile. Dựa vào hover để hiện các mục. |
| **Layout & positioning** | Giữ sidebar cố định bên trái khi nội dung cuộn. Có chế độ thu gọn (chỉ icon) trên desktop. Nhớ trạng thái thu gọn giữa các phiên. | Để sidebar cuộn theo nội dung trang. Làm nội dung xê dịch bất ngờ khi sidebar mở hoặc đóng. |

## Tóm tắt

- Chọn kiểu điều hướng theo **độ phức tạp và kích thước màn hình**: Sidebar cho sản phẩm nhiều tầng trên desktop, Hamburger menu trên mobile, Megamenu cho nhiều danh mục, Back to top và Load more cho trang dài.
- Ba quy tắc lặp lại ở mọi flow: **vùng chạm tối thiểu 44×44px**, **không dựa vào hover**, **không bỏ trạng thái focus**.
- Tên phải khớp nhau: nhãn trong menu và sidebar phải giống tiêu đề trang mà nó dẫn tới.
- Bài tiếp theo: **Flows (4) — Data Display**: Comparison table, Dashboard layout, Filter panel, Data table và Timeline.
