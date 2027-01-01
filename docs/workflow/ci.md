# CI

GitHub Actions のワークフローと、それぞれが動く条件・やること。定義は [.github/workflows/](../../.github/workflows/) にある。

## ワークフロー

| ワークフロー | やること | 動く条件 |
| --- | --- | --- |
| `PR-test`（`ci.yml`） | 下の 6 ジョブ | PR と、`dev`・`release` への push |
| `Assign author` | PR を作った人を担当者にする | PR を開いたとき（fork と bot の PR は除く） |
| `Claude (@claude メンション)` | `@claude` への応答 | Issue・PR の本文やコメントに `@claude` があるとき |
| `Claude Code Review` | PR のレビュー | 手動のみ（レビューは Codex に一本化しているため停止中） |

`issue_comment` と `issues` で動くワークフローは、`dev` にある定義が使われる。

## `PR-test` のジョブ

| ジョブ | コマンド |
| --- | --- |
| Type check | `pnpm run typecheck` |
| Format check | `pnpm run format:check` |
| Lint | `pnpm run lint` |
| Next build | `pnpm run build` |
| Storybook test | `pnpm run test:storybook` |
| Run Vitest | `pnpm test` |

- `Run Vitest` は `release` の必須チェックに指定されている。ジョブ名を変えるときは、リポジトリの ruleset も直す
- `Next build` は microCMS から記事を取るため、secret の `API_KEY` と `DEPLOYMENT_ENVIRONMENTS` を使う。fork からの PR には渡らないので動かさない

## 共通の構成

- Node.js と依存の準備は [.github/actions/setup](../../.github/actions/setup/action.yml) にまとめ、各ジョブがそれを呼ぶ
- pnpm の版は `package.json` の `packageManager`、Node.js の版は `.nvmrc` で決まる
- キャッシュするのは pnpm のストア。キーは `pnpm-lock.yaml` のハッシュ
- install 専用の前段ジョブは置かず、ジョブ間に依存関係を作らない
- 同じ PR に続けて push したときは、古い実行を打ち切る

## 依存の更新

- Dependabot が GitHub Actions と npm の依存を毎週確認する（[.github/dependabot.yml](../../.github/dependabot.yml)）。minor / patch は 1 つの PR にまとめ、major は 1 つずつ PR にする。Storybook と Vitest は版を揃える必要があるため、major もまとめる
- 読まれるのは `dev` にある設定だけで、更新の PR も `dev` 宛てに作られる。公開中のサイト（`release`）の脆弱性は、`release` 宛ての PR で個別に直す
- Dependabot の PR には Actions の secret が渡らない。`Next build` を通すには、Dependabot 用の secret にも `API_KEY` と `DEPLOYMENT_ENVIRONMENTS` を登録する（2026-12-31 に登録済み）
