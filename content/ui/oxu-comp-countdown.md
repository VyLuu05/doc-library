---
title: Countdown
category: Media & content
description: Countdown là bộ đếm ngược thời gian còn lại tới một ngày giờ đã định, dùng khi có hạn chót rõ ràng.
updatedAt: 2026-12-29
tags: [OXU, UI Components, Media]
status: published
order: 176
series: Media & content
---

## Tổng quan

Countdown là bộ đếm thời gian còn lại tới một ngày giờ đã định. Dùng countdown để đưa ra thông tin rõ ràng, có ích cho quyết định, không chỉ để tạo cảm giác gấp gáp.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Running | Hiện thời gian còn lại. |
| Expired | Khi hết giờ, ẩn countdown hoặc thay bằng thông báo rõ ràng. |

## Best practices

### Khi nào dùng

- ✓ Hiện thời gian còn lại của chiến dịch, ưu đãi hoặc hạn chót. ![Nên: Hiện thời gian còn lại của chiến dịch, ưu đãi hoặc hạn chót.](images/countdown/do-hien-thoi-gian-con-lai-cua.png)
- ✓ Chỉ dùng khi có ngày kết thúc rõ ràng. ![Nên: Chỉ dùng khi có ngày kết thúc rõ ràng.](images/countdown/do-chi-dung-khi-co-ngay-ket.png)
- ✓ Giúp người dùng quyết định kịp lúc bằng cách cho biết chính xác khi nào ưu đãi hoặc hạn chót kết thúc. ![Nên: Giúp người dùng quyết định kịp lúc bằng cách cho biết chính xác khi nào ưu đãi hoặc hạn chót kết thúc.](images/countdown/do-giup-nguoi-dung-quyet-dinh-kip.png)
- ✗ Dùng countdown làm đồng hồ; chỉ dùng để hiện thời gian còn lại. ![Không nên: Dùng countdown làm đồng hồ; chỉ dùng để hiện thời gian còn lại.](images/countdown/dont-dung-countdown-lam-dong-ho-chi.png)
- ✗ Lạm dụng countdown; quá nhiều sẽ làm giảm tác dụng. ![Không nên: Lạm dụng countdown; quá nhiều sẽ làm giảm tác dụng.](images/countdown/dont-lam-dung-countdown-qua-nhieu-se.png)

### Accessibility

- ✓ Không thông báo từng giây; cung cấp phương án chữ như “Offer ends on 30 Sep 2026, 23:59”. ![Nên: Không thông báo từng giây; cung cấp phương án chữ như “Offer ends on 30 Sep 2026, 23:59”.](images/countdown/do-khong-thong-bao-tung-giay-cung.png)
- ✗ Dùng animation không tạm dừng được. ![Không nên: Dùng animation không tạm dừng được.](images/countdown/dont-dung-animation-khong-tam-dung-duoc.png)

## Pattern liên quan

- [Motion](oxu-ui-motion.md)
- [Banner](oxu-comp-banner.md)
- [Session timeout](oxu-auth-session-timeout.md)
