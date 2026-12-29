---
title: "Tuần 4: Product Research & Competitor Benchmarking"
category: Tuần 4
description: Research giúp ra quyết định, nhưng không quyết định thay PO. Chọn method theo câu hỏi, benchmark có evidence, đi từ evidence đến insight rồi đến một recommendation có điều kiện.
updatedAt: 2026-12-29
tags: [Product Owner, Research, Benchmark, Evidence, Solution proposal]
status: published
order: 15
---

## Buổi này học gì?

**Thông điệp chính:** research giúp ra quyết định, nhưng **không quyết định thay PO**. PO vẫn phải kết hợp research với user needs, product strategy, business goals, feasibility, constraint và trade-off.

Tuần 4 nằm giữa problem ([Tuần 2a](tuan-2a-start-with-why-problem-statement.md)) và PRD ([Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md)). Đây là bước *Develop* trong Double Diamond: mở rộng option bằng research và benchmark trước khi chọn solution đưa vào PRD.

## Hai case xuyên suốt

| Case | Bối cảnh | Câu hỏi của PO |
| --- | --- | --- |
| **A · Cải thiện product có sẵn** | Identity Platform chỉ cho admin gán role cho từng user. Mỗi tháng có 20–30 nhân viên mới, nên admin lặp lại cùng thao tác 20–30 lần. Stakeholder hỏi: "Có groups như Okta được không?" | Có nên build không, và nếu có thì theo hướng nào? |
| **B · Product mới (0→1)** | Team mới cân nhắc làm Identity SaaS cho doanh nghiệp Việt Nam; chưa ai biết ai sẽ mua và vì sao. | Khách hàng nào, problem gì, đang có lựa chọn nào, mình khác biệt ở đâu? |

## Research có mục đích, không phải gom thông tin

| Hoạt động | Chỉ gom thông tin | Research có mục đích (Case A) |
| --- | --- | --- |
| Xem đối thủ | Lưu 30 screenshot không biết dùng làm gì | Chỉ chụp 4–5 màn hình trả lời câu hỏi, ví dụ "admin gán role cho một group thế nào?" |
| Liệt kê feature | "Họ có SSO, MFA, Groups, Audit log…" | Chỉ giữ feature phục vụ user goal: cấp quyền nhanh cho 20 người mới thì cần bulk và group assign; SSO không liên quan |
| Báo cáo kết quả | 40 trang dồn hết mọi thứ đã thấy | 2–3 trang: finding chính, evidence mạnh đến đâu, ý nghĩa với mình, còn gì chưa biết |

## Area, method và source

Mỗi task research trả lời 3 câu hỏi tách biệt:

- **Area:** nghiên cứu cái gì (market, user, competitor trực tiếp, gián tiếp hay tương tự).
- **Method:** học bằng cách nào.
- **Source:** evidence từ đâu (người, tài liệu, log, report).

Ví dụ: "**Phỏng vấn** (method) **5 IT admin ở công ty khách** (source) để hiểu họ cấp quyền cho nhân viên mới thế nào (area: **user research**)."

**Market và competitor**

| Area | Method | Cho biết gì | Cách làm |
| --- | --- | --- | --- |
| Market | Desk research | Bao nhiêu khách, segment nào, đang thay đổi gì | Báo cáo ngành, đăng ký doanh nghiệp: có bao nhiêu công ty 50–500 người? (Case B) |
| Market | Rough market count | Đủ lớn để đáng làm không? | Mọi công ty có thể cần → công ty có problem → công ty sales có thể thắng |
| Competitor | Desk review | Họ phục vụ ai, định vị thế nào, giá bao nhiêu | Website, pricing page, help docs, release notes |
| Competitor | Hands-on trial | Flow thực sự chạy thế nào | Đăng ký dùng thử (chỉ khi điều khoản cho phép) và tự làm user goal |
| Competitor | Review mining | User của họ thích và ghét gì | Đọc review G2 / App Store có nhắc "groups", "bulk" |
| Competitor | **Benchmark** | Cùng một task so trên cùng tiêu chí | Gom desk review, trial, review vào một bảng so sánh |

**User research: 6 method**

| Method | Cho biết gì | Cách làm (Case A) |
| --- | --- | --- |
| Interview | Mục tiêu và lý do (nói ≠ làm) | 5–6 admin, 30–45 phút: "Kể về đợt nhân viên mới gần nhất" |
| Survey | Bao nhiêu, bao lâu một lần | 10 câu hỏi về fact, 100+ admin: "Tháng trước có bao nhiêu người mới?" |
| Observation | Hành vi thật tại một thời điểm | Xem 2–3 admin onboard người thật; ghi mọi bước và chỗ dừng |
| Contextual inquiry | Cả workflow và lý do | Ngồi cạnh admin khi làm việc, hỏi "vì sao làm bước này?" |
| Usability test | User dùng được design không? (Tuần 5) | 5 admin thử một task trên mock-up; ghi chỗ bị kẹt |
| Analytics / logs | Thực sự chuyện gì xảy ra (không cho biết vì sao) | Lấy event log từ Dev; đếm ví dụ số role bị sửa trong 24h |

## Chọn method theo câu hỏi

Viết câu hỏi trước, tìm đúng hàng, rồi mới chọn method:

- **Thị trường** ("Bao nhiêu SMB có thể mua, segment nào trước?") → **Desk research**, rough market count.
- **User nói gì:** vì sao, thế nào (ít người) → **Interview**; bao nhiêu, bao lâu một lần (nhiều người) → **Survey**.
- **User làm gì:** kẹt ở đâu → observation, contextual inquiry, **usability test**; bao lâu một lần → **analytics / logs**.
- **Product khác** ("X và Y gán 1 role cho 20 user thế nào?") → desk review, trial, **review mining**, benchmark.

> Khi điều user nói và điều user làm mâu thuẫn, hãy tin vào điều họ làm.

**Case A và Case B: cùng các bước, khác trọng tâm**

| Bước | Case A · product có sẵn | Case B · product mới (0→1) |
| --- | --- | --- |
| Câu hỏi chính | Đau chính xác ở đâu, cải thiện thế nào? | Khách là ai, problem gì, có đáng giải không? |
| Bắt đầu từ | Support ticket, usage log, user hiện tại | Dữ liệu thị trường, khách tiềm năng, thứ họ đang dùng |
| Method | Observation, contextual inquiry, log | Interview, survey, ước lượng số người có thể mua |
| Benchmark | Sâu: bước và rule của 2–3 product | Rộng trước: ai đang phục vụ thị trường và thế nào, rồi thu hẹp |
| Kiểm độ khớp | Test flow mới với vài admin (Tuần 5) | Value Proposition Canvas: mỗi thứ mình đưa ra phải trả lời một pain hoặc gain thật |
| Output | Solution proposal | Product concept hoặc opportunity proposal |

## Benchmark với evidence đầy đủ

Mỗi benchmark cần **5 phần**. User goal của Case A: admin gán role "Sales Staff" cho 20 nhân viên mới đầu tháng.

| Phần | Vì sao | Cách làm | Case A |
| --- | --- | --- | --- |
| **1 · Goal & scope** | Giữ so sánh xoay quanh 1 quyết định và 1 task | Nêu quyết định cần hỗ trợ, user goal trong 1 câu, và cái nằm ngoài | Gán 1 role cho cả đợt thế nào? · Out: pricing, API |
| **2 · Alternatives** | Thấy khách thực sự đặt mình cạnh những gì | 2+ product liên quan và cách làm thủ công hiện tại. Bỏ product nổi tiếng nhưng không liên quan | Product X, Product Y, danh sách Excel + ticket IT |
| **3 · Criteria** | Cùng một bộ hàng cho mọi product, không chọn lọc cái có lợi | Chốt trước khi thu thập: 7 điểm bên dưới, không chỉ "có/không" | 7 điểm cho mỗi cách gán hàng loạt (bulk, groups) |
| **4 · Evidence từng ô** | Ai cũng kiểm lại được; chỗ trống vẫn hiện rõ | Nó làm gì + mã evidence + nhãn. Không tìm thấy thì ghi Unknown | X: "Rời group → mất role ngay (E07 · Observed)" · Y: Unknown |
| **5 · Findings** | Biến bảng thành ý nghĩa với mình | Điều lặp lại + khi nào đúng + chắc đến đâu | "X và Y đều gán hàng loạt; X chỉ ở gói Enterprise; cách Y thu hồi quyền chưa rõ" |

**7 điểm cần ghi cho mọi product** (ví dụ Product X)

| Điểm | Câu hỏi | Product X |
| --- | --- | --- |
| Entry point | Task bắt đầu từ đâu? | Menu Groups → chọn group → tab Roles |
| Steps | Những bước nào, thứ tự ra sao? | 4 bước: chọn group → Add role → chọn role → Confirm |
| System result | Sau đó cái gì thay đổi? | Mọi thành viên nhận role, kể cả người vào sau |
| Preconditions | Cần gói, quyền hay cài đặt gì? | Chỉ gói Enterprise; chỉ Super Admin làm được |
| Rules & limits | Giới hạn, ngoại lệ, kế thừa? | Tối đa 500 group/role; không gán Super Admin qua group |
| Feedback | Cảnh báo, xác nhận, lỗi? | Hiện "Thao tác này ảnh hưởng 120 user" trước khi confirm |
| Traceability | Xem được ai nhận gì, từ đâu không? | Audit log; nhãn "via group" trên trang user |

**Nhãn evidence cho từng ô**

| Nhãn | Nghĩa | Ví dụ |
| --- | --- | --- |
| **Observed** | Tự mình đã thử | Trên bản trial, trang user có cột "Assigned via" |
| **Documented** | Tài liệu chính thức nói vậy, chưa tự test | Help Center: "roles can be assigned to groups" |
| **Inferred** | Suy luận của mình, không có nguồn | "Nút chắc nằm trên cùng vì admin dùng thường xuyên" |
| **Unknown** | Chưa tìm được evidence | Xóa group thì thu hồi quyền ngay hay sau một lúc? |

Bốn nhãn này nối tiếp tinh thần evidence ladder của Tuần 2a: luôn nói rõ mình biết điều đó bằng cách nào.

## Từ evidence đến insight

**Quy trình xuyên suốt:** Collect → Understand → Options → Recommend → Package.

![Sơ đồ ngang sáu khối nối nhau bằng mũi tên: Collect, Understand, Options, cân bốn khía cạnh value usability feasibility viability, Recommend với bốn loại kết luận, và Package là solution proposal. Dưới mỗi khối ghi sản phẩm của bước đó.](images/tuan-4/tuan-4-collect-understand-options-recommend-package.png)

Dù có tiếp cận được user hay không, vẫn đi qua 3 bước **Evidence → Finding → Insight**, kèm "chắc đến đâu".

| Bước | ① Có user để hỏi (Case A) | ② Không có user, có data product (chat app) | ③ Chưa có product (chat app) |
| --- | --- | --- | --- |
| **Evidence** | 28/10: Sarah, IT admin, lặp 6 bước cho mỗi người trong 18 người mới, mất 35 phút | Ticket #4512: "Gửi cái này lúc 8h sáng mai được không?" | Review Telegram: "Scheduled send cứu tôi khi làm với khách ở Mỹ" |
| **Finding** | 5/6 admin onboard theo đợt hằng tháng, từng người một; 35% ticket về quyền là theo đợt | 37 ticket trong 3 tháng xin "gửi sau"; 12% tin nhắn lúc 7–8h nằm trong nháp 6h+ | 28/40 review của đối thủ về hẹn giờ nhắc tới múi giờ hoặc "không làm phiền" |
| **Insight** | Admin nghĩ theo job role, nhưng product bắt họ làm theo từng người | User tự xoay xở chuyện thời gian, nhưng vì sao thì chưa biết | Hypothesis: người làm việc khác múi giờ muốn tin đến đúng giờ của người nhận |
| **Chắc đến đâu** | Cao: thấy tận mắt, có số | Trung bình: biết cái gì, chưa biết vì sao → phỏng vấn 5 người viết ticket | Thấp: user của họ, không phải của mình → survey nhanh trong app |

## 8 lỗi cần kiểm trước khi đi tiếp

| Bước | Lỗi | Biểu hiện | Nên làm |
| --- | --- | --- | --- |
| Collect | Đếm feature | X có 40 feature, Y có 15, nhưng chỉ 2 cái liên quan | Chỉ so trên user goal |
| Collect | Đếm click | "1 click tạo 100 Super Admin" = UX tốt | Hỏi mỗi bước thêm đang bảo vệ điều gì |
| Collect | Cùng tên, khác thứ | "Group" ở X cấp quyền, ở Y chỉ là nhãn | Kiểm feature thực sự làm gì |
| Collect | Copy | Copy nested groups trong khi khách mình chỉ có 3–5 team | Hỏi user mình có cùng context không |
| Understand | Confirmation bias | Thích groups nên chỉ ghi admin nào đòi groups | Viết ra điều gì sẽ khiến mình đổi ý |
| Understand | Selection bias | Chỉ đếm người viết ticket, bỏ sót user im lặng | Nói rõ data bao phủ ai; thêm survey |
| Understand | Survivorship bias | "X dẫn đầu và có groups, nên groups thắng" | Xem cả product đã bỏ feature đó |
| Understand | User họ = user mình | 28 review Telegram = user mình cần | Gọi là hypothesis; test với user mình |

> Finding dính một lỗi vẫn được giữ, nhưng mức "chắc đến đâu" phải hạ xuống.

## Từ insight đến opportunity và option

**Bước 1: Insight → Opportunity, rồi liệt kê ít nhất 2 option.**

**Opportunity** (Case A): *"Giúp admin cấp cùng một quyền cho cả đợt nhân viên mới mà không phải lặp lại thao tác."*

Opportunity không chứa tên feature. "Chúng ta cần groups" là solution, không phải opportunity.

| Option | Nguồn |
| --- | --- |
| Bulk assign | Benchmark: cả X và Y đều có |
| Group assign | Benchmark (X có) + request của stakeholder |
| Copy quyền từ một user | Observation: admin đang làm việc này bằng tay |
| Role templates | Ý tưởng của team, từ insight "admin nghĩ theo job role" |

**Bước 2: Cân mỗi option trên 4 rủi ro và 3 yếu tố.**

| Khía cạnh | Câu hỏi | Xem gì | Ai trả lời |
| --- | --- | --- | --- |
| 1 · Value | Có giải được opportunity không? | Bao nhiêu user, bao lâu một lần, bớt được bao nhiêu pain, hợp cách họ đang làm | PO, từ research Tuần 4 |
| 2 · Usability | User dùng đúng được không? | Dễ học? Khả năng sai và cái giá của lỗi? Khái niệm mới phải học? | Designer, test ở Tuần 5 |
| 3 · Feasibility | Team build được không? | Effort, độ phức tạp, hệ thống khác, tốc độ khi scale, bảo trì | Engineering |
| 4 · Viability | Có ổn cho business không? | Hướng product (ví dụ security first), bảo mật & privacy, pháp lý, hợp đồng, sales, giá, chi phí support, thương hiệu | PO + Security, Sales, Legal |

Thêm 3 yếu tố:

- **How sure:** mỗi pro/con là Observed, hay chỉ Inferred/Unknown?
- **Reversible:** đảo ngược được không, bắt đầu bằng bản nhỏ được không?
- **Cost of choosing:** làm cái này thì hoãn cái gì? (Product Lead trả lời)

## Con lớn nhất quyết định recommendation

**Bước 3:** con lớn nhất của mỗi option quyết định recommendation cho option đó.

| Option | Pros | Cons | Recommendation |
| --- | --- | --- | --- |
| Bulk assign | Giải case theo đợt, 5/6 admin (value); X, Y cho thấy làm được (feasibility) | Chọn sai 1 lần ảnh hưởng cả đợt (usability); bulk Super Admin phá security first (viability) | **To design:** thêm bước confirm, không cho Super Admin |
| Group assign | Tự cập nhật; giúp cả offboarding (value) | Phức tạp (feasibility); nhu cầu group lâu dài còn Unknown | **Research more:** phỏng vấn thêm 5 admin |
| Copy access | Khớp cách admin đang làm tay (value) | Copy cả quyền thừa hoặc cũ (viability: security) | **Don't build** |
| Role templates | Hợp cách admin nghĩ theo job role (value) | Chưa có evidence; cần bulk trước (cost of choosing) | **Later:** sau khi bulk ship |

**4 loại recommendation:**

- **To design:** con có thể sửa được bằng design.
- **Research more:** con vẫn còn Unknown.
- **Later:** con là vấn đề thời điểm hoặc thứ tự; đặt mốc xem lại.
- **Don't build:** con không thể chấp nhận; nêu lý do.

## Solution proposal

**Bước 4:** Solution proposal kết thúc bằng một **recommendation có điều kiện**.

| Section | Ví dụ một dòng (Case A) |
| --- | --- |
| Problem & context | Admin của khách mất khoảng 35 phút mỗi đợt để cấp quyền từng người một |
| Research summary | 5/6 admin onboard theo đợt; 35% ticket về quyền là theo đợt; X và Y có bulk |
| Alternatives | Bulk assign · group assign · copy access · role templates |
| Trade-offs | Bulk giải case theo đợt nhưng chọn sai ảnh hưởng nhiều người; groups tự cập nhật nhưng phức tạp |
| Recommendation | Bulk → to design · groups → research more · copy access → don't build · templates → later |
| Open assumptions | Security chấp nhận bulk không cần duyệt cho role không phải admin |
| Next steps | UX review (Tuần 5), spike 2 ngày với Engineering, phỏng vấn thêm 5 admin |

## Workshop

**Workshop 1: Kahoot "seen or guessed?"**

Team chat app đang cân nhắc làm tính năng hẹn giờ gửi tin. 10 câu ôn: research có mục đích, chọn method theo câu hỏi, cách hỏi user, loại competitor, goal & scope của benchmark, nguồn và nhãn evidence.

**Workshop 2: Benchmark Signal và Telegram**

Mỗi cặp thử 1 tính năng trên cả hai app, và tìm rule (giới hạn thời gian, ai được làm, người nhận thấy gì):

1. Xóa tin đã gửi cho cả hai bên.
2. Bật tin nhắn tự hủy.
3. Sửa tin đã gửi.

Sau đó quyết định như PO theo mẫu:

> "Với chat app của mình, em sẽ [to design / research more / later / không build] tính năng này, vì [điều đã thấy khi thử]. Điều còn chưa biết là […]."

Khi trình bày: dẫn evidence, thừa nhận điều chưa biết, điều chỉnh proposal.

## Tóm tắt

- Research có mục đích: bắt đầu từ câu hỏi và quyết định cần hỗ trợ, không gom thông tin.
- Mỗi task research tách rõ area, method, source; chọn method theo câu hỏi. Nói và làm mâu thuẫn thì tin điều user làm.
- Benchmark gồm 5 phần, so 7 điểm cho mọi product, và mọi ô có nhãn Observed / Documented / Inferred / Unknown.
- Đi từ evidence → finding → insight, kèm mức chắc chắn, và kiểm 8 lỗi trước khi đi tiếp.
- Opportunity không chứa tên feature. Cân mỗi option trên value, usability, feasibility, viability; con lớn nhất quyết định recommendation.

**Take home:** *"Bạn không cần mọi framework. Bạn cần lập luận rõ ràng."*

1. Biết vì sao research quan trọng và mình đang muốn học điều gì.
2. Chọn method hợp với câu hỏi.
3. Benchmark workflow và rule, gắn nhãn cho mọi ô.
4. Biến evidence thành finding, và kiểm bias.
5. Giải thích vì sao một hướng đáng cân nhắc, kèm điều kiện.
