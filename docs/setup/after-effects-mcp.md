# After Effects MCP セットアップ

## Goal

Claude Code から After Effects の composition 作成、素材 import、keyframe 設定を試せる状態にします。

## 第一候補: ishu86/after-effects-mcp

```bash
mkdir -p vendor
git clone https://github.com/ishu86/after-effects-mcp vendor/after-effects-mcp
cd vendor/after-effects-mcp
npm install
npm run build
./scripts/install-cep.sh
```

Claude Code 登録例:

```bash
claude mcp add --transport stdio ae-mcp -- node /absolute/path/to/vendor/after-effects-mcp/dist/index.js
```

After Effects 側:

1. After Effects を起動する。
2. `Window > Extensions > AE-MCP` を開く。
3. panel が listening 状態であることを確認する。

## 軽量候補: Dakkshin/after-effects-mcp

```bash
mkdir -p vendor
git clone https://github.com/Dakkshin/after-effects-mcp vendor/dakkshin-after-effects-mcp
cd vendor/dakkshin-after-effects-mcp
npm install
npm run build
npm run install-bridge
npm start
```

## 成功条件

- `claude mcp list` に After Effects MCP が表示される。
- After Effects 側の extension または bridge panel が表示される。
- Claude Code から最小 composition を作成できる。

## 注意

`vendor/` は Git 管理対象外です。検証した revision を共有する必要がある場合は、commit hash と手順だけを docs に残してください。
