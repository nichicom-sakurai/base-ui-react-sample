# Windows セットアップ

## 前提

- Adobe Creative Cloud にログイン済み
- Illustrator（Beta）をインストール済み
- After Effects をインストール済み
- Claude Code をインストール済み
- Node.js、npm、Git を利用可能

## 確認コマンド

Git Bash から実行する想定です。

```bash
bun run check:env
node --version
npm --version
git --version
claude --version
claude mcp list
```

## パスの注意

Git Bash では Windows drive letter path を `/c/Users/...` の形式で扱います。MCP 登録や書き出し先に absolute path を渡す場合は、実際に利用する shell の形式に合わせてください。

## 注意

- Illustrator からコピーした MCP 接続コマンドには認証キーが含まれる場合があります。資料や Git に保存しないでください。
- After Effects MCP の extension install path は候補リポジトリの README で確認してください。
