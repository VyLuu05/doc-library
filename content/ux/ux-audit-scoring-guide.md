---
title: "UX Audit Scoring Guide"
category: Audit
description: Cách chấm heuristic, điểm tổng, mức nghiêm trọng và ưu tiên để ai chấm cũng ra kết quả giống nhau.
updatedAt: 2026-12-30
tags: [Hướng dẫn, Scoring, Audit]
status: published
order: 14.2
series: "Template: Audit"
folder: "Bộ template UX"
---

## Đọc trước lần audit đầu tiên

Một báo cáo audit có bốn thứ được chấm.

| Scored element | Where it appears | Scale |
| --- | --- | --- |
| Heuristic score | Bảng Heuristic Evaluation | ✅ ⚠️ ❌ |
| Overall UX Score | Executive Summary | 0–100 |
| Finding severity | Bảng Findings | Critical đến Cosmetic |
| Effort, Impact, Priority | Bảng Recommendations | S/M/L, ⭐, P0–P2 |

> Chấm trải nghiệm. Đừng chấm công sức làm ra nó hay sở thích của mình. Điểm nào cũng phải dựa trên bằng chứng quan sát được, và ghi bằng chứng đó ngay trong dòng.

## 1. Heuristic score

| Mark | Meaning | Test to apply |
| --- | --- | --- |
| ✅ Meets | Đạt. Không ai trong bằng chứng gặp khó ở đây | Người dùng lần đầu có qua được mà không cần giúp? |
| ⚠️ Partial | Phần lớn ổn nhưng còn chỗ hở, đường vòng hoặc mơ hồ | Họ làm xong nhưng ngập ngừng, hoặc chỉ vài người làm được |
| ❌ Violated | Hỏng. Người dùng thất bại, bối rối hoặc làm sai | Bằng chứng cho thấy thất bại, ngõ cụt hoặc thao tác sai |

### Mười heuristic và câu tự hỏi

| # | Heuristic | Ask yourself |
| --- | --- | --- |
| 1 | Visibility of system status | Người dùng có luôn biết chuyện gì đang xảy ra và mình đang ở trạng thái nào? |
| 2 | Match with the real world | Đây là ngôn ngữ của người dùng hay của hệ thống? |
| 3 | User control and freedom | Có dễ hoàn tác, hủy hoặc thoát ra không? |
| 4 | Consistency and standards | Những thứ giống nhau có trông và hoạt động giống nhau? |
| 5 | Error prevention | Thiết kế có chặn lỗi trước khi nó xảy ra? |
| 6 | Recognition over recall | Thông tin cần có đang hiện ra, hay bắt người dùng nhớ? |
| 7 | Flexibility and efficiency | Có lối tắt cho người dùng thành thạo không? |
| 8 | Aesthetic and minimalist design | Trên màn hình có gì thừa hoặc gây nhiễu? |
| 9 | Help users recover from errors | Thông báo lỗi có rõ và chỉ ra lối thoát? |
| 10 | Help and documentation | Trợ giúp có nằm đúng chỗ cần? |

### Khi phân vân giữa hai mức

- Chọn ❌ chỉ khi có bằng chứng thất bại: task không xong, ngõ cụt, làm sai, hoặc nhiều người cùng bối rối.
- Chọn ⚠️ khi task xong nhưng có ma sát.
- Chọn ✅ khi không có dấu hiệu nào cho thấy họ gặp khó.
- Vẫn phân vân thì chọn mức xấu hơn và giải thích ở cột Main issue. Lạc quan che mất vấn đề thật.

## 2. Overall UX Score

1. Đổi mỗi dấu ra điểm: ✅ là 10, ⚠️ là 5, ❌ là 0.
2. Cộng 10 heuristic lại. Tối đa 100.
3. Muốn chi tiết hơn thì cho ⚠️ một số nguyên từ 3 đến 7. Giữ ✅ là 10 và ❌ là 0.
4. Đọc dải điểm bên dưới.

| Score | Band | Meaning |
| --- | --- | --- |
| 85–100 | 🟢 Strong | Chỉ cần trau chuốt |
| 70–84 | 🟡 Fair | Dùng được, còn ma sát thật |
| 50–69 | 🟠 Weak | Vấn đề ở phần lõi, có chỗ phải thiết kế lại |
| 0–49 | 🔴 Broken | Lỗi nền tảng, người dùng thất bại |

Luôn để bảng heuristic ngay dưới điểm tổng. Ai đọc cũng phải tự cộng lại được.

## 3. Finding severity

Severity trả lời câu "nếu người dùng gặp thì tệ đến đâu", không phụ thuộc bao nhiêu người gặp.

| Severity | Definition | Example |
| --- | --- | --- |
| Critical | Chặn task, mất dữ liệu, trả sai tiền hoặc rủi ro bảo mật | Màn hình xử lý treo, không có lối ra |
| Serious | Xong nhưng bối rối, đi đường vòng hoặc dễ sai | Quét Face ID hai lần vì không chắc lần đầu đã được |
| Minor | Chậm lại hoặc hơi nghi ngờ, vẫn làm được | Nhãn thừa khiến người dùng khựng một giây |
| Cosmetic | Chỉ là trau chuốt | Khoảng cách hơi lệch |

Chấm theo hậu quả tệ nhất có thể xảy ra trong thực tế. Lỗi hiếm nhưng phá hủy dữ liệu vẫn là Critical.

## 4. Effort, Impact, Priority

| Effort | Meaning |
| --- | --- |
| S | Đổi chữ, đổi token, ẩn hiện thứ có sẵn. Vài giờ đến một ngày |
| M | Component mới, trạng thái mới, logic vừa. Vài ngày |
| L | Flow mới, đổi mô hình chung, làm lại nhiều màn hình. Một tuần trở lên |

| Impact | Meaning |
| --- | --- |
| ⭐ | Ít người nhận ra |
| ⭐⭐ | Tốt hơn một chút |
| ⭐⭐⭐ | Thấy rõ, gỡ được ma sát thật |
| ⭐⭐⭐⭐ | Lớn, gỡ một việc thường gặp hoặc giảm tải cho support |
| ⭐⭐⭐⭐⭐ | Quyết định, sửa lỗi Critical hoặc nguyên nhân gốc của nhiều lỗi khác |

| Priority | When to assign | Meaning |
| --- | --- | --- |
| P0 | Severity là Critical, hoặc Impact ⭐⭐⭐⭐⭐ | Sửa đầu tiên, trước khi phát hành |
| P1 | Serious, hoặc impact cao với effort hợp lý | Sửa trong chu kỳ này |
| P2 | Minor, Cosmetic hoặc impact thấp | Backlog |

Việc nào có Impact từ ⭐⭐⭐⭐ và Effort S là quick win. Đưa lên Executive Summary dù nó chỉ là P1.

## Ví dụ chấm một finding

Màn hình đăng nhập hiện email đã đồng bộ trong một ô trông như sửa được. Lời giải thích nằm trong tooltip, và tooltip che mất nhãn.

| Step | Judgement | Why |
| --- | --- | --- |
| Heuristic hit | Visibility of system status ⚠️, Error prevention ⚠️ | Trạng thái của ô không rõ, dễ hiểu sai |
| Severity | Minor | Vẫn đăng nhập được, nhưng ngập ngừng |
| Effort | S | Thêm icon khóa và dòng giải thích |
| Impact | ⭐⭐⭐ | Hết nhầm lẫn, tốt hơn cho điện thoại và screen reader |
| Priority | P2 | Severity là Minor |

Dòng recommendation sẽ là: thay tooltip bằng icon khóa và dòng giải thích luôn hiện. Effort S, Impact ⭐⭐⭐, P2.

## Kiểm lại trước khi công bố điểm

- ☐ Mỗi dấu heuristic có bằng chứng ở cột Main issue.
- ☐ Overall UX Score bằng tổng điểm của 10 heuristic.
- ☐ Bảng heuristic nằm ngay dưới Executive Summary.
- ☐ Finding nào cũng có severity.
- ☐ Recommendation nào cũng có Effort, Impact và Priority.
- ☐ P0 thật sự là Critical hoặc nguyên nhân gốc, không phải thứ bạn không thích.
- ☐ Quick win đã được nêu trong phần tóm tắt.
- ☐ Điểm phản ánh trải nghiệm, không phản ánh chi phí làm hay gu cá nhân.

Hai người chấm lệch nhau thì quay lại bằng chứng, không xét ai thâm niên hơn. Chưa có bằng chứng thì finding đó cần thêm một câu nói của người dùng hoặc một kết quả task rồi mới chấm.
