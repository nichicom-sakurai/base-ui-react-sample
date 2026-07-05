# Export and Web Preview

## Goal

Web 実装で確認できる動画形式を書き出し、静的 HTML で見た目を確認します。

## 出力仕様

```text
dist/video/
  lp-hero-loop.webm
  lp-hero-loop.mov
  lp-hero-loop.mp4
```

## 推奨形式

- `webm`: Chrome / Firefox 向け。可能なら VP9 alpha。
- `mov`: Safari 向け。可能なら HEVC alpha。
- `mp4`: fallback。通常は alpha なし。

## 検証コマンド

```bash
ffprobe -hide_banner -v error -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate:stream_tags=alpha_mode -of json dist/video/lp-hero-loop.webm
ffprobe -hide_banner -v error -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,codec_type,width,height,pix_fmt,avg_frame_rate -of json dist/video/lp-hero-loop.mp4
```

## Web preview

`bun run dev` を実行し、表示された画面の LP hero loop preview セクションで背景色(Light / Dark / Alpha)を切り替え、透明背景の破綻や 1000x1000 の構図崩れを確認します。

## 成功条件

- 動画が 5秒前後である。
- `webm` がブラウザ上で loop 再生できる。
- alpha が必要な形式では透明背景を確認できる。
- `mp4` fallback でも見た目が破綻しない。
