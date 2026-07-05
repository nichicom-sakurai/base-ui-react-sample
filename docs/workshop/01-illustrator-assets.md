# Illustrator 素材整理

## Goal

After Effects で個別に動かせる単位へ Illustrator 素材を整理し、安定したファイル名で `assets/exported/` に書き出します。

`assets/` は必要になった時点で作成するディレクトリのため、現時点ではリポジトリに存在しません。このステップを実行する際に作成してください。

## 推奨レイヤー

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

## 素材テーマ候補

- `スマホ中心`: 中央スマホ、吹き出し、人物、小物、背景
- `業務自動化`: 画面、通知、担当者、書類、進捗
- `地域/施設`: 地図、施設、予約、通知、移動導線

## 書き出し方針

- ベクターを保ちたいもの: `svg`
- 見た目を固定したいもの: `png`
- After Effects 側で別々に動かすもの: パーツごとに分割

## レイヤー対応表

書き出し前に Claude Code から提示された対応表をここへ追記します。

| Export file | Source layer | Format | Notes |
| --- | --- | --- | --- |
| `bg-shapes.svg` | `bg-shapes` | `svg` | 背景図形 |
| `bg-clouds.svg` | `bg-clouds` | `svg` | 低速横移動 |
| `phone.svg` | `phone` | `svg` | 中央固定 |
| `phone-screen.png` | `phone-screen` | `png` | 画面見た目固定 |

## 成功条件

- レイヤー名が英数字の kebab-case に整理されている。
- After Effects で個別に動かす単位が明確になっている。
- `assets/exported/` に必要な `svg` または `png` が存在する。
- Git に載せてよい軽量素材だけが `git status --short` に出る。
