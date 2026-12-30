<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Antigravity App のオープンソース・コミュニティテーマ集">
  </picture>
</a>

# Antigravity Themes

Antigravity App 向けのオープンソース・コミュニティテーマ集です。宣言的な `.agtheme` パッケージひとつで、ライト／ダークの配色、18 色の構文強調表示、画面幅に応じて伸縮する SVG 壁紙、JavaScript を使わないインタラクティブなマスコットを導入できます。

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · **日本語** · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Dev Evolution をオンラインで試す**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run ギャラリー**](https://agy-theme-hub.cloud.run/) · [30 秒でインストール](#install) · [テーマ一覧](#theme-gallery) · [投稿する](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ 1 分 27 秒の音声付きデモです。<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a> の昼夜のデスク、職場の掛け合い、チャット幅への追従とコントラスト同期、髪型の 3 段階進化、エラー時にかつらが飛ぶ演出を紹介します。</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> 左では PM が仕様を変え、右では QA がバグを報告。新人からベテランになるほど、腕は上がり、髪は減っていきます。

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Dev Evolution のライトモードのデスク"/>
      </a><br/>
      <sub><b>昼のデスク</b>。IDEA / Android Studio を思わせる白い作業空間です。PM は<i>「Figma はまだだけど、先に実装してくれる？」</i>と切り出し、「仕様は確定」と言った直後に CSV 出力を追加してきます。</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Dev Evolution のダークモードの深夜のデスク"/>
      </a><br/>
      <sub><b>深夜の残業</b>。濃いスレート色の背景を暖かなデスクライトが照らします。右から QA が「ときどきクラッシュする」「P0 がまだ直っていない」と追い打ちをかけます。</sub>
    </td>
  </tr>
</table>

<details>
<summary>チャット画面を見る — 開発現場の小ネタ 20 件、CSS による自動伸縮、コントラスト同期</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Dev Evolution のライトモードのチャット背景"/><br/>
      <sub><b>昼のチャット</b>。左右に 20 種の職場の小ネタが流れます。<i>「PR はマージした？ もうビルドするよ」</i>、<i>「Jira のチケットを 12 件割り当てたよ。よろしく！」</i>などです。SVG は CSS だけで余白に合わせて縮み、ノート PC の狭い画面や広い入力欄でも会話の表示領域を覆いません。</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Dev Evolution のダークモードのチャット背景"/><br/>
      <sub><b>夜のチャット</b>。通常は控えめな <code>opacity 0.7</code> で表示し、クライアントでコントラスト強調を有効にすると Studio が <code>1.0</code> に連動させます。コードの 18 色すべてで WCAG AA コントラスト基準を CI 検証しています。</sub>
    </td>
  </tr>
</table>
</details>

入力欄の上のマスコットは JavaScript を使わず、現在のセッションのコンテキスト使用率に応じて進化します。

| コンテキスト使用率 | マスコットの段階 | セリフと隠し演出 |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 新人**（ふさふさの髪とタピオカミルクティー） | 「どうぞ、聞いてます」「自分、天才かもしれない」と前向きです |
| `40% – 69%` | **Lv.2 中堅**（髪 3 本とアイスコーヒー） | 「また自分が支えるのか」。サブエージェントごとに 1 体ずつ小さな分身が登場します |
| `70%+` | **Lv.3 ベテラン**（チェックシャツと保温ボトル） | 「どいて、任せて」。API エラーで**かつらが飛び**、「…待って、かつらを直す」と反応します |

中国語と、米国の Jira / PagerDuty などの職場事情に合わせた英語の文言を同梱しています。BCP 47 に沿って 12 言語まで拡張できます。ホーム画面の棚には Antigravity Studio の紫色のタコなど、プロジェクトにちなんだ小ネタも隠れています。掲載画像は英語版・中国語版の表示例です。

[**オンラインで試す →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [テーマのソース](themes/yuzhiqiang1993/dev-evolution) · [マスコットの仕様](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## このテーマ集でできること

- **スクリプト不要の `.agtheme` パッケージ**。テーマ内に JavaScript は含みません。CI が各 PR でライト／ダーク両モード、WCAG AA の最低コントラスト基準、SVG の安全性を厳密に検証します。
- **画面幅に追従する壁紙とクライアント連携**。CSS だけで SVG 壁紙を余白に合わせて伸縮させます。[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ja.md) と組み合わせると、会話欄の幅、コントラストに応じた不透明度、表示言語を連動できます。
- **宣言的なマスコットと AI による PR 作成**。スプライトシート 1 枚と少量の JSON で、Composer HUD の状態に反応するマスコットやサブエージェントに対応する小隊を動かせます。AI コーディングアシスタントに [AGENTS.md](AGENTS.md) を読ませて、インストールや PR 作成を依頼できます。マージ後は自動公開されます。

<details>
<summary>実際のクライアントでの動きを見る — Octo’s on Break の状態連動とサブエージェント小隊</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="思考、ツール呼び出し、ストリーミングに反応するピクセルアートのタコ"/><br/>
      <sub><b>会話の進みに合わせて反応</b>。思考中、ひらめき、ツール呼び出し、高速出力に連動します。</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="実行中のサブエージェントに 1 対 1 で対応する小さなタコの小隊"/><br/>
      <sub><b>サブエージェントと 1 対 1 の小隊</b>。スプライトシートと数行の JSON だけで動き、JavaScript は不要です。</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>

## 30 秒でインストール

<a name="1-with-antigravity-studio-recommended-unlocks-composer-sprites"></a>

### 1. Antigravity Studio からインストール（推奨、マスコットも利用可能）

1. [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ja.md) で **カスタマイズ → 外観テーマ → テーマギャラリー**を開き、**Dev Evolution** などのテーマを選んで**インストール**をクリックします。**プレビュー・編集**で配色や壁紙を調整し、`.agtheme` を書き出すこともできます。
2. **インストール済み**で**今すぐ適用**を選び、**Composer HUD** を有効にすると、入力欄の上にマスコットが現れます。

<a name="2-let-an-ai-agent-install-it"></a>

### 2. AI アシスタントにインストールを頼む

次の文を Antigravity、またはローカルファイルを読み書きできるコーディングアシスタントに送ってください。[AGENTS.md](AGENTS.md) に従ってダウンロードし、SHA-256 を検証してインストールします。

```text
https://github.com/yuzhiqiang1993/antigravity-themes の AGENTS.md を読んで、Dev Evolution をインストールしてください。先に目に優しいダークテーマを提案してもらっても構いません。
```

<details>
<summary>3. <code>.agtheme</code> を手動でインストールする</summary>

1. [テーマ一覧](#theme-gallery)または[オンラインギャラリー](https://yuzhiqiang1993.github.io/antigravity-themes/)から `.agtheme` をダウンロードし、[registry.json](registry.json) の `sha256` と照合します。例として `shasum -a 256 dev-evolution-*.agtheme` を使えます。一致しない場合は中止してください。
2. ZIP として `~/.gemini/config/plugins/<id>/` に展開します。`<id>` は `.agtheme` を除いたファイル名です。`plugin.json` がそのディレクトリの直下にあることを確認してください。
3. Antigravity App の **Settings → Appearance → Preset** でテーマを選びます。

</details>

<a name="theme-gallery"></a>

## テーマギャラリー

最新のテーマ一覧とプレビューは[英語版のギャラリー](README.md#theme-gallery)をご覧ください。[オンラインテーマギャラリー](https://yuzhiqiang1993.github.io/antigravity-themes/)では検索、絞り込み、リアルタイムのプレビューができます。

<a name="share-a-theme"></a>
<a name="contribute"></a>

## 投稿する

Pull Request での投稿を推奨します。CI が安全性と WCAG コントラストを検証し、ライト／ダークを並べたプレビューカードを投稿します。マージ後は自動公開され、クリエイターランキングにも反映されます。

- **AI アシスタントに任せる方法（推奨）**。Antigravity / Claude Code / Codex / Cursor に次の文を送ってください。新規制作でも、Studio から書き出した `.agtheme` でも使えます。

  ```text
  https://github.com/yuzhiqiang1993/antigravity-themes の AGENTS.md を読んで、このテーマ（または書き出した .agtheme）を themes/<my-github-handle>/<theme-slug>/ に整理してください。node scripts/build-registry.mjs --check が通ることを確認してから、Fork して PR を作成してください。
  ```

- **手動で PR を作る方法**。ライト／ダークの両モードを `themes/<github-handle>/<theme-slug>/` に配置し、自分のディレクトリだけを変更します。`node scripts/preview-local.mjs` でプレビューし、`node scripts/build-registry.mjs --check` が通ることを確認して PR を作成してください。詳しくは [CONTRIBUTING.en.md](CONTRIBUTING.en.md) をご覧ください。
- **自分のテーマを削除する方法**。作者本人が `themes/<github-handle>/<theme-slug>/` 全体を削除する PR を作成し、削除理由を記載してください。CI が作者を検証し、メンテナーが確認してからマージします。[テーマの削除](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)に詳細があります。

<details>
<summary>Git や AI アシスタントを利用できない場合の Issue 投稿</summary>

Issue 投稿では自動の CI 検証やプレビューカードは作成されず、その後の更新にも手間がかかります。PR を作成できない場合に限り、[代替の Issue フォーム](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml)から、書き出した `.agtheme` を `.agtheme.zip` に改名して添付するか、公開リポジトリのリンクを送ってください。

</details>

<a name="popular-themes"></a>

## 人気のテーマ

最新のインストール数、いいね数、ランキングは[英語版の人気テーマ](README.md#popular-themes)で確認できます。

<a name="creators"></a>

## クリエイター

最新の貢献ランキング、テーマ数、インストール数、いいね数、スコアは[英語版のクリエイター一覧](README.md#creators)をご覧ください。

<a name="maintainers"></a>

### メンテナー

メンテナーの紹介も[英語版のクリエイター一覧](README.md#creators)に掲載しています。

<a name="companion-app-antigravity-studio"></a>

## 連携アプリ Antigravity Studio

同じ作者が開発するローカルのデスクトップツール **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ja.md)** は macOS / Windows / Linux に対応します。

- **テーマ編集と Composer HUD**。このリポジトリのテーマをワンクリックでインストール・更新し、配色や壁紙をリアルタイムで調整して書き出せます。入力欄の上にはマスコットと速度表示バーを追加できます。
- **アカウントプールと BYOK プロキシ**。App / IDE / CLI / VS Code を自動接続し、レート制限時にはアカウントを切り替えます。自分の API Key で 30 種以上の外部・ローカルモデル用プリセットを使えます。
- **サブエージェントの振り分けとローカル集計**。サブエージェントの役割に応じて軽量モデルに振り分け、主力モデルのクォータを節約します。クライアント横断のセッション履歴、ローカルの Token 使用量、暗号化同期も利用できます。

Studio の表示言語は 10 種から選べます。テーマパッケージにはフランス語とドイツ語のリソースも追加できます。テーマ名、説明、壁紙、マスコットのセリフは、テーマパッケージが実際に提供する翻訳で表示されます。選んだ言語の翻訳が含まれない場合は、別の言語にフォールバックすることがあります。

[最新版をダウンロード](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [利用ガイド（中国語）](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## コンテンツ方針と削除窓口

- **無料のオープンソース**。**Antigravity Themes** と **Antigravity Studio** は、どちらも無料のオープンソースです。コミュニティのテーマは各作者が無償で共有しているもので、プロジェクトやメンテナーが第三者の知的財産権について許諾を得ていることや、権利者が公認していることを意味しません。
- **オリジナル作品と第三者の知的財産権**。オリジナルのデザインを推奨します。第三者の知的財産の無断利用を推奨したり、公認したりすることはありません。投稿内容の適法性は投稿者が責任を負います。第三者の知的財産に関わる要素を使う場合は、必要な許可を得るか権利者のライセンス条件を満たし、非公式のファン作品であることを説明に明記してください。公式の許諾や提携があるかのように表示してはいけません。公式の原画、立ち絵、スクリーンショット、ゲームから抽出した素材、公式ロゴや商標の無断転載・利用、NSFW、広告や誘導、スクリプトは**禁止**します。第三者の知的財産を含むコミュニティテーマを、有料製品や既定のプリインストールに組み込むことはありません。
- **権利侵害の申し立てと削除**。著作権者や商標権者が、テーマが権利を侵害していると考える場合は、[削除申請](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)にテーマの UID またはパス、権利を示す情報を記載してください。確認後、テーマと `dist/` のアーカイブ、CDN キャッシュを速やかに削除します。
- **作者本人による削除の PR**。作者はいつでも `themes/<github-handle>/<theme-slug>/` 全体を削除する PR を作成できます。PR の説明には**削除理由**を記載してください。CI が GitHub アカウント、ディレクトリの名前空間、`plugin.json` の `author.url` の一致を検証し、メンテナーが本人と理由を確認してからマージします。詳細は [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow) をご覧ください。

<a name="license"></a>

## ライセンス

[![ライセンス](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT ライセンスです。[LICENSE](LICENSE) をご覧ください。
