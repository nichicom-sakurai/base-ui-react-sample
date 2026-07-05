# Illustrator MCP 接続

## Goal

Claude Code から Illustrator（Beta）の現在のドキュメント状態を確認し、既存テンプレート素材を安全に整理できる状態にします。

## 手順

1. Illustrator（Beta）を起動する。
2. アプリケーションバーの `MCP とツール` を開く。
3. `Claude Code` の横にある `Claude Code コマンドをクリップボードにコピー` を実行する。
4. このリポジトリのルートへ移動する。
5. コピーした `claude mcp add ... illustrator http://localhost:18412/v1/mcp` 形式のコマンドを実行する。
6. `claude` を起動し直す。
7. `/mcp` または `claude mcp list` で接続状態を確認する。

## 禁止事項

- Adobe 公式サンプルや他人の認証キーを使わない。
- token 入りコマンドを `README.md`、`AGENTS.md`、shell script、workshop docs に貼らない。
- 変更前確認なしに既存 Illustrator file を上書き保存しない。

## 接続確認プロンプト

`prompts/illustrator/01-inspect-document.md` を使います。最初の確認では変更を加えず、アートボード数、レイヤー数、選択中オブジェクト、書き出し可能形式だけを取得してください。
