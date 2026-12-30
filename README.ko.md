<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Antigravity App용 오픈 소스 테마 저장소">
  </picture>
</a>

# Antigravity Themes

Antigravity App용 오픈 소스 커뮤니티 테마 저장소입니다. 선언형 `.agtheme` 패키지 하나로 라이트·다크 UI 색상, 18종 구문 강조 색상, 반응형 SVG 배경화면, JavaScript 없이 동작하는 Composer 마스코트를 설치할 수 있습니다.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · **한국어**<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Dev Evolution 체험하기**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run 갤러리**](https://agy-theme-hub.cloud.run/) · [30초 설치](#install) · [테마 갤러리](#theme-gallery) · [기여하기](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ 1분 27초 설명 영상에서 <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a>을 소개합니다. 낮과 밤의 책상 풍경, 너비에 맞춰 조절되는 대화 배경과 대비 연동, 3단계 머리숱 진화, 오류가 나면 가발이 튀어 오르는 이스터에그를 볼 수 있습니다.</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> 왼쪽에서는 기획자가 요구사항을 바꾸고 오른쪽에서는 QA가 버그를 등록합니다. 신입에서 베테랑이 될수록 실력은 늘고 머리숱은 줄어듭니다.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Dev Evolution 라이트 모드의 낮 시간 책상"/>
      </a><br/>
      <sub><b>낮 시간</b> 종이처럼 하얀 작업 공간입니다. 기획자는 <i>“Figma는 아직 없는데 개발부터 해 주실래요?”</i>라고 하더니 요구사항이 확정됐다고 약속하고는 CSV 내보내기를 슬쩍 추가합니다.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Dev Evolution 다크 모드의 야근 책상"/>
      </a><br/>
      <sub><b>늦은 밤</b> 짙은 회색 배경에 따뜻한 스탠드 조명이 켜집니다. 오른쪽의 QA는 P0 알림과 간헐적 충돌 제보를 쏟아냅니다.</sub>
    </td>
  </tr>
</table>

<details>
<summary>대화 화면 살펴보기 — 개발자 일상 문구 20개, CSS 반응형 크기 조절, 클라이언트 대비 연동</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Dev Evolution 라이트 모드 대화 배경"/><br/>
      <sub><b>라이트 대화 화면</b> 양옆에서 <i>“PR 병합됐어요? 지금 빌드할게요.”</i>, <i>“Jira 티켓 12개 배정했어요. 파이팅!”</i> 같은 문구 20개가 번갈아 나타납니다. CSS만으로 SVG가 남는 너비에 맞춰 줄어들어 노트북이나 넓은 입력창에서도 읽는 영역을 가리지 않습니다.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Dev Evolution 다크 모드 대화 배경"/><br/>
      <sub><b>다크 대화 화면</b> 기본 <code>opacity 0.7</code>로 은은하게 표시됩니다. Studio와 함께 클라이언트의 강화된 대비를 사용하면 자동으로 <code>1.0</code>으로 바뀝니다. 18종 코드 색상은 CI에서 WCAG AA 대비 검사를 통과했습니다.</sub>
    </td>
  </tr>
</table>
</details>

입력창 위의 Composer 마스코트는 JavaScript 없이 동작하며 현재 세션의 컨텍스트 사용 비율에 따라 진화합니다.

| 컨텍스트 사용률 | 마스코트 단계 | 대사와 이스터에그 |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 신입** (풍성한 머리 + 버블티) | *“말씀하세요, 듣고 있어요”*, *“나 좀 천재인 듯”* 하는 자신감 넘치는 신입입니다 |
| `40% – 69%` | **Lv.2 중견** (머리카락 세 가닥 + 아이스커피) | *“또 내가 수습해야지”* 하며, 하위 에이전트가 실행되면 1대1로 작은 분신이 등장합니다 |
| `70%+` | **Lv.3 베테랑** (체크 셔츠 + 보온병) | *“비켜요, 제가 할게요”* 하다가 API 오류가 나면 **가발이 튀어 오르며** *“…잠깐, 가발부터 잡고”*라고 말합니다 |

패키지에는 중국어와 미국 개발 문화에 맞춘 영어 문구가 포함되어 있습니다. BCP 47에 따라 12개 언어로 확장할 수 있으며, 홈 화면 책장에는 Antigravity Studio의 보라색 문어 등 프로젝트 관련 이스터에그도 숨어 있습니다.

[**Dev Evolution 온라인 체험 →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [테마 소스](themes/yuzhiqiang1993/dev-evolution) · [Composer 마스코트 규격](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## 이 저장소가 제공하는 것

- **선언형 `.agtheme` 패키지** 테마 안에 JavaScript가 들어가지 않습니다. 모든 PR에서 CI가 라이트·다크 모드, WCAG AA 최소 대비, SVG 안전성 규칙을 검사합니다.
- **반응형 배경화면과 클라이언트 연동** CSS 기반 SVG 배경화면이 노트북 화면부터 넓은 패널까지 남는 공간에 맞춰 조절됩니다. [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ko.md)와 함께 대화 영역 너비, 대비에 따른 불투명도, 10개 UI 언어 전환을 자동으로 연동합니다.
- **JavaScript 없는 마스코트와 AI를 통한 PR** 스프라이트 시트 하나와 간단한 JSON으로 Composer HUD의 실시간 반응과 하위 에이전트별 분신을 구현합니다. AI 코딩 도구에 [AGENTS.md](AGENTS.md)를 읽도록 요청하면 설치하거나 PR을 제출할 수 있으며, 병합 후 자동으로 배포됩니다.

<details>
<summary>실제 클라이언트 영상 더 보기 — 실시간으로 반응하는 Octo’s on Break와 하위 에이전트별 문어 분신</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="생각 중 상태, 도구 호출, 스트리밍에 실시간으로 반응하는 픽셀 문어"/><br/>
      <sub><b>대화 흐름에 실시간 반응</b> 생각하기, 아이디어 떠올리기, 도구 호출, 빠른 스트리밍 출력을 표현합니다.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="실행 중인 하위 에이전트를 따라 등장하는 작은 픽셀 문어들"/><br/>
      <sub><b>하위 에이전트별 분신</b> 스프라이트 시트 하나와 간단한 JSON으로 구현하며 JavaScript가 필요하지 않습니다.</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>

## 30초 설치

### 1. Antigravity Studio로 설치하기

권장 방법이며 인터랙티브 Composer 마스코트도 사용할 수 있습니다.

1. [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ko.md)에서 **사용자 지정 → 외관 테마 → 테마 갤러리**를 열고 **Dev Evolution**이나 원하는 테마의 **설치**를 누릅니다. **미리보기·편집**에서 색상과 배경화면을 바꾼 뒤 `.agtheme`로 내보낼 수도 있습니다.
2. **설치됨**에서 **지금 적용**을 누르고 **Composer HUD**를 켜면 입력창 위에 마스코트가 나타납니다.

### 2. AI 도구에 설치 요청하기

로컬 파일을 읽고 쓸 수 있는 Antigravity 또는 다른 AI 코딩 도구에 아래 문장을 보내세요. [AGENTS.md](AGENTS.md)에 따라 파일을 받고 SHA-256을 검증한 뒤 설치합니다.

```text
https://github.com/yuzhiqiang1993/antigravity-themes 의 AGENTS.md를 읽고 Dev Evolution을 설치해 주세요. 먼저 눈이 편한 다크 테마를 추천해 줘도 좋습니다.
```

<details>
<summary>3. <code>.agtheme</code> 파일 직접 설치하기</summary>

1. [테마 갤러리](#theme-gallery) 또는 [온라인 테마 갤러리](https://yuzhiqiang1993.github.io/antigravity-themes/)에서 `.agtheme` 파일을 받고 [registry.json](registry.json)의 `sha256`과 비교합니다. 예를 들어 `shasum -a 256 dev-evolution-*.agtheme`를 실행할 수 있습니다. 값이 다르면 설치를 중단하세요.
2. ZIP 파일로 압축을 풀어 `~/.gemini/config/plugins/<id>/`에 넣습니다. `<id>`는 `.agtheme`를 뺀 파일명이며 `plugin.json`이 해당 폴더 바로 아래에 있어야 합니다.
3. Antigravity App의 **설정 → 외관 → 프리셋**에서 테마를 선택합니다.

</details>

<a name="theme-gallery"></a>

## 테마 갤러리

최신 테마와 미리보기는 [영문 README의 테마 갤러리](README.md#theme-gallery)에서 확인하세요. [온라인 테마 갤러리](https://yuzhiqiang1993.github.io/antigravity-themes/)에서는 검색, 필터, 실시간 미리보기를 이용할 수 있습니다.

<a name="share-a-theme"></a>
<a name="contribute"></a>

## 기여하기

Pull Request로 제출하세요. CI가 안전성 및 WCAG 대비 검사를 실행하고 라이트·다크 비교 미리보기를 게시합니다. 병합되면 자동으로 등록되고 제작자 순위에 반영됩니다.

- **AI 코딩 도구에 맡기기** Antigravity / Claude Code / Codex / Cursor에 아래 문장을 보내세요. 새로 만드는 테마와 Studio에서 내보낸 `.agtheme` 모두에 사용할 수 있습니다.
  ```text
  https://github.com/yuzhiqiang1993/antigravity-themes 의 AGENTS.md를 읽고 이 테마 또는 내보낸 .agtheme 파일을 themes/<my-github-handle>/<theme-slug>/ 규격에 맞게 정리해 주세요. `node scripts/build-registry.mjs --check`가 통과하는지 확인한 뒤 저장소를 Fork하고 PR을 열어 주세요.
  ```
- **직접 PR 제출하기** `themes/<github-handle>/<theme-slug>/`에 라이트·다크 버전을 함께 넣고 본인 디렉터리만 변경하세요. `node scripts/preview-local.mjs`로 미리 보고 `node scripts/build-registry.mjs --check`를 통과시킨 뒤 PR을 제출합니다. 자세한 내용은 [CONTRIBUTING.en.md](CONTRIBUTING.en.md)를 참고하세요.
- **내 테마 삭제하기** 원작자는 `themes/<github-handle>/<theme-slug>/` 전체를 삭제하는 PR에 **삭제 사유**를 적어 제출할 수 있습니다. CI가 작성자 신원을 확인하고 유지 관리자가 검토한 뒤 병합합니다. [테마 삭제 절차](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)를 참고하세요.

<details>
<summary>Git이나 AI 도구를 사용할 수 없을 때 Issue로 제출하기</summary>

Issue 제출에는 자동 CI 검사와 미리보기 카드가 제공되지 않으며 나중에 버전을 업데이트하기도 번거롭습니다. PR을 만들 수 없는 경우에만 [대체 제출 양식](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml)으로 `.agtheme` 파일을 `.agtheme.zip`으로 바꾸어 업로드하거나 공개 저장소 링크를 첨부하세요.

</details>

<a name="popular-themes"></a>

## 인기 테마

최신 설치 수와 좋아요 순위는 [영문 README의 인기 테마](README.md#popular-themes)에서 확인하세요.

<a name="creators"></a>

## 제작자

최신 기여 내역과 제작자 순위는 [영문 README의 제작자 목록](README.md#creators)에서 확인하세요.

<a name="maintainers"></a>

### 유지 관리자

유지 관리자 정보도 [최신 제작자 목록](README.md#creators)에서 확인할 수 있습니다.

<a name="companion-app-antigravity-studio"></a>

## 함께 쓰는 Antigravity Studio

같은 개발자가 관리하는 로컬 데스크톱 도구 **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ko.md)**는 macOS / Windows / Linux를 지원합니다.

- **테마 작업실과 Composer HUD** 테마를 한 번에 설치·업데이트하고 색상과 배경화면을 실시간으로 편집하고 내보냅니다. 입력창 위에서는 인터랙티브 마스코트와 속도 상태 표시줄이 동작합니다.
- **다중 계정 풀과 BYOK 프록시** App / IDE / CLI / VS Code를 자동 연결하고 요청 제한이 발생하면 계정을 전환합니다. 30개 이상의 외부·로컬 모델 프리셋을 지원합니다.
- **하위 에이전트 라우팅과 로컬 통계** 하위 에이전트에 가벼운 모델을 배정해 주력 모델의 할당량을 아끼고 클라이언트 통합 세션, 로컬 Token 사용량 집계, 암호화된 설정 동기화를 이용할 수 있습니다.

Studio UI는 10개 언어를 지원합니다. 테마 패키지에는 프랑스어와 독일어 리소스도 추가할 수 있습니다. 테마 이름, 설명, 배경화면, 마스코트 대사는 각 패키지에 실제로 포함된 번역으로 표시되며, 번역이 없으면 제공된 다른 언어로 표시될 수 있습니다.

[최신 버전 다운로드](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [온라인 사용 설명서](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## 콘텐츠 정책과 삭제 요청

- **무료 오픈 소스** **Antigravity Themes**와 **Antigravity Studio**는 모두 무료 오픈 소스입니다. 커뮤니티 테마는 각 제작자가 무료로 공유하며, 이 사실이 프로젝트나 유지 관리자가 제3자 IP 권리자의 허가를 받았다는 뜻은 아닙니다.
- **창작물과 제3자 IP에 대한 책임** 독창적인 디자인을 권장합니다. 이 저장소는 허가받지 않은 제3자 지식재산 사용을 권장하거나 공식적으로 지지하지 않습니다. 제출물의 적법성은 제작자 본인이 책임집니다. 제3자 IP 요소를 사용한다면 적절한 허가를 받거나 권리자의 이용허락 조건을 준수하고, 비공식 오마주임을 명시하며 공식 제휴나 허가가 있는 것처럼 표현하지 마세요. 공식 원화, 캐릭터 일러스트, 스크린샷, 게임에서 추출한 에셋, 공식 로고·상표의 무단 배포와 NSFW 콘텐츠, 광고 유도, 스크립트는 엄격히 금지합니다. 제3자 IP가 포함된 커뮤니티 테마는 유료 제품이나 기본 사전 설치 패키지에 포함되지 않습니다.
- **권리 침해 신고와 삭제** 저작권자 또는 상표권자가 테마의 권리 침해를 주장하는 경우 테마 UID나 경로, 권리 보유 근거를 적어 [삭제 요청](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)을 제출하세요. 확인되면 신속히 내리고 `dist/` 패키지와 CDN 캐시도 정리합니다.
- **원작자의 직접 삭제** 원작자는 언제든 `themes/<github-handle>/<theme-slug>/` 전체를 삭제하는 PR을 제출할 수 있으며 PR 본문에 **삭제 사유**를 적어야 합니다. CI는 요청한 GitHub 계정과 디렉터리 네임스페이스, `plugin.json`의 `author.url`이 일치하는지 확인합니다. 유지 관리자가 신원과 사유를 검토한 뒤 병합합니다. [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)에 절차가 나와 있습니다.

<a name="license"></a>

## 라이선스

[![라이선스](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

[LICENSE](LICENSE)에 따라 MIT 라이선스로 배포됩니다.
