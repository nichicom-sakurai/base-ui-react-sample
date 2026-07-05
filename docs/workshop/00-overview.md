# ワークショップ概要

## 到達点

LP ヒーローで使える 5秒ループの 2D モーショングラフィックを作ります。

- 中央にサービスを象徴するメインオブジェクトを置く。
- 周辺に人物、吹き出し、雲、背景要素を配置する。
- 吹き出し・小物・背景を控えめに動かす。
- Web 実装向けに透明背景付き動画と fallback 動画を書き出す。

## 採用構成

- Illustrator（Beta）: 公式 MCP 連携で既存素材を整理・書き出し。
- Claude Code: Illustrator MCP と After Effects MCP の操作役。
- After Effects: OSS MCP bridge で composition と keyframe を操作。
- Git: 手順、プロンプト、軽量素材仕様、検証ログを管理。

## ワークショップの流れ

1. 環境確認
2. Illustrator MCP 接続
3. Illustrator 素材整理
4. Illustrator から素材書き出し
5. After Effects MCP 接続
6. composition 作成
7. 5秒 loop motion 作成
8. Web 用動画書き出し
9. Web preview 確認

詳細な計画は `docs/workshop/00-plan.md` を参照してください。
