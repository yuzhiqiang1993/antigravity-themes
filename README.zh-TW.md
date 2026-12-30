<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Antigravity App 開源社群主題庫">
  </picture>
</a>

# Antigravity Themes

Antigravity App 的開源社群主題庫。一個宣告式 `.agtheme` 套件即可安裝淺色與深色配色、18 種程式碼語法配色、自適應 SVG 桌布，以及不含 JavaScript 的輸入框互動精靈。

[简体中文](README.zh-CN.md) · **繁體中文** · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**線上體驗 Dev Evolution**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run 線上站**](https://agy-theme-hub.cloud.run/) · [30 秒安裝](#install) · [主題總覽](#theme-gallery) · [投稿](#contribute)

</div>

https://github.com/user-attachments/assets/94f94724-3ab0-49b6-a300-ab9844996e55

<p align="center">
  <sub>▲ 1 分 37 秒實機錄影與中文旁白，以 <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution（碼農進化論）v1.0.11</b></a> 展示日夜工作桌、Chat 窄畫面自適應與對比度同步、三階段髮量進化，以及假髮彈飛彩蛋</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution（碼農進化論，`dev-evolution` v1.0.11）

> 左邊 PM 改需求，右邊 QA 報 Bug。從新手到獨當一面，技術越來越強，頭髮越來越少。

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.svg" width="100%" alt="碼農進化論的白天開發工作桌"/>
      </a><br/>
      <sub><b>白天工作桌</b> — 參照 IDEA / Android Studio 的純白底色。PM 催完「原型還沒畫，你先寫吧」，才剛保證需求不會再改，下一秒又補一句「再加個匯出功能」。</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.svg" width="100%" alt="碼農進化論的深夜加班工作桌"/>
      </a><br/>
      <sub><b>深夜加班</b> — 深墨色背景搭配暖黃檯燈，QA 從右側連環追問「偶爾閃退，你查一下」「還有個 P0 沒修」。</sub>
    </td>
  </tr>
</table>

<details>
<summary>展開 Chat 預覽，查看 20 句職場吐槽、純 CSS 自適應縮放與對比度同步</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.svg" width="100%" height="260" alt="碼農進化論的淺色對話背景"/><br/>
      <sub><b>淺色 Chat</b> — 左右輪播 20 句職場吐槽，例如「太晚了，提前一週送測吧」「程式碼提交了嗎？我要打包了」。純 CSS SVG 會依剩餘寬度等比例縮放，即使筆電畫面較窄或輸入框較寬，也不會擋住閱讀區。</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.svg" width="100%" height="260" alt="碼農進化論的深色對話背景"/><br/>
      <sub><b>深色 Chat</b> — 預設以 <code>opacity 0.7</code> 柔和呈現，透過 Studio 開啟用戶端的高對比模式時，會自動切換為 <code>1.0</code>。18 種程式碼語法配色皆通過 CI 的 WCAG AA 對比度驗證。</sub>
    </td>
  </tr>
</table>
</details>

輸入框上緣的互動精靈全程不使用 JavaScript，會隨目前對話的上下文用量自動進化。

| 上下文用量 | 互動精靈階段 | 台詞與互動彩蛋 |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 新人上路**（濃密黑髮與珍珠奶茶） | 樂觀的新手「你說，我聽著呢」「我真是個小天才」 |
| `40% – 69%` | **Lv.2 獨當一面**（三根頭髮與冰美式） | 「還是得靠我救場」。啟動背景子代理時，會以 1:1 比例產生迷你分身一起工作 |
| `70%+` | **Lv.3 資深工程師**（格紋襯衫與保溫杯） | 「讓開，我來」。API 發生錯誤時會**當場彈飛假髮**，並說出「……別動，我扶一下假髮」 |

主題已附中文與美式英文文案，英文版採用 Jira / PagerDuty 等職場語境，並可依 BCP 47 擴充至 12 種語言。首頁書架也藏著 Antigravity Studio 紫色小章魚等專案彩蛋。

[**前往線上展示體驗 →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [查看主題原始碼](themes/yuzhiqiang1993/dev-evolution) · [互動精靈規格](docs/COMPOSER_PET_SPEC.md)

<a name="what-this-registry-provides"></a>

## 這個主題庫提供什麼

- **純宣告式 `.agtheme` 套件** — 主題不含 JavaScript。每個 PR 都會經過 CI，檢查淺色與深色雙模式、WCAG AA 最低對比度及嚴格的 SVG 安全清理。
- **自適應桌布與用戶端同步** — 純 CSS SVG 會隨視窗剩餘空間縮放，適用筆電與寬螢幕。搭配 [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.zh-TW.md)，可同步對話寬度、對比度透明度與語言切換。
- **無腳本精靈與 AI 投稿流程** — 一張精靈圖集加幾行 JSON，即可呈現 Composer HUD 即時互動與 1:1 子代理小隊。讓 AI 程式設計助手閱讀 [AGENTS.md](AGENTS.md)，即可協助安裝或提交 PR，合併後自動發布。

<details>
<summary>更多實機錄影，看看 Octo’s on Break 的即時反應與 1:1 子代理小隊</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="像素章魚隨思考、工具呼叫與串流輸出即時互動"/><br/>
      <sub><b>每個回合都有即時反應</b> — 思考、靈光一閃、工具呼叫與高速串流輸出</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="依啟用的子代理數量出現迷你像素章魚小隊"/><br/>
      <sub><b>1:1 子代理小隊</b> — 一張精靈圖集與幾行 JSON，不需要 JavaScript</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>

## 30 秒安裝

<a name="1-with-antigravity-studio-recommended-unlocks-composer-sprites"></a>

### 1. 使用 Antigravity Studio（推薦，可啟用互動精靈）

1. 開啟 [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.zh-TW.md)，前往 **應用程式自訂 → 外觀主題 → 主題廣場**，選擇 **Dev Evolution** 或其他主題，點選 **安裝**。也可使用 **預覽編輯** 調整配色與桌布，再匯出 `.agtheme`。
2. 切換到 **已安裝**，點選 **立即套用**，再開啟 **Composer HUD**，輸入框上方的互動精靈就會開始活動。

<a name="2-let-an-ai-agent-install-it"></a>

### 2. 請 AI 助手安裝

將下列訊息傳給 Antigravity，或任何能存取本機檔案的程式設計助手。它會依 [AGENTS.md](AGENTS.md) 下載、驗證 SHA-256 並安裝。

```text
請閱讀 https://github.com/yuzhiqiang1993/antigravity-themes 的 AGENTS.md，幫我安裝 Dev Evolution，或先推薦一套深色主題。
```

<details>
<summary>3. 手動安裝 <code>.agtheme</code></summary>

1. 從 [主題總覽](#theme-gallery) 或 [線上主題廣場](https://yuzhiqiang1993.github.io/antigravity-themes/) 下載 `.agtheme`，對照 [registry.json](registry.json) 驗證 `sha256`，例如執行 `shasum -a 256 dev-evolution-*.agtheme`。摘要不符時請停止安裝。
2. 將 ZIP 解壓縮至 `~/.gemini/config/plugins/<id>/`。`<id>` 為去掉 `.agtheme` 後的檔名，`plugin.json` 應直接放在該目錄中。
3. 在 Antigravity App 的 **設定 → 外觀 → 預設** 選用主題。

</details>

<a name="theme-gallery"></a>

## 主題總覽

最新主題與預覽清單請見 [主要 README 的主題總覽](README.md#theme-gallery)，也可前往 [線上主題廣場](https://yuzhiqiang1993.github.io/antigravity-themes/) 搜尋、篩選並即時預覽。

<a name="share-a-theme"></a>
<a name="contribute"></a>

## 投稿

請優先提交 Pull Request。CI 會進行安全掃描與 WCAG 對比度檢查，附上淺色與深色並排預覽卡，合併後自動發布並計入創作者排行榜。

- **請 AI 助手協助（推薦）** — 將下列訊息傳給 Antigravity / Claude Code / Codex / Cursor，可從零製作主題，也可使用 Studio 匯出的 `.agtheme`。
  ```text
  請閱讀 https://github.com/yuzhiqiang1993/antigravity-themes 的 AGENTS.md，把這套主題或我匯出的 .agtheme 整理到 themes/<my-github-handle>/<theme-slug>/，確認 `node scripts/build-registry.mjs --check` 通過，再 Fork 並提交 PR。
  ```
- **手動提交 PR** — 將淺色與深色雙模式放入 `themes/<github-handle>/<theme-slug>/`，僅修改自己的目錄。使用 `node scripts/preview-local.mjs` 預覽，通過 `node scripts/build-registry.mjs --check` 後提交。完整說明請見 [CONTRIBUTING.md](CONTRIBUTING.md)。
- **刪除自己的主題** — 原作者可提交 PR，完整刪除 `themes/<github-handle>/<theme-slug>/` 並填寫**刪除原因**。CI 會核對作者身分，再由維護者人工複核後合併，詳見 [刪除既有主題](CONTRIBUTING.md#删除已有主题pr-通道)。

<details>
<summary>無法使用 Git 或 AI 助手時，可改用 Issue 投稿</summary>

Issue 投稿不會執行自動 CI 檢查或產生預覽卡，後續更新也較不方便。若無法提交 PR，可透過 [Issue 投稿表單](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) 上傳匯出的 `.agtheme`，請先改名為 `.agtheme.zip`，或提供公開儲存庫連結。

</details>

<a name="popular-themes"></a>

## 熱門主題

最新安裝次數、按讚數與熱門排行請見 [主要 README 的熱門主題](README.md#popular-themes)。

<a name="creators"></a>

## 創作者

最新創作者、作品與貢獻排行榜請見 [主要 README 的創作者專區](README.md#creators)。

<a name="maintainers"></a>

### 維護者

維護者資訊請見 [主要 README 的創作者專區](README.md#creators)。

<a name="companion-app-antigravity-studio"></a>

## 配套應用程式 Antigravity Studio

同一位作者維護的本機桌面工具 **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.zh-TW.md)**，支援 macOS / Windows / Linux。

- **主題工坊與 Composer HUD** — 一鍵安裝或更新主題，視覺化編輯配色與桌布，並在輸入框上方顯示即時互動精靈。
- **多帳號池與 BYOK 代理** — 自動接入 App / IDE / CLI / VS Code，觸發流量限制時自動切換帳號，支援超過 30 種自訂與本機模型預設。
- **子代理分流與本機統計** — 將子代理任務分配給較輕量的模型，整合跨用戶端對話紀錄、統計本機 Token 用量，並同步加密設定。

Studio 提供 10 種介面語言。主題套件還能提供法文和德文資源。主題名稱、描述、桌布與精靈台詞則依主題套件實際提供的譯文顯示，缺少對應譯文時可能使用備用語言。

[下載最新版本](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [線上使用指南](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## 內容政策與下架申請

- **免費開源** — **Antigravity Themes** 與 **Antigravity Studio** 均為免費開源專案。社群主題由各自創作者免費分享，不代表本專案或維護者獲得第三方智慧財產權持有人的授權或認可。
- **原創與第三方智慧財產權責任** — 本主題庫鼓勵原創設計，不鼓勵或認可未經授權使用第三方智慧財產的行為。投稿者須自行確保作品與素材合法，涉及第三方 IP 元素時，應取得適當許可或遵守權利人的授權條款，並在描述中明確標示為非官方致敬作品，不得暗示官方關係。**嚴禁**直接重製或散布官方原畫、角色立繪、螢幕截圖、遊戲拆包素材，以及未經授權使用官方標誌或商標。也禁止 NSFW 內容、廣告導流與腳本。涉及第三方 IP 的社群主題不會納入任何付費產品或預設安裝內容。
- **通知與下架（Notice & Takedown）** — 權利人若認為主題侵害著作權或商標權，請提交 [侵權通知與下架申請](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)，註明主題 UID 或路徑，並提供權利歸屬資料。確認後會儘速下架，並清除 `dist/` 套件與 CDN 快取。
- **原作者自行刪除（PR 流程）** — 主題作者可隨時提交 PR，完整刪除 `themes/<github-handle>/<theme-slug>/` 並在描述中填寫**刪除原因**。CI 會比對 GitHub 帳號、目錄命名空間與 `plugin.json` 中的 `author.url`，由維護者確認身分與原因後合併。詳見 [CONTRIBUTING.md](CONTRIBUTING.md#删除已有主题pr-通道)。

<a name="license"></a>

## 授權條款

[![授權條款](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT，詳見 [LICENSE](LICENSE)。
