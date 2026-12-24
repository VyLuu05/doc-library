---
title: Bottom sheet
category: Content Management
description: Bottom sheet là bề mặt ưu tiên mobile, trượt lên từ cạnh dưới để hiện hành động hoặc nội dung theo ngữ cảnh.
updatedAt: 2026-12-24
tags: [OXU, Content Management, User flow]
status: published
order: 62
series: Content Management
---

## Tổng quan

Bottom sheet là bề mặt **ưu tiên mobile**, trượt lên từ cạnh dưới màn hình để hiện hành động theo ngữ cảnh hoặc nội dung bổ sung, mà không đưa người dùng ra khỏi luồng hiện tại.

## Khi nào dùng

### Nên dùng khi

- ✓ **Menu theo ngữ cảnh trên mobile:** action sheet hoặc lựa chọn cho một mục cụ thể (ví dụ Share, Edit, Delete).
- ✓ **Lọc và sắp xếp:** cách nhanh để áp dụng bộ lọc hoặc sắp xếp danh sách trên mobile.
- ✓ **Nội dung bổ sung:** hiện thêm thông tin (ví dụ chi tiết địa điểm trên bản đồ, thông số sản phẩm) trong khi màn hình chính vẫn hiện phía sau.

### Không nên dùng khi

- ✗ **Giao diện ưu tiên desktop:** dùng modal, popover hoặc side panel, vì bottom sheet không hợp với màn hình rộng.
- ✗ **Điều hướng chính:** không dùng bottom sheet làm cấu trúc điều hướng chính của app.
- ✗ **Việc nhiều tầng, phức tạp:** không lồng flow nhiều màn hình vào bottom sheet. Chuyển sang màn hình toàn phần.

## Best practices

### Content

- ✓ Nhãn ngắn kèm icon rõ ràng để lướt nhanh. ![Nên: Nhãn ngắn kèm icon rõ ràng để lướt nhanh.](images/bottom-sheet/do-nhan-ngan-kem-icon-ro-rang.png)
- ✓ Tiêu đề rõ, khớp với hành động của người dùng, ví dụ "Share via" hoặc "Filter results". ![Nên: Tiêu đề rõ, khớp với hành động của người dùng, ví dụ "Share via" hoặc "Filter results".](images/bottom-sheet/do-tieu-de-ro-khop-voi-hanh.png)
- ✗ Form phức tạp hoặc nội dung đọc nhiều trong bottom sheet. ![Không nên: Form phức tạp hoặc nội dung đọc nhiều trong bottom sheet.](images/bottom-sheet/dont-form-phuc-tap-hoac-noi-dung.png)
- ✗ Nhãn hành động dài, bị xuống dòng trên mobile. ![Không nên: Nhãn hành động dài, bị xuống dòng trên mobile.](images/bottom-sheet/dont-nhan-hanh-dong-dai-bi-xuong.png)

### Accessibility

- ✓ Đặt `aria-expanded` và thuộc tính modal cho trình đọc màn hình. ![Nên: Đặt aria-expanded và thuộc tính modal cho trình đọc màn hình.](images/bottom-sheet/do-dat-aria-expanded-va-thuoc-tinh.png)
- ✓ Có nút đóng rõ ràng cho người dùng không vuốt. ![Nên: Có nút đóng rõ ràng cho người dùng không vuốt.](images/bottom-sheet/do-co-nut-dong-ro-rang-cho.png)
- ✗ Chỉ cho đóng bằng thao tác kéo. ![Không nên: Chỉ cho đóng bằng thao tác kéo.](images/bottom-sheet/dont-chi-cho-dong-bang-thao-tac.png)
- ✗ Mục hành động thấp hơn 44–48px. ![Không nên: Mục hành động thấp hơn 44–48px.](images/bottom-sheet/dont-muc-hanh-dong-thap-hon-44.png)

### Visual design

- ✓ Thanh kéo (drag handle) nhẹ ở giữa cạnh trên. ![Nên: Thanh kéo (drag handle) nhẹ ở giữa cạnh trên.](images/bottom-sheet/do-thanh-keo-drag-handle-nhe-o.png)
- ✓ Bo tròn hai góc trên, ví dụ bán kính 12–16px. ![Nên: Bo tròn hai góc trên, ví dụ bán kính 12–16px.](images/bottom-sheet/do-bo-tron-hai-goc-tren-vi.png)
- ✗ Góc vuông khiến sheet trông như màn hình toàn phần. ![Không nên: Góc vuông khiến sheet trông như màn hình toàn phần.](images/bottom-sheet/dont-goc-vuong-khien-sheet-trong-nhu.png)
- ✗ Hành động tương phản thấp trên nền sheet. ![Không nên: Hành động tương phản thấp trên nền sheet.](images/bottom-sheet/dont-hanh-dong-tuong-phan-thap-tren.png)

### Layout & positioning

- ✓ Gắn sheet vào cạnh dưới màn hình. ![Nên: Gắn sheet vào cạnh dưới màn hình.](images/bottom-sheet/do-gan-sheet-vao-canh-duoi-man.png)
- ✓ Chiều cao modal tối đa 80–90% viewport. ![Nên: Chiều cao modal tối đa 80–90% viewport.](images/bottom-sheet/do-chieu-cao-modal-toi-da-80.png)
- ✗ Để cuộn nội dung xung đột với vuốt để đóng. ![Không nên: Để cuộn nội dung xung đột với vuốt để đóng.](images/bottom-sheet/dont-de-cuon-noi-dung-xung-dot.png)
- ✗ Đặt hành động quan trọng dưới home indicator hoặc thanh điều hướng dưới. ![Không nên: Đặt hành động quan trọng dưới home indicator hoặc thanh điều hướng dưới.](images/bottom-sheet/dont-dat-hanh-dong-quan-trong-duoi.png)

## Pattern liên quan

- [Popup (modal dialog)](oxu-content-popup.md)
- [Popover](oxu-content-popover.md)
- [Filter panel](oxu-data-filter-panel.md)
