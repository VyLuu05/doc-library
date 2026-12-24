---
title: AI suggestions
category: AI Intelligence
description: AI suggestions đưa ra bước tiếp theo, gợi ý hoàn thành và đề xuất trong khi người dùng vẫn giữ quyền kiểm soát.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 93
series: AI Intelligence
---

## Tổng quan

AI suggestions giúp các nhóm B2B đưa ra **bước tiếp theo, gợi ý hoàn thành và đề xuất**, trong khi **người dùng vẫn giữ quyền kiểm soát**. Dùng để giảm ma sát mà không giấu trạng thái, quy tắc hay lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Gợi ý hoàn thành prompt ngay tại chỗ.
- ✓ Đề xuất hành động tiếp theo.
- ✓ Trợ giúp AI bên trong trình soạn thảo và form.

### Không nên dùng khi

- ✗ Độ chính xác quan trọng mà người dùng không xem lại được gợi ý.
- ✗ Gợi ý sẽ cắt ngang lúc người dùng đang tập trung gõ.
- ✗ Không có lợi ích rõ ràng so với một control thông thường.

## Best practices

### Content

- ✓ Gợi ý ngắn, liên quan tới việc đang làm. ![Nên: Gợi ý ngắn, liên quan tới việc đang làm.](images/suggestions/do-goi-y-ngan-lien-quan-toi.png)
- ✓ Gắn nhãn rõ là gợi ý của AI. ![Nên: Gắn nhãn rõ là gợi ý của AI.](images/suggestions/do-gan-nhan-ro-la-goi-y.png)
- ✓ Cho biết vì sao có gợi ý này khi hữu ích. ![Nên: Cho biết vì sao có gợi ý này khi hữu ích.](images/suggestions/do-cho-biet-vi-sao-co-goi.png)
- ✗ Áp dụng gợi ý khi người dùng chưa thao tác. ![Không nên: Áp dụng gợi ý khi người dùng chưa thao tác.](images/suggestions/dont-ap-dung-goi-y-khi-nguoi.png)
- ✗ Hiện quá nhiều gợi ý cùng lúc (tối đa 3–5). ![Không nên: Hiện quá nhiều gợi ý cùng lúc (tối đa 3–5).](images/suggestions/dont-hien-qua-nhieu-goi-y-cung.png)

### Interaction

- ✓ Chấp nhận bằng Tab hoặc click, bỏ qua bằng Esc. ![Nên: Chấp nhận bằng Tab hoặc click, bỏ qua bằng Esc.](images/suggestions/do-chap-nhan-bang-tab-hoac-click.png)
- ✓ Có Undo sau khi áp dụng gợi ý. ![Nên: Có Undo sau khi áp dụng gợi ý.](images/suggestions/do-co-undo-sau-khi-ap-dung.png)
- ✓ Học từ những lần người dùng bỏ qua. ![Nên: Học từ những lần người dùng bỏ qua.](images/suggestions/do-hoc-tu-nhung-lan-nguoi-dung.png)
- ✗ Lặp lại gợi ý người dùng đã bỏ qua. ![Không nên: Lặp lại gợi ý người dùng đã bỏ qua.](images/suggestions/dont-lap-lai-goi-y-nguoi-dung.png)
- ✗ Cắt ngang lúc gõ bằng pop-up. ![Không nên: Cắt ngang lúc gõ bằng pop-up.](images/suggestions/dont-cat-ngang-luc-go-bang-pop.png)

### Accessibility

- ✓ Thông báo khi có gợi ý và cách chấp nhận. ![Nên: Thông báo khi có gợi ý và cách chấp nhận.](images/suggestions/do-thong-bao-khi-co-goi-y.png)
- ✓ Chip gợi ý dùng được bằng bàn phím. ![Nên: Chip gợi ý dùng được bằng bàn phím.](images/suggestions/do-chip-goi-y-dung-duoc-bang.png)
- ✗ Chỉ dùng ghost text mà không có phương án truy cập được. ![Không nên: Chỉ dùng ghost text mà không có phương án truy cập được.](images/suggestions/dont-chi-dung-ghost-text-ma-khong.png)

### Visual design

- ✓ Gợi ý trông thứ yếu so với nội dung của người dùng (ví dụ ghost text hoặc chip). ![Nên: Gợi ý trông thứ yếu so với nội dung của người dùng (ví dụ ghost text hoặc chip).](images/suggestions/do-goi-y-trong-thu-yeu-so.png)
- ✓ Dùng một dấu hiệu AI nhất quán. ![Nên: Dùng một dấu hiệu AI nhất quán.](images/suggestions/do-dung-mot-dau-hieu-ai-nhat.png)
- ✗ Làm gợi ý trông như nội dung đã chốt. ![Không nên: Làm gợi ý trông như nội dung đã chốt.](images/suggestions/dont-lam-goi-y-trong-nhu-noi.png)
- ✗ Dùng màu sáng làm phân tâm khỏi công việc. ![Không nên: Dùng màu sáng làm phân tâm khỏi công việc.](images/suggestions/dont-dung-mau-sang-lam-phan-tam.png)

## Pattern liên quan

- [Prompt input](oxu-ai-prompt-input.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [Tag input](oxu-forms-tag-input.md)
