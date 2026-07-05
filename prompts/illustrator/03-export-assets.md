# Illustrator asset export prompt

```text
現在の Illustrator ドキュメントから、After Effects 用の素材を書き出してください。
出力先はこの Git プロジェクト内の assets/exported です。

要件:
- 書き出す前に、ファイル名一覧と対象レイヤーの対応表を提示してください。
- 承認後に書き出してください。
- ベクターを保ちたいものは svg にしてください。
- 見た目を固定したいものは png にしてください。
- After Effects 側で個別アニメーションしたいものはパーツごとに分割してください。
- 既存ファイルを上書きする場合は、上書き対象を明示して承認を待ってください。

完了後:
- 書き出したファイル一覧を報告してください。
- docs/workshop/01-illustrator-assets.md にレイヤー対応表として追記する内容を提示してください。
```
