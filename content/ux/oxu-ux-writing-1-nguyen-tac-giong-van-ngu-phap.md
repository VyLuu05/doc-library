---
title: "OXU Design System: UX Writing (1) — Nguyên tắc, giọng văn, ngữ pháp"
category: OXU Design System
description: UX writing trong OXU gồm những gì, 5 nguyên tắc viết, voice và tone theo từng tình huống, và 13 quy tắc ngữ pháp kèm ví dụ nên và không nên.
updatedAt: 2026-12-22
tags: [Design system, OXU, UX writing]
status: published
order: 6
readTime: 12
series: OXU Design System
---

## UX writing là gì?

**UX Writing (UXW)** là toàn bộ chữ mà người dùng nhìn thấy hoặc nghe thấy khi dùng OXU. Mục đích của nó là **dẫn đường cho người dùng** và giúp công việc của họ dễ nhất có thể.

Hướng dẫn UX Writing của OXU giúp viết ra trải nghiệm **rõ ràng, hiệu quả, đáng tin và hữu ích** cho khách hàng B2B và đối tác trong hệ sinh thái.

Bộ hướng dẫn gồm một trang chính và bốn trang chi tiết. Series này chia thành ba bài:

1. **Bài này:** trang chính, Voice and tone, Grammar.
2. **Bài 2:** Language, Characters, and Symbols (dấu câu, viết hoa, thuật ngữ, số, tiền, ngày giờ, giới hạn ký tự).
3. **Bài 3:** Specified Cases (câu chữ mẫu cho từng tình huống cụ thể).

## Phạm vi

- **Ngôn ngữ:** giao diện OXU **chỉ dùng tiếng Anh**. Hiện chưa dịch, nhưng mọi chuỗi chữ được viết sao cho **sau này dịch được**: câu đầy đủ, không ghép chuỗi, chừa chỗ cho chữ dài ra. Dùng chính tả **US English** (organize, color, canceled).
- **Thị trường:** khách hàng B2B ở **châu Âu**, nhiều người đọc tiếng Anh như **ngôn ngữ thứ hai**.
- **Tiền tệ:** **USD**, ví dụ **$1,250.00 USD**.
- **Ngày và giờ:** tháng viết bằng chữ (**15 Sep**). Thêm năm khi khác năm hiện tại, và luôn thêm năm trong hoá đơn, văn bản pháp lý, file export và email. Giờ dùng **định dạng 24 giờ** theo múi giờ địa phương của người dùng (**09:30**). Chỉ ghi múi giờ khi người ở nhiều múi giờ cùng đọc một mốc giờ.

## UX writing bao gồm những gì?

Gần như mọi chữ trên sản phẩm đều thuộc phạm vi UX writing. Hướng dẫn liệt kê 20 loại:

| Nhóm | Gồm |
| --- | --- |
| **Truy cập** | Đăng ký, đăng nhập, khôi phục mật khẩu; thông báo quyền truy cập; điều khoản, đồng ý và quyền riêng tư |
| **Khi có vấn đề** | Thông báo lỗi và mã lỗi; cảnh báo; dialog xác nhận |
| **Phản hồi** | Thông báo thành công và trạng thái hoàn tất; loading và tiến độ; toast, notification, thông báo trong app |
| **Giao diện** | Nút và link; nhãn form, placeholder, helper text; nhãn điều hướng và menu; gợi ý tìm kiếm và bộ lọc; tooltip và trợ giúp theo ngữ cảnh; empty state |
| **Hướng dẫn** | Onboarding và tutorial |
| **Liên lạc** | Email và SMS; thông báo thanh toán, hoá đơn, gói dịch vụ |
| **Chuyên biệt** | Nội dung và trạng thái do AI tạo; nhãn accessibility và alt text |

## 5 nguyên tắc viết

- **Rõ ràng (Be clear):** dùng ngôn ngữ đơn giản, trực tiếp, câu chủ động. Giải thích thuật ngữ kỹ thuật khi buộc phải dùng.
- **Ngắn gọn (Be concise):** bỏ chữ thừa nhưng giữ đủ ý. Đặt thông tin quan trọng nhất lên đầu.
- **Đáng tin (Be trustworthy):** chính xác, minh bạch và cụ thể về quy trình, dữ liệu, quyền, thanh toán và kết quả. Không bao giờ giấu chi tiết quan trọng.
- **Có tính người (Be human):** giọng chuyên nghiệp, tôn trọng, dễ gần. Chỉ thêm sự ấm áp khi nó giúp thông điệp. Thông báo nghiêm trọng hoặc gấp phải giữ nghiêm túc và nói rõ cần làm gì.
- **Hữu ích (Be useful):** giúp khách hàng làm xong việc. Nói cho họ biết chuyện gì đã xảy ra, họ làm gì tiếp, và kết quả sẽ ra sao.

## Chuẩn viết

- **Thuật ngữ nhất quán:** mỗi hành động, đối tượng và trạng thái chỉ dùng **một từ đã được duyệt**. Xem bảng thuật ngữ ở bài 2.
- **Sentence case:** chỉ viết hoa chữ đầu câu và danh từ riêng, ở mọi chữ trên giao diện. Viết **Save changes**, không viết "Save Changes".
- **Tập trung vào kết quả:** mô tả điều khách hàng đạt được, không mô tả việc sửa lỗi hay vấn đề nội bộ.
- **Nói về vấn đề theo hướng xây dựng:** trong thông báo, giải thích chuyện gì đã xảy ra và cách sửa, thay vì dùng từ mơ hồ như "error" hay "incident". Chỉ dùng "Error" làm nhãn trạng thái. Nói thẳng với hành động vĩnh viễn: "This can't be undone".
- **CTA hành động được:** nút và link bắt đầu bằng **động từ mạnh** mô tả bước tiếp theo: **Create account**, **Invite member**, **Review request**, **Make payment**.
- **Tôn trọng giới hạn ký tự:** theo giới hạn cho nút, tooltip, toast, email và SMS (xem bài 2).

## Voice: OXU luôn là ai

**Người đọc** là các doanh nghiệp B2B SaaS ở châu Âu: lãnh đạo, quản lý và chuyên viên đang tìm giải pháp công nghệ để tối ưu vận hành, cải thiện trải nghiệm khách hàng và mở rộng kinh doanh. Nhiều người đọc tiếng Anh như ngôn ngữ thứ hai, nên **tiếng Anh đơn giản** rất quan trọng.

Voice và tone nhất quán giúp OXU truyền tải thương hiệu một cách chuyên nghiệp và đáng tin ở mọi điểm chạm, giúp khách hàng hiểu giá trị sản phẩm và tự tin khi dùng. Hãy tập trung vào **nhu cầu và mục tiêu kinh doanh** của khách hàng, không chỉ vào tính năng.

**Voice** là tính cách của OXU. Nó **giữ nguyên ở mọi nơi**.

| OXU là | OXU không phải |
| --- | --- |
| **Rõ ràng:** ngôn ngữ đơn giản, thuật ngữ được giải thích | Mơ hồ, đầy biệt ngữ |
| **Đáng tin:** chính xác, cụ thể, thành thật về giới hạn | Hứa quá mức, thổi phồng |
| **Chuyên nghiệp:** tôn trọng chuyên môn của khách hàng | Cứng nhắc, quan liêu, hoặc quá suồng sã |
| **Hữu ích:** tập trung vào bước tiếp theo và kết quả | Đổ lỗi, hoặc bỏ mặc người dùng |

## Tone: voice thay đổi theo tình huống

**Tone** là cách voice thích ứng với từng tình huống. Chọn tone theo việc khách hàng đang làm và cảm xúc của họ lúc đó.

| Tình huống | Tone | Ví dụ |
| --- | --- | --- |
| **Onboarding** | Chào đón, khích lệ, ngắn | "Let's set up your workspace. It takes about 3 minutes." |
| **Thành công** | Tích cực, cụ thể, không quá phấn khích | "Workspace connected. 248 records are ready to sync." |
| **Thông tin** | Trung tính, trực tiếp | "Syncs run every 15 minutes." |
| **Cảnh báo** | Bình tĩnh, rõ về rủi ro và việc cần làm | "Your plan renews in 3 days. Update your payment method to avoid interruption." |
| **Lỗi** | Bình tĩnh, giúp đỡ, không bao giờ đổ lỗi | "We couldn't sync 12 records. Review them and try again." |
| **Hành động phá huỷ** | Nghiêm túc, chính xác về hậu quả | "Delete this workspace? Members will lose access. This can't be undone." |
| **Empty state** | Thân thiện, hướng tới hành động | "No projects yet. Create your first project to get started." |
| **Thanh toán và pháp lý** | Trang trọng, chính xác, minh bạch | "Your plan renews on 15 Oct 2026 for $240.00 USD, excl. VAT." |

> Nói đơn giản: voice là "OXU là ai", không đổi. Tone là "OXU nói thế nào lúc này", đổi theo tình huống.

## Phong cách viết B2B

Giải thích công nghệ phức tạp bằng ngôn ngữ đơn giản, gắn tính năng với **kết quả kinh doanh đo được**, và tôn trọng chuyên môn của người đọc. Chuyên nghiệp nhưng không cứng nhắc, tự tin nhưng không hứa quá, dễ gần nhưng không suồng sã.

Checklist cho chữ B2B:

- **Hướng tới kinh doanh:** gắn tính năng với mục tiêu và kết quả đo được của khách hàng.
- **Nhất quán:** cùng một hành động thì cùng thuật ngữ và cùng cấu trúc câu.
- **Dễ lướt:** dùng tiêu đề, đoạn ngắn và in đậm có ý nghĩa.
- **Dễ đọc, dễ dịch sau này:** tránh thành ngữ, tiếng lóng, kiểu hài hước phụ thuộc văn hoá và cách nói chỉ người Mỹ hiểu (ví dụ "ballpark", "touch base").
- **Chi tiết sâu để ở Knowledge Base:** chữ trên giao diện giữ ngắn, link tới bài trợ giúp nếu cần thêm.
- **Được review:** nhờ đồng nghiệp hoặc chuyên gia nghiệp vụ kiểm tra độ chính xác và rõ ràng trước khi đăng.

| Nên | Không nên |
| --- | --- |
| Automate approvals to cut review time. | Leverage our revolutionary, best-in-class approval engine! |
| This file is larger than 25 MB. Upload a smaller file. | Oops! Something went wrong with your upload. |
| You don't have permission to edit this project. Ask the project owner for access. | Access denied. |

## Ngữ pháp

Quy tắc ngữ pháp giúp trải nghiệm dễ nhất có thể cho khách hàng doanh nghiệp, tránh hiểu nhầm, và giảm câu hỏi gửi về bộ phận hỗ trợ vì chữ khó hiểu.

| Quy tắc | Nên | Không nên |
| --- | --- | --- |
| Dùng **câu chủ động**, rõ ai làm gì. | We couldn't save your changes. | Your changes could not be saved. |
| Gọi người dùng là **"you"**, OXU là **"we"**. Dùng "OXU" trong văn bản pháp lý, thanh toán và thông báo hệ thống. | You can invite up to 10 members. | The user can invite up to 10 members. |
| Dùng **cụm ngắn** cho thông báo trạng thái và nhãn, miễn nghĩa vẫn rõ. | Request submitted. | Your request has been submitted successfully! |
| Đặt **mục tiêu hoặc điều kiện trước**, hành động sau. | To receive a confirmation email, submit a service request. | Submit a service request if you would like to receive a confirmation email. |
| Dùng **thì hiện tại** cho cách mọi thứ hoạt động, thì quá khứ cho việc đã xong. | This setting controls who can edit. / Invoice sent. | This setting will control who will be able to edit. |
| Hướng dẫn và CTA bắt đầu bằng **động từ**. | Export report | Report export |
| Dùng **dạng rút gọn** (you're, can't, don't) cho giọng tự nhiên. Không dùng trong văn bản pháp lý. | You don't have access to this workspace. | You do not have access to this workspace. |
| Tránh **phủ định kép** và câu hỏi phủ định. | Show archived projects | Don't hide archived projects |
| Chỉ dùng **"please"** khi nhờ người dùng làm việc bất tiện. Chỉ dùng **"sorry"** cho vấn đề nghiêm trọng do OXU gây ra. | Sorry, we couldn't process your payment. Try another card. | Please click Save. / Sorry, no results. |
| Dùng ngôn ngữ **trung tính về giới**: "they", "their". | Ask the admin to update their settings. | Ask the admin to update his settings. |
| **Một ý một câu**, câu dưới khoảng **20 từ**. | Sync failed. Check your connection and try again. | The sync failed because the connection was lost, so please check it and then try the sync again later. |
| Dùng **cấu trúc song song** trong danh sách và nhãn lựa chọn. | Create, edit, and delete projects | Create, editing, and deletion of projects |
| Viết **số nhiều và biến** thành chuỗi đầy đủ, không ghép mảnh. | {count} members selected / 1 member selected | {count} member(s) selected |

## Trước khi đăng

- Thông báo nói rõ chuyện gì đã xảy ra và làm gì tiếp theo.
- Thuật ngữ khớp với bảng thuật ngữ.
- Dùng sentence case và chính tả US English.
- Số, giá (USD), ngày và giờ đúng định dạng.
- Chữ nằm trong giới hạn ký tự.
- Đã có đồng nghiệp hoặc chuyên gia nghiệp vụ review.

## Tóm tắt

- UX writing là **mọi chữ** trên sản phẩm, từ nút bấm đến email và nội dung AI.
- 5 nguyên tắc: **rõ ràng, ngắn gọn, đáng tin, có tính người, hữu ích**.
- Voice giữ nguyên, tone thay đổi theo tình huống.
- Viết tiếng Anh đơn giản cho người đọc không phải bản ngữ: câu chủ động, một ý một câu, dưới 20 từ.
- Bài tiếp theo: **UX Writing (2)**, quy tắc dấu câu, viết hoa, thuật ngữ, số, tiền, ngày giờ và giới hạn ký tự.
