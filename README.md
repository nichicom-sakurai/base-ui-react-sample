# Claude Adobe MCP Workshop

Claude Code から Illustrator（Beta）と After Effects を操作し、LP ヒーロー向けの 2D イラスト素材を 5秒ループのモーショングラフィックへ変換するためのワークショップ用リポジトリです。

## 対象者

- Adobe Creative Cloud、Illustrator、After Effects の基本操作ができる人
- Claude Code の MCP 連携を実機で試したい人
- Web のヒーロー動画素材を安全に生成・書き出ししたい人

## 成果物

- Illustrator から書き出した `svg` / `png` 素材
- After Effects の composition と作業メモ
- `webm` / `mov` / `mp4` 書き出し結果
- Web preview
- 再現用プロンプト集

## セットアップ

```sh
mise run bootstrap
bun run check:env
```

`bun run check:env` は Node.js、npm、Git、Claude Code、Adobe アプリの存在を確認します。MCP token や個人の absolute path は保存しません。

## 進め方

1. `docs/workshop/00-plan.md` で全体計画を確認する。
2. `docs/setup/` の手順で macOS / Windows と MCP 接続を確認する。
3. `prompts/illustrator/` のプロンプトで Illustrator 素材を整理・書き出しする。
4. `prompts/after-effects/` のプロンプトで After Effects の composition と loop motion を作る。
5. `bun run dev` で起動した画面(LP hero loop preview)で動画の表示を確認する。

## 重要なルール

- Illustrator の認証キー、Claude MCP の token、個人の absolute path は commit しない。
- `.mcp.json` を使う場合は local file として扱い、共有する場合は `.template` のみ commit する。
- 大きな動画や After Effects project file は Git ではなく release artifact などで管理する。
- Adobe アプリへの変更前と書き出し前は、人間が画面で対象を確認する。
