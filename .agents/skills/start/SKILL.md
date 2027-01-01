---
name: start
description: 最新の宛先ブランチから作業ブランチを worktree に切る。作業を始めるとき、Issue に取りかかるときに使う。使い方 /start <Issue 番号 または 種別/内容>
---

# /start

ルールは [AGENTS.md](../../../AGENTS.md) の「ブランチ」「worktree」節に従う。ここには手順だけを書く。

## 手順

1. 対応する Issue を確認する
   - 番号があれば `gh issue view <番号>` で読む。無ければ [Issue を探す](../../../docs/workflow/pull-request.md#issue-を探す) の手順で探す
   - 見つからず、単発の修正でもなければ、先に `/issue` の手順で Issue を作る
   - 「決めること」に決まっていない項目があれば、作業の前にユーザーに確認する
2. 起点のブランチ（`<base>`）を決める
   - デザインリニューアルの作業は `desgin-renewal`。公開中のサイトの修正など、それ以外に見えるときはユーザーに確認する
3. ブランチ名を決める
   - `<種別>/<Issue 番号>-<内容>`。種別は [git-commit-principles.md](../../../docs/workflow/git-commit-principles.md#種別) の表から選ぶ
4. `git fetch --prune` し、本体のルートで `git worktree add .claude/worktrees/<内容> -b <ブランチ名> origin/<base>` を実行する
   - 並行するセッションの変更が混ざらないよう、本体のブランチは切り替えない
5. worktree の中で `pnpm install` を実行する
6. ブランチ名と worktree の場所を返す。以降の作業はその worktree で行う
