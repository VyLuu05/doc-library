---
title: "Kịch bản usability test"
category: Testing
description: Kịch bản một buổi test khoảng 45 phút, có ví dụ sẵn cho flow mua gói và thanh toán.
updatedAt: 2026-12-30
tags: [Template, Usability Test, Testing]
status: published
order: 12.2
series: "Template: Testing"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi bạn sắp ngồi với người dùng và cần một kịch bản để buổi nào cũng hỏi giống nhau. Bản dưới đây lấy flow mua gói và thanh toán của một sản phẩm SaaS làm ví dụ. Giữ khung bốn phần, thay câu hỏi và task theo flow của bạn.

| Phần | Thời lượng | Để làm gì |
| --- | --- | --- |
| Warm up | 5 phút | Tạo bối cảnh, nghe mental model sẵn có |
| Discover | 10 phút | Biết họ kỳ vọng gì trước khi chạm vào sản phẩm |
| Usability test | 25 phút | Quan sát họ tự làm task |
| Wrap up | 5 phút | Gom ấn tượng chung |

## 1. Objective

Validate that `[trải nghiệm]` gives `[đối tượng]` enough `[điều cần có, ví dụ sự minh bạch]` to `[việc họ cần tự làm]` independently.

| Property | Value |
| --- | --- |
| Product area | `[ ]` |
| Audience | `[Ví dụ: chủ tổ chức]` |
| Goal | `[Họ hoàn thành toàn bộ hành trình mà không cần support]` |
| Environment | `[Link sandbox]` |
| Test account | `[Link tới trình quản lý mật khẩu, không ghi mật khẩu vào đây]` |

> Chạy trên sandbox với dữ liệu giả. Không dùng thông tin thanh toán thật.

## 2. Participants

| Segment | Profile |
| --- | --- |
| Start up | `[Founder hoặc người phụ trách vận hành, mua cho team nhỏ]` |
| HR / PM | `[HR hoặc Project Manager ở công ty lớn, quản lý quyền của team]` |
| Internal | `[Người nội bộ, chỉ để soát lại kịch bản]` |

## 3. Warm up (5 phút)

1. Công ty bạn hiện quản lý tài khoản người dùng và license thế nào?
2. Bạn đã từng dùng hệ thống nào để mua hoặc quản lý gói thuê bao cho công ty chưa? Hệ thống nào?
3. Khi mua license cho một sản phẩm SaaS, bạn mong đợi điều gì?
4. Trong những lần mua hoặc gia hạn trước, chỗ nào gây rối hoặc chậm?
5. Theo bạn, một hệ thống thanh toán tốt nên cho bạn làm được gì?

## 4. Discover (10 phút)

### Hiểu về giá

1. Ở trang giá, bạn hiểu các gói này thế nào?
2. Điều gì giúp bạn chọn giữa các gói?
3. Bạn hiểu cách hệ thống đếm license ra sao?

### Trong lúc thanh toán

1. Ở trang checkout, bạn mong thấy thông tin gì?
2. Bạn hiểu số tiền phải trả được tính thế nào?
3. Bạn phân biệt gia hạn hằng tháng, mua thêm license và khoản tính theo tỷ lệ ra sao?
4. Nhìn số tiền ước tính, bạn tự tin đi tiếp đến mức nào? Vì sao?

### Sau khi thanh toán

1. Thanh toán xong, bạn nghĩ chuyện gì sẽ xảy ra tiếp?
2. Trên hóa đơn, bạn hiểu từng khoản đến từ đâu không?
3. Bạn nhận ra dòng nào là gia hạn, dòng nào là mua thêm, dòng nào tính theo tỷ lệ dễ đến mức nào?

### Quản lý gói

1. Khi mua thêm license, bạn nghĩ các bước sẽ thế nào?
2. Khi đổi hoặc nâng gói, bạn nghĩ chuyện gì xảy ra?
3. Bạn hiểu tình trạng gói hiện tại dễ đến mức nào?

## 5. Usability test (25 phút)

Đọc từng task theo thứ tự. Quan sát, đừng hướng dẫn.

| # | Task | What we watch for |
| --- | --- | --- |
| 1 | Mua gói `[tên gói]` cho tổ chức | Có tìm ra và hoàn thành lần mua đầu không |
| 2 | Mua thêm 20 license | Có tìm ra chỗ mua thêm không |
| 3 | Xem số tiền phải trả cuối chu kỳ | Có thấy khoản ước tính không |
| 4 | Tìm hóa đơn mới nhất | Lịch sử thanh toán có dễ tới không |
| 5 | Chỉ ra dòng gia hạn, dòng tính theo tỷ lệ và tổng tiền | Có đọc và hiểu hóa đơn không |
| 6 | Xem ngày thanh toán tiếp theo | Ngày gia hạn có dễ thấy không |
| 7 | Đổi lên gói cao hơn | Đường nâng gói có rõ không |
| 8 | Nhập danh sách người dùng khi không đủ license | Hệ thống có cảnh báo rõ và chỉ cách xử lý không |

Ghi lại cho mỗi task:

- Hoàn thành: có / không
- Thời gian làm
- Số lần bấm sai
- Chỗ họ dừng lại hoặc hỏi

## 6. Wrap up (5 phút)

1. Trong toàn bộ trải nghiệm, chỗ nào rõ nhất?
2. Chỗ nào chưa rõ hoặc còn thiếu?
3. Có bước nào bạn phải nghĩ quá lâu mới dám làm không?
4. Nếu đây là hệ thống của công ty bạn, bạn có tự tin mua mà không hỏi support không? Vì sao?
5. Nếu được đổi một thứ, bạn đổi gì trước?

## 7. Success criteria

| Metric | Target |
| --- | --- |
| Task completion rate | Mọi task hoàn thành mà không cần giúp |
| Comprehension | Giải thích đúng khoản phí ở task 5 |
| Confidence to self serve | Trả lời "có" ở câu 4 phần Wrap up |
| Critical errors | Không có lỗi chặn trong lúc checkout |

## 8. Preparation

- ☐ Đã xếp lịch với người tham gia
- ☐ Đã đặt lại dữ liệu test
- ☐ Đã thử thiết bị ghi hình
- ☐ Đã gửi [Consent Form](template-consent-form.md)

Test xong, viết kết quả bằng [Usability Test Findings Report](template-usability-findings.md).
