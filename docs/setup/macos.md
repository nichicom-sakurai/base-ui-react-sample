# macOS セットアップ

## 前提

- Adobe Creative Cloud にログイン済み
- Illustrator（Beta）をインストール済み
- After Effects をインストール済み
- Claude Code をインストール済み
- Node.js、npm、Git を利用可能

## 確認コマンド

```bash
bun run check:env
node --version
npm --version
git --version
claude --version
claude mcp list
```

## Adobe アプリ確認

`bun run check:env` は一般的な macOS の `/Applications` 配下を確認します。Creative Cloud のインストール先を変更している場合は、手動でアプリを起動して確認してください。

## 注意

- Illustrator からコピーした MCP 接続コマンドには認証キーが含まれる場合があります。履歴共有、資料、Git には残さないでください。
- After Effects MCP の CEP extension は、候補リポジトリの README に従ってインストールしてください。
