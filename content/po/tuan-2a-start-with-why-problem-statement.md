---
title: "Tuần 2a: Start with Why – Problem statement"
category: Tuần 2
description: Nhìn ra vấn đề thật trước khi với tới giải pháp. Đào vấn đề bằng 5 Whys, Mom Test và evidence ladder, rồi viết problem statement đạt 6 checks.
updatedAt: 2026-12-25
tags: [Product Owner, Problem statement, Discovery, Evidence]
status: published
order: 12
series: "Tuần 2: Từ Problem statement đến PRD"
---

## Buổi này học gì?

Tuần 2 gồm hai buổi. Bài này là buổi đầu tiên, **W2a: Start with Why: Framing the Problem Statement**.

**Thông điệp chính:** nhìn ra vấn đề thật trước khi với tới giải pháp. Tránh "a solution looking for a problem".

Cả hai buổi dùng chung một case xuyên suốt là ví điện tử PocketPay. Buổi sau, W2b, sẽ đi tiếp từ problem statement (WHY) sang PRD (WHAT) trong bài [Tuần 2b: From Why to What – PRD, Stories & AC](tuan-2b-from-why-to-what-prd-stories-ac.md).

## Problem luôn thuộc về một ai đó

Hãy bắt đầu bằng một ví dụ đơn giản: **trời mưa**.

- **Problem luôn thuộc về một ai đó, trong một tình huống.** Đổi "who" thì problem cũng đổi: người đi xe máy thì bị ướt, người làm việc ở nhà thì không.
- **Một problem có nhiều solution:** áo mưa, ô, đặt Grab, đi bus, mái che công cộng. Người khác nhau sẽ chọn cách khác nhau.
- Khi ai đó nói "Build me a raincoat", đó là **solution**. PO phải "nghe ra cơn mưa phía sau chiếc áo mưa".

> Stakeholder thường mang đến solution, không phải problem. PO giỏi không phải người ship request nhanh hơn, mà là người tìm ra problem thật phía sau.

## Case PocketPay: làm đúng yêu cầu nhưng giải sai problem

PocketPay là một ví điện tử (hư cấu) 2 năm tuổi, với mục tiêu năm là **tăng số verified user**. User chưa verify thì không gửi, nhận hay thanh toán được.

**Funnel trong 1 tuần:**

| Bước | Số người |
| --- | --- |
| Cài app | 20.000 |
| Bắt đầu sign-up | 12.000 |
| Verified | 4.500 (**37,5%**) |

Mỗi lượt bắt đầu sign-up tốn khoảng **40.000 VND** tiền quảng cáo.

**Request của Mando (Growth Lead):** "Conversion tệ quá, gửi push + SMS nhắc tất cả ai chưa verify xong, marketing còn budget SMS, gấp, phải chạy trước 12.12."

**Quy trình eKYC gồm 5 bước:**

1. Phone + OTP
2. Chụp CCCD (OCR)
3. Quét chip NFC
4. Face check (liveness)
5. Xác nhận thông tin

Team chỉ được đổi hướng dẫn và trải nghiệm, **không được đổi quy tắc xác thực**, vì việc đó phải qua compliance.

**Kết quả sau khi đào:**

- Bước quét chip làm mất **4.900 người/tuần** (pass rate chỉ **51%**), gần gấp đôi 4 bước còn lại cộng lại.
- **Nguyên nhân:** màn hình chỉ có 1 hình tĩnh cho mọi loại điện thoại, không có đếm ngược, và chỉ có 1 thông báo lỗi chung cho mọi loại lỗi.
- **Nếu chỉ gửi reminder**, user sẽ quay lại đúng màn hình hỏng đó. Dữ liệu Q3 cho thấy 24% mở lại app, nhưng chỉ 3% hoàn thành.

> Bài học: có thể làm đúng điều được yêu cầu mà vẫn giải sai problem.

## Double Diamond: mở rộng rồi thu hẹp, hai lần

**Double Diamond** (Design Council UK, 2004) mô tả quá trình đi từ vấn đề đến giải pháp qua 4 giai đoạn:

![Sơ đồ Double Diamond gồm hai hình thoi nối nhau. Hình thứ nhất gồm Discover mở rộng rồi Define thu hẹp. Hình thứ hai gồm Develop mở rộng rồi Deliver thu hẹp. Một mũi tên đánh dấu việc stakeholder thường nhảy thẳng vào hình thứ hai.](images/tuan-2a/tuan-2a-mo-ta-qua-trinh-di-tu.png)

| Giai đoạn | Làm gì | Công cụ |
| --- | --- | --- |
| **Discover** (mở rộng) | Tìm hiểu chuyện gì đang thực sự xảy ra | Why ladder, 5 Whys, Mom Test, evidence |
| **Define** (thu hẹp) | Chọn 1 problem để giải | Công thức problem statement, 6 checks, Worth solving? |
| **Develop** (mở rộng) | Khám phá nhiều cách giải | Options, RICE |
| **Deliver** (thu hẹp) | Test nhỏ, giữ cái hiệu quả, launch | PRD (W2b) |

> Stakeholder hay nhảy thẳng vào kim cương thứ hai, bỏ qua Discover và Define.

## Đọc một request như PO

**Model 1: Request, problem và solution là ba thứ khác nhau**

| Request | Problem | Solution |
| --- | --- | --- |
| Điều stakeholder nói: "Build me a raincoat" | Điều thực sự cản trở họ: bị ướt trên đường đi làm | Một cách để fix. Luôn có nhiều cách |

Nếu bạn đếm được nhiều hơn một cách để fix, nghĩa là bạn đang đứng ở "solution-land". Theo Teresa Torres, **opportunity** là một *need*, không phải một solution.

**Model 2: Climb up và dig down**

- **Climb up ("để làm gì?"):** đi từ request lên surface need, rồi job, rồi outcome/purpose. Bước này xác nhận việc có đáng làm không, và đo thành công thế nào.
- **Dig down ("tại sao?"):** đi xuống để tìm nguyên nhân cụ thể cần fix.
- Dùng cả hai chiều để chọn được solution **vừa phục vụ goal, vừa loại bỏ cause**.

**Solution smell detector:** khi đọc request, hãy gạch bỏ các từ: "we need…", bot, AI, notification/SMS, button, screen, API, dashboard, add/extend, integrate, automate. Phần còn lại (nếu có) mới là problem.

**Tách một request thành 5 phần**, lấy ví dụ từ message của Mando:

| Phần | Trong message của Mando | PO cần làm gì |
| --- | --- | --- |
| Request bằng ngôn ngữ solution | "Send reminders" | Nhận ra đây là solution |
| Dấu hiệu của problem | "Conversion is terrible" | Đây là triệu chứng: ở bước nào? bao nhiêu? từ khi nào? |
| WHO quá rộng | "Everyone who hasn't finished" | Ai cụ thể? Dừng ở đâu? Có giống nhau không? |
| Motive, không phải evidence | "Marketing still has budget" | Là lý do chọn SMS, không phải bằng chứng SMS hiệu quả |
| Urgency | "Urgent, before 12.12" | Ghi nhận, không phán xét. Deadline của ai? |

## Kỹ thuật đào vấn đề

**Kỹ thuật 1: 5 Whys** (Toyota, Taiichi Ohno)

- Mục tiêu là tìm ra một **root cause có thể hành động**, không phải hỏi đủ đúng 5 câu.
- Hỏi về **sự kiện**, không hỏi ý kiến.
- Khi câu trả lời bắt đầu đổ lỗi cho con người ("user cẩu thả, không đọc hướng dẫn"), hãy chuyển sang hỏi về **process và system**. Dừng lại ở tầng nguyên nhân mà team hành động được.

**Kỹ thuật 2: The Mom Test** (Rob Fitzpatrick, 2013)

Hỏi "ý tưởng của con có hay không?" thì ai cũng nói "hay". Vấn đề nằm ở câu hỏi. Ba quy tắc:

1. Nói về **cuộc sống của họ**, không phải ý tưởng của bạn.
2. Hỏi về **chi tiết trong quá khứ**, không phải ý kiến về tương lai.
3. **Nói ít, nghe nhiều.**

| Thay vì hỏi | Hãy hỏi |
| --- | --- |
| "SMS reminder có hiệu quả không?" | "Lần trước gửi reminder thì chuyện gì xảy ra?" |
| "Sign-up có khó không?" | "Kể lại lần chat support gần nhất về sign-up." |
| — | "Nếu không thay đổi gì thì đến 12.12 chuyện gì xảy ra?" |

Câu hỏi về quá khứ cho ra những thứ **kiểm chứng được**: bước bị kẹt, cách đang workaround, số lượng, chi phí.

**Kỹ thuật 3: Bộ 7 câu hỏi intake**

| Chủ đề | Câu hỏi mẫu |
| --- | --- |
| Context | Kể lại lần gần nhất chuyện này xảy ra. |
| Pain | Bước nào tốn thời gian hoặc gây ức chế nhất? |
| Scale | Bao lâu một lần? Bao nhiêu người? |
| Workaround | Hiện tại team đang xử lý tạm thế nào? |
| Consequence | Nếu không làm gì thì sao? Đã có thiệt hại gì? |
| Real deadline | "Gấp" là trước ngày nào? Sau đó chuyện gì xảy ra? |
| Success | Khi xong, điều gì khác đi? Đo bằng gì? |

> Hãy hỏi trước câu mà nếu trả lời sai sẽ đưa bạn đi lệch xa nhất.

## Evidence ladder: bằng chứng mạnh đến đâu?

Không phải bằng chứng nào cũng có sức nặng như nhau. **Evidence ladder** (thang đo của khóa học) chia thành 5 mức:

| Level | Loại evidence | Ví dụ |
| --- | --- | --- |
| **4** | Đo được, gắn với tiền hoặc rủi ro | Khoảng 4.900 người/tuần × 40k = khoảng 196 triệu VND tiền ads bị mất |
| **3** | Hành vi quan sát được, log, ticket | Funnel: 49% bỏ ở bước quét chip |
| **2** | Lời kể của một người | Mando nói conversion tệ |
| **1** | Assumption, opinion | "User quên thôi, reminder là xong" |
| **0** | Số bịa ra | "SMS sẽ x2 verified user" (từ bản nháp AI) |

- Một problem statement tốt cần **tối thiểu level 2** và phải **ghi rõ level**. Một con số tính toán chỉ mạnh bằng input yếu nhất của nó.
- **Chọn mức evidence theo chi phí nếu sai** (Jeff Bezos, 2015): quyết định dễ đảo ngược (**two-way door**) thì level 2 là đủ; build 5 tuần trước code freeze (**one-way door**) thì cần level 3.

**Chưa có data? Hãy tạo data rẻ.** Đi lần lượt từ trên xuống, dừng lại khi evidence đã đủ cho quyết định:

1. Hỏi 5 người về lần gần nhất chuyện xảy ra (L2).
2. Quan sát 3–5 người làm task thật (L3).
3. Đọc hết mọi dấu vết đang có, không lấy mẫu (L3).
4. Bắt đầu tracking (Firebase, Mixpanel, Amplitude…).
5. Nếu ít user: đọc hành trình từng người thay vì phần trăm (L3).
6. Test nhỏ: làm tay, fake door, prototype nhanh (L3).

**Trong lúc chờ evidence, hãy viết hypothesis thay vì statement:**

> We believe [WHO] struggles with [pain] because [cause], which leads to [impact].

Kèm theo ba dòng:

- **Evidence now:** level mấy, từ nguồn nào.
- **Wrong if:** điều gì sẽ chứng minh hypothesis sai.
- **Check:** kiểm bằng cách nào, ai làm, khi nào.

Không dừng lại vì không có data, nhưng cũng không giả vờ là có: **luôn gắn nhãn level**.

## Jobs to be Done: tìm WHO và tình huống

**Job story** có dạng:

> When [situation], I want to [action], so I can [expected outcome].

Ví dụ: *"When it rains on my way to work, I want to arrive dry and on time, so I can start the day ready."*

- **Job** là việc user đang cố hoàn thành (đến nơi khô ráo, đúng giờ), không phải "cái áo mưa". Áo mưa chỉ là một cách để làm job đó.
- Job story cung cấp **2 phần đầu** của công thức problem statement: *[WHO] trying to [situation]*.
- Nguồn: Intercom (Paul Adams, 2016), Alan Klement đặt tên. JTBD là một lens để tìm WHO và situation, **không phải một deliverable**.

## Viết problem statement: công thức 5 phần và 6 checks

**Công thức:**

> [WHO] trying to [situation] struggles with [observable pain] because [root cause], which leads to [impact, with numbers]. Evidence: [source, level].

Chấm statement bằng **6 checks**, mỗi check 0, 1 hoặc 2 điểm:

| Check | Được 2 điểm khi | Lỗi thường gặp |
| --- | --- | --- |
| **WHO** | Vai trò cụ thể, có context | "Users", "customers", không có tình huống |
| **Pain** | Hành vi cụ thể, hình dung được | "Khó", "conversion thấp" |
| **Cause** | Nêu rõ và có căn cứ | "Vì user quên": đổ lỗi con người |
| **Impact** | Có số và nói rõ cho ai | "Gây khó chịu" |
| **Evidence** | Có nguồn, ghi level, ít nhất 1 item level 3+ | "Tôi cảm thấy…", số không nguồn |
| **Solution-free** | Hoàn toàn sạch solution | "Thiếu SMS reminder", "nên cần…" |

**Cách đọc tổng điểm (tối đa 12):**

- **Từ 9 trở lên:** sẵn sàng dùng.
- **6–8:** sửa theo feedback.
- **5 trở xuống:** quay lại đặt câu hỏi.

## Từ problem đến proposal

**Bước 1: Worth solving? 4 câu hỏi nhanh**

- **Reach:** bao nhiêu người gặp?
- **Severity:** tệ đến mức nào, cho họ và cho mình?
- **Link to goal:** có phục vụ một goal đã có không?
- **Workaround:** họ đang xử lý tạm thế nào? Có scale được không?

**Bước 2: Opportunity Solution Tree** (Teresa Torres, *Continuous Discovery Habits*, 2021)

Cây đi từ **Outcome**, xuống các **Opportunity** (nhu cầu hoặc pain của user, có % evidence), xuống các **Solution** cho từng opportunity, rồi đến **Test** để kiểm chứng.

Với PocketPay, request SMS của Mando treo ở **sai nhánh**. Nhánh "tôi chỉ quên hoàn thành" không có data, trong khi nhánh "tôi quét chip mãi không được và không biết tại sao" chiếm **77% lỗi**. Hãy fix nhánh mục tiêu trước.

![Sơ đồ cây từ Outcome xuống hai Opportunity. Nhánh tôi chỉ quên hoàn thành không có data và gắn request SMS của Mando. Nhánh quét chip mãi không được chiếm 77% lỗi và được đánh dấu là nhánh cần sửa trước. Dưới mỗi nhánh là Solution rồi Test.](images/tuan-2a/tuan-2a-voi-pocketpay-request-sms-cua-mando.png)

**Bước 3: Xếp hạng bằng RICE** (Sean McBride, Intercom)

> Score = Reach × Impact × Confidence ÷ Effort

| Thành phần | Ý nghĩa | Thang đo |
| --- | --- | --- |
| **Reach** | Số người option có thể giúp trong một khoảng thời gian | Số người/tuần |
| **Impact** | Mức độ tác động lên mỗi người | 3 · 2 · 1 · 0.5 · 0.25 |
| **Confidence** | Mức tự tin vào các ước tính | 100% · 80% · 50% |
| **Effort** | Công sức của tất cả các role | Person-weeks |

- **RICE xếp hạng, không quyết định.** Nó chấm từng option riêng lẻ, nên không thấy được option nào fix root cause, hay impact của một option tăng lên khi option khác đã xong.
- Các con số là ước tính của team, nên phải **ghi rõ mỗi số đến từ đâu**.

**Bước 4: Closing the loop với stakeholder**

Need của stakeholder vẫn là thật, và giờ còn rõ hơn. Solution họ đề xuất có thể được **sắp xếp lại thứ tự chứ không bị từ chối**. Ví dụ: vẫn gửi reminder, nhưng sau khi fix, và chỉ gửi cho người bỏ ở bước quét chip.

Trả lời stakeholder theo 3 bước:

1. **Nói lại problem** của họ.
2. **Đưa evidence.**
3. **"Chưa phải bây giờ"**, kèm lộ trình và mốc ngày.

> "Fall in love with the problem, not the solution." (Uri Levine)

## AI là coach, không phải người viết

Khi đào problem, hãy dùng AI như một coach, theo quy trình 3 bước:

1. **Bạn** viết bản nháp đầu tiên.
2. **AI** chỉ ra solution words, phần còn thiếu, con số không có nguồn. AI không viết lại.
3. **Bạn** sửa và tự kiểm mọi nguồn.

| Nên dùng AI để | Không để AI |
| --- | --- |
| Phản biện statement | Viết statement thay bạn |
| Gợi ý câu hỏi (bạn tự xếp hạng) | Bịa số hoặc persona |
| Gom nhóm support chat (bạn kiểm từng quote) | Kết luận root cause khi không có evidence |
| Đóng vai stakeholder | Đóng vai evidence |

Luôn **ẩn danh dữ liệu** trước khi dán vào công cụ bên ngoài.

## Tóm tắt

- Problem luôn thuộc về một ai đó, trong một tình huống. Hãy nghe ra cơn mưa phía sau chiếc áo mưa.
- Stakeholder thường mang đến solution. Tách request thành 5 phần và gạch bỏ các "solution smell".
- Đào bằng 5 Whys, Mom Test và 7 câu hỏi intake; gắn nhãn level cho mọi evidence.
- Chưa đủ evidence thì viết hypothesis, không viết statement.
- Viết problem statement theo công thức 5 phần, chấm bằng 6 checks, đạt từ 9/12 điểm mới dùng.
- Worth solving → Opportunity Solution Tree → RICE → closing the loop với stakeholder.

**Take home:** *Fall in love with the problem, not the solution.*
