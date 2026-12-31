<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Open-Source Theme Registry for Antigravity App">
  </picture>
</a>

# Antigravity Themes

Open-source community theme registry for Antigravity App. One declarative `.agtheme` pack installs Light &amp; Dark UI palettes, 18 syntax tokens, responsive fluid SVG wallpapers, and zero-JS interactive Composer Sprites.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **English** · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Play Dev Evolution Live**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run Gallery**](https://agy-theme-hub.cloud.run/) · [Install in 30s](#install) · [Theme gallery](#theme-gallery) · [Contribute](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ 1m 27s narrated walkthrough spotlighting <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a>: day/night desk banter, fluid Chat resize &amp; contrast sync, 3-stage hairline evolution, and the wig-pop error gag</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> The PM changes the specs on your left. QA files bugs on your right. From rookie to pro, you gain skills and lose hair.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Dev Evolution Light Mode Desk"/>
      </a><br/>
      <sub><b>Day Shift</b>: crisp paper-white workspace. PM opens with <i>“No Figma yet, start coding?”</i>, swears scope is 100% frozen, then sneaks in CSV export.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Dev Evolution Dark Mode Late-Night Desk"/>
      </a><br/>
      <sub><b>Late Night</b>: deep slate + warm desk lamp while QA drops P0 alerts and random crashes from the right.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Peek at Chat view: 20 dev-life jabs, pure-CSS fluid scaling, and host contrast sync</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Dev Evolution Light Mode Chat Background"/><br/>
      <sub><b>Light Chat</b>: 20 rotating jabs on both flanks (<i>“PR merged yet? Cutting the build now.”</i>, <i>“Assigned you 12 Jira tickets. Enjoy!”</i>). Pure-CSS fluid SVG scales cleanly with leftover width and never clips behind your composer.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Dev Evolution Dark Mode Chat Background"/><br/>
      <sub><b>Dark Chat</b>: defaults to subtle <code>opacity 0.7</code> and auto-boosts to <code>1.0</code> under Strong Contrast via Studio, with CI-verified WCAG AA contrast across all 18 code tokens.</sub>
    </td>
  </tr>
</table>
</details>

The live Composer Sprite runs with zero JavaScript and evolves with your active context fill:

| Context Fill | Interactive Sprite Stage | Live Captions &amp; Easter Eggs |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 Junior** (full hair + bubble tea) | Optimistic rookie energy: *“Go ahead, I'm listening”* / *“I'm a literal genius”* |
| `40% – 69%` | **Lv.2 Mid** (3 strands + iced coffee) | *“Carrying again”*; spawns 1:1 mini clones whenever background subagents run |
| `70%+` | **Lv.3 Senior** (plaid shirt + thermos) | *“Move, I've got it”*; **pops his wig off on API error** with *“…Freeze, catch my wig”* |

Ships with localized Chinese and native US-English workplace copy out of the box (theme packs accept 12 BCP 47 language tags), plus hidden project Easter eggs on the Home desk shelves.

[**Play Dev Evolution Live →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Read the source](themes/yuzhiqiang1993/dev-evolution) · [Composer Sprite Spec](docs/COMPOSER_PET_SPEC.en.md)

## What this registry provides

- **Pure declarative `.agtheme` packs**: Zero JavaScript inside themes. CI enforces Light + Dark variants, WCAG AA contrast floors, and strict SVG sanitization on every PR.
- **Fluid wallpapers &amp; host sync**: Pure-CSS fluid SVG wallpapers scale cleanly across laptop and wide panes, pairing with [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio) to auto-sync conversation width, contrast opacity, and 10-locale switching.
- **Zero-JS sprites &amp; AI-friendly PRs**: Add a sprite sheet and a few JSON lines to drive live Composer HUD reactions and 1:1 subagent squads. Point any AI coding agent at [AGENTS.md](AGENTS.md) to install or submit a PR.

<details>
<summary>More real-host recordings: Octo’s on Break reacting live &amp; spawning a 1:1 subagent squad</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Pixel octopus reacting live to thinking, tools, and streaming"/><br/>
      <sub><b>Reacts live to every turn</b>: thinking, idea spark, tool calls, and turbo streaming</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Mini pixel octopus squad following active subagents"/><br/>
      <sub><b>1:1 subagent squad</b>: one sprite sheet + a few JSON lines, zero JavaScript</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>

## Install in 30 seconds

### 1. With Antigravity Studio (recommended, unlocks Composer Sprites)

1. Open [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio) → **Customize → Themes → Discover**, pick **Dev Evolution** (or any pack), and click **Install** (or **Preview & Tune** to remix colors/wallpapers and export `.agtheme`).
2. Click **Apply Now** under **Installed**, then switch on **Composer HUD** to wake up the interactive sprite above your prompt bar.

### 2. Let an AI agent install it

Send this to Antigravity (or any coding agent with local file access); it follows [AGENTS.md](AGENTS.md) to verify SHA-256 and install:

```text
Read AGENTS.md in https://github.com/yuzhiqiang1993/antigravity-themes and install Dev Evolution (or recommend a dark theme first).
```

<details>
<summary>3. Manual install (<code>.agtheme</code>)</summary>

1. Download a `.agtheme` from the [gallery](#theme-gallery), [GitHub Pages](https://yuzhiqiang1993.github.io/antigravity-themes/), or [Cloud Run](https://agy-theme-hub.cloud.run/) and verify its `sha256` against [registry.json](registry.json) (e.g. `shasum -a 256 dev-evolution-*.agtheme`). Stop on mismatch.
2. Extract the ZIP to `~/.gemini/config/plugins/<id>/` (`<id>` is the filename without `.agtheme`, with `plugin.json` directly inside).
3. Select it in Antigravity App under **Settings → Appearance → Preset**.

</details>

## Theme gallery

<!-- AUTO:GALLERY_EN:START -->
Featuring 6 of **21** dual-mode themes · **[Browse all 21 on GitHub Pages →](https://yuzhiqiang1993.github.io/antigravity-themes/)** · **[Cloud Run →](https://agy-theme-hub.cloud.run/)**

<table>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="420" alt="Dev Evolution"/></a><br/><strong><a href="themes/yuzhiqiang1993/dev-evolution">Dev Evolution</a></strong> · Light & Dark · Sprite<br/>The PM changes the specs on your left. QA files bugs on your right. From rookie to pro, you gain skills and lose hair.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">Live preview</a> · <a href="dist/dev-evolution-972f8faf.agtheme">Download v1.0.11</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#dellanio/pink-shoal"><img src="themes/dellanio/pink-shoal/assets/home-pink-shoal.svg" width="420" alt="Pink Shoal"/></a><br/><strong><a href="themes/dellanio/pink-shoal">Pink Shoal</a></strong> · Light & Dark<br/>Dark animated ocean theme: a living pink shoal of about 1,500 fish that swims in dense blocks under a bright magenta sun, as animated SVG wallpapers, with reduced-motion support.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#dellanio/pink-shoal">Live preview</a> · <a href="dist/pink-shoal-ceb118c7.agtheme">Download v1.0.0</a> · <a href="https://github.com/dellanio">@dellanio</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#dellanio/jellyfish-blue"><img src="themes/dellanio/jellyfish-blue/assets/home-jellyfish.svg" width="420" alt="Jellyfish Blue"/></a><br/><strong><a href="themes/dellanio/jellyfish-blue">Jellyfish Blue</a></strong> · Light & Dark<br/>Dark animated deep-sea theme: glowing blue jellyfish that pulse, drift and trail their tentacles under moving shafts of light, as animated SVG wallpapers, with reduced-motion support.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#dellanio/jellyfish-blue">Live preview</a> · <a href="dist/jellyfish-blue-23c16ec4.agtheme">Download v1.0.0</a> · <a href="https://github.com/dellanio">@dellanio</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico"><img src="themes/msynannan/forest-calico/assets/home-light.svg" width="420" alt="Forest Calico"/></a><br/><strong><a href="themes/msynannan/forest-calico">Forest Calico</a></strong> · Light & Dark · Sprite<br/>Morning sun and moonlight drift across a mossy bridge with a 3-stage pixel calico—evolving from a sprout-topped kitten to a chubby belly-rolling cat and a cloaked lantern elder who leads kitten subagents and resets after compacting.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico">Live preview</a> · <a href="dist/forest-calico-c9be0801.agtheme">Download v1.1.2</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/celestial-moon-gate"><img src="themes/msynannan/celestial-moon-gate/assets/home-light.svg" width="420" alt="Celestial Moon Gate"/></a><br/><strong><a href="themes/msynannan/celestial-moon-gate">Celestial Moon Gate</a></strong> · Light & Dark · Sprite<br/>Sunlit Southern Heavenly Gate by day and starry Guanghan Moon Palace with drifting golden osmanthus by night, featuring dual 3-stage evolving celestial sprites (Heavenly Soldier → King Zengzhang → Pagoda King Li Jing; Moon Bunny → Jade Rabbit → Goddess Chang'e).<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/celestial-moon-gate">Live preview</a> · <a href="dist/celestial-moon-gate-74595d18.agtheme">Download v1.0.0</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio"><img src="themes/yuzhiqiang1993/antigravity-studio/assets/home-light.svg" width="420" alt="Octo’s on Break"/></a><br/><strong><a href="themes/yuzhiqiang1993/antigravity-studio">Octo’s on Break</a></strong> · Light & Dark · Sprite<br/>I went to check on the build and ended up watching Octo swim three laps.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio">Live preview</a> · <a href="dist/antigravity-studio-4a215d63.agtheme">Download v1.2.6</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
  </tr>
</table>

<p align="center"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/"><strong>Explore 15 more themes on GitHub Pages →</strong></a> · <a href="https://agy-theme-hub.cloud.run/"><strong>Open on Cloud Run →</strong></a></p>
<!-- AUTO:GALLERY_EN:END -->

<a name="share-a-theme"></a>

## Contribute

Open a Pull Request first. CI runs safety and WCAG contrast checks, posts a side-by-side preview card, and auto-publishes on merge.

- **Let an AI agent handle it (recommended)**: Send this to Antigravity / Claude Code / Codex / Cursor (works from scratch or with an exported `.agtheme`):
  ```text
  Read AGENTS.md in https://github.com/yuzhiqiang1993/antigravity-themes, put this theme (or my exported .agtheme) under themes/<my-github-handle>/<theme-slug>/, make sure `node scripts/build-registry.mjs --check` passes, then fork and open a PR.
  ```
- **Manual PR**: Place both Light and Dark variants under `themes/<github-handle>/<theme-slug>/`, preview with `node scripts/preview-local.mjs`, validate with `node scripts/build-registry.mjs --check`, and open a PR (see [CONTRIBUTING.en.md](CONTRIBUTING.en.md)).
- **Remove your own theme**: Original authors can delete `themes/<github-handle>/<theme-slug>/` via a PR with a **Removal Reason** (CI verifies authorship and the maintainer reviews before merge; see [Removing a Theme](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)).

<details>
<summary>Fallback: Issue submission (only if you cannot use Git or an AI agent)</summary>

Issue submissions skip automated CI checks and preview cards. Only if you cannot open a PR, use the [fallback issue form](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) to upload an exported `.agtheme` (rename to `.agtheme.zip`) or link a public repo.

</details>

## Popular themes

<!-- AUTO:HOT_EN:START -->
| # | Theme | Installs | Likes |
| :---: | :--- | ---: | ---: |
| 1 | [Forest Calico](dist/forest-calico-c9be0801.agtheme) | 20 | 8 |
| 2 | [Octo’s on Break](dist/antigravity-studio-4a215d63.agtheme) | 25 | 8 |
| 3 | [Dev Evolution](dist/dev-evolution-972f8faf.agtheme) | 12 | 4 |
| 4 | [Celestial Moon Gate](dist/celestial-moon-gate-74595d18.agtheme) | 8 | 2 |
| 5 | [Dragon Palace Azure](dist/dragon-palace-azure-629003d8.agtheme) | 5 | 3 |
<!-- AUTO:HOT_EN:END -->

## Creators

<!-- AUTO:CREATORS_EN:START -->
<table>
  <tr>
    <td align="center" width="150"><a href="https://github.com/msynannan"><img src="https://avatars.githubusercontent.com/msynannan?s=128" width="58" height="58" alt="@msynannan"/><br/><sub><b>@msynannan</b></sub></a><br/><sub>🥇 #1 · 547 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/dellanio"><img src="https://avatars.githubusercontent.com/dellanio?s=128" width="58" height="58" alt="@dellanio"/><br/><sub><b>@dellanio</b></sub></a><br/><sub>🥈 #2 · 389 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/lyh4123"><img src="https://avatars.githubusercontent.com/lyh4123?s=128" width="58" height="58" alt="@lyh4123"/><br/><sub><b>@lyh4123</b></sub></a><br/><sub>🥉 #3 · 174 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/kkenny0"><img src="https://avatars.githubusercontent.com/kkenny0?s=128" width="58" height="58" alt="@kkenny0"/><br/><sub><b>@kkenny0</b></sub></a><br/><sub>#4 · 131 pts</sub></td>
  </tr>
</table>

| Rank | Creator | Themes | Installs | Likes | Score | Highlights |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | [@msynannan](https://github.com/msynannan) | 3 | 33 | 10 | 547 | `celestial-moon-gate`, `forest-calico`, `neon-night-city` |
| 2 | [@dellanio](https://github.com/dellanio) | 3 | 11 | 1 | 389 | `jellyfish-blue`, `pink-shoal`, `spacetime` |
| 3 | [@lyh4123](https://github.com/lyh4123) | 1 | 5 | 3 | 174 | `dragon-palace-azure` |
| 4 | [@kkenny0](https://github.com/kkenny0) | 1 | 3 | 1 | 131 | `kami-theme` |

### Maintainers

<table><tr>
  <td align="center" width="150"><a href="https://github.com/yuzhiqiang1993"><img src="https://avatars.githubusercontent.com/yuzhiqiang1993?s=128" width="58" height="58" alt="@yuzhiqiang1993"/><br/><sub><b>@yuzhiqiang1993</b></sub></a><br/><sub>13 themes</sub></td>
</tr></table>
<!-- AUTO:CREATORS_EN:END -->

## Companion App: Antigravity Studio

Studio offers 10 interface languages across its main window, tray, and Composer HUD. Theme packs can also include French and German. Names, descriptions, wallpapers, and sprite captions use the translations supplied with each pack and fall back individually when a translation is missing.

Local desktop companion by the same author **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio)** (macOS / Windows / Linux):

- **Theme workshop & Composer HUD**: One-click installs/updates, visual palette/wallpaper editing, and live interactive Composer Sprites above your prompt bar.
- **Multi-account pool & BYOK proxy**: Auto-connects App / IDE / CLI / VS Code, rotates accounts on rate limits, and routes 30+ custom/local model presets.
- **Subagent routing & local analytics**: Route subagents to lighter models, browse cross-client history, track local token spend, and sync encrypted configs.

```bash
# macOS (Homebrew)
brew install --cask --no-quarantine yuzhiqiang1993/tap/antigravity-studio
```

[Download latest release](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [User Guide](https://yuzhiqiang1993.github.io/antigravity-studio/en/)

## Content Policy & Takedown

- **Free & open source**: Both **Antigravity Themes** and **Antigravity Studio** are free and open source; community themes are shared at no cost by their respective creators and do not imply endorsement or licensing from third-party IP holders.
- **Original work & third-party IP responsibility**: Original artwork is encouraged. This registry neither encourages nor endorses unauthorized use of third-party intellectual property. Contributors are solely responsible for the legality of their submissions: if a theme references third-party IP elements, the contributor must obtain appropriate permission (or comply with the rights holder's licensing terms) and clearly present it as an unofficial tribute without implying official affiliation. Directly redistributing official artwork, screenshots, ripped game assets, or official logos/trademarks, as well as NSFW content, ads, or scripts, is strictly prohibited. Community themes involving third-party IP will never be bundled into any paid offering or default pre-install.
- **Notice & Takedown**: If you are a rights holder and believe a theme infringes your rights, open a [Takedown Request](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml) with the theme UID/path and ownership details. Verified requests are removed promptly along with `dist/` packages and CDN caches.
- **Author self-removal (PR workflow)**: Theme authors can remove their own themes at any time by opening a PR that deletes `themes/<github-handle>/<theme-slug>/` and states a **Removal Reason**; CI verifies GitHub authorship against the namespace and `plugin.json` `author.url`, and a maintainer confirms before merging (see [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)).

## License

[![License](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT — see [LICENSE](LICENSE).
