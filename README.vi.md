<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Kho chủ đề cộng đồng mã nguồn mở cho Antigravity App">
  </picture>
</a>

# Antigravity Themes

Kho chủ đề cộng đồng mã nguồn mở cho Antigravity App. Một gói `.agtheme` dạng khai báo cung cấp bảng màu giao diện sáng/tối, 18 màu tô sáng cú pháp, hình nền SVG tự co giãn và linh vật tương tác phía trên ô nhập mà không cần JavaScript.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · **Tiếng Việt** · [Русский](README.ru.md)

[**Dùng thử Dev Evolution**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run**](https://agy-theme-hub.cloud.run/) · [Cài trong 30 giây](#install) · [Thư viện chủ đề](#theme-gallery) · [Đóng góp](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ Video giới thiệu có thuyết minh dài 1 phút 27 giây về <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a>, gồm chuyện phiếm ở bàn làm việc ngày/đêm, hình nền tự co theo khung trò chuyện và đồng bộ độ tương phản, ba giai đoạn tóc thưa dần cùng màn tung tóc giả khi gặp lỗi.</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> Bên trái PM đổi yêu cầu, bên phải QA báo lỗi. Từ người mới đến chuyên gia, tay nghề càng cao thì tóc càng ít.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Bàn làm việc ban ngày trong chế độ sáng của Dev Evolution"/>
      </a><br/>
      <sub><b>Ca ngày</b> có nền trắng gọn như giấy. PM mở lời <i>“Chưa có Figma, cứ viết mã trước nhé?”</i>, cam đoan yêu cầu đã chốt 100% rồi lén thêm xuất CSV.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Bàn làm việc đêm trong chế độ tối của Dev Evolution"/>
      </a><br/>
      <sub><b>Ca đêm</b> có nền xám đá đậm và ánh đèn bàn ấm. Từ bên phải, QA liên tục gửi cảnh báo P0 và những ca ứng dụng thỉnh thoảng bị văng.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Xem giao diện trò chuyện với 20 câu đùa nghề lập trình, co giãn bằng CSS và đồng bộ độ tương phản</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Hình nền trò chuyện sáng của Dev Evolution"/><br/>
      <sub><b>Trò chuyện ban ngày</b> luân phiên 20 câu đùa hai bên, như <i>“Merge PR chưa? Tôi đóng gói đây.”</i> và <i>“Giao bạn 12 vé Jira rồi đấy. Vui nhé!”</i>. SVG co giãn bằng CSS theo phần chiều rộng còn trống, giữ tỷ lệ trên màn hình hẹp và không che ô nhập hay vùng đọc.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Hình nền trò chuyện tối của Dev Evolution"/><br/>
      <sub><b>Trò chuyện ban đêm</b> mặc định dùng <code>opacity 0.7</code> dịu mắt. Khi bật độ tương phản mạnh trong ứng dụng, Studio tự nâng lên <code>1.0</code>. CI kiểm tra cả 18 màu cú pháp theo chuẩn tương phản WCAG AA.</sub>
    </td>
  </tr>
</table>
</details>

Linh vật Composer phía trên ô nhập không cần JavaScript và tự tiến hóa theo tỷ lệ ngữ cảnh đang dùng.

| Mức đầy ngữ cảnh | Giai đoạn linh vật | Lời thoại và chi tiết ẩn |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 Người mới** với tóc dày và trà sữa trân châu | Đầy lạc quan với *“Bạn nói đi, tôi nghe đây”* và *“Mình đúng là thiên tài”* |
| `40% – 69%` | **Lv.2 Vững nghề** với ba sợi tóc và cà phê đá | *“Lại phải để tôi gánh”*, đồng thời tạo bản sao tí hon theo tỷ lệ 1:1 khi tác nhân phụ chạy nền |
| `70%+` | **Lv.3 Lão làng** với áo ca rô và bình giữ nhiệt | *“Tránh ra, để tôi”*, rồi **tung tóc giả khi API báo lỗi** cùng câu *“…Đứng yên, để tôi đỡ bộ tóc”* |

Gói có sẵn lời thoại tiếng Trung và tiếng Anh Mỹ theo ngữ cảnh công sở, trong đó bản Anh dùng Jira / PagerDuty quen thuộc ở Silicon Valley. Có thể mở rộng đến 12 ngôn ngữ theo BCP 47. Kệ sách trên màn hình Home còn giấu các chi tiết về dự án, như chú bạch tuộc tím của Antigravity Studio.

[**Dùng thử Dev Evolution →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Xem mã nguồn](themes/yuzhiqiang1993/dev-evolution) · [Đặc tả linh vật Composer](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## Kho chủ đề cung cấp những gì

- **Gói `.agtheme` thuần khai báo**. Không có JavaScript bên trong chủ đề. Mỗi PR đều được CI kiểm tra đủ chế độ sáng/tối, ngưỡng tương phản WCAG AA và làm sạch SVG nghiêm ngặt.
- **Hình nền co giãn và đồng bộ với ứng dụng**. Hình nền SVG dùng CSS để thích ứng từ màn hình laptop đến khung rộng. Kết hợp với [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.vi.md) để tự đồng bộ chiều rộng hội thoại, độ mờ theo mức tương phản và ngôn ngữ giao diện.
- **Linh vật không cần JS và quy trình PR cho AI**. Một sprite sheet cùng vài dòng JSON đủ tạo phản ứng trực tiếp trong Composer HUD và nhóm linh vật đi theo tác nhân phụ theo tỷ lệ 1:1. Đưa [AGENTS.md](AGENTS.md) cho trợ lý lập trình AI để cài đặt hoặc gửi PR. Gói được tự phát hành khi PR hợp nhất.

<details>
<summary>Xem thêm bản ghi từ ứng dụng thực tế với Octo’s on Break và đội tác nhân phụ 1:1</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Bạch tuộc pixel đổi trạng thái theo suy nghĩ, công cụ và tốc độ đầu ra"/><br/>
      <sub><b>Phản ứng theo từng lượt</b> khi suy nghĩ, nảy ra ý tưởng, gọi công cụ hay trả lời tăng tốc.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Đội bạch tuộc pixel tí hon xuất hiện theo tác nhân phụ đang chạy"/><br/>
      <sub><b>Đội tác nhân phụ 1:1</b> chỉ cần một sprite sheet và vài dòng JSON, không cần JavaScript.</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>
<a name="install-in-30-seconds"></a>

## Cài trong 30 giây

### 1. Dùng Antigravity Studio để mở linh vật Composer

Đây là cách được đề xuất.

1. Mở [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.vi.md), vào **Tùy chỉnh → Chủ đề → Thư viện chủ đề**, chọn **Dev Evolution** hoặc gói khác rồi nhấn **Cài đặt**. Có thể chọn **Xem trước và sửa** để chỉnh màu, hình nền rồi xuất `.agtheme`.
2. Trong **Đã cài**, nhấn **Áp dụng ngay**, sau đó bật **Composer HUD** để linh vật tương tác xuất hiện phía trên ô nhập.

### 2. Nhờ trợ lý AI cài đặt

Gửi câu sau cho Antigravity hoặc trợ lý lập trình có quyền truy cập tệp cục bộ. Trợ lý sẽ làm theo [AGENTS.md](AGENTS.md), tải gói, kiểm tra SHA-256 và cài đặt.

```text
Hãy đọc AGENTS.md tại https://github.com/yuzhiqiang1993/antigravity-themes và cài Dev Evolution cho tôi, hoặc đề xuất trước một chủ đề tối dịu mắt.
```

<details>
<summary>3. Tự cài gói <code>.agtheme</code></summary>

1. Tải `.agtheme` từ [thư viện](#theme-gallery) hoặc [trang dùng thử chủ đề](https://yuzhiqiang1993.github.io/antigravity-themes/). Đối chiếu `sha256` với [registry.json](registry.json), chẳng hạn bằng `shasum -a 256 dev-evolution-*.agtheme`. Dừng lại nếu mã băm không khớp.
2. Giải nén như ZIP vào `~/.gemini/config/plugins/<id>/`. `<id>` là tên tệp bỏ phần `.agtheme`, và `plugin.json` phải nằm trực tiếp trong thư mục này.
3. Trong Antigravity App, chọn chủ đề tại **Cài đặt → Giao diện → Thiết lập sẵn**.

</details>

<a name="theme-gallery"></a>

## Thư viện chủ đề

Xem danh sách và bản xem trước mới nhất trong [thư viện của README chính](README.md#theme-gallery), hoặc duyệt, lọc và thử tương tác tại [thư viện trực tuyến](https://yuzhiqiang1993.github.io/antigravity-themes/).

<a name="share-a-theme"></a>
<a name="contribute"></a>

## Đóng góp

Hãy gửi Pull Request trước. CI tự quét an toàn, kiểm tra tương phản WCAG và đăng ảnh xem trước hai chế độ cạnh nhau. Sau khi hợp nhất, chủ đề được tự phát hành và tính vào bảng xếp hạng tác giả.

- **Nhờ trợ lý AI thực hiện** là cách được đề xuất. Gửi câu sau cho Antigravity / Claude Code / Codex / Cursor, dù bạn muốn thiết kế từ đầu hay đã có tệp `.agtheme` xuất từ Studio.

  ```text
  Hãy đọc AGENTS.md tại https://github.com/yuzhiqiang1993/antigravity-themes, sắp xếp chủ đề này hoặc tệp .agtheme tôi đã xuất vào themes/<my-github-handle>/<theme-slug>/ theo quy định, bảo đảm `node scripts/build-registry.mjs --check` chạy thành công, rồi fork và mở PR.
  ```

- **Tự gửi PR**. Đặt cả biến thể sáng và tối trong `themes/<github-handle>/<theme-slug>/`, chỉ sửa thư mục của mình. Xem trước bằng `node scripts/preview-local.mjs`, kiểm tra bằng `node scripts/build-registry.mjs --check`, rồi mở PR theo [CONTRIBUTING.en.md](CONTRIBUTING.en.md).
- **Gỡ chủ đề của chính bạn**. Tác giả gốc có thể gửi PR xóa toàn bộ `themes/<github-handle>/<theme-slug>/` của mình và ghi rõ **lý do gỡ**. CI kiểm tra danh tính tác giả, sau đó người duy trì xem xét trước khi hợp nhất. Xem [quy trình gỡ chủ đề](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<details>
<summary>Gửi Issue khi không dùng được Git hoặc trợ lý AI</summary>

Gửi qua Issue không chạy kiểm tra CI tự động hay tạo thẻ xem trước, và việc cập nhật sau này sẽ khó hơn. Chỉ khi không thể gửi PR, hãy dùng [biểu mẫu dự phòng](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) để tải tệp `.agtheme`, đổi tên thành `.agtheme.zip`, hoặc dẫn đến kho công khai.

</details>

<a name="popular-themes"></a>

## Chủ đề phổ biến

[Bảng chủ đề phổ biến trong README chính](README.md#popular-themes) hiển thị lượt cài đặt và lượt thích mới nhất.

<a name="creators"></a>

## Tác giả

Xem [bảng tác giả và thống kê đóng góp cập nhật](README.md#creators) trong README chính.

<a name="maintainers"></a>

### Người duy trì

Danh sách hiện tại nằm trong [mục người duy trì của README chính](README.md#maintainers).

<a name="companion-app-antigravity-studio"></a>

## Ứng dụng đồng hành Antigravity Studio

**[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.vi.md)** là ứng dụng máy tính cục bộ do cùng tác giả duy trì, hỗ trợ macOS / Windows / Linux.

- **Xưởng chủ đề và Composer HUD**. Cài đặt, cập nhật bằng một lần nhấp, chỉnh bảng màu và hình nền trực quan, cùng linh vật Composer tương tác ngay phía trên ô nhập.
- **Nhóm tài khoản và proxy BYOK**. Tự kết nối App / IDE / CLI / VS Code, chuyển tài khoản khi bị giới hạn và hỗ trợ hơn 30 cấu hình sẵn cho mô hình tùy chỉnh hoặc cục bộ.
- **Định tuyến tác nhân phụ và thống kê trên máy**. Chuyển tác vụ phụ sang mô hình nhẹ hơn, xem lịch sử giữa các ứng dụng, theo dõi Token và chi phí cục bộ, đồng bộ cấu hình có mã hóa.

Studio có **10 ngôn ngữ giao diện**. Gói chủ đề còn có thể cung cấp nội dung bằng tiếng Pháp và tiếng Đức. Tên, mô tả chủ đề, hình nền và lời thoại linh vật hiển thị theo các bản dịch thực sự có trong gói, có thể dùng ngôn ngữ dự phòng khi thiếu bản dịch.

[Tải bản mới nhất](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [Hướng dẫn sử dụng](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## Chính sách nội dung và yêu cầu gỡ bỏ

- **Miễn phí và mã nguồn mở**. Cả **Antigravity Themes** lẫn **Antigravity Studio** đều miễn phí và mã nguồn mở. Chủ đề cộng đồng do từng tác giả chia sẻ miễn phí, không đồng nghĩa dự án hay người duy trì được bên nắm giữ sở hữu trí tuệ cấp phép hoặc bảo trợ.
- **Ưu tiên sáng tạo gốc và trách nhiệm với sở hữu trí tuệ bên thứ ba**. Kho này khuyến khích tác phẩm gốc, không khuyến khích hay bảo trợ chính thức cho việc dùng trái phép sở hữu trí tuệ của bên thứ ba. Người đóng góp tự chịu trách nhiệm về tính hợp pháp của nội dung gửi lên. Nếu dùng yếu tố sở hữu trí tuệ bên thứ ba, tác giả phải có sự cho phép phù hợp hoặc tuân thủ điều khoản cấp phép của chủ sở hữu, đồng thời ghi rõ đây là sản phẩm tri ân không chính thức, không ngụ ý có liên kết hay được ủy quyền chính thức. **Nghiêm cấm** phân phối lại tranh chính thức, hình nhân vật, ảnh chụp, tài nguyên trích xuất từ trò chơi, logo hoặc nhãn hiệu chính thức, cùng nội dung NSFW, quảng cáo và mã script. Chủ đề cộng đồng có yếu tố sở hữu trí tuệ bên thứ ba sẽ không được đưa vào sản phẩm trả phí hoặc cài sẵn mặc định.
- **Thông báo và gỡ bỏ**. Nếu là chủ sở hữu quyền tác giả hoặc nhãn hiệu và cho rằng một chủ đề xâm phạm quyền của mình, hãy gửi [yêu cầu gỡ bỏ](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml), nêu UID hoặc đường dẫn chủ đề cùng bằng chứng quyền sở hữu. Yêu cầu được xác minh sẽ được xử lý sớm, đồng thời xóa gói trong `dist/` và bộ nhớ đệm CDN.
- **Tác giả tự gỡ bằng PR**. Tác giả có thể gửi PR xóa `themes/<github-handle>/<theme-slug>/` của chính mình bất cứ lúc nào, kèm **lý do gỡ** trong mô tả. CI đối chiếu tài khoản GitHub với namespace thư mục và `author.url` trong `plugin.json`. Người duy trì xác minh danh tính cùng lý do trước khi hợp nhất. Xem [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<a name="license"></a>

## Giấy phép

[![Giấy phép](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

Theo giấy phép MIT, xem [LICENSE](LICENSE).
