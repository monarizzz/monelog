# CI

GitHub Actions のワークフローと、それぞれが動く条件・やること。定義は [.github/workflows/](../../.github/workflows/) にある。

## ワークフロー

| ワークフロー | やること | 動く条件 |
| --- | --- | --- |
| `PR-test`（`ci.yml`） | 下の 6 ジョブ | PR と、`dev`・`desgin-renewal`・`release` への push |
| `Assign author` | PR を作った人を担当者にする | PR を開いたとき（fork と bot の PR は除く） |
| `Claude (@claude メンション)` | `@claude` への応答 | Issue・PR の本文やコメントに `@claude` があるとき |
| `Claude Code Review` | PR のレビュー | 手動のみ（レビューは Codex に一本化しているため停止中） |

`issue_comment` と `issues` で動くワークフローは、`dev` にある定義が使われる。

## `PR-test` のジョブ

| ジョブ | コマンド |
| --- | --- |
| Type check | `npm run typecheck` |
| Format check | `npm run format:check` |
| Lint | `npm run lint` |
| Next build | `npm run build` |
| Storybook test | `npm run test:storybook` |
| Run Vitest | `npm test` |

- `Run Vitest` は `release` の必須チェックに指定されている。ジョブ名を変えるときは、リポジトリの ruleset も直す
- `Next build` は microCMS から記事を取るため、secret の `API_KEY` と `DEPLOYMENT_ENVIRONMENTS` を使う。fork からの PR には渡らないので動かさない
- `Storybook test` だけ `ubuntu-24.04` で動かす。`ubuntu-latest`（26.04）に Playwright 1.57 が対応していないため

## 共通の構成

- Node.js と依存の準備は [.github/actions/setup](../../.github/actions/setup/action.yml) にまとめ、各ジョブがそれを呼ぶ
- `node_modules` をキャッシュし、ヒットしたときは `npm ci` を飛ばす。キーは `.nvmrc` と `package-lock.json` のハッシュ
- install 専用の前段ジョブは置かず、ジョブ間に依存関係を作らない
- 同じ PR に続けて push したときは、古い実行を打ち切る

## 依存の更新

- Dependabot が GitHub Actions と npm の依存を毎週確認する（[.github/dependabot.yml](../../.github/dependabot.yml)）。minor / patch は 1 つの PR にまとめ、major は 1 つずつ PR にする
- 読まれるのは `dev` にある設定だけ
- Dependabot の PR には Actions の secret が渡らない。`Next build` を通すには、Dependabot 用の secret にも `API_KEY` と `DEPLOYMENT_ENVIRONMENTS` を登録する（2026-12-31 に登録済み）
