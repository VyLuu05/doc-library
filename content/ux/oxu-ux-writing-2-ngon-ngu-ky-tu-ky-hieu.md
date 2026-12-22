---
title: "OXU Design System: UX Writing (2) — Ngôn ngữ, ký tự, ký hiệu"
category: OXU Design System
description: Quy tắc dấu câu, ký hiệu, viết hoa, bảng thuật ngữ, khoảng trắng, số, tiền tệ, ngày, giờ và giới hạn ký tự khi viết chữ trên giao diện OXU.
updatedAt: 2026-12-22
tags: [Design system, OXU, UX writing]
status: published
order: 7
readTime: 10
series: OXU Design System
---

## Bài này dùng để làm gì?

Bài 1 nói về **cách viết**: nguyên tắc, giọng văn, ngữ pháp. Bài này nói về **cách trình bày**: dấu câu, ký hiệu, viết hoa, số, tiền, ngày giờ và độ dài chữ.

Đây là phần nên **mở ra tra cứu** mỗi khi viết chữ cho giao diện, không cần nhớ hết.

Nhắc lại bối cảnh: OXU dành cho **khách hàng B2B ở châu Âu**, giao diện **chỉ dùng tiếng Anh**, chính tả **US English** (organize, color, canceled). Mọi chuỗi chữ được viết sao cho sau này dịch được: câu đầy đủ, không ghép chuỗi, chừa chỗ cho chữ dài ra.

## Dấu câu

| Dấu | Cách dùng trong OXU |
| --- | --- |
| **Dấu chấm (.)** | Kết thúc câu đầy đủ trong nội dung, helper text và thông báo. **Không** dùng trong nhãn nút, tiêu đề, mục menu hay nhãn ngắn. |
| **Dấu hỏi (?)** | Kết thúc câu hỏi trực tiếp, ví dụ tiêu đề dialog xác nhận: "Delete this workspace?" |
| **Dấu chấm than (!)** | Tránh dùng trong giao diện. Tối đa một dấu, chỉ khi thật sự đáng chúc mừng (ví dụ hoàn tất onboarding). **Không bao giờ** dùng trong lỗi hay cảnh báo. |
| **Dấu ba chấm (…)** | Dùng ký tự đơn (…) cho **trạng thái đang xử lý** ("Saving…") và chữ bị cắt. Không dùng với nghĩa "vân vân" trong danh sách. |
| **Dấu hai chấm (:)** | Mở đầu danh sách, cặp nhãn–giá trị hoặc lời giải thích: "Status: Active". |
| **Dấu phẩy (,)** | Ngăn cách các mục và các vế câu. Dùng **Oxford comma**: "Owner, Status, and Workspace". |
| **Dấu chấm phẩy (;)** | Tránh dùng trong giao diện. Tách thành hai câu. |
| **Gạch nối (-)** | Nối từ ghép: "sign-in page", "two-factor". Không có khoảng trắng hai bên. |
| **Gạch ngang en dash (–)** | Thể hiện khoảng, không có khoảng trắng: "1–10", "09:00–17:00", "Mon–Fri". |
| **Ngoặc đơn ( )** | Thêm thông tin phụ ngắn: "Member ID (optional)". Tránh để chữ dài trong ngoặc. |
| **Ngoặc kép (" ")** | Dùng cho dữ liệu người dùng nhập hoặc tên file. **Tên phần tử giao diện** thì in đậm thay vì đặt trong ngoặc kép: Select **Save changes**. |
| **Dấu & (ampersand)** | Chỉ dùng trong tên riêng hoặc khi rất thiếu chỗ (ví dụ nhãn tab). Còn lại viết "and". |

## Ký hiệu

**Tránh thay chữ bằng ký hiệu toán học** trong câu. Ký hiệu có thể được hiểu theo nhiều cách và làm khách hàng bối rối.

| Ký hiệu | Viết thành | Ngoại lệ |
| --- | --- | --- |
| `>` | more than, over, above | Bộ lọc và bảng dữ liệu thiếu chỗ |
| `<` | less than, fewer than, under | Bộ lọc và bảng dữ liệu thiếu chỗ |
| `≥` / `≤` | at least / at most | Bộ lọc và bảng dữ liệu thiếu chỗ |
| `=` | equals, is | Công thức và rule builder |
| `≠` | is not | Rule builder |
| `/` | or, per | Giá ("$20/month") và cặp thuật ngữ ("Read/Write") |

## Viết hoa

- Dùng **sentence case** cho mọi chữ trên giao diện: nút, tiêu đề, tab, mục menu, nhãn và tooltip. Ví dụ: **Save changes**, **Invite team members**, không viết "Save Changes".
- Viết hoa **danh từ riêng**: tên sản phẩm, gói dịch vụ, công ty (**OXU Ecosystem**, **AI Copilot**), tên quốc gia và ngôn ngữ.
- Danh từ chung viết thường, **kể cả khi đó là đối tượng của OXU**: customer, member, user, group, organization, workspace. Chỉ viết hoa khi đứng đầu câu hoặc đầu nhãn.
- **Từ viết tắt** viết hoa toàn bộ: API, B2B, QR, SSO. Từ viết tắt ít gặp thì viết đầy đủ ở lần đầu.
- Sau dấu hai chấm, chỉ viết hoa chữ đầu nếu phía sau là một câu đầy đủ: "**Next step:** Review the integration guide."
- **Không** dùng ALL CAPS để nhấn mạnh.

## Bảng thuật ngữ OXU

Mỗi hành động và đối tượng chỉ dùng **một thuật ngữ đã được duyệt**. Thuật ngữ mới phải được thêm vào bảng này trước khi dùng trong sản phẩm.

| Dùng | Không dùng | Ghi chú |
| --- | --- | --- |
| **Sign in / Sign out** | Log in, Login, Log out | Dùng "sign-in" khi là danh từ hoặc tính từ: "sign-in page". |
| **Create account** | Register, Sign up now | "Sign up" chấp nhận được trong nội dung marketing. |
| **Delete** | Erase, Destroy | Mất vĩnh viễn. Dùng **Remove** khi đối tượng vẫn còn ở nơi khác (ví dụ gỡ member khỏi workspace). |
| **Cancel** | Abort, Close (khi huỷ một hành động) | Đóng dialog hoặc form khi **không mất gì**, hoặc dừng một thao tác. |
| **Discard / Discard changes** | Cancel (khi sẽ mất thay đổi chưa lưu) | Đóng dialog hoặc form và **mất thay đổi chưa lưu**. |
| **Save / Save changes** | Submit, Apply (khi lưu settings) | Chỉ dùng **Apply** cho bộ lọc. |
| **Select** | Click, Tap, Hit | Không phụ thuộc thiết bị. |
| **Workspace** | Space, Environment | Vùng chứa cấp cao nhất của một nhóm khách hàng. |
| **Organization admin** | Super user, Owner (trừ khi vai trò đúng là Owner) | Khớp với tên vai trò trong flow Team Invite & Roles. |
| **Email** | E-mail, e-mail address | Nhãn trường nhập dùng "Email address". |

> Nói đơn giản: Delete là mất hẳn, Remove là gỡ ra nhưng vẫn còn ở chỗ khác. Cancel là đóng mà không mất gì, Discard là đóng và bỏ thay đổi.

## Khoảng trắng

- **Một khoảng trắng** giữa các từ và sau dấu câu.
- **Không có khoảng trắng** trước dấu câu: "Saved." không viết "Saved .".
- Có khoảng trắng giữa số và đơn vị: "10 MB", "5 min". Ngoại lệ: "%" và ký hiệu tiền tệ ("50%", "$20").

## Số

- Dùng **chữ số** cho mọi con số trên giao diện ("3 members"), trừ khi con số đứng đầu câu.
- **Dấu phẩy** ngăn hàng nghìn, **dấu chấm** cho phần thập phân: **1,250.50**.
- Chỉ rút gọn số lớn trong chế độ xem gọn: **1.2K**, **3.4M**. Hiện giá trị đầy đủ trong tooltip.
- Phần trăm viết liền: **60%**.
- Số nhiều đúng ngữ pháp: "1 member", "2 members", "0 members". Không bao giờ viết "member(s)".

## Tiền tệ

- Giá OXU tính bằng **USD**.
- Ký hiệu **$** đặt ngay trước số tiền, không có khoảng trắng: **$1,250.00**.
- Hoá đơn, biên nhận và trang thanh toán hiện **hai chữ số thập phân**. Trong nội dung marketing và thẻ gói dịch vụ có thể bỏ ".00" (**$20/month**).
- Vì khách hàng ở châu Âu, ghi thêm **USD** ở những chỗ "$" có thể bị nhầm với đồng đô la khác, như hoá đơn và xác nhận thanh toán: **$1,250.00 USD**.
- Nói rõ giá **đã gồm hay chưa gồm VAT**: "$20/month, excl. VAT".
- Chu kỳ thanh toán viết **/month** và **/year**, và "per user" khi tính giá theo người dùng.

## Ngày

- Viết **tháng bằng chữ** để tránh nhầm giữa định dạng châu Âu và Mỹ: **15 Sep** trong giao diện gọn, **15 September** trong đoạn văn.
- Trên giao diện, **bỏ năm** nếu là năm hiện tại: **15 Sep**. Ghi năm khi khác năm, và **luôn ghi năm** trong hoá đơn, biên nhận, hợp đồng, văn bản pháp lý, file export và email (những thứ có thể được đọc lại sau): **15 Sep 2026**.
- Chỉ dùng **dd/mm/yyyy** trong bảng dữ liệu và file export cần định dạng số, và ghi rõ định dạng ở tên cột.
- Dùng **thời gian tương đối** cho sự kiện gần đây: "Just now", "5 min ago", "Yesterday". Hiện ngày giờ chính xác trong tooltip.
- Khoảng ngày dùng en dash: **15–20 Sep**.

## Giờ

- Dùng **định dạng 24 giờ** có dấu hai chấm: **09:30**, **17:00**.
- Trên giao diện, hiện giờ theo **múi giờ địa phương** của người dùng (lấy từ hồ sơ), không ghi tên múi giờ.
- **Chỉ ghi múi giờ** khi người ở nhiều múi giờ cùng đọc một mốc giờ: email, thông báo bảo trì, sự kiện đã lên lịch, audit log. Dùng đúng ký hiệu theo mùa (**CET** vào mùa đông, **CEST** từ cuối tháng 3 đến cuối tháng 10) hoặc **UTC** kèm độ lệch: **01:00–02:00 CEST**, **01:00–02:00 UTC+2**.
- Thời lượng viết bằng chữ số và đơn vị ngắn: **2 h 15 min**, **45 s**. Trong đoạn văn thì viết đầy đủ: "about 5 minutes".
- Đồng hồ đếm và media dùng **hh:mm:ss** hoặc **mm:ss**: **08:14:59**, **45:30**.

## Giới hạn ký tự

| Thành phần | Tối đa khuyến nghị |
| --- | --- |
| **Nhãn nút** | 2–3 từ, khoảng **20 ký tự** |
| **Tiêu đề card / slim hero** | **40 ký tự** |
| **Tooltip** | **150 ký tự**. Dài hơn thì dùng dialog |
| **Toast / notification** | Khoảng **90 ký tự**, một câu |
| **Link trong banner** | **3 từ** |
| **Chip / tag** | **20 ký tự** |
| **Tiêu đề email** | Khoảng **50 ký tự** |
| **SMS** | **160 ký tự**, tính cả tên người gửi |

Khi dựng layout, chừa khoảng **30% chỗ trống** cho dữ liệu dài hơn để chữ có chỗ giãn ra.

## Tóm tắt

- Nút, tiêu đề, nhãn: **sentence case, không dấu chấm**. Câu đầy đủ mới có dấu chấm.
- Không dùng dấu chấm than trong lỗi, không dùng ký hiệu toán học thay chữ.
- Một thuật ngữ cho một việc: **Sign in**, **Delete/Remove**, **Cancel/Discard**, **Save**, **Select**.
- Số: 1,250.50. Tiền: **$1,250.00 USD**, nói rõ VAT. Ngày: **15 Sep 2026**. Giờ: **09:30**, 24 giờ, múi giờ địa phương.
- Bài tiếp theo: **UX Writing (3)**, câu chữ mẫu cho từng tình huống cụ thể.
