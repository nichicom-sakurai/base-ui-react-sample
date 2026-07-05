# After Effects video export prompt

```text
lp-hero-loop を Web 用に書き出してください。

出力先:
- dist/video/lp-hero-loop.webm
- dist/video/lp-hero-loop.mov
- dist/video/lp-hero-loop.mp4

要件:
- webm は可能なら VP9 alpha
- mov は可能なら HEVC alpha
- mp4 は fallback として alpha なしでよい
- 書き出し前に render settings と output module を提示
- 既存ファイルを上書きする場合は承認を待つ

完了後、ffprobe で duration、codec、size、pix_fmt、alpha_mode を確認するコマンドを提示してください。
```
