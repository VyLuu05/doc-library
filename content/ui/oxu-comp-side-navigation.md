---
title: Side navigation
category: Navigation components
description: Side navigation là điều hướng chính của ứng dụng OXU: app rail, sidebar cấp 1 và cấp 2, trạng thái thu gọn.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Navigation]
status: published
order: 133
series: Navigation components
---

## Tổng quan

Side navigation là điều hướng chính của các ứng dụng OXU. Thanh nằm bên trái, dưới header, và theo template trang ứng dụng 3 cấp điều hướng trong UI Foundation.

Dùng side navigation cho các section chính của ứng dụng. Dùng Tabs để chuyển view trong một trang, và Breadcrumbs để cho biết trang nằm ở đâu.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| App rail | Cột rộng 48 px chứa icon ứng dụng (filled, 20 px) để chuyển giữa các ứng dụng OXU. |
| Sidebar cấp 1 | Rộng 200 px; tên workspace, nhóm Apps và Settings. Nhóm có thể mở rộng để hiện mục con (ví dụ Team & access › Members, Groups, Roles). |
| Sidebar cấp 2 | Rộng 240 px; section và dịch vụ của ứng dụng đang chọn (ví dụ Key Management, Google CSE). Ẩn khi ứng dụng không có section con. |
| Collapsed | Chỉ hiện app rail để nhường chỗ cho nội dung; các mục hiện tooltip. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Mục có icon outline và nhãn. |
| Hover | Nền mục dùng màu hover. |
| Active | Trang hiện tại: icon filled, nền được làm nổi, nhãn đậm hoặc màu Primary. |
| Expanded / collapsed group | Chevron cho biết nhóm đang mở hay đóng. |
| Focused | Focus ring nhìn thấy được. |
| Disabled | Ẩn mục thay vì vô hiệu khi người dùng không có quyền, trừ khi họ cần biết mục đó tồn tại. |

## Cách dùng

- Giữ nhãn ngắn (một hoặc hai từ) và dùng danh từ: Members, Keys, Billing.
- Trên tablet và mobile, mở điều hướng từ nút menu trên header.

## Best practices

### Nhất quán

- ✓ Giữ cùng thứ tự mục trên mọi ứng dụng OXU (Apps trước, Settings sau cùng). ![Nên: Giữ cùng thứ tự mục trên mọi ứng dụng OXU (Apps trước, Settings sau cùng).](images/side-navigation/do-giu-cung-thu-tu-muc-tren.png)
- ✓ Chỉ một mục active mỗi lúc. ![Nên: Chỉ một mục active mỗi lúc.](images/side-navigation/do-chi-mot-muc-active-moi-luc.png)
- ✓ Ghi nhớ trạng thái thu gọn hoặc mở rộng cho từng người dùng. ![Nên: Ghi nhớ trạng thái thu gọn hoặc mở rộng cho từng người dùng.](images/side-navigation/do-ghi-nho-trang-thai-thu-gon.png)

### Cấu trúc

- ✗ Lồng nhiều cấp hơn template cho phép. ![Không nên: Lồng nhiều cấp hơn template cho phép.](images/side-navigation/dont-long-nhieu-cap-hon-template-cho.png)
- ✗ Dùng icon không nhãn, trừ trong app rail khi thu gọn. ![Không nên: Dùng icon không nhãn, trừ trong app rail khi thu gọn.](images/side-navigation/dont-dung-icon-khong-nhan-tru-trong.png)

### Accessibility

- ✓ Bọc điều hướng trong navigation landmark có tên truy cập được (ví dụ “Main”). ![Nên: Bọc điều hướng trong navigation landmark có tên truy cập được (ví dụ “Main”).](images/side-navigation/do-boc-dieu-huong-trong-navigation-landmark.png)
- ✓ Đánh dấu trang hiện tại bằng trạng thái “current page” truy cập được. ![Nên: Đánh dấu trang hiện tại bằng trạng thái “current page” truy cập được.](images/side-navigation/do-danh-dau-trang-hien-tai-bang.png)
- ✓ Nhóm mở rộng được cho biết trạng thái mở rộng và mở được bằng Enter hoặc Space. ![Nên: Nhóm mở rộng được cho biết trạng thái mở rộng và mở được bằng Enter hoặc Space.](images/side-navigation/do-nhom-mo-rong-duoc-cho-biet.png)
- ✓ Thêm link Skip to content trước phần điều hướng. ![Nên: Thêm link Skip to content trước phần điều hướng.](images/side-navigation/do-them-link-skip-to-content-truoc.png)

## Pattern liên quan

- [Sidebar](oxu-nav-sidebar.md)
- [Layout: Grid và spacing](oxu-ui-layout.md)
- [Breadcrumbs](oxu-comp-breadcrumbs.md)
