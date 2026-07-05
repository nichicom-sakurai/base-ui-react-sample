# After Effects animation

## Goal

Illustrator から書き出した素材を読み込み、5秒で自然に loop する composition を作ります。

## Composition 仕様

- Name: `lp-hero-loop`
- Size: `1000 x 1000`
- Duration: `5 seconds`
- Frame rate: `15` または `30`
- Background: transparent

## 配置方針

- `phone` は中央に配置する。
- `bubbles` は `phone` 周辺へ配置する。
- `people` と `icons` は前景・背景に分ける。
- レイヤー名は素材ファイル名と対応させる。

## Motion 方針

- メインスマホ: ほぼ固定し、微小な上下移動だけにする。
- 吹き出し: 0.2から0.4秒ずらして scale / opacity を付ける。
- 雲・背景: 低速で横移動させる。
- 小物: 軽い浮遊、rotation、または subtle な wiggle に留める。
- 0秒と5秒の状態を一致させる。

## Keyframe 記録

After Effects MCP 実行後、主要レイヤーごとの keyframe / expression 一覧をここへ追記します。

| Layer | Property | 0s | 5s | Notes |
| --- | --- | --- | --- | --- |
| `phone` | Position | same | same | 微小上下 loop |

## 成功条件

- 全素材が欠落なく読み込まれている。
- composition が `lp-hero-loop` として作成されている。
- ループ境界が目立たない。
- 人間が RAM preview で確認済み。
