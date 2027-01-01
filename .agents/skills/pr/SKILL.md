---
name: pr
description: 現在のブランチから desgin-renewal 宛て（公開中のサイトの修正なら dev 宛て）の PR を、docs/workflow/pull-request.md とテンプレートに沿って作成・更新する。「PR 作って」と頼まれたときや、Issue の解決で PR を作るときに使う
---

# /pr

ルールは [docs/workflow/pull-request.md](../../../docs/workflow/pull-request.md) に従う。ここには手順だけを書く。

## 手順

1. docs/workflow/pull-request.md と `.github/PULL_REQUEST_TEMPLATE.md` を読む
2. 宛先（`<base>`）を決める。ブランチを切った起点と同じにする
3. 差分とコミット履歴を確認する
   - `git fetch` のうえ `git log --oneline origin/<base>..HEAD` と `git diff origin/<base>...HEAD`
4. `pnpm run typecheck`・`pnpm run lint`・`pnpm run format:check`・`pnpm test` を通す
5. 未 push のコミットがあれば `git push -u origin HEAD`
   - この Skill を呼ばれたこと、または「PR 作って」と頼まれたことを、push の指示とみなす。force push はしない
6. 関連 Issue を特定する
   - ブランチ名・コミット本文・会話から探し、`gh issue view <番号>` で内容を確認する
   - 無く、単発の修正でもなければ、先に `/issue` の手順で Issue を作る
7. テンプレートの全節を埋めた本文を作る
   - 見出しはすべて残し、HTML コメントは消す
   - 差分・コミット・Issue から判断できない節は推測で埋めず、作成前にユーザーに確認する
   - UI に変更があれば、[スクリーンショット](../../../docs/workflow/pull-request.md#スクリーンショット) の手順で本文に画像を入れる
8. `gh pr create --base <base> --title "<件名>" --body-file <本文ファイル>` で作成する
9. 作成した PR の URL を返す。マージはしない

## 既存の PR を更新するとき

1. `gh pr view <番号>` と `gh pr diff <番号>` で今の本文と差分を確認する
2. 変更のあった節だけ書き直し、それ以外の節はそのまま残す
3. `gh pr edit <番号> --title "<件名>" --body-file <本文ファイル>` で更新し、URL を返す
