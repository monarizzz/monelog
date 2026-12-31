# PR・Issue の書き方

本文は [.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md) と [.github/ISSUE_TEMPLATE/](../../.github/ISSUE_TEMPLATE/) の節をすべて埋める。

PR は基本的に Issue に対応させる。単発の修正と Dependabot の PR は除く。

## 件名

- `<種別> <内容>` の形式で、72 文字以内（例: `fix 記事一覧の日付を日本時間で表示する`）
- 種別は [コミットと同じ](git-commit-principles.md#種別)。Issue の件名も同じ形式にする

## 本文

- 箇条書きで、1 項目に 1 つの変更
- フォーマット修正・lockfile などの機械的な変更は 1 項目にまとめる
- 差分に無い変更・影響・確認内容を書かない

## Issue を探す

作業を始める前に、対応する Issue があるかを確認する。`gh issue list` は open のみ・30 件までしか出さないため、閉じた Issue まで含めて探す。

```bash
gh issue list --state all --limit 200 --search 'フッター 年'
```

## Issue のラベル

種別に合うラベルを付ける（[対応表](git-commit-principles.md#種別)）。内容に合えば次のラベルも付ける。`AI・開発フロー` を付けるときは、`保守` を付けない。

| ラベル | 付ける Issue |
| --- | --- |
| `AI・開発フロー` | `docs/workflow/`・AGENTS.md・Skill・hook・Issue/PR テンプレートの変更 |
| `デザイン` | デザインファイル（`.pen`）の変更 |
| `調査・設計` | 実装の前に調べる・決める |
| `依存更新` | 依存パッケージ・Node の更新（Dependabot が付ける） |

## 関連 Issue

PR 本文の「関連 Issue」節に書く。

- その PR で閉じる Issue: `Close #123`
- 関連するだけの Issue: `Refs #123`
- 対応する Issue が無い: 「なし」

`Close` で自動的に閉じるのは、宛先がデフォルトブランチ（`dev`）の PR だけ。`desgin-renewal` 宛ての PR では、マージ後に手で閉じる。`dev` 宛てでは `gh issue close` を重ねて実行しない。

```bash
gh issue close 123 --comment 'PR #124 で対応（desgin-renewal へマージ）'
```

## スクリーンショット

UI に変更がある PR では、本文の「スクリーンショット / デザイン」節に必ず画像を入れる。コメントに貼るだけで終わらせない。

- 変更前後が分かるように並べる
- 画面全体を貼るときは、変更箇所を枠線などで囲む
- UI の変更が無ければ「UI 変更なし」と書く

`gh` は本文へ画像を直接添付できないため、コメントを経由する。

1. `gh pr comment <PR> --attach '<画像>#<代替テキスト>'` で画像をアップロードする
2. 返ってきた画像 URL を本文の節に入れ、`gh pr edit <PR> --body-file <本文ファイル>` で更新する
3. `gh api -X DELETE repos/{owner}/{repo}/issues/comments/<コメントID>` で 1 のコメントを削除する。削除しても本文の画像は表示され続ける

- 1 の時点で Watch しているメンバーに通知が 1 通届く。避ける方法は無いので許容する
- `--attach` が無い古い `gh`（2.96.0 など）では、ブラウザで PR 本文の編集画面に画像をドラッグ&ドロップする
