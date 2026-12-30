---
title: "UAT (User Acceptance Testing)"
category: Testing
description: Template nghiệm thu một tính năng: test case, lỗi tìm thấy, kết quả nghiệp vụ và sign-off.
updatedAt: 2026-12-30
tags: [Template, UAT, Testing]
status: published
order: 12.4
series: "Template: Testing"
folder: "Bộ template UX"
---

## Dùng khi nào?

Trước khi phát hành, để người dùng cuối hoặc phía nghiệp vụ xác nhận tính năng đáp ứng yêu cầu. Chạy đúng về kỹ thuật là chưa đủ. Nó phải dùng được trong điều kiện thật.

| Property | Value |
| --- | --- |
| Product | `[ ]` |
| Feature / Release | `[Tính năng hoặc phiên bản]` |
| Business area | `[ ]` |
| Test cycle | `[Ví dụ: UAT Round 1]` |
| Environment | `[Staging / UAT / Sandbox URL]` |
| Test period | `[Bắt đầu]` đến `[Kết thúc]` |
| UAT Lead | `[ ]` |
| Status | In progress |

## 1. Objective

- Purpose: `[Xác nhận điều gì, cho ai]`
- In scope: `[Flow, tính năng được test]`
- Out of scope: `[Phần không test ở đây]`

## 2. Participants and roles

| Name | Role | Responsibility |
| --- | --- | --- |
| `[ ]` | Business Owner | Sign-off cuối cùng |
| `[ ]` | UAT Tester | Chạy test case |
| `[ ]` | Product / UX | Làm rõ hành vi mong đợi |
| `[ ]` | Engineering | Sửa lỗi tìm thấy |

## 3. Entry and exit criteria

### Entry criteria

- ☐ Tính năng đã lên môi trường test
- ☐ Dữ liệu và tài khoản test đã sẵn sàng
- ☐ Lỗi chặn từ QA đã được xử lý
- ☐ Test case bên dưới đã được review và duyệt

### Exit criteria

- ☐ Mọi test case Critical và High đều đạt
- ☐ Không còn lỗi Critical đang mở
- ☐ Lỗi Medium và Low đã được ghi lại, có kế hoạch sửa
- ☐ Business Owner đã sign-off

## 4. User journey

| Item | Description |
| --- | --- |
| Journey ID | UJ-001 |
| Journey name | `[ ]` |
| Business objective | `[Ví dụ: khách hoàn thành việc đặt hàng, từ đăng nhập đến thanh toán]` |
| Primary user | `[ ]` |
| Related requirements | `[BR-001, BR-002]` |
| Overall status | ☐ Pass ☐ Fail |

## 5. Test cases

- Priority: 🔴 Critical, 🟠 High, 🟡 Medium, ⚪ Low
- Status: ✅ Pass, ❌ Fail, ⏳ Not tested, 🚫 Blocked

| ID | Scenario | Steps | Expected result | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| UAT-01 | `[Người dùng mới đăng ký xong]` | `[Bước 1, 2, 3]` | `[Họ thấy gì]` | 🔴 | ⏳ |  |
| UAT-02 |  |  |  |  | ⏳ |  |
| UAT-03 |  |  |  |  | ⏳ |  |

> Viết expected result theo góc nhìn người dùng: họ thấy gì và làm được gì tiếp theo, không phải hệ thống xử lý gì phía sau.

### Khi cần ghi từng bước

Dùng bảng này cho use case quan trọng. Ví dụ với đăng nhập:

| User action | Expected result | Actual result | Status |
| --- | --- | --- | --- |
| Mở ứng dụng | Thấy trang đăng nhập |  |  |
| Nhập tên đăng nhập | Tên được chấp nhận |  |  |
| Nhập mật khẩu | Mật khẩu được chấp nhận |  |  |
| Bấm Login | Thấy dashboard |  |  |

## 6. Defects found

| ID | Related test case | Description | Severity | Status | Owner |
| --- | --- | --- | --- | --- | --- |
| BUG-01 | UAT-02 | `[Mô tả ngắn]` | 🔴 Critical | Open | `[ ]` |

## 7. End-to-end validation

Phần này do phía nghiệp vụ điền.

| Validation item | Result |
| --- | --- |
| Business process completed successfully | ☐ Pass ☐ Fail |
| Data saved correctly | ☐ Pass ☐ Fail |
| Notifications sent | ☐ Pass ☐ Fail |
| Reports updated | ☐ Pass ☐ Fail |
| Audit logs recorded | ☐ Pass ☐ Fail |

Overall business acceptance: ☐ Accepted ☐ Accepted with minor issues ☐ Re-test required ☐ Rejected

## 8. Summary

| Metric | Value |
| --- | --- |
| Total test cases | `[n]` |
| Passed | `[n]` |
| Failed | `[n]` |
| Blocked | `[n]` |
| Open critical defects | `[n]` |
| Overall readiness | 🟢 / 🟡 / 🔴 |

Recommendation: Go / No-go / Go with known issues. `[Một hai câu giải thích]`

## 9. Sign-off

| Role | Name | Decision | Date |
| --- | --- | --- | --- |
| Business Owner |  | Approved / Rejected |  |
| Product Manager |  | Approved / Rejected |  |
| QA Lead |  | Approved / Rejected |  |
