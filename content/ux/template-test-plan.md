---
title: "Test Plan"
category: Testing
description: Template kế hoạch test cho một tính năng: phạm vi, môi trường, rủi ro, điều kiện vào và ra.
updatedAt: 2026-12-30
tags: [Template, Test Plan, Testing]
status: published
order: 12.1
series: "Template: Testing"
folder: "Bộ template UX"
---

## Dùng khi nào?

Trước khi bắt đầu test một tính năng hoặc một bản phát hành. Trang này nói về chiến lược và độ phủ. Từng bước test nằm ở danh sách test case hoặc trang [UAT](template-uat.md), chỉ cần gắn link chứ không chép lại.

| Property | Value |
| --- | --- |
| Product | `[ ]` |
| Feature / Release | `[Tính năng hoặc phiên bản]` |
| Test Plan Owner | `[ ]` |
| Reviewers | `[ ]` |
| Status | Draft |
| Version | v1.0 |

## 1. Purpose and scope

- Purpose: `[Một hai câu: kế hoạch này kiểm điều gì, vì sao quan trọng lúc này]`
- In scope: `[Flow, tính năng, nền tảng]`
- Out of scope: `[Phần loại ra, và lý do]`

## 2. References

| Document | Link |
| --- | --- |
| PRD / Feature spec | `[link]` |
| Design / Figma | `[link]` |
| UX Audit / Findings | `[link]` |
| Related UAT | `[link]` |

## 3. Objectives

- Verify `[chức năng chính]` works as specified
- Verify no regression in `[tính năng liên quan đang có]`
- Verify edge cases and error states are handled, not just the happy path
- Verify `[yêu cầu phi chức năng]`, ví dụ performance, accessibility, localization, security

## 4. Test scope breakdown

| Area | Included | Notes |
| --- | --- | --- |
| Functional | Yes / No | `[Phần được phủ]` |
| UI / UX | Yes / No | `[Các trạng thái, empty, error]` |
| Security | Yes / No | `[Đăng nhập, phân quyền, lộ dữ liệu]` |
| Performance | Yes / No | `[Thời gian tải, phản hồi khi tải cao]` |
| Localization | Yes / No | `[Ngôn ngữ, RTL, định dạng ngày và số]` |
| Accessibility | Yes / No | `[Screen reader, tương phản, vùng chạm]` |
| Regression | Yes / No | `[Tính năng lân cận dễ hỏng]` |

## 5. Test environment

| Item | Detail |
| --- | --- |
| Environment | `[Staging / QA / Sandbox, URL]` |
| Platforms / Devices | `[Phiên bản iOS, Android, trình duyệt]` |
| Test accounts | `[Vai trò cần có: người dùng mới, admin, người dùng cũ]` |
| Test data | `[Dữ liệu mẫu, dữ liệu cho edge case]` |
| Feature flags | `[Flag nào phải bật hoặc tắt]` |

> Đừng ghi mật khẩu vào trang này. Để trong trình quản lý mật khẩu của team rồi gắn link.

## 6. Test strategy

Approach: Manual / Automated / Both

| Test type | Method | Owner |
| --- | --- | --- |
| Unit testing | Automated, by Engineering | `[ ]` |
| Integration testing | Automated / Manual | `[ ]` |
| Functional / Manual QA | Manual, scripted test cases | `[ ]` |
| Exploratory testing | Manual, unscripted | `[ ]` |
| UAT | Manual, business validation | `[ ]` |

## 7. Risk areas

Dồn công test vào đây, dựa trên finding cũ và độ phức tạp.

| Risk | Why it matters | Priority |
| --- | --- | --- |
| `[Ví dụ: quy trình chạy lâu bị kẹt, không có lối ra]` | `[Từng là điểm đau, ảnh hưởng lớn]` | 🔴 Critical |
| `[Ví dụ: logic xác minh lại]` | `[Phức tạp, dễ hỏng lại]` | 🟠 High |
| `[Ví dụ: thông báo lỗi có đúng không]` | `[Dễ hỏng, ai cũng thấy]` | 🟡 Medium |

## 8. Entry and exit criteria

### Entry criteria

- ☐ Tính năng đã xong và đã lên môi trường test
- ☐ Dữ liệu và tài khoản test đã sẵn sàng
- ☐ Không còn lỗi chặn từ bước dev test
- ☐ Test case đã được review và duyệt

### Exit criteria

- ☐ Mọi test case Critical và High đều đạt
- ☐ Không còn lỗi Critical hoặc High đang mở
- ☐ Lỗi đã biết được ghi lại, có kế hoạch sửa hoặc đã chấp nhận rủi ro
- ☐ Đã có sign-off

## 9. Timeline

| Phase | Start | End | Owner |
| --- | --- | --- | --- |
| Test case preparation |  |  |  |
| Test execution |  |  |  |
| Bug fixing / retest |  |  |  |
| Sign-off |  |  |  |

## 10. Defect management

| Severity | Definition | SLA to fix |
| --- | --- | --- |
| 🔴 Critical | Chặn flow chính, không có cách khác | Trước khi phát hành |
| 🟠 High | Hỏng chức năng lớn, vẫn có cách khác | Trước khi phát hành |
| 🟡 Medium | Lỗi chức năng nhỏ hoặc lỗi hiển thị | Có thể phát hành, vẫn theo dõi |
| ⚪ Low | Chỉ là thẩm mỹ, không ảnh hưởng chức năng | Backlog |

## 11. Roles and sign-off

| Role | Name | Responsibility |
| --- | --- | --- |
| Test Plan Owner |  | Giữ kế hoạch, theo dõi tiến độ |
| QA Engineer |  | Viết và chạy test case |
| Developer |  | Sửa lỗi, unit test |
| Product / UX |  | Làm rõ hành vi mong đợi, xem lại edge case |
| Business Owner |  | Quyết định go / no-go |

| Role | Name | Decision | Date |
| --- | --- | --- | --- |
| QA Lead |  | Approved / Rejected |  |
| Product Manager |  | Approved / Rejected |  |
| Business Owner |  | Approved / Rejected |  |
