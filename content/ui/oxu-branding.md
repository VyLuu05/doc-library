---
title: "OXU Design System: Branding"
category: Branding
description: Cách thương hiệu OXU xuất hiện trong sản phẩm, gồm cấu trúc thương hiệu, tên sản phẩm, logo, màu, chữ, mascot và thương hiệu cũ Oten.
updatedAt: 2026-12-23
tags: [OXU, Branding, Logo]
status: published
order: 30
---

## Bài này nói về gì

Bài này giải thích cách thương hiệu OXU xuất hiện trong sản phẩm: cấu trúc thương hiệu, tên sản phẩm, logo, màu, chữ, mascot và thương hiệu cũ Oten. Bài dành cho designer, writer và engineer đặt thành phần thương hiệu vào UI. Quy tắc thị giác ở cấp UI nằm trong cụm UI Foundation.

## Cấu trúc thương hiệu

| Cấp | Tên | Vai trò |
| --- | --- | --- |
| **Công ty** | Silver Tiger (Silver Tiger Technology) | Công ty đứng sau các sản phẩm. Logo Silver Tiger xuất hiện ở header tài liệu thiết kế, không xuất hiện trong UI sản phẩm. |
| **Thương hiệu chính** | OXU (OXU Ecosystem) | Thương hiệu khách hàng nhìn thấy và mua. |
| **Sản phẩm** | OXU Drive, OXU Chat, OXU KMS và các sản phẩm khác | Từng ứng dụng bên trong OXU Ecosystem. |

### Cách viết tên sản phẩm

- ✓ Luôn viết **OXU** in hoa.
- ✗ Viết "Oxu" hoặc "oxu".
- ✓ Dùng tên đầy đủ ở lần nhắc đầu tiên ("OXU Drive"). Sau đó viết "Drive" khi ngữ cảnh đã rõ.
- ✓ Trợ lý AI tên là **Copilot** (hoặc OXU Copilot).
- ✗ Gọi trợ lý AI là "AI Copilot".
- ✗ Dịch, viết tắt hoặc thêm số nhiều cho tên sản phẩm.

## Logo

Mỗi logo sản phẩm có ba kiểu. Chọn kiểu theo nơi logo xuất hiện.

| Kiểu | Trông như thế nào | Dùng cho |
| --- | --- | --- |
| **Glyph** | Chỉ có biểu tượng, không nền | Trong UI cạnh chữ, như menu, app switcher và heading. |
| **Light tile** | Biểu tượng trên tile trắng | Trên nền màu hoặc nền hình ảnh, nơi glyph đứng một mình sẽ mất tương phản. |
| **Filled tile** | Biểu tượng trắng trên tile gradient | Icon ứng dụng, app launcher, Marketplace và trang cửa hàng ứng dụng. |

**Lockup** ghép logo OXU với tên một sản phẩm hoặc khu vực (ví dụ "OXU" + "Drive"). Dùng lockup ở nơi cần gọi tên sản phẩm cạnh thương hiệu, như trang đăng nhập và marketing.

### Quy tắc dùng logo

- ✓ Chỉ lấy logo từ thư viện Figma.
- ✗ Xuất logo từ ảnh chụp màn hình hoặc file khác.
- ✗ Đổi màu, kéo giãn, xoay hoặc vẽ lại logo.
- ✗ Thêm hiệu ứng như shadow, viền hoặc phát sáng.
- ✓ Sản phẩm chưa có logo thì dùng placeholder **App default**; thiếu hình ảnh thì dùng **Img default**.

### Favicon

Favicon có ba dạng: tile vuông, tile tròn và tile wordmark. Tất cả dùng nền Gradient 1 với biểu tượng trắng.

## Tên sản phẩm và logo

| Sản phẩm | Tên logo trong Figma | Có lockup |
| --- | --- | --- |
| OXU (thương hiệu chính) | OXU Logo (wordmark), OXU | Không áp dụng |
| OXU Workspace | Chưa có logo riêng | Có |
| OXU Identity | Chưa có logo riêng | Có |
| OXU Pass | OXU Pass | Có |
| OXU Guard | Guard | Có |
| OXU Access | Access | Có |
| OXU KMS | OXU KMS | Có |
| OXU Drive | OXU Drive | Có |
| OXU Note | OXU Note | Có |
| OXU Chat | OXU Chat | Có |
| OXU Mail | OXU Mail | Có |
| OXU Copilot | OXU Copilot | Có (thêm lockup "AI") |
| OXU Data | OXU Data | Có |
| OXU Trust | OXU Trust | Có |
| OXU Marketplace | OXU Marketplace | Không (có lockup "Store") |
| OXU Selfhost | Selfhost | Không |
| OXU Integration App | Integration App | Không |

Lockup còn có cho các khu vực không phải sản phẩm riêng: **Admin**, **Account**, **Developer** và **Store**.

## Màu

Màu chính của thương hiệu là **Blue `#026EEE`**. Gradient đặc trưng, **Gradient 1**, chạy từ `#0168ED` tới `#00A4D5` và dùng cho tile logo filled và favicon.

**Màu thương hiệu và màu UI làm hai việc khác nhau.** Màu thương hiệu tạo nhận diện cho sản phẩm, danh mục, biểu đồ và minh hoạ. Màu UI (chữ, nền, viền, màu trạng thái) theo các thang màu đầy đủ trong UI Foundation. Không chọn màu thương hiệu cho trạng thái UI.

| Tên | Giá trị gốc | Tên | Giá trị gốc |
| --- | --- | --- | --- |
| Blue (primary) | `#026EEE` | Lime | `#A0D911` |
| Gray | `#4C6075` | Volcano | `#FA541C` |
| Green | `#2FA304` | Purple | `#9333EA` |
| Orange | `#FF9500` | Magenta | `#EB2F96` |
| Red | `#DC2626` | Indigo | `#5856D6` |
| Cyan | `#13C2C2` | Brown | `#A2845E` |
| Gold | `#FAAD14` | Yellow, Teal | Xem thang màu trong UI Foundation |

## Typography

OXU dùng **Inter** với bốn độ đậm: Regular (400), Medium (500), Semi Bold (600) và Bold (700). Dùng Inter cho cả UI sản phẩm lẫn tài liệu thương hiệu. Cỡ chữ, line height và thang chữ nằm trong UI Foundation.

## Mascot

Mascot OXU là một **robot trợ lý** thân thiện. Dùng mascot để thêm sự ấm áp ở nơi người dùng có thời gian để ý:

- ✓ Marketing và tài liệu thương hiệu.
- ✓ Onboarding và màn hình dùng lần đầu.
- ✓ Điểm vào Copilot và hỗ trợ.
- ✗ UI dày đặc như bảng, form, settings hoặc thông báo lỗi trong tác vụ quan trọng.

## Voice

Thành phần thương hiệu và chữ trong sản phẩm phải như cùng một giọng. Viết bằng tiếng Anh Mỹ đơn giản. Hướng dẫn đầy đủ nằm trong các bài UX Writing.

## Thương hiệu cũ: Oten

OXU trước đây tên là **Oten**. Sản phẩm đã đổi thương hiệu từ Oten sang OXU.

- ✓ Dùng tên và logo OXU ở mọi nơi.
- ✓ Chỉ dùng logo Oten trong thông báo chuyển đổi giúp khách hàng cũ nhận ra sự thay đổi, ví dụ "Oten is now OXU."
- ✓ Thay mọi tham chiếu Oten còn sót lại khi gặp trong sản phẩm.

## Tài sản thương hiệu nằm ở đâu

Toàn bộ logo, lockup, favicon, mascot và màu thương hiệu nằm trong file Figma **Design System – Website – SilverTiger**, trang **Branding**.

## Pattern liên quan

- [Logos](oxu-ui-logos.md)
- [Color](oxu-ui-color.md)
- [OXU Design System: Design Principles](oxu-design-principles.md)
