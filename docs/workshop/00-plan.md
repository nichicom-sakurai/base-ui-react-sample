# Claude Code x Illustrator x After Effects MCP Workshop Plan

**作成日:** 2026-07-05  
**目的:** Claude Code から Illustrator（Beta）と After Effects を操作し、LP ヒーロー向けの 2D イラスト素材を作成して、5秒ループのモーショングラフィックに変換するワークショップを実施する。  
**Recommended Execution:** Sequential - Adobe アプリの権限・MCP 接続・画面確認が多いため、各ステップを人間が確認しながら進める。  
**想定成果物:** `ai` / `svg` / `png` 素材、After Effects プロジェクト、`webm` / `mov` / `mp4` 書き出し、再現用プロンプト集、Git 管理されたワークショップ用リポジトリ。

---

## 1. 前提と方針

### 1.1 ワークショップの到達点

Bot Express のヒーロー動画のように、次の構造を持つ短尺ループを作る。

- 中央にサービスを象徴するメインオブジェクトを置く。
- 周辺に人物、吹き出し、雲、背景要素などのレイヤーを配置する。
- 吹き出し・小物・背景を軽く動かして、5秒程度で自然にループさせる。
- Web 実装を想定して、透明背景付き動画と fallback 動画を書き出す。

### 1.2 採用する構成

- Illustrator（Beta）: Adobe 公式の MCP 連携を使用する。
- Claude Code: Illustrator MCP と After Effects MCP の操作役にする。
- After Effects: OSS の MCP ブリッジを使う。第一候補は `ishu86/after-effects-mcp`、検証用の軽量候補は `Dakkshin/after-effects-mcp`。
- Git: ワークショップ手順、プロンプト、素材仕様、生成物のうち軽量なものを履歴管理する。

### 1.3 重要な制約

- Illustrator 公式 MCP は 2026-07-05 時点で Illustrator（Beta）前提。Adobe 公式ヘルプでも、最新の Illustrator（Beta）と同じマシン上の Claude Code / Codex などが前提とされている。
- Illustrator 接続コマンドにはインストールごとの認証キーが含まれる。サンプルや自分の token をリポジトリに保存しない。
- note の検証記事では、Illustrator MCP は既存アートワークの変換・整理・書き出しに向く一方、白紙から複雑な図形や新規テキストを作る用途はまだ弱いと整理されている。ワークショップでは「テンプレート素材を Claude Code で整える」設計にする。
- After Effects MCP は公式 Adobe 機能ではなく OSS ブリッジを使うため、参加者環境での事前検証を必須にする。

---

## 2. 参照資料

- Adobe 公式: [AI アプリからの Adobe Illustrator の操作](https://helpx.adobe.com/jp/illustrator/desktop/connect-with-other-apps-and-tools/connect-illustrator-to-ai-tools.html)
- Claude Code 公式: [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)
- MCP 公式: [Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
- Illustrator 検証記事: [AIがIllustratorを直接操作できる時代が来た](https://note.com/note_dotproof/n/n0c06079d372f)
- After Effects MCP 解説: [ClaudeがAfter Effectsを操作する時代へ](https://mujinkp.co.jp/blog/claude-after-effects-mcp/)
- After Effects 実践記事: [Claude Codeと対話しながらAfter Effects拡張を大改修した話](https://note.com/clever_stilt880/n/nd583c0ceccd2)
- After Effects MCP 候補: [ishu86/after-effects-mcp](https://github.com/ishu86/after-effects-mcp)
- After Effects MCP 候補: [Dakkshin/after-effects-mcp](https://github.com/Dakkshin/after-effects-mcp)

---

## 3. ワークショップ用 Git プロジェクト計画

### 3.1 リポジトリ名

候補:

- `claude-adobe-mcp-workshop`
- `illustrator-ae-mcp-workshop`
- `lp-hero-motion-workshop`

推奨: `claude-adobe-mcp-workshop`

### 3.2 初期ディレクトリ構成

```text
claude-adobe-mcp-workshop/
  AGENTS.md
  README.md
  docs/
    setup/
      macos.md
      windows.md
      illustrator-mcp.md
      after-effects-mcp.md
    workshop/
      00-overview.md
      01-illustrator-assets.md
      02-after-effects-animation.md
      03-export-and-web-preview.md
      04-troubleshooting.md
    references/
      source-links.md
  prompts/
    illustrator/
      01-inspect-document.md
      02-create-asset-variants.md
      03-export-assets.md
    after-effects/
      01-create-composition.md
      02-import-assets.md
      03-animate-loop.md
      04-export-video.md
  assets/
    source/
      README.md
    exported/
      .gitkeep
  ae/
    README.md
  web-preview/
    index.html
    styles.css
  scripts/
    check-env.sh
    export-video.sh
```

### 3.3 Git 管理ルール

- `README.md`、手順書、プロンプト、軽量サンプル素材は commit する。
- `node_modules/`、After Effects の重い cache、個人の MCP token、Adobe 認証情報は commit しない。
- 大きな動画成果物は必要に応じて Git LFS または release artifact に逃がす。
- `.mcp.json` を共有する場合は project scope のみ。個人 token や absolute path は環境変数で渡す。

---

## 4. Phase 0: 事前環境確認

### Goal

参加者が同じ作業を再現できる状態を作る。

### Checklist

- Adobe Creative Cloud にログイン済み。
- Illustrator（Beta）をインストール済み。
- After Effects をインストール済み。`ishu86/after-effects-mcp` を使う場合は After Effects 2024 以降を想定。
- Claude Code をインストール済み。
- Node.js をインストール済み。`ishu86/after-effects-mcp` は README 上で Node.js 18+ を要求。
- Git をインストール済み。
- macOS / Windows のどちらで実施するかを決める。

### 実施コマンド

```bash
node --version
npm --version
git --version
claude --version
claude mcp list
```

### 成功条件

- `claude mcp list` が実行できる。
- Adobe アプリを起動できる。
- 参加者の作業ディレクトリを決められている。

---

## 5. Phase 1: Git プロジェクトを作成する

### Goal

ワークショップ手順と成果物を管理するリポジトリを作る。

### 手順

```bash
mkdir -p ~/code/github/nichicom-sakurai/claude-adobe-mcp-workshop
cd ~/code/github/nichicom-sakurai/claude-adobe-mcp-workshop
git init
mkdir -p docs/setup docs/workshop docs/references prompts/illustrator prompts/after-effects assets/source assets/exported ae web-preview scripts
touch assets/exported/.gitkeep
```

### 初期ファイル

- `README.md`: ワークショップ概要、対象者、成果物。
- `AGENTS.md`: Claude Code に守らせる操作ルール。特に token 非保存、Adobe アプリの状態確認、書き出し先制限を明記。
- `docs/references/source-links.md`: 参照 URL 一覧。
- `scripts/check-env.sh`: 必須コマンドと Adobe アプリの存在確認。

### 成功条件

- `git status --short` で初期ファイルが確認できる。
- 1回目の commit ができる。

```bash
git add .
git commit -m "docs: Adobe MCP ワークショップの初期構成を追加"
```

---

## 6. Phase 2: Illustrator MCP を Claude Code に接続する

### Goal

Claude Code から Illustrator（Beta）のドキュメント状態を確認し、既存テンプレート素材を操作できるようにする。

### 手順

1. Illustrator（Beta）を起動する。
2. アプリケーションバーの `MCP とツール` を開く。
3. `Claude Code` の横にある `Claude Code コマンドをクリップボードにコピー` を実行する。
4. ターミナルでワークショップリポジトリに移動する。
5. コピーした `claude mcp add ... illustrator http://localhost:18412/v1/mcp` 形式のコマンドを実行する。
6. `claude` を起動し直す。
7. Claude Code 内で `/mcp` または `claude mcp list` により接続状態を確認する。

### 注意

- Adobe 公式サンプルの認証キーは使わない。必ず自分の Illustrator（Beta）からコピーする。
- token 入りコマンドを `README.md`、`AGENTS.md`、shell history 共有資料に貼らない。
- project scope で共有する場合でも、認証情報は環境変数化する。

### 接続確認プロンプト

```text
Illustrator の現在のドキュメント状態を確認してください。
アートボード数、レイヤー数、選択中オブジェクト、書き出し可能な形式を一覧にしてください。
変更はまだ加えないでください。
```

### 成功条件

- Claude Code が Illustrator の状態を取得できる。
- 変更前確認が表示される。
- 人間が Illustrator 画面で同じ状態を確認できる。

---

## 7. Phase 3: Illustrator 用テンプレート素材を準備する

### Goal

Claude Code が操作しやすいレイヤー構造を持つ素材を用意する。

### 素材テーマ

LP ヒーロー用に、次のいずれかを選ぶ。

- `スマホ中心`: 中央スマホ、吹き出し、人物、小物、背景。
- `業務自動化`: 画面、通知、担当者、書類、進捗。
- `地域/施設`: 地図、施設、予約、通知、移動導線。

### 推奨レイヤー

```text
hero-root
  bg-shapes
  bg-clouds
  phone
  phone-screen
  bubbles
  people
  icons
  foreground-small-objects
```

### Claude Code への指示方針

Illustrator MCP はゼロから自由に描くより、既存オブジェクトの整理・リカラー・複製・書き出しに寄せる。

```text
この Illustrator ドキュメントを LP ヒーローアニメーション用素材として整理してください。
目的は After Effects に読み込んで各要素を個別に動かせるようにすることです。

実施してください:
- レイヤー名を英数字の kebab-case に統一
- 同じ役割のオブジェクトをグループ化
- メインカラー、サブカラー、アクセントカラーを抽出
- 吹き出しと小物を After Effects で別々に動かせる単位に分ける
- 書き出し前に変更内容を一覧で確認

実施しないでください:
- 認証情報の保存
- 既存ファイルの上書き保存
- 不要な複雑化
```

### 成功条件

- レイヤー名が整理されている。
- After Effects で個別に動かす単位が明確。
- `assets/exported/` に SVG または PNG として書き出せる。

---

## 8. Phase 4: Illustrator から素材を書き出す

### Goal

After Effects に渡す素材を安定して生成する。

### 書き出し方針

- ベクターを保ちたいもの: `svg`
- そのまま見た目を固定したいもの: `png`
- After Effects 側で個別アニメーションしたいもの: パーツごとに分割

### 出力例

```text
assets/exported/
  bg-shapes.svg
  bg-clouds.svg
  phone.svg
  phone-screen.png
  bubble-main.svg
  bubble-small-01.svg
  person-left.svg
  person-right.svg
  icon-notification.svg
```

### 接続確認プロンプト

```text
現在の Illustrator ドキュメントから、After Effects 用の素材を書き出してください。
出力先はこの Git プロジェクト内の assets/exported です。
書き出す前に、ファイル名一覧と対象レイヤーの対応表を提示してください。
承認後に書き出してください。
```

### 成功条件

- `assets/exported/` に素材が存在する。
- ファイル名とレイヤー対応表が `docs/workshop/01-illustrator-assets.md` に残っている。
- Git に載せてよい軽量素材だけが status に出る。

---

## 9. Phase 5: After Effects MCP をセットアップする

### Goal

Claude Code から After Effects を操作できる状態にする。

### 第一候補: ishu86/after-effects-mcp

選定理由:

- README 上で 70+ tools を掲げ、コンポジション作成、レイヤー作成、キーフレーム、エクスプレッション、エフェクト、テンプレート系まで範囲が広い。
- CEP extension と Node.js MCP server を組み合わせ、ファイルベース IPC で After Effects DOM に命令する構造が明記されている。
- Claude Code skill も含まれている。

概略手順:

```bash
git clone https://github.com/ishu86/after-effects-mcp vendor/after-effects-mcp
cd vendor/after-effects-mcp
npm install
npm run build
./scripts/install-cep.sh
```

Claude Code への登録例:

```bash
claude mcp add --transport stdio ae-mcp -- node /absolute/path/to/vendor/after-effects-mcp/dist/index.js
```

After Effects 側:

1. After Effects を起動する。
2. `Window > Extensions > AE-MCP` を開く。
3. panel が listening 状態であることを確認する。

### 軽量候補: Dakkshin/after-effects-mcp

選定理由:

- TypeScript 実装で基本操作を試す用途に向く。
- 解説記事では After Effects 2022 以降、Node.js v14 以上の軽量候補として紹介されている。

概略手順:

```bash
git clone https://github.com/Dakkshin/after-effects-mcp vendor/dakkshin-after-effects-mcp
cd vendor/dakkshin-after-effects-mcp
npm install
npm run build
npm run install-bridge
npm start
```

### 成功条件

- `claude mcp list` に After Effects MCP が表示される。
- After Effects 側の extension / bridge panel が表示される。
- Claude Code から composition 作成などの最小操作ができる。

---

## 10. Phase 6: After Effects で構図を組む

### Goal

Illustrator から書き出した素材を読み込み、5秒ループ用 composition を作る。

### 基本仕様

- Composition: `lp-hero-loop`
- Size: `1000 x 1000`
- Duration: `5 seconds`
- Frame rate: `15` または `30`
- Background: transparent

### Claude Code プロンプト

```text
After Effects で LP ヒーロー用の composition を作成してください。

仕様:
- composition 名: lp-hero-loop
- サイズ: 1000x1000
- 長さ: 5秒
- fps: 15
- 背景: 透明
- assets/exported の素材を読み込み
- phone を中央に配置
- bubbles を phone の周辺に配置
- people と icons は奥行きが出るように前景/背景に分ける

まず composition とレイヤー一覧を作り、変更内容を報告してください。
```

### 成功条件

- composition が作成される。
- 全素材が欠落なく読み込まれる。
- レイヤー名が素材名と対応している。
- 人間が After Effects 画面で配置を確認できる。

---

## 11. Phase 7: 5秒ループのモーションを作る

### Goal

LP ヒーローで使える控えめなループアニメーションを作る。

### 動きの方針

- メインスマホ: ほぼ固定。微小な上下移動だけ。
- 吹き出し: 0.2から0.4秒ずらして scale / opacity。
- 雲・背景: 低速で横移動。
- 小物: 軽い浮遊、回転、wiggle。
- 人物: 強く動かさない。視線誘導程度。
- ループ端: 0秒と5秒の見た目を揃える。

### Claude Code プロンプト

```text
lp-hero-loop に 5秒で自然にループするモーションを付けてください。

要件:
- 0秒と5秒の状態を一致させる
- phone は中央で軽く上下するだけ
- bubble 系レイヤーは scale と opacity で順番に出入り
- bg-clouds はゆっくり横移動
- 小物は subtle な wiggle または rotation
- 過度な動きは禁止
- 変更後、主要レイヤーごとの keyframe / expression 一覧を報告
```

### 成功条件

- 0秒と5秒のループ境界が目立たない。
- 主要レイヤーに keyframe または expression が設定されている。
- 画面中央の主役がブレない。
- 人間が RAM preview で確認済み。

---

## 12. Phase 8: Web 用に書き出す

### Goal

Web 実装で使える複数形式を作る。

### 出力仕様

```text
dist/video/
  lp-hero-loop.webm
  lp-hero-loop.mov
  lp-hero-loop.mp4
```

### 推奨形式

- `webm`: Chrome / Firefox 向け。可能なら VP9 alpha。
- `mov`: Safari 向け。可能なら HEVC alpha。
- `mp4`: fallback。通常は alpha なし。

### HTML 例

```html
<video autoplay loop muted playsinline preload="auto" width="1000" height="1000">
  <source src="./dist/video/lp-hero-loop.mov" type='video/quicktime; codecs="hvc1"'>
  <source src="./dist/video/lp-hero-loop.webm" type="video/webm">
  <source src="./dist/video/lp-hero-loop.mp4" type="video/mp4">
</video>
```

### 検証コマンド

```bash
ffprobe -hide_banner -v error -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate:stream_tags=alpha_mode -of json dist/video/lp-hero-loop.webm
ffprobe -hide_banner -v error -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate -of json dist/video/lp-hero-loop.mp4
```

### 成功条件

- 動画が 5秒前後。
- `webm` が軽量で、ブラウザ上でループ再生できる。
- alpha が必要な形式では透明背景が確認できる。
- fallback の `mp4` でも破綻しない。

---

## 13. Phase 9: Web preview を作る

### Goal

成果物をブラウザで確認できる最小ページを作る。

### 実装内容

- `web-preview/index.html`
- `web-preview/styles.css`
- 動画の読み込み確認。
- 背景色を切り替えて透明背景を確認できる UI。
- `prefers-reduced-motion` では静止 poster または動画停止にする。

### 成功条件

- ローカルブラウザで動画が自動再生される。
- 1000x1000 の構図が崩れない。
- 背景色を変えても alpha の破綻が見えない。

---

## 14. Phase 10: ワークショップ進行台本

### 0:00-0:10 オープニング

- MCP の仕組みを簡単に説明。
- 今日の成果物を見せる。
- token を保存しないルールを共有。

### 0:10-0:25 環境確認

- `node --version`
- `claude --version`
- `claude mcp list`
- Illustrator（Beta）起動。
- After Effects 起動。

### 0:25-0:45 Illustrator MCP 接続

- Adobe 公式の `MCP とツール` から Claude Code コマンドをコピー。
- Claude Code に登録。
- ドキュメント状態確認プロンプトを実行。

### 0:45-1:20 Illustrator 素材整理

- テンプレートを開く。
- レイヤー整理。
- カラー抽出。
- パーツ書き出し。

### 1:20-1:35 休憩とトラブルシュート

- 接続できない人の確認。
- 書き出し先パスの確認。

### 1:35-2:00 After Effects MCP 接続

- bridge panel 起動。
- composition 作成の最小操作。
- 素材 import。

### 2:00-2:40 モーション付与

- 5秒 loop。
- keyframe / expression 確認。
- RAM preview。

### 2:40-3:00 書き出しと Web preview

- `webm` / `mov` / `mp4` 書き出し。
- `ffprobe` 確認。
- HTML preview。

### 3:00-3:15 振り返り

- 何を Claude Code に任せたか。
- どこを人間が判断したか。
- 次回改善点。

---

## 15. トラブルシュート

### Illustrator が Claude Code から見えない

- Illustrator（Beta）が起動しているか確認する。
- `MCP とツール` からコピーした最新のコマンドを使ったか確認する。
- 認証キーをサンプルから流用していないか確認する。
- Claude Code を再起動する。
- `claude mcp list` で登録状態を確認する。

### After Effects の bridge panel が出ない

- CEP extension のインストール先を確認する。
- After Effects を完全終了して再起動する。
- 対象 MCP の README にある debug mode / extension path を確認する。
- `~/Documents/ae-mcp-commands/` など、MCP が使う command directory を確認する。

### コマンドが timeout する

- After Effects 側の panel が開いているか確認する。
- composition / layer 名が存在するか確認する。
- Claude Code に現在状態を再取得させる。
- 大きすぎる処理を小さい単位に分ける。

### モーションが破綻する

- 0秒と5秒の keyframe を一致させる。
- expression を一度外して keyframe だけで確認する。
- レイヤーごとに solo 表示して問題箇所を切り分ける。

---

## 16. 実施前の未決事項

- 対象 OS を macOS に限定するか、Windows も含めるか。
- After Effects MCP は `ishu86` を第一候補で進めるか、軽量な `Dakkshin` を採用するか。
- Illustrator テンプレート素材を人間が事前作成するか、簡易素材から始めるか。
- 完成動画を Git に含めるか、別配布にするか。
- ワークショップ時間を 3時間にするか、半日構成にするか。

---

## 17. 次に実行するタスク

1. 新規 Git リポジトリ `claude-adobe-mcp-workshop` を作成する。
2. この計画書を `docs/workshop/00-plan.md` として移す。
3. `AGENTS.md` に token 非保存、Adobe アプリ確認、書き出し確認のルールを書く。
4. `scripts/check-env.sh` を作る。
5. Illustrator（Beta）の MCP 接続を実機で確認する。
6. After Effects MCP の第一候補を1つ選び、最小 composition 作成まで検証する。
7. 失敗ログと成功ログを `docs/workshop/04-troubleshooting.md` に反映する。

