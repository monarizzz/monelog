# blog_microCMS_pages

Next.js と microCMS を使用して構築した、技術的な学びやメモを記録するためのブログです。

## 特徴

- **フレームワーク**: [Next.js](https://nextjs.org/) (App Router)
- **ヘッドレス CMS**: [microCMS](https://microcms.io/)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/) v4 + `src/app/_styles/tokens.css` のデザイントークン
- **API クライアント**: [microCMS JS SDK](https://github.com/microcmsio/microcms-js-sdk)
- **UI カタログ**: [Storybook](https://storybook.js.org/)
- **テスト**: [Vitest](https://vitest.dev/)

## 環境構築と実行方法

1. **リポジトリをクローン**

   ```bash
   git clone https://github.com/monarizzz/blog_microCMS_pages.git
   cd blog_microCMS_pages
   ```

2. **依存関係をインストール**

   パッケージマネージャーは [pnpm](https://pnpm.io/ja/installation) を使います。バージョンは `package.json` の `packageManager` で固定しています。

   ```bash
   pnpm install
   ```

   コミット時に Prettier の整形を確認する git hook も、ここで有効になります。

3. **環境変数を設定**
   `.env.example` ファイルを参考に `.env.local` ファイルを作成し、microCMS の API キーなどを設定してください。

   ```
   MICROCMS_SERVICE_DOMAIN=your-service-domain
   MICROCMS_API_KEY=your-api-key

   # OGP 画像や canonical URL の解決に使うサイトの絶対 URL。
   # 未設定の場合は http://localhost:3000 にフォールバックするため、
   # 本番デプロイ先では必ず設定する
   NEXT_PUBLIC_SITE_URL=https://example.com
   ```

   `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY` は未設定のまま microCMS へアクセスすると
   エラーで停止します（`src/infra/microCMS/env.ts`）。

4. **開発サーバーを起動**
   ```bash
   pnpm run dev
   ```
   [http://localhost:3000](http://localhost:3000) にアクセスすると、ブログが表示されます。

## スクリプト

| コマンド                  | 内容                                                   |
| ------------------------- | ------------------------------------------------------ |
| `pnpm run dev`            | 開発サーバーを起動                                     |
| `pnpm run build`          | 本番ビルド                                             |
| `pnpm start`              | ビルド済みの成果物を起動                               |
| `pnpm run typecheck`      | TypeScript の型チェック (`tsc --noEmit`)               |
| `pnpm run lint`           | ESLint                                                 |
| `pnpm run format`         | Prettier で整形                                        |
| `pnpm run format:check`   | Prettier の差分チェック（整形はしない）                |
| `pnpm run test`           | Vitest（node 環境のテスト）                            |
| `pnpm run test:storybook` | Storybook のストーリーをテストとして実行               |
| `pnpm run storybook`      | Storybook を起動（http://localhost:6006）              |
| `pnpm run build-storybook` | Storybook を静的ビルド                                 |

コミット前は `pnpm run typecheck` / `pnpm run lint` / `pnpm run format:check` を通してください。

## ディレクトリ構成

このプロジェクトは、関心事を分離するディレクトリ構造を採用しています。

```
src
├── app/          # App Router のルーティング。_styles/ にグローバルCSS・デザイントークン
├── commons/      # プロジェクト全体で再利用する共通コンポーネント・ロジック
├── features/     # 特定のページ専用のコンポーネント・ロジック（レイアウトを含む）
└── infra/        # microCMS との連携、外部ライブラリの薄いラッパー
```

詳細なアーキテクチャや開発の指針については、[`docs/`](docs/README.md) を参照してください。
ディレクトリごとの配置基準は [`docs/architecture/directory-structure.md`](docs/architecture/directory-structure.md) にあります。
