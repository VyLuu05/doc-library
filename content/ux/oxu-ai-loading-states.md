---
title: AI loading states
category: AI Intelligence
description: AI loading states cho thấy tiến độ và việc AI đang làm, mà không hứa một thời điểm xong cố định.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 92
series: AI Intelligence
---

## Tổng quan

AI loading states cho thấy **tiến độ, trạng thái sẵn sàng stream và việc AI đang làm**, mà không ngụ ý một thời điểm hoàn thành cố định. Dùng cho các lần tạo nội dung lâu, để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Tạo nội dung mất nhiều thời gian.
- ✓ Gọi công cụ và truy xuất dữ liệu.
- ✓ Chuẩn bị stream trước khi token đầu tiên tới.

### Không nên dùng khi

- ✗ Hành động dưới 1 giây: không cần trạng thái loading.
- ✗ Loading không liên quan tới AI: dùng component loading hoặc skeleton chuẩn.

## Best practices

### Content

- ✓ Mô tả AI đang làm gì (Searching, Reading files, Writing). ![Nên: Mô tả AI đang làm gì (Searching, Reading files, Writing).](images/loading-states/do-mo-ta-ai-dang-lam-gi.png)
- ✓ Với việc lâu, hiện thời gian đã trôi qua thay vì ước tính giả. ![Nên: Với việc lâu, hiện thời gian đã trôi qua thay vì ước tính giả.](images/loading-states/do-voi-viec-lau-hien-thoi-gian.png)
- ✓ Có Stop khi đang tạo nội dung lâu. ![Nên: Có Stop khi đang tạo nội dung lâu.](images/loading-states/do-co-stop-khi-dang-tao-noi.png)
- ✗ Hứa một thời điểm xong cố định. ![Không nên: Hứa một thời điểm xong cố định.](images/loading-states/dont-hua-mot-thoi-diem-xong-co.png)
- ✗ Hiện spinner không có ngữ cảnh cho việc lâu. ![Không nên: Hiện spinner không có ngữ cảnh cho việc lâu.](images/loading-states/dont-hien-spinner-khong-co-ngu-canh.png)

### Accessibility

- ✓ Thông báo khi trạng thái thay đổi, không đọc từng khung hình animation. ![Nên: Thông báo khi trạng thái thay đổi, không đọc từng khung hình animation.](images/loading-states/do-thong-bao-khi-trang-thai-thay.png)
- ✓ Tôn trọng tuỳ chọn giảm chuyển động (reduced motion). ![Nên: Tôn trọng tuỳ chọn giảm chuyển động (reduced motion).](images/loading-states/do-ton-trong-tuy-chon-giam-chuyen.png)
- ✗ Lặp đi lặp lại thông báo trong lúc tải. ![Không nên: Lặp đi lặp lại thông báo trong lúc tải.](images/loading-states/dont-lap-di-lap-lai-thong-bao.png)
- ✗ Bỏ nút Stop khỏi thứ tự Tab. ![Không nên: Bỏ nút Stop khỏi thứ tự Tab.](images/loading-states/dont-bo-nut-stop-khoi-thu-tu.png)

### Visual design

- ✓ Dùng skeleton hoặc chỉ báo đang gõ trước token đầu tiên. ![Nên: Dùng skeleton hoặc chỉ báo đang gõ trước token đầu tiên.](images/loading-states/do-dung-skeleton-hoac-chi-bao-dang.png)
- ✓ Hiện tiến độ từng bước khi gọi công cụ và truy xuất. ![Nên: Hiện tiến độ từng bước khi gọi công cụ và truy xuất.](images/loading-states/do-hien-tien-do-tung-buoc-khi.png)
- ✗ Animation quá nhiều cho token hoặc chip trạng thái. ![Không nên: Animation quá nhiều cho token hoặc chip trạng thái.](images/loading-states/dont-animation-qua-nhieu-cho-token-hoac.png)
- ✗ Dùng nhiều kiểu loading khác nhau cho cùng một việc. ![Không nên: Dùng nhiều kiểu loading khác nhau cho cùng một việc.](images/loading-states/dont-dung-nhieu-kieu-loading-khac-nhau.png)

### Layout & positioning

- ✓ Hiện loading đúng chỗ câu trả lời sẽ xuất hiện. ![Nên: Hiện loading đúng chỗ câu trả lời sẽ xuất hiện.](images/loading-states/do-hien-loading-dung-cho-cau-tra.png)
- ✓ Ô nhập prompt vẫn dùng được khi đang tải. ![Nên: Ô nhập prompt vẫn dùng được khi đang tải.](images/loading-states/do-o-nhap-prompt-van-dung-duoc.png)
- ✗ Chặn cả màn hình trong lúc tạo nội dung. ![Không nên: Chặn cả màn hình trong lúc tạo nội dung.](images/loading-states/dont-chan-ca-man-hinh-trong-luc.png)
- ✗ Làm layout xê dịch khi token đầu tiên tới. ![Không nên: Làm layout xê dịch khi token đầu tiên tới.](images/loading-states/dont-lam-layout-xe-dich-khi-token.png)

## Pattern liên quan

- [Streaming response](oxu-ai-streaming-response.md)
- [AI error states](oxu-ai-error-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
