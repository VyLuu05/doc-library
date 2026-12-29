---
title: "Tuần 2b: From Why to What – PRD, Stories & AC"
category: Tuần 2
description: Viết ít nhất có thể nhưng đủ để team build đúng thứ: chọn đúng tài liệu, viết PRD, requirements kiểm được, user story và acceptance criteria.
updatedAt: 2026-12-29
tags: [Product Owner, PRD, User story, Acceptance criteria]
status: published
order: 13
series: "Tuần 2: Từ Problem statement đến PRD"
---

## Buổi này học gì?

Đây là buổi thứ hai của Tuần 2, **W2b: From Why to What: PRD, Stories & AC**.

**Thông điệp chính:** viết ít nhất có thể, nhưng đủ để team build đúng thứ.

Buổi trước, [Tuần 2a: Start with Why](tuan-2a-start-with-why-problem-statement.md), dừng ở problem statement, tức câu trả lời cho **WHY**. Buổi này đi tiếp sang **WHAT**, vẫn với case ví điện tử PocketPay: bước quét chip NFC trong eKYC chỉ pass 51%, làm mất khoảng 4.900 người mỗi tuần.

## Problem statement và PRD khác nhau thế nào?

- **Problem statement nói WHY.**
- **PRD nói WHAT:** build gì, cho ai, đến đâu, và "done" trông thế nào.

Với PocketPay, tech lead sẽ hỏi 7 câu mà problem statement không trả lời được, nhưng PRD phải trả lời:

1. Có bao nhiêu loại lỗi?
2. Điện thoại không có hướng dẫn thì sao?
3. Điện thoại không có NFC thì sao?
4. Giới hạn retry là bao nhiêu?
5. Có lưu dữ liệu gì mới không?
6. Không làm gì?
7. Làm sao biết đã hiệu quả?

**Vì sao phải viết tài liệu? Một tài liệu làm 4 việc:**

1. **Align:** mọi người hình dung cùng một thứ, đọc cùng một trang.
2. **Decide:** có người nói yes/no kèm lý do: in scope, out of scope, khi nào.
3. **Remember:** 6 tháng sau team vẫn biết vì sao quyết định như vậy.
4. **Hand over:** người mới bắt đầu được mà không cần briefing 2 tiếng.

> Tài liệu không làm được việc nào trong 4 việc trên thì đừng viết.

## Chọn đúng tài liệu và đúng độ nặng

**Bản đồ tài liệu theo vòng đời product.** Phase 1–5 lặp lại. Dùng bản đồ để tìm tài liệu, không phải để lập lịch viết.

| Phase | Tài liệu |
| --- | --- |
| 0 · Strategy, vision | Vision board, strategy, OKRs, Lean Canvas |
| 1 · Market, users | Market report, competitors, personas, interview synthesis, journey map |
| 2 · Problem (W2a) | Intake form, problem statement, opportunity tree, MRD |
| 3 · Solution, case | Business case, BRD, product brief, PR/FAQ, roadmap |
| 4 · Requirements (W2b) | Ticket, PRD, FRS/SRS, stories + AC, user flow, tracking plan, tech design |
| 5 · Delivery | Test plan, release plan, decision log |
| 6 · Launch | Go-to-market plan, launch checklist, release notes |
| 7 · After launch | Post-launch review, retrospective |

**Năm tầng tài liệu, từ business xuống code:**

| Tầng | Câu hỏi | Tài liệu | Thường do ai viết |
| --- | --- | --- | --- |
| **Business** | Vì sao business đầu tư, muốn gì? | BRD | BA hoặc business owner |
| **Product** | Product làm gì, cho ai, đến đâu? | PRD, product brief (one-pager) | PM / PO |
| **System** | Phần mềm phải làm gì, từng item? | SRS (ISO/IEC/IEEE 29148), FRS | BA / system analyst |
| **Work item** | Một mảnh nhỏ là gì, khi nào xong? | User story + AC, ticket | PO (accountable, có thể ủy quyền) cùng team; ticket thì ai cũng viết được |
| **Design** | Build thế nào? | Tech design, RFC, ADR | Engineers / tech lead (PO đọc) |

Tên gọi và người viết khác nhau giữa các công ty. Ở team mới, hãy hỏi 3 câu về bất kỳ tài liệu nào: **nó trả lời câu hỏi gì? Ai dùng nó để quyết định? Ai build từ nó?**

**Diagram nằm ở đâu?**

- User flow: trong PRD (phần UX/Flow) và story.
- Screen states: trong AC của story (UI states) và FRS.
- BPMN: trong process doc, FRS/SRS.
- Journey map: trong tài liệu research.
- Architecture và sequence: trong tech design.
- Tree và funnel: trong problem statement và opportunity tree.

**Chọn độ nặng của tài liệu theo rủi ro:**

| Độ nặng | Tài liệu | Khi nào |
| --- | --- | --- |
| Nhẹ nhất | Ticket | Rõ, nhỏ, dễ hoàn tác (ví dụ: đổi label button) |
| Nhẹ | Product brief + stories | Nhỏ và rõ: 1 team, tối đa 1 sprint |
| Vừa | PRD | Hơn 1 sprint hoặc hơn 1 team, hoặc có rủi ro thật về tiền, dữ liệu, deadline |
| Nặng | PRD + BRD / SRS | Cần budget hoặc approval của công ty khác thì thêm BRD; có hợp đồng hoặc regulation thì thêm SRS |

- **Hỏi từ mức nặng nhất xuống:** câu "yes" đầu tiên sẽ thêm tài liệu. Nếu không ai quyết định dựa vào nó và dev không cần nó để bắt đầu, đừng viết.
- **Quá nhẹ là nợ:** mọi người điền chỗ trống bằng phỏng đoán, dẫn tới rework.
- **Quá nặng là lãng phí:** không ai đọc, và lỗi thời sau 1 tuần.

**Chuỗi liên kết:** Request → Intake → Problem statement → (BRD nếu cần) → PRD → Stories + AC → Tech design → Build & test → Release notes. **Decision log** chạy xuyên suốt: mỗi quyết định một dòng, có ngày và lý do.

![Sơ đồ chín bước nối tiếp từ Request, Intake, Problem statement, BRD tùy chọn, PRD, Stories và AC, Tech design, Build và test đến Release notes. Một thanh Decision log chạy xuyên suốt tất cả các bước.](images/tuan-2b/tuan-2b-request-intake-problem-statement-brd-neu.png)

## Viết PRD: 11 section, mỗi section trả lời một câu

**Từ problem statement sang PRD.** Statement không bị viết lại, mà được **tách ra** vào các section:

| Từ W2a | Vào section PRD |
| --- | --- |
| WHO | Users and scenarios |
| Pain + cause | Background and problem |
| Impact | Success metrics: baseline |
| Evidence mạnh (level 3–4) | Background: sources |
| Evidence yếu (level 2) | Assumptions |
| Worth solving? | Goals |
| Còn chưa biết | Open questions |

> Statement mô tả, PRD quyết định.

Những phần không copy được từ W2a là nơi PO thực sự ra quyết định: **Non-goals**, **Scope (in / out / later)**, **Requirements**, **Risks & dependencies**. Solution chỉ xuất hiện dưới dạng behaviour.

**Anatomy của PRD:**

| # | Section | Câu hỏi |
| :---: | --- | --- |
| 1 | Header | Ai own? Status gì? |
| 2 | Background | Vì sao làm? |
| 3 | Goals, non-goals | Làm gì, không làm gì? |
| 4 | Users, scenarios | Ai, trong tình huống nào? |
| 5 | Success metrics | Từ đâu đến đâu? |
| 6 | Scope | Phiên bản này dừng ở đâu? |
| 7 | Requirements | Phải làm được gì? |
| 8 | UX and flow | User đi qua những bước nào? |
| 9 | Assumptions, dependencies, risks | Đang đặt cược vào điều gì? |
| 10 | Open questions | Ai trả lời, khi nào? |
| 11 | Changelog | Đã đổi gì, vì sao? |

Với feature cỡ vừa, PRD dài 2–4 trang là bình thường. **Độ dài không đo chất lượng.**

**Goals và non-goals**

- **Non-goal** thật là thứ **hoàn toàn có thể là goal**, nhưng mình chủ động chọn không làm. Ví dụ: "Chưa làm SMS reminder ở phiên bản này."
- "App không được crash" không phải non-goal, đó là một goal bị phủ định (Malte Ubl, *Design Docs at Google*).

**Success metrics: 3 loại con số**

| Loại | Ý nghĩa | Ví dụ PocketPay |
| --- | --- | --- |
| **North Star** | Value user nhận được, 1 con số cho cả product | Verified wallets thực hiện thanh toán đầu tiên trong 7 ngày |
| **Feature metric** | Thứ mà thay đổi này cần làm dịch chuyển; đưa vào PRD | Chip-scan pass rate: 51% → 70% |
| **Guardrail** | Con số không được xấu đi khi theo đuổi target | Fraud rate không tăng |

Mỗi metric cần đủ 3 phần:

1. **Baseline:** lấy từ problem statement.
2. **Target:** chỉ là đề xuất cho đến khi stakeholder đồng ý.
3. **Measured how:** analytics funnel, log, support tags…

**Scope: In / Out / Later.** Nói rõ phiên bản này dừng ở đâu. "Later" là lời hứa sẽ cân nhắc, không phải commitment.

**Nếu bạn đọc được code:** hãy viết "hôm nay hệ thống làm gì", rồi "sau thay đổi sẽ ra sao", kèm người cần confirm. Mô tả behaviour, không dán code. Code chưa chắc giống production (config, data có thể khác), nên luôn confirm với dev.

## Requirements mà tester kiểm được

**5 checks trước khi đưa requirement vào PRD** (dựa trên ISO/IEC/IEEE 29148):

| Check | Tự hỏi | Ví dụ fail |
| --- | --- | --- |
| **Clear** | Hai người đọc có hiểu giống nhau không? | "Nhanh", "thân thiện" |
| **Single** | Mỗi dòng một ý? Không có "và", "rồi", "hoặc"? | "Hiển thị, thông báo và hoàn tiền" |
| **Testable** | QA viết được test pass/fail không? | "Xử lý lỗi tốt" |
| **No "how"** | Nói what, không nói công nghệ? | "Dùng webhook và bảng mới" |
| **ID + priority** | Có ID và priority MoSCoW không? | Một gạch đầu dòng không ai tham chiếu được |

**Hai loại requirement:**

- **FR (Functional):** product *làm gì*, tức behaviour mà user hoặc hệ thống khác thấy được. Ví dụ: "FR-03 · Must · Khi đang đọc chip, hiển thị đếm ngược 5 giây và 'Giữ yên thẻ'."
- **NFR (Non-functional):** làm *tốt đến mức nào* (tốc độ, privacy, bảo mật, độ tin cậy), có con số hoặc yes/no rõ ràng. Ví dụ: "NFR-01 · Must · Tracking chỉ ghi lý do lỗi và model điện thoại, không ghi số CCCD, không lưu ảnh."

> Quên NFR là cách một feature "chạy được" nhưng vẫn thất bại.

**PRD nói WHAT, tech design nói HOW.** Số liệu thì được, tên công nghệ thì không. Hãy gạch mọi danh từ kỹ thuật và viết lại bằng điều user trải nghiệm:

| WHAT (viết vào PRD) | HOW (để cho tech design) |
| --- | --- |
| Message khớp với lý do scan thất bại | Lắng nghe error callback của SDK |

**Priority: MoSCoW** (Dai Clegg, 1994; DSDM)

Deadline cố định nên không thể build hết. Không xếp hạng thì request nào cũng "gấp". MoSCoW giúp thống nhất từ trước **cái gì bị bỏ đầu tiên nếu trễ**. Hỏi lần lượt từ trên xuống:

| Mức | Câu hỏi |
| --- | --- |
| **Must** | Release mà thiếu nó thì vô nghĩa, không an toàn hoặc phạm luật? Đây là bản release tối thiểu dùng được. |
| **Should** | Quan trọng, bỏ ra thì đau nhưng release vẫn chạy? |
| **Could** | Muốn có, nhưng user vẫn thành công nếu thiếu? Đây là phần bị bỏ đầu tiên khi hết thời gian. |
| **Won't (this time)** | Đã thống nhất chưa làm lần này, và ghi lại. Không có nghĩa là "không bao giờ". |

> Nếu cái gì cũng là Must thì chẳng có gì là Must. Theo DSDM, Must chiếm không quá khoảng 60% effort.

## Từ PRD đến user story và acceptance criteria

**Epic → Feature → Story → Task**

| Cấp | Ý nghĩa |
| --- | --- |
| **Epic** | Mục tiêu lớn, cần nhiều story và hơn 1 sprint. Một PRD thường tương ứng 1 epic (đôi khi vài epic). |
| **Feature** | Một capability user dùng được. Đây là tầng giữa, nhiều team bỏ qua. |
| **Story** | Một mảnh value nhỏ, xong trong 1 sprint, có AC. Mỗi requirement thành 1 hoặc nhiều story. |
| **Task** | Công việc kỹ thuật để hoàn thành story. Do engineers viết, không phải PO. |

Jira mặc định dùng Epic > Story/Task > Sub-task; SAFe thêm tầng Feature. Scrum Guide không định nghĩa các khái niệm này, nên hãy hỏi xem công ty mình dùng thế nào.

**Cấu trúc một user story** (nhiều hơn chỉ "As a… I want…"):

- ID, estimate, liên kết tới requirement trong PRD.
- **As a** [user thật, không phải "hệ thống"] **I want to** [behaviour, không phải màn hình] **so that** [lợi ích của user, không phải của mình] (Connextra, 2001).
- Context (vì sao quan trọng, link PRD).
- Definition of Done.
- Acceptance criteria: happy, edge, error, permission.
- Out of scope, notes for engineering, open questions.

**Nguyên tắc viết AC:**

- Mỗi AC một behaviour. Không nhét vừa một block thì tách ra.
- Tối thiểu 1 happy path, 1 edge case, 1 error case. Tự hỏi: *cái gì nằm cạnh nó? nếu sai thì sao?*
- Viết **kết quả quan sát được**: "user thấy…", không phải "bảng được update".
- **Không dùng element ID:** viết "nút Submit", không viết tên trong code.

**Hai bộ nguyên tắc nên nhớ:**

- **3 C's** (Ron Jeffries, 2001): **Card** để plan, **Conversation** để hiểu, **Confirmation** để nghiệm thu.
- **INVEST** (Bill Wake, 2003): Independent, Negotiable, Valuable, Estimable, Small, Testable.

**3 kiểu viết AC** (có thể kết hợp trong cùng một story):

| Kiểu | Dùng cho | Điểm mạnh | Cần lưu ý |
| --- | --- | --- | --- |
| **Scenario** (Given / When / Then, Dan North & Chris Matts, 2006) | Behaviour phụ thuộc điều kiện hoặc trình tự | QA chuyển gần như trực tiếp thành test case | Dài dòng khi nhiều rule; dễ trượt thành từng bước click |
| **Rule list** | Business rule, field, limit, con số | Viết nhanh, kiểm từng dòng nhanh | Mất thứ tự và context; dễ có rule mơ hồ |
| **UI states** | Màn hình: user thấy gì ở mỗi trạng thái | Bắt được state hay bị quên (empty, loading, error) | Cần có design; dễ biến thành pixel spec |

**Ví dụ: story từ FR-03**

> As a new user placing my card on the phone, I want to see a countdown and "Hold the card still", so that I don't lift the card too early.

| Loại | Given | When | Then |
| --- | --- | --- | --- |
| **Happy** | Tôi ở màn hình quét chip | Tôi đặt thẻ đúng chỗ và điện thoại bắt đầu đọc | Tôi thấy đếm ngược từ 5 và chữ "Hold the card still" |
| **Edge** | Đếm ngược đã về 0 | Điện thoại vẫn đang đọc | "Hold the card still" vẫn hiển thị tới khi đọc xong hoặc lỗi |
| **Error** | Đếm ngược đang chạy | Tôi nhấc thẻ ra | Đếm ngược dừng và tôi thấy thông báo "nhấc thẻ quá sớm" |

## Review PRD: 6 anti-patterns

| # | Anti-pattern | Biểu hiện | Cách sửa |
| :---: | --- | --- | --- |
| 1 | **Solution, no problem** | Mở đầu bằng "Gửi SMS reminder…" | Bắt đầu bằng problem: ai, chuyện gì xảy ra, evidence |
| 2 | **PRD 30 trang** | Viết cho quy trình, không ai đọc | Viết ít nhất, đủ để build đúng |
| 3 | **Vague words** | "Nhanh", "thân thiện", "linh hoạt" | Gắn con số cho mỗi từ |
| 4 | **How leaks in** | Bảng, API, framework thay vì behaviour | Để công nghệ cho tech design |
| 5 | **No "out"** | Không có non-goals, scope phình mãi | Thêm danh sách non-goals / out of scope |
| 6 | **Fake certainty** | Không có open question, hoặc "TBD" không owner, không ngày | Mỗi open question có owner và deadline |

**Các lỗi thường gặp khác:**

- Một dòng chứa nhiều ý (không single).
- Mâu thuẫn giữa phần Users và Scope.
- Yêu cầu không test được.
- Thiếu header.
- Trộn timeline hoặc staffing vào PRD; phần này nên để ở delivery plan.

> Một spec dài có thể trông như tiến độ, trong khi giấu đi những thứ chưa ai quyết. (Marty Cagan, SVPG)

## Dùng AI khi viết tài liệu: AI viết được hết, nhưng bạn vẫn own hết

Research cho thấy AI đoán một cách tự tin; càng tin AI thì người dùng càng ít kiểm tra; và ngoài "vùng mạnh" của AI, người dùng AI mắc lỗi nhiều hơn. Vai trò của bạn gồm 4 bước:

1. **Think first:** nghĩ problem, options, decisions trước khi prompt.
2. **Feed facts:** đưa nguồn của bạn, không dựa vào trí nhớ của AI.
3. **Interrogate:** bắt AI tấn công bản nháp.
4. **Verify & sign:** kiểm mọi con số, mọi rule.

**Bộ công cụ nên chuẩn bị:** context pack (brief, glossary, personas, limits, metrics có nguồn), templates, prompts (interview me first, critique theo role, tìm claim không nguồn), checklist, và AI log (AI viết gì, bạn giữ, sửa hay bỏ gì).

**3 rule:**

1. AI không bao giờ viết problem statement của bạn.
2. Không nêu được nguồn thì xóa con số.
3. Chỉ dùng tool công ty cho phép, không dùng dữ liệu khách hàng.

## Tóm tắt

- Problem statement nói WHY, PRD nói WHAT. Tài liệu không giúp align, decide, remember hay hand over thì đừng viết.
- Chọn độ nặng tài liệu theo rủi ro: quá nhẹ là nợ, quá nặng là lãng phí.
- PRD tách statement vào 11 section, và thêm phần PO thực sự quyết định: non-goals, scope, requirements, risks.
- Requirement phải clear, single, testable, không nói "how", có ID và MoSCoW.
- Story có AC đủ happy, edge và error, viết bằng kết quả quan sát được.
- AI viết được hết, nhưng bạn vẫn own hết: think first, feed facts, interrogate, verify & sign.

**Take home:**

- *Write the least that lets the team build the right thing.*
- *If a tester can't check it, it isn't a requirement.*
- *Write down what you won't do, and what you don't know yet.*
