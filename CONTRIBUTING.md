# Quy trình viết và đăng bài

```
 Viết nháp ──▶ Gửi review ──▶ Duyệt & merge ──▶ Tự động deploy
 (draft)       (review, PR)    (published)       (GitHub Pages)
```

| Bước | Ai làm | Việc cần làm | `status` |
| --- | --- | --- | --- |
| 1. Tạo bài | Người viết | `npm run new -- ux "Tiêu đề"` trên một nhánh mới | `draft` |
| 2. Viết & xem trước | Người viết | Sửa file `.md`, chạy `npm run dev` để xem | `draft` |
| 3. Gửi review | Người viết | `npm run check`, đổi status, mở Pull Request | `review` |
| 4. Review | Người duyệt | Góp ý trong PR theo checklist, CI phải xanh | `review` |
| 5. Publish | Người duyệt | Đổi status rồi merge vào `main` | `published` |
| 6. Deploy | GitHub Actions | Tự build và đăng lên site sau khi merge (khoảng 1 phút) | — |

Bài có `status` là `draft` hoặc `review` **chỉ hiện khi chạy `npm run dev`** (có nhãn "Nháp" / "Đang review").
Bản build production loại hẳn các bài này, nên có thể merge bài chưa xong mà không lo nó lên site.

## 1. Tạo bài mới

```sh
git checkout -b content/ten-bai
npm run new -- po "Viết user story đúng chuẩn"
# → tạo content/po/viet-user-story-dung-chuan.md
```

Lệnh này copy mẫu [content/_templates/article.md](content/_templates/article.md); sửa mẫu ở đó nếu muốn đổi bài mặc định.
Tên file chính là slug trên URL: `#/docs/viet-user-story-dung-chuan`.
Thư mục quyết định nhóm: `content/ux`, `content/po` hoặc `content/ui`.

## 2. Cấu trúc một bài

```md
---
title: Viết user story đúng chuẩn
category: Backlog
description: Một câu tóm tắt bài viết (dưới 200 ký tự).
updatedAt: 2026-12-18
tags: [User story, Backlog]
status: draft          # draft | review | published
order: 3               # thứ tự trong nhóm (không bắt buộc)
series: "Tuần 5: ..."   # gom các bài liền nhau cùng series thành một mục cha trong sidebar (không bắt buộc)
folder: "Bộ ..."       # thư mục bọc ngoài các series liền nhau trong sidebar (không bắt buộc)
readTime: 5            # số phút đọc (không bắt buộc, mặc định tự tính)
---

## Tiêu đề mục

Đoạn văn. Các đoạn cách nhau bằng một dòng trống.

- Gạch đầu dòng
- Gạch đầu dòng

> Callout "GHI NHỚ"
```

### Định dạng được hỗ trợ

| Muốn có | Cách viết | Ghi chú |
| --- | --- | --- |
| Mục (hiện trong mục lục) | `## Tiêu đề` | Không trùng tiêu đề trong cùng bài. Chưa hỗ trợ `###`. |
| In đậm | `**chữ đậm**` | |
| In nghiêng | `*chữ nghiêng*` | |
| Code trong dòng | `` `tên_biến` `` | |
| Link ra ngoài | `[NN/g](https://www.nngroup.com)` | Tự mở trong tab mới. |
| Link tới bài khác | `[Tuần 1](../po/tuan-1-tu-duy-nhu-mot-po.md)` | Ghi đường dẫn tới file `.md`; site tự đổi thành `#/docs/tuan-1-tu-duy-nhu-mot-po`. |
| Gạch đầu dòng | `- Nội dung` | |
| Danh sách đánh số | `1. Nội dung` | |
| Callout "GHI NHỚ" | `> Nội dung` | Một mục có thể có nhiều callout. |
| Ảnh lớn (có chú thích) | `![Mô tả ảnh](images/ten-anh.png "Chú thích")` | Nằm riêng một dòng. Phần chú thích có thể bỏ. |
| Ảnh nhỏ giữa dòng chữ | `Bấm ![biểu tượng lưu](images/save.svg) để lưu.` | Tự thu nhỏ theo chiều cao dòng chữ. Hợp với icon, logo, badge. |
| Bảng | xem mục [Bảng](#bảng) | |
| Ghi chú cho người viết | `<!-- ghi chú -->` | Phải nằm gọn trên một dòng. Không hiện lên site. |

Các khối (đoạn văn, danh sách, callout, ảnh, bảng) **hiện đúng thứ tự như khi viết**.
In đậm, link, code và ảnh giữa dòng dùng được trong đoạn văn, danh sách, callout và ô bảng.

### Bảng

```md
| Phương pháp | Khi nào dùng | Số người |
| --- | --- | :---: |
| **Phỏng vấn** | Khám phá động lực | 5–8 |
| Khảo sát | Đo `CSAT`, xem [hướng dẫn](https://www.nngroup.com) | 100+ |
```

- Dòng thứ hai là **dòng phân cách** và bắt buộc phải có. Dùng `:---` để căn trái, `:---:` để căn giữa, `---:` để căn phải.
- Mỗi dòng của bảng bắt đầu bằng `|`. Bảng kết thúc khi gặp dòng trống hoặc một dòng không bắt đầu bằng `|`.
- Muốn có ký tự `|` trong ô thì viết `\|`. Riêng trong `` `code` `` thì viết `|` bình thường.
- Trên màn hình hẹp, bảng cuộn ngang được. Dù vậy nên giữ bảng tối đa khoảng 5 cột.
- `npm run check` cảnh báo khi bảng thiếu dòng phân cách, hoặc khi số ô của một dòng khác số cột tiêu đề.

### Ảnh

- Ảnh lớn và ảnh giữa dòng dùng chung một cú pháp. Ảnh nằm **riêng một dòng** sẽ thành ảnh lớn có chú thích; ảnh nằm **cùng dòng với chữ** sẽ thành ảnh nhỏ giữa dòng.
- Đặt ảnh trong thư mục `images/` cạnh bài, ví dụ `content/ux/images/journey-map.png`, rồi viết `![...](images/journey-map.png)`.
- Định dạng hỗ trợ: png, jpg, jpeg, gif, svg, webp, avif. Ảnh nên rộng tối đa khoảng 1600px và nặng dưới 500 KB.
- Luôn viết **mô tả alt** trong `![...]`, vì người dùng trình đọc màn hình cần nó. Thiếu alt thì `npm run check` sẽ cảnh báo.
- Có thể dùng ảnh từ URL `https://...`, nhưng ảnh lưu trong repo ổn định hơn.

### Hình minh hoạ Best practices

Khi **mọi ý** ✓/✗ trong một danh sách đều kết thúc bằng một ảnh, danh sách tự hiện thành gallery Nên / Không nên. Bộ hình được render từ `scripts/best-practice-images/`:

```sh
npm run images -- --status                        # trang nào còn thiếu hình
npm run images -- oxu-auth-session-timeout          # render hình từ pages/<slug>.mjs
npm run images -- oxu-auth-session-timeout --write  # render và gắn hình vào bài
```

Cần có Google Chrome. Sửa câu chữ của một ý thì phải sửa key tương ứng trong spec rồi render lại, vì caption nằm trong hình.

### `npm run check` sẽ báo lỗi khi

- Link tới một bài `.md` không tồn tại, hoặc link không an toàn (ví dụ `javascript:`).
- Ảnh không có file tương ứng.
- Một bài đã published lại link tới bài chưa published. Trường hợp này chỉ là cảnh báo, vì link sẽ không mở được trên site.

## 3. Kiểm tra trước khi gửi

```sh
npm run check    # kiểm tra frontmatter, slug trùng, mục trùng, mục trống...
npm run verify   # lint + check + build, giống như CI chạy
```

`✖` là lỗi: CI sẽ chặn merge. `⚠` là cảnh báo: nên sửa nhưng không chặn.

## 4. Review và publish

1. Mở Pull Request vào `main`. Template sẽ có sẵn checklist.
2. CI chạy `lint → check → build`. PR phải xanh mới được merge.
3. Người duyệt đổi `status: published` (hoặc nhờ người viết đổi), rồi merge.
4. Workflow `CI & Deploy` tự deploy lên GitHub Pages.

## Thiết lập lần đầu (một lần cho repo)

1. Đưa thư mục `doc/` lên GitHub làm **thư mục gốc của repo**, vì workflow nằm ở `.github/workflows/`.
2. Vào GitHub → **Settings → Pages → Source: GitHub Actions**.
3. Khuyến nghị: **Settings → Branches → Add rule** cho `main`, bật *Require a pull request* và *Require status checks*
   (chọn job `Lint · Check content · Build`).
