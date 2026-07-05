# AGENTS.md

Codex と Claude Code 向けのプロジェクト固有の運用ガイド。

## 対象範囲

このリポジトリには、Claude Code x Illustrator x After Effects MCP ワークフロー向けのワークショップ手順、プロンプト、チェック、軽量なプレビュー素材が含まれる。

## 安全に関するルール

- Illustrator MCP の認証キー、Claude MCP の token、Adobe の認証情報、秘密鍵、マシン固有の absolute path を追跡対象ファイルに保存しない。
- token を含む `claude mcp add ...` コマンドをコピーしたものを `README.md`、`AGENTS.md`、workshop docs、shell script、prompt file に貼り付けない。
- プロジェクトスコープの MCP 設定が必要な場合は `.template` ファイルのみを commit し、各自でローカルの `.mcp.json` を作成してもらう。
- Adobe アプリケーションの状態は外部の可変状態として扱う。Illustrator document や After Effects project を変更する前に、現在の状態を確認・報告し、ファイルを書き込む変更や開いている document を変更する変更については、人間による明示的な承認を待つ。
- 生成した Illustrator の書き出しファイルは、ユーザーが明示的に別のパスを承認しない限り `assets/exported/` 配下にのみ書き込む。
- 書き出した動画は、ユーザーが明示的に別のパスを承認しない限り `dist/video/` 配下にのみ書き込む。
- 大きなバイナリはデフォルトで Git から除外する: `.aep`、`.aepx`、`.mov`、`.mp4`、`.webm`、キャッシュ、vendor の checkout、生成された render フォルダ。
- `ae/`(After Effects 作業メモ)と `assets/`(Illustrator 素材)は、実際にその作業を開始するタイミングで作成するディレクトリである。現状のリポジトリには事前 scaffold せず、必要になった時点でディレクトリと README を作成する。

## ドキュメント

- このファイルを含む AI 向けの指示は日本語で書く。
- 人間向けの workshop docs も日本語で書く。
- 外部ドキュメントをコピーするのではなく、`docs/references/source-links.md` の一次情報源へのリンクを優先する。
- `docs/workshop/00-plan.md` はオリジナルの実行計画のスナップショットとして保持する。日常的な進捗更新でスナップショット自体を編集せず、個別の workshop docs に運用上の更新を追加する。

## 実装

- このプロジェクトは `bun-ts-template` をベースにしている。プロジェクト固有の必要性が明示されない限り、Bun、TypeScript、Biome、cspell、lefthook、mise の規約をコピー元のテンプレートに揃える。
- 繰り返し行うチェックは package script または `scripts/` 配下のスクリプトとして追加する。workshop の一部になるものに対して、その場限りの手順を避ける。
- shell script は `set -euo pipefail` を使用し、変数を quote し、secrets を出力しない。
- `src/index.tsx` はブラウザ向けの Base UI サンプル画面のエントリで、Vite(`bun run dev` / `bun run build` / `bun run preview`)がビルドを担当する。UI を構築・拡張する際は、デザインの方向性に `frontend-design` skill を、コンポーネント実装に `shadcn` skill(`.claude/skills/shadcn/`)を使い、プリミティブライブラリは Radix UI ではなく Base UI(`components.json` の `base: "base"`)を対象とする。詳細は `.claude/rules/ui-components.md` を参照。
- 動画プレビュー(LP hero loop preview)は `src/components/video-preview.tsx` として `src/` 側に統合済み。独立した静的 HTML(旧 `web-preview/`)は廃止した。

## 検証

- リポジトリのセットアップが完了したと主張する前に、`bun install`、`bun run check`、`bunx tsc --noEmit`、`bun run build`(Vite ビルド)、および関連する workshop script のチェックを実行する。
- `src/` の UI を変更した場合は、`bun run dev` で dev サーバーを起動し、ブラウザで実際に画面を確認してから完了と報告する。
- Adobe アプリや MCP endpoint が現在の環境で利用できない場合は、統合を検証済みと主張するのではなく、環境上の制約として報告する。
