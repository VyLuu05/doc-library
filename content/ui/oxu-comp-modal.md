---
title: Modal
category: Overlays
description: Modal hiện trên trang để hỏi một quyết định hoặc dữ liệu ngắn; trang phía sau bị phủ và không dùng được tới khi modal đóng.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Overlays]
status: published
order: 150
series: Overlays
---

## Tổng quan

Modal (dialog) hiện trên trang để hỏi một quyết định hoặc dữ liệu ngắn. Trang phía sau bị phủ overlay tối và không dùng được cho tới khi modal đóng.

Chỉ dùng modal khi người dùng phải quyết định hoặc phản hồi trước khi tiếp tục. Với chi tiết cần ngữ cảnh của trang, dùng Drawer; với phản hồi, dùng Toast hoặc Message.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Confirmation | Hỏi người dùng xác nhận một hành động. Primary button nêu kết quả (Delete key, Publish). |
| Destructive confirmation | Cho hành động không hoàn tác được. Dùng primary button màu đỏ. Với hành động rủi ro cao (xoá workspace hoặc KMS key), người dùng gõ tên để xác nhận. |
| Form modal | Form ngắn (tối đa khoảng 5 trường), như Rename hoặc Invite member. |
| Information | Hiện thông tin quan trọng với một button (Got it). |
| Kích thước | Small (khoảng 400 px) cho xác nhận, Medium (khoảng 560 px) cho form, Large (khoảng 800 px) cho nội dung phong phú. Toàn màn hình trên mobile. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Open | Focus chuyển vào modal (tới trường đầu tiên hoặc button an toàn nhất). |
| Loading | Sau hành động chính, button của nó hiện trạng thái loading và modal vẫn mở. |
| Error | Nếu hành động thất bại, hiện lỗi trong modal và giữ dữ liệu người dùng đã nhập. |
| Closed | Focus trở về thành phần đã mở modal. |

## Cách dùng

- Tiêu đề nêu câu hỏi hoặc việc cần làm; phần thân giải thích hệ quả.
- Button: primary bên phải, Cancel ở bên trái primary.
- Đóng bằng Esc, nút đóng hoặc Cancel. Click vào overlay chỉ đóng modal không quan trọng.

## Best practices

### Nội dung

- ✓ Giữ nội dung ngắn, tập trung vào một việc. ![Nên: Giữ nội dung ngắn, tập trung vào một việc.](images/modal/do-giu-noi-dung-ngan-tap-trung.png)
- ✓ Đặt tên button theo hành động, không dùng Yes / No. ![Nên: Đặt tên button theo hành động, không dùng Yes / No.](images/modal/do-dat-ten-button-theo-hanh-dong.png)
- ✓ Dùng Discard changes / Keep editing khi đóng sẽ làm mất dữ liệu đã nhập. ![Nên: Dùng Discard changes / Keep editing khi đóng sẽ làm mất dữ liệu đã nhập.](images/modal/do-dung-discard-changes-keep-editing-khi.png)

### Khi nào dùng

- ✗ Mở modal khi tải trang hoặc khi người dùng chưa thao tác. ![Không nên: Mở modal khi tải trang hoặc khi người dùng chưa thao tác.](images/modal/dont-mo-modal-khi-tai-trang-hoac.png)
- ✗ Chồng các modal lên nhau. ![Không nên: Chồng các modal lên nhau.](images/modal/dont-chong-cac-modal-len-nhau.png)
- ✗ Dùng modal cho form dài hoặc luồng nhiều bước. ![Không nên: Dùng modal cho form dài hoặc luồng nhiều bước.](images/modal/dont-dung-modal-cho-form-dai-hoac.png)

### Accessibility

- ✓ Dùng role dialog với tên truy cập được (tiêu đề) và mô tả (phần thân). ![Nên: Dùng role dialog với tên truy cập được (tiêu đề) và mô tả (phần thân).](images/modal/do-dung-role-dialog-voi-ten-truy.png)
- ✓ Giữ focus bàn phím bên trong modal khi đang mở. ![Nên: Giữ focus bàn phím bên trong modal khi đang mở.](images/modal/do-giu-focus-ban-phim-ben-trong.png)
- ✓ Esc đóng modal; focus trở về trigger. ![Nên: Esc đóng modal; focus trở về trigger.](images/modal/do-esc-dong-modal-focus-tro-ve.png)
- ✓ Với xác nhận phá huỷ, đặt focus ban đầu vào Cancel. ![Nên: Với xác nhận phá huỷ, đặt focus ban đầu vào Cancel.](images/modal/do-voi-xac-nhan-pha-huy-dat.png)

## Pattern liên quan

- [Drawer](oxu-comp-drawer.md)
- [Popup](oxu-content-popup.md)
- [Overlay](oxu-ui-overlay.md)
