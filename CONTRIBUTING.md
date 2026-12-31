# Contributing to Antigravity Themes

**简体中文** · [English](CONTRIBUTING.en.md)

欢迎把你设计的 Antigravity `/theme` 主题分享到社区广场。无论你是手写配色、用 **AI 助手协作生成**，还是通过 **Antigravity Studio 主题工坊** 可视化导出，只要通过自动校验即可合并上线。

---

## 投稿合并后你能拿到什么

每一份通过 PR 合并的主题都会由 CI 自动打包上线，立即可得：

1. **全自动上架 + 专属互动展示页**：自动进入 **Antigravity Studio 主题广场**（用户一键预览、二创和安装）和 **[在线主题广场](https://yuzhiqiang1993.github.io/antigravity-themes/)**，并生成你的作品专属直链（`.../#<你的GitHub用户名>/<主题名>`），发给朋友点开即可实时试切深浅色、看动态壁纸与互动精灵巡游。
2. **新作品 7 天首屏上新曝光 + 独立社区榜单**：新合入的社区主题自动挂上 **`上新`** 标记，在 Studio 主题广场默认首页享有 **7 天前排上新推荐位** 并进入「最新」榜单，避免刚发布就被老作品埋没；同步在 README 创作者榜、宣传页创作者墙与 Studio 中展示你的 **GitHub 头像、昵称和个人主页链接**。维护者单列，社区独立竞争 **🥇 / 🥈 / 🥉 榜席位**；README 首页 6 个精选橱窗中专门预留 **4 个社区席位**。
3. **实时安装/点赞统计 + 自动推送新版更新**：Studio 会去重统计真实安装、点赞与收藏数，并实时累加创作者积分；以后想加新动作或调配色，调高 `version`（如 `1.0.0 → 1.1.0`）再提 PR，所有已安装用户都会收到升级提醒。
4. **完整的开源贡献记录与全自动审核**：走 PR 提交直接计入仓库 GitHub Contributors；机器人会自动校验安全与对比度、回贴生成双模式壁纸与精灵预览卡片，合并后自动打包发版并清理 CDN 缓存。

### 积分与排名规则

```text
创作者积分 = 收录主题数 × 100 + 日夜双模式 × 25 + 互动精灵 × 35 + 累计安装 × 1 + 社区点赞 × 3 + 社区收藏 × 2
```

- 相同积分时，依次按累计安装数、点赞数、主题数与名称排序。
- 双模式（同时提供 `light` 与 `dark`）额外 `+25` 分；附带声明式输入框互动精灵（`composerPet`）额外 `+35` 分，并在广场享有专属「互动精灵」标识与筛选入口。
- 记得在 `plugin.json` 的 `author.url` 填入你的 GitHub 主页地址（如 `https://github.com/your-handle`），系统会自动关联头像与主页链接。

---

## 三种参与方式

### 方式一：让 AI 助手帮你创作并提 PR（最推荐）

本仓库根目录提供了机器友好的 [AGENTS.md](AGENTS.md) 与 [COMPOSER_PET_SPEC.md](docs/COMPOSER_PET_SPEC.md)，主流 AI 编程工具（Antigravity、Claude Code、Codex、Cursor 等）都能直接读懂并严格按规范生成主题。

改一下开头 **3 个中括号**，把下面这段完整提示词直接发给你的 AI 助手即可（从设计、画 32 帧精灵、验对比度到提 PR 一次走通）：

```markdown
帮我为 https://github.com/yuzhiqiang1993/antigravity-themes 创作一套带互动精灵的日夜双模式 Antigravity 主题，并直接提交 Pull Request。

【我的定制需求】
- GitHub 用户名：[填你的 GitHub 用户名，如 your-handle]
- 主题场景与氛围：[填你的脑洞，例如：雨夜拉面馆（白天暖阳木屋小店，夜里红灯笼与霓虹雨巷）]
- 输入框互动精灵：[填角色和性格，例如：戴红围巾的像素小柴犬，平时爱摸鱼，写代码卡壳时会吐槽]

【制作规范与执行步骤】
1. 先克隆或 Fork 仓库，通读 `AGENTS.md`、`docs/COMPOSER_PET_SPEC.md`，并参考标杆主题 `themes/yuzhiqiang1993/antigravity-studio/`、`themes/yuzhiqiang1993/shiba-on-duty/` 与 `themes/msynannan/forest-calico/`。
2. 全部文件仅放在 `themes/<我的GitHub用户名>/<英文kebab-case主题名>/` 下，严禁修改 `dist/`、`i18n/`、`registry.json`、`README.md`、`README.zh-CN.md` 或其他作者目录。
3. **日夜双模式配色（`themes/light.json` + `themes/dark.json`）**：同一场景呈现鲜明的昼夜光影反差而非简单反色；补齐 `seeds` 与全部 18 项 `syntax` 高亮色，脚本验算全部通过 WCAG AA（正文建议 ≥ 7:1，注释 ≥ 3.5:1），`label` 不占用官方保留名。
4. **4 张动态 SVG 壁纸（`assets/home-{light,dark}.svg`、`assets/chat-{light,dark}.svg`）**：主页主视觉放在上半区（`y: 40..420`）并平滑渐隐到底色，配克制 CSS `@keyframes` 动效与 `prefers-reduced-motion`，单张尽量 ≤ 64 KiB；对话壁纸把场景收束在左右边缘、中间留纯净阅读底色；严禁脚本、外链等违禁标签。
5. **输入框互动精灵（`composerPet`）**：用脚本绘制 `512×256`（4×8 格，每格 64×64，透明 PNG，≤ 64 KiB）像素精灵图，脚底落 `y ≈ 55..56`，按规范画齐 32 帧（Row 0 待机、Row 1 巡游、Row 2 干活招手、Row 3 休眠/异常/6 帧 1→2→3 思考点）；在 `plugin.json` 配齐浅深气泡色板、合理特效开关与自然好玩的全套 22 条中英文 `captions`（保留 `{sec}`/`{tps}`，每条 ≤ 36 字符）。
6. **自查与提 PR**：渲染检查壁纸和精灵图视觉细节，跑通 `node scripts/build-registry.mjs --check`（0 报错），确认 `author.url` 与双语 `i18n` 完整后直接帮我 Fork 并提 PR。
```

> 已经用 Studio 导出了 `.agtheme`？也可以直接让 AI 读 `AGENTS.md`，把 `.agtheme` 解压整理到 `themes/<你的GitHub用户名>/<主题名>/`、跑通校验并提 PR。

### 方式二：用 Antigravity Studio 主题工坊可视化调校

打开 **Antigravity Studio → 应用定制 → 外观主题**，1:1 实时预览配色与壁纸，调校完成后导出 `.agtheme`（标准 ZIP），解压放到 `themes/<your-github-handle>/<theme-slug>/` 提 PR，或直接走 [Submit a Theme Issue](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) 上传附件。

### 方式三：手工编写标准目录

在 `themes/` 下按**作者命名空间 + 主题名**建两层目录（全部仅允许小写字母、数字和 `-`），这样即使多位作者投稿同名主题，也不会在仓库目录、安装包或 Antigravity 宿主里互相覆盖：

```text
themes/<your-github-handle>/<theme-slug>/
├── plugin.json           # 必填：主题包元信息与 SemVer 版本号
├── meta.json             # 推荐：补充中文名、中文简介与标签
├── themes/
│   ├── light.json        # 必填：必须同时提供 light 和 dark 双模式
│   └── dark.json
└── assets/               # 可选：SVG / WebP / PNG / JPEG 壁纸
    ├── home-dark.svg
    └── home-light.svg
```

> **唯一标识与防冲突机制**：构建脚本会联合你的作者标识（优先 GitHub 用户名）与目录 `theme-slug` 自动生成全局唯一的逻辑标识 `uid`（`<author>/<theme-slug>`）和安装 ID（`<theme-slug>-<8位指纹>`），并在打包 `.agtheme` 时自动隔离变体 `id` 与跨作者同名 `label`。

#### `plugin.json` 示例

```json
{
  "name": "my-theme",
  "displayName": "我的主题 · My Theme",
  "description": "Short English description for your theme.",
  "version": "1.0.0",
  "author": {
    "name": "Your Name",
    "url": "https://github.com/your-handle"
  }
}
```

#### `meta.json` 示例（支持多语言与可选多语言壁纸）

```json
{
  "i18n": {
    "en": {
      "displayName": "My Theme",
      "description": "Short English description for your theme.",
      "labels": { "light": "My Theme", "dark": "My Theme" },
      "wallpapers": {
        "light": { "home": "assets/home-light.en.svg" },
        "dark": { "home": "assets/home-dark.en.svg" }
      }
    },
    "zh-CN": {
      "displayName": "我的主题",
      "description": "一句简短自然的中文说明。",
      "labels": { "light": "我的主题", "dark": "我的主题" },
      "wallpapers": {
        "light": { "home": "assets/home-light.svg" },
        "dark": { "home": "assets/home-dark.svg" }
      }
    }
  },
  "tags": ["dual", "light", "dark"]
}
```

> 多语言键支持 12 种标准 BCP 47 标签（`en`、`zh-CN`、`zh-TW`、`ja`、`ko`、`fr`、`de`、`es`、`pt-BR`、`ru`、`id`、`vi`），仅 `en` 为基准必选，其余语种与 `wallpapers` 均为可选并按字段独立回退至 `en`（`zh-TW` 先回退 `zh-CN`）。构建时会自动把规范化的 `i18n` 写入 `.agtheme` 内的 `plugin.json`，并在 Studio 与主题广场中按语言自动切换名称、预设名与壁纸。

---

## 规范与安全检查

PR 提交后，CI（`node scripts/build-registry.mjs --check`）会自动运行校验并生成主题预览报告，检查以下红线：

1. **目录边界与所有权保护**：社区 PR 仅允许修改你本人 GitHub 用户名对应的 `themes/<your-github-handle>/<theme-slug>/`，且 `plugin.json` 的 `author.url` 必须指向你的 GitHub 主页。严禁修改他人主题、官方主题、`scripts/`、`.github/` 或 `dist/`/`registry.json`/`README.md`/`README.zh-CN.md` 等自动生成文件，CI 会直接拦截。
2. **强制日夜双模式**：每套投稿主题都必须同时提供 `light` 和 `dark` 两个变体。
3. **纯主题包**：只允许 `plugin.json`、`meta.json`、`themes/*.json(c)` 和 `assets/*`，不接受脚本、MCP、hooks 或可执行文件。
4. **避免占用内置保留名**：`themes/*.json` 中的 `label` 不能与 Antigravity 官方内置预设同名（例如 `Default`、`Catppuccin`、`Everforest`、`Gruvbox Material`、`One Dark Pro`、`Tokyo Night`、`Solarized Dark` 等）。
5. **壁纸与体积限制**：
   - 允许 `svg`、`png`、`webp`、`jpg`、`jpeg`；图片魔数需与扩展名匹配。
   - 单张 SVG 不超过 512 KiB，光栅图不超过 4 MiB，单个主题包归档不超过 8 MiB（且不超过 64 个文件）。
   - SVG 内严禁包含 `<script>`、`javascript:`、`vbscript:`、`file:`、`data:image/svg+xml`、`data:text/html`、`foreignObject`、`<iframe>`/`<object>`/`<embed>`、`on*=` 事件、`<!DOCTYPE`、`<!ENTITY`、CSS `@import`/`image-set(` 或外部资源 `href`/`url(...)`（仅允许静态图形与纯 CSS `@keyframes` 动画，推荐配合 `@media (prefers-reduced-motion: reduce)`）。
6. **必须有合法色板与 WCAG AA 对比度（CI 硬门禁）**：`seeds` 需提供有效的不透明十六进制 `background`、`foreground`、`primary`（建议完整补齐 `primaryForeground`、`codeForeground` 与 18 项 `syntax` token）。CI 强制检查正文对比度 `>= 4.5:1`、按钮对比度 `>= 4.5:1`、注释对比度 `>= 3.0:1`。
7. **语义化版本号递增**：`plugin.json` 中的 `version` 需采用 `major.minor.patch` 格式（如 `1.0.0`）。更新已有主题时必须调高版本号，否则 CI 会拦截。
8. **内容与版权责任（原创优先 + 投诉即删）**：
   - Antigravity Themes 与 Antigravity Studio 均完全免费开源；本仓库鼓励原创设计，**不鼓励也不背书任何未经授权的第三方 IP 内容**。
   - 创作者须自行对所提交素材的权属负责；若主题涉及第三方 IP 元素，创作者应自行取得相应许可（或确认符合权利方授权条款）并在说明中体现非官方致敬性质，不得暗示官方合作或授权。
   - **严格禁止**直接搬运官方原画、立绘、截图或游戏解包资源，禁止擅用官方商标/Logo，禁止 NSFW、广告引流或低质灌水。
   - 如收到权利人有效版权投诉（[版权申诉 / 下架表单](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)），核实后将第一时间下架并清理归档与 CDN 缓存。
9. **可选：输入框互动精灵（`composerPet`）**：想要像官方 Studio 主题一样在输入框上沿拥有随思考/编辑文件/飙速输出/等待确认/多子代理实时联动的专属互动精灵（萌宠、角色或人形皆可），只需按 [互动精灵制作规范](docs/COMPOSER_PET_SPEC.md) 提供 1 张 4×8 / 5×8 / 8×8 / 10×8 透明 PNG/WebP 精灵图（`≤ 512 KiB`）并在 `plugin.json` 声明 `composerPet`，零 JS 即可获得全套细化动效。参考样板：`themes/yuzhiqiang1993/antigravity-studio/`、`themes/yuzhiqiang1993/shiba-on-duty/`。

---

## 删除已有主题（PR 通道）

原作者如需撤回或下架自己已发布的主题，请通过 Pull Request 提交删除申请，流程如下：

1. **仅限原作者本人操作**：发起 PR 的 GitHub 账号必须同时匹配目标目录 `themes/<your-github-handle>/` 以及主分支该主题 `plugin.json` 中登记的 `author.url`；严禁删除他人主题。
2. **完整删除整个主题目录**：一次性删除 `themes/<your-github-handle>/<theme-slug>/` 下的全部文件，不要留下残余文件，也**不要**手动修改 `dist/`、`i18n/`、`registry.json`、`README.md` 或 `README.zh-CN.md`。
3. **在 PR 正文中写明删除原因（CI 强制校验）**：按 PR 模板勾选作者身份确认，并在 `删除原因 (Removal Reason)` 中说明为何删除（例如：不再维护、迁移至新主题、主动规避版权风险、作者自愿撤回等）。若忘记填写，直接编辑补充 PR 描述保存即可自动重跑 CI。
4. **维护者人工复核后合并**：CI 通过后会生成「主题删除审查卡」列明作者核验结果与删除原因；**删除 PR 不会自动合并**，须由维护者人工确认删除者确为原作者本人且原因合理后再合入。
5. **合并后的影响**：GitHub Actions 会自动从 `registry.json`、`dist/*.agtheme`、`i18n/*.json` 与中英文 README 中移除该主题并清理 CDN 缓存（不会远程删除已安装用户的本地副本）。

> 若你因 GitHub 账号注销/更名无法自提删除 PR，或你是第三方版权权利人需要投诉下架，请改用 [版权申诉 / 下架 Issue 表单](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)。

---

## 本地预览、真机测试与校验

无需安装任何 npm 依赖（Node 18+ 直接运行）：

```bash
# 0. 可选：用脚手架一键生成合法双模式主题骨架（自带通过 CI 的双色板与占位 SVG）
node scripts/init-theme.mjs <your-github-handle> <theme-slug> [--pet]

# 1. 启动本地交互预览器（实时切换深浅色、壁纸与精灵全状态动画，保存文件自动热刷新）
node scripts/preview-local.mjs themes/<your-github-handle>/<theme-slug>

# 2. 校验所有主题（格式、安全、对比度、精灵图尺寸与体积上限）
node scripts/build-registry.mjs --check

# 3. 可选：若本机装有 Antigravity Studio，一键热装进本机 App 真机体验（切回 App 按 ⌘R 重载）
# （需在仓库根目录执行，或直接传入主题目录的绝对路径）
studioctl theme install --host --activate --mode light ./themes/<your-github-handle>/<theme-slug> --json
```

PR 里**只需提交 `themes/<your-github-handle>/<theme-slug>/`**，**不需要**手动修改 `dist/*.agtheme`、`i18n/*.json`、`registry.json`、`README.md` 或 `README.zh-CN.md` 自动生成区块。合并到 `main` 后，GitHub Actions 会自动重新打包、更新索引与静态语言包、刷新中英文 README 创作者榜与画廊，并清理 CDN 缓存。

---

## 兜底通道：提 Issue（不推荐）

Issue 方式无法触发自动校验与预览卡片，需要维护者人工核验代收且后续发版更新较麻烦，**不推荐使用**。仅当你完全无法使用 Git 或 AI 助手时，再通过 [Issue 兜底表单](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) 上传 `.agtheme`（需改为 `.agtheme.zip`）或贴出公开仓库链接。
