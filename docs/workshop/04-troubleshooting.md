# Troubleshooting

## Illustrator が Claude Code から見えない

- Illustrator（Beta）が起動しているか確認する。
- `MCP とツール` からコピーした最新のコマンドを使ったか確認する。
- 認証キーをサンプルから流用していないか確認する。
- Claude Code を再起動する。
- `claude mcp list` で登録状態を確認する。

## After Effects の bridge panel が出ない

- CEP extension のインストール先を確認する。
- After Effects を完全終了して再起動する。
- 対象 MCP の README にある debug mode / extension path を確認する。
- MCP が使う command directory を確認する。

## コマンドが timeout する

- After Effects 側の panel が開いているか確認する。
- composition / layer 名が存在するか確認する。
- Claude Code に現在状態を再取得させる。
- 大きすぎる処理を小さい単位に分ける。

## Motion が破綻する

- 0秒と5秒の keyframe を一致させる。
- expression を一度外して keyframe だけで確認する。
- レイヤーごとに solo 表示して問題箇所を切り分ける。

## 検証ログ

実機検証で発生した失敗ログと解決策をここへ追記します。
