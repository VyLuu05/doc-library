---
title: Layout: Grid và spacing
category: UI Foundation
description: Vùng bố cục, spacing, grid và các page template đã duyệt của OXU: trang ứng dụng 3 cấp điều hướng và email.
updatedAt: 2026-12-30
tags: [OXU, UI Foundation]
status: published
order: 12
series: UI Foundation
---

## Tổng quan

Grid responsive của OXU giữ các sản phẩm B2B nhất quán trên mọi màn hình bằng **cột**, **gutter** và **margin**. Trên màn hình lớn, giao diện OXU chia thành 3 vùng chức năng.

## Vùng bố cục

| Vùng | Hướng dẫn |
| --- | --- |
| Navigation | Thanh trên cùng và/hoặc sidebar để chuyển giữa các trang đích và truy cập hành động chính. |
| Header | Tiêu đề trang, breadcrumbs và hành động cấp trang. |
| Body | Nội dung cốt lõi: danh sách, bảng, card, form và hình ảnh. Dùng grid, spacing và margin bên dưới để giữ nhất quán. |

## Spacing

Spacing nhất quán làm rõ quan hệ giữa các thành phần và giúp dễ dùng hơn.

| Mục | Hướng dẫn |
| --- | --- |
| Giá trị spacing | Component Figma dùng padding 8 / 16 / 24 px và khoảng cách section 64 / 80 px. Dùng các giá trị này thay vì giá trị tự đặt. |
| Component | Dùng khoảng cách dọc 32 px giữa các trường form để có chỗ cho helper text và thông báo lỗi. |
| Container | Vùng nội dung dùng padding 24 px (page template trong Figma). Nhóm lồng bên trong luôn sát hơn nhóm cha. |

## Grid

Grid tạo sự nhất quán thị giác giữa các bố cục mà vẫn linh hoạt. Dùng các layout guide style trong Figma:

| Loại | Style Figma | Hướng dẫn |
| --- | --- | --- |
| Device grid | Grid Desktop, Tablet, Grid Mobile (Android, iOS) | Dùng device grid khớp với frame. Desktop dùng 12 cột. |
| Auto grid | 12, 6, 5, 3 và 2 cột (auto) | Dùng bên trong section để xếp card và khối nội dung. |
| Cột | — | Đặt độ rộng cột theo phần trăm để bố cục thích ứng qua các breakpoint. |
| Gutter và margin | — | Màn hình càng lớn, gutter và margin càng rộng. |
| Breakpoint | — | Mobile, Tablet md, Tablet lg và Desktop. |

Các template đã duyệt nằm trong trang Figma **Sidebar** và **Email template** (section PAGE TEMPLATES).

## Trang ứng dụng 3 cấp điều hướng

Frame 1440 × 982 px (desktop). Biến thể Figma: Menu 1 / 2 / 3 expand, iframe without menu 3 (không có sidebar cấp 2), và các tuỳ chọn bố cục Opt 2, Opt 3.

| Vùng | Kích thước | Style | Nội dung |
| --- | --- | --- | --- |
| Header | Toàn chiều rộng × 48 px | Nền trắng, viền dưới 1 px, padding 4 / 16 / 4 / 10 px | Logo và tên sản phẩm, workspace switcher, thông báo, app launcher, avatar. |
| App rail | Rộng 48 px | Gray 1200 `#F9F9F9`, viền phải 1 px, padding trên 8 px | Icon ứng dụng (filled, 20 px). Ứng dụng đang mở được làm nổi. |
| Sidebar cấp 1 | Rộng 200 px | Gray 1200 `#F9F9F9`, viền phải 1 px | Tên workspace, nhóm Apps, nhóm Settings; nhóm có thể mở rộng (ví dụ Team & access). |
| Sidebar cấp 2 | Rộng 240 px | Nền trắng, viền phải 1 px `#E8EBED` | Section và dịch vụ của ứng dụng đang chọn (ví dụ Key Management, Google CSE). |
| Vùng nội dung | Phần còn lại | Nền trắng, padding 24 px | Breadcrumbs → tiêu đề và mô tả trang → hành động chính (góc trên phải) → bộ lọc → nội dung (bảng, card, form). |

## Email template

| Phần | Hướng dẫn |
| --- | --- |
| Header image | Banner thương hiệu ở đầu card email. |
| Greeting | Hi {user_name}, |
| Body | Đoạn văn ngắn. Chỉ in đậm dữ kiện chính như ngày và domain. |
| Steps | Card đánh số cho các hành động cần làm; đánh dấu bước bắt buộc bằng badge Required. |
| Info box | Hộp xanh nhạt để trấn an (“What stays the same?”). |
| Call to action | Một nút Primary duy nhất, ví dụ View the rebrand guide. |
| Sign-off | Best regards, + The OXU Team |
| Footer | Link Terms, Privacy, Support, Contact us, rồi đến dòng copyright. |

Viết nội dung email theo UX Writing Guideline.

## Best practices

### Spacing

- ✓ Dùng các giá trị spacing có sẵn (8 / 16 / 24 px, 64 / 80 px). ![Nên: Dùng các giá trị spacing có sẵn (8 / 16 / 24 px, 64 / 80 px).](images/layout/do-dung-cac-gia-tri-spacing-co.png)
- ✓ Giữ nhóm lồng bên trong sát hơn nhóm cha. ![Nên: Giữ nhóm lồng bên trong sát hơn nhóm cha.](images/layout/do-giu-nhom-long-ben-trong-sat.png)
- ✗ Tự đặt giá trị spacing riêng. ![Không nên: Tự đặt giá trị spacing riêng.](images/layout/dont-tu-dat-gia-tri-spacing-rieng.png)

### Trang ứng dụng

- ✓ Dùng một hành động chính mỗi trang, đặt ở góc trên phải vùng nội dung. ![Nên: Dùng một hành động chính mỗi trang, đặt ở góc trên phải vùng nội dung.](images/layout/do-dung-mot-hanh-dong-chinh-moi.png)
- ✓ Đặt tiêu đề trang ngay dưới breadcrumbs; thêm mô tả một dòng khi trang cần ngữ cảnh. ![Nên: Đặt tiêu đề trang ngay dưới breadcrumbs; thêm mô tả một dòng khi trang cần ngữ cảnh.](images/layout/do-dat-tieu-de-trang-ngay-duoi.png)
- ✓ Ẩn sidebar cấp 2 khi ứng dụng không có section con (biến thể iframe without menu 3). ![Nên: Ẩn sidebar cấp 2 khi ứng dụng không có section con (biến thể iframe without menu 3).](images/layout/do-an-sidebar-cap-2-khi-ung.png)

## Pattern liên quan

- [Sidebar](oxu-nav-sidebar.md)
- [Typography](oxu-ui-typography.md)
- [Elevation và shadow](oxu-ui-elevation.md)
