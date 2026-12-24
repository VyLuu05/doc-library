---
title: Prompt input
category: AI Intelligence
description: Prompt input giúp nhập prompt có cấu trúc, chỉ dẫn tiếp theo và tệp đính kèm mà không làm chậm luồng làm việc.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 96
series: AI Intelligence
---

## Tổng quan

Prompt input giúp các nhóm B2B nhập **prompt có cấu trúc, chỉ dẫn tiếp theo và tệp đính kèm** mà không làm chậm luồng làm việc. Dùng cho ô soạn chat, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Ô soạn chat cho đầu vào AI tập trung.
- ✓ Workbench AI có prompt dùng lại.
- ✓ Prompt có cấu trúc kèm file hoặc chế độ.

### Không nên dùng khi

- ✗ Đầu vào đơn giản, có cấu trúc: dùng trường form thông thường.
- ✗ Không cần file hay chế độ: dùng text area cơ bản.

## Best practices

### Content

- ✓ Placeholder hữu ích, cho thấy người dùng có thể hỏi gì. ![Nên: Placeholder hữu ích, cho thấy người dùng có thể hỏi gì.](images/prompt-input/do-placeholder-huu-ich-cho-thay-nguoi.png)
- ✓ Tệp đính kèm hiện thành chip có nút xoá. ![Nên: Tệp đính kèm hiện thành chip có nút xoá.](images/prompt-input/do-tep-dinh-kem-hien-thanh-chip.png)
- ✓ Hiện giới hạn (dung lượng, loại file, độ dài) ngay từ đầu. ![Nên: Hiện giới hạn (dung lượng, loại file, độ dài) ngay từ đầu.](images/prompt-input/do-hien-gioi-han-dung-luong-loai.png)
- ✗ Dùng placeholder làm chỉ dẫn duy nhất. ![Không nên: Dùng placeholder làm chỉ dẫn duy nhất.](images/prompt-input/dont-dung-placeholder-lam-chi-dan-duy.png)
- ✗ Âm thầm bỏ tệp đính kèm quá lớn. ![Không nên: Âm thầm bỏ tệp đính kèm quá lớn.](images/prompt-input/dont-am-tham-bo-tep-dinh-kem.png)

### Behavior

- ✓ Enter để gửi, Shift+Enter để xuống dòng. ![Nên: Enter để gửi, Shift+Enter để xuống dòng.](images/prompt-input/do-enter-de-gui-shift-enter-de.png)
- ✓ Tự giãn tới khoảng 6 dòng, sau đó cuộn. ![Nên: Tự giãn tới khoảng 6 dòng, sau đó cuộn.](images/prompt-input/do-tu-gian-toi-khoang-6-dong.png)
- ✓ Giữ bản nháp nếu gửi thất bại. ![Nên: Giữ bản nháp nếu gửi thất bại.](images/prompt-input/do-giu-ban-nhap-neu-gui-that.png)
- ✗ Gửi bằng Enter khi đang gõ bằng bộ gõ (IME composition). ![Không nên: Gửi bằng Enter khi đang gõ bằng bộ gõ (IME composition).](images/prompt-input/dont-gui-bang-enter-khi-dang-go.png)
- ✗ Xoá prompt trước khi yêu cầu thành công. ![Không nên: Xoá prompt trước khi yêu cầu thành công.](images/prompt-input/dont-xoa-prompt-truoc-khi-yeu-cau.png)

### Accessibility

- ✓ Ô nhập có nhãn nhìn thấy được hoặc nhãn truy cập được. ![Nên: Ô nhập có nhãn nhìn thấy được hoặc nhãn truy cập được.](images/prompt-input/do-o-nhap-co-nhan-nhin-thay.png)
- ✓ Nút Send, Attach và Stop có tên truy cập được. ![Nên: Nút Send, Attach và Stop có tên truy cập được.](images/prompt-input/do-nut-send-attach-va-stop-co.png)
- ✗ Nút chỉ có icon mà không có nhãn hoặc tooltip. ![Không nên: Nút chỉ có icon mà không có nhãn hoặc tooltip.](images/prompt-input/dont-nut-chi-co-icon-ma-khong.png)

### Layout & positioning

- ✓ Ô nhập cố định ở dưới cùng của chat. ![Nên: Ô nhập cố định ở dưới cùng của chat.](images/prompt-input/do-o-nhap-co-dinh-o-duoi.png)
- ✓ Send bên phải, Attach bên trái. ![Nên: Send bên phải, Attach bên trái.](images/prompt-input/do-send-ben-phai-attach-ben-trai.png)
- ✗ Để bàn phím che ô nhập trên mobile. ![Không nên: Để bàn phím che ô nhập trên mobile.](images/prompt-input/dont-de-ban-phim-che-o-nhap.png)
- ✗ Để các control xê dịch khi ô nhập giãn ra. ![Không nên: Để các control xê dịch khi ô nhập giãn ra.](images/prompt-input/dont-de-cac-control-xe-dich-khi.png)

## Pattern liên quan

- [AI chat interface](oxu-ai-chat-interface.md)
- [Token counter](oxu-ai-token-counter.md)
- [File input](oxu-forms-file-input.md)
