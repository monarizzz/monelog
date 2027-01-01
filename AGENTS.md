# AGENTS.md

このリポジトリで作業するコーディングエージェント共通の指示。`CLAUDE.md` は本ファイルを読み込むだけで、内容を持たない。
設計と進め方の詳細は [docs/](docs/README.md) にある。

## 基本ルール

- 必ず日本語で応答すること
- Auto で実装する場合は、コミットまで行う。push はユーザーが明示的に示した場合のみ
- force push は行わない。ユーザーが明示的に指示した例外的な場合のみとする
- 名前は [docs/workflow/naming.md](docs/workflow/naming.md) に従って付ける

## プロジェクトの前提

- Next.js (App Router) + TypeScript + Tailwind CSS の構成
- スタイルは `src/app/_styles/tokens.css` / `src/app/_styles/globals.css` のデザイントークンを使う
- ファイルの置き場所は [directory-structure.md](docs/architecture/directory-structure.md)、コンポーネントの作り方は [component-structure.md](docs/architecture/component-structure.md) に従う
- `.pen` は暗号化されていて Read / Grep では読めない。Pencil の MCP で読む。`design/v3/ui.pen` からの実装には Skill `design-impl` を使う

## ブランチ

- 作業は `dev` から切り、PR も `dev` 宛てに作る。デザインリニューアルもここで進める
- 公開中のサイトは `release` から出る。リニューアルを公開するまで、`dev` を `release` にマージしない
- 公開中のサイトの修正は、表示が壊れる不具合と脆弱性だけにする。`release` から切り、PR も `release` 宛てに作る
  - `release` の修正は `dev` にマージしない。新しい画面にも必要なら、`dev` 宛ての PR を別に作る
- ブランチ名は `<種別>/<Issue 番号>-<内容>`（例: `fix/389-contents-row-jst-date`）。種別は [コミットと同じ](docs/workflow/git-commit-principles.md#種別)

## 何をどこに書くか

| 書く場所 | 書くこと |
| --- | --- |
| コード | How — どう動くか |
| テストコード | What — 何を保証するか |
| コミットログ | Why — なぜ変えたか |
| コードコメント | Why not — なぜ他のやり方を採らなかったか。自明な How は書かない |

## テスト

- ロジックのテストは、対象のファイルの隣に `*.test.ts` を置く（Vitest）
- 見た目と操作のテストは `*.stories.tsx` に書く（Storybook）

## コミット・PR

- コミットする前に [docs/workflow/git-commit-principles.md](docs/workflow/git-commit-principles.md) を読む。1 コミット = 1 コンポーネント / 1 論点
- コミットする前に `pnpm run typecheck`・`pnpm run lint`・`pnpm run format:check`・`pnpm test` を通す
- PR・Issue を作る前に [docs/workflow/pull-request.md](docs/workflow/pull-request.md) を読む
- PR でレビューを受けて修正したら、コメントで `@codex` をメンションする

## worktree

- 作業用に worktree を作った場合、その作業が終わった時点で `git worktree remove` で必ず削除する。`.claude/worktrees/` に自動で作られたものも同じ
- 削除する前に、未コミットの変更が無いことを `git status` で確認する。ブランチは残す

## レビュー

- コメント・タイトル・要約はすべて日本語で書く。コード片・識別子・ファイルパス・エラーメッセージの引用は原文のままでよい
- 次の観点で見る
  - バグや不具合につながる実装
  - パフォーマンス上の問題
  - セキュリティ上の懸念
  - テストの不足
