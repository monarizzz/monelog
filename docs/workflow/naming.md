# 命名規則

変数・関数・型・定数の名前の付け方。ファイル名とディレクトリ名は [component-structure.md](../architecture/component-structure.md) に従う。

## 大文字・小文字

| 対象 | 書き方 | 例 |
| --- | --- | --- |
| 型・コンポーネント | `PascalCase` | `ShelfItem`、`ContentsRow` |
| 変数・関数 | `camelCase` | `articles`、`toArticleShelf` |
| 数値・文字列など、変わらない値の定数 | `CONSTANT_CASE` | `SEARCH_RESULT_LIMIT`、`CHIP_CLASS_NAME` |

## 名前に入れないもの

- 型で分かること（例: `articlesArray` ではなく `articles`）
- 先頭・末尾の `_`

## 真偽値

- 変数・関数は `is` / `has` / `can` / `should` で始める（例: `hasDetailPage`）
- 見た目を切り替える props は形容詞だけでよい（例: `compact`、`active`）
- 真偽値でない名前に `is` などを使わない

## イベントハンドラ

- props の名前は `onX` にする（例: `onClick`）
- コンポーネントの中で定義する関数は `handleX` にする（例: `handleCopy`）
