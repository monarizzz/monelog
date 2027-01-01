# ディレクトリ構造

プロジェクトのディレクトリ構造について説明します。

## プロジェクト全体構造

```text
blog_microcms_pages/
├── design/                  # デザインに関するファイル
├── docs/                    # プロジェクトドキュメント
├── public/                  # Next.jsの静的ファイル
├── src/                     # ソースコード（メインディレクトリ）
├── package.json             # パッケージ依存関係
├── README.md                # プロジェクト概要
└── tsconfig.json            # TypeScript設定
```

## 主要ディレクトリ詳細

### `/src` - ソースコードディレクトリ

アプリケーションのメインソースコードを格納するディレクトリです。

#### `/src/app` - Next.js ページ

Next.js のファイルベースルーティングに従ったページ定義です。

```text
app/
├── _styles/              # グローバルCSS・デザイントークン・フォント
│   ├── fonts.ts
│   ├── globals.css
│   └── tokens.css
├── (home)/               # ホームページ（ルートグループ。URL は /）
│   ├── layout.tsx
│   └── page.tsx
├── article/              # 記事ページ
├── tags/                 # タグごとの記事ページ
├── service/              # サービスページ
├── profile/              # プロフィールページ
├── search/               # 検索ページ
├── error.tsx             # エラーページ
├── global-error.tsx      # ルートの layout.tsx ごと落ちたときのエラーページ
├── layout.tsx
├── not-found.tsx         # 404エラーページ
├── opengraph-image.tsx   # 既定の OGP 画像
├── robots.ts             # robots.txt
└── sitemap.ts            # sitemap.xml
```

`(home)` のように括弧で囲んだディレクトリはルートグループで、URL には含まれない。
ホームは `app/page.tsx` ではなく `app/(home)/page.tsx` にある。

#### `/src/commons`、`/src/features` - 共通ディレクトリ構造

**`/src/commons`、`/src/features`は同じディレクトリ構造を持ちます。**
違いは「利用目的と範囲」であり、内部構造は統一されています。

##### 共通のディレクトリ構造

どちらのディレクトリも以下の統一された構造を持ちます：

```text
commons/ または features/
├── [機能名]/
│   ├── components/      # React コンポーネント（[詳細なコンポーネント構造ルール](./component-structure.md)）
│   ├── hooks/           # カスタムフック
│   ├── types/           # TypeScript 型定義
│   ├── utils/           # ユーティリティ関数
│   └── constants/       # 定数定義
```

##### `/src/commons` - 共通ロジック・コンポーネント

**プロジェクト全体で再利用されるビジネスロジック・ドメインロジック**を格納します。

**配置基準:**

- 複数のページで使用されるコンポーネント、hooks、ユーティリティ
- ドメイン横断的な共通処理
- プロジェクト全体で再利用可能なビジネスロジック

**具体例:**

```text
commons/
├── button/               # ボタン関連
├── constants/            # サイト共通の定数（サイト名など）
├── contents/             # 記事一覧などのコンテンツ表示
├── contentsDetail/       # コンテンツ詳細表示
├── date/                 # 日付処理
├── metadata/             # ページの metadata の組み立て
├── navigation/           # ナビゲーション
├── other/                # 上記に分類されない共通要素
├── profile/              # プロフィール関連
└── service/              # サービス関連
```

##### `/src/features` - 特定ページ専用ファイル

**特定のページでのみ使用するファイル**を格納します。機能別のモジュールではなく、**ページ固有の実装**を配置します。

**配置基準:**

- 特定の URL パス（ページ）でのみ使用されるコンポーネント、hooks、ユーティリティ
- そのページから離れると不要になるロジック
- ページ特有のビジネスロジックや状態管理

**具体例:**

```text
features/
├── article/                    # /article 一覧ページ専用
│   └── components/
│       └── articlePage/        # 記事一覧ページのメインコンポーネント
│                               # ※ 命名例外。本来は ArticlePage/ArticlePage.tsx
├── home/                       # / (ホーム) ページ専用
│   └── components/
│       └── HomePageMain/
├── layout/                     # 全ページ共通のレイアウト（配置基準の例外。下記参照）
│   ├── components/
│   │   ├── Header/
│   │   ├── GlobalNav/
│   │   ├── Footer/
│   │   └── LayoutMain/
│   └── constants/
├── profile/                    # /profile ページ専用
│   └── components/
│       └── ProfilePageMain/
├── search/                     # /search ページ専用
│   ├── components/
│   │   ├── SearchInput/
│   │   └── SearchPageMain/
│   └── constants/
├── service/                    # /service ページ専用
│   └── components/
│       ├── ServicePageMain/
│       └── ServiceDetailMain/
├── shelf/                      # ホームの本棚
│   └── components/
│       ├── ShelfBook/
│       └── ShelfRow/
└── tags/                       # /tags ページ専用
    └── components/
        └── TagsPageMain/
```

**例外:**

- `layout/` は全ページ共通のレイアウト（`Header` / `GlobalNav` / `Footer` / `LayoutMain`）で、上記の配置基準には当てはまらない。
  ページ横断だが再利用可能なドメインロジックでもないため、`commons/` ではなく `features/` に置いている
- `article/components/articlePage/` は先頭小文字で、[component-structure.md](./component-structure.md) の PascalCase ルールに反する既知の例外。
  新規実装ではこの例に倣わず `ArticlePage/ArticlePage.tsx` とすること

#### `/src/infra` - インフラストラクチャ層

外部サービスとの連携やデータアクセス層を管理します。

```text
infra/
└── microCMS/
    ├── api/                      # データアクセス関数
    ├── schema/                   # エンティティ定義
    ├── client.ts                 # クライアントの取得（getClient）
    ├── env.ts                    # 環境変数の読み出し
    ├── isNotFoundError.ts        # 404 エラーの判定
    └── richTextToPlainText.ts    # リッチエディタの HTML を平文に変換
```

`client.ts` は `process.env` を直接読まず、`env.ts` を経由する。未設定のときに、変数名と設定場所を示すエラーで止めるため。

#### `/src/libs` - 外部ライブラリのラッパー

**特定の外部ライブラリに依存する薄いラッパー**を置きます。
アプリ側がライブラリの API を直接触らずに済み、差し替え時の影響範囲を `libs/` に閉じられるためです。

```text
libs/
└── Tailwind/
    └── cn.ts             # clsx + tailwind-merge のラッパー
```

ライブラリに依存しない純粋なユーティリティは `commons/` 配下の `utils/` に置く。

### その他の主要ディレクトリ

#### `/docs` - ドキュメント

プロジェクト関連のドキュメントを格納します。

```text
docs/
├── README.md                     # ドキュメント全体の入口
└── architecture/                 # アーキテクチャドキュメント
    ├── directory-structure.md    # ディレクトリ構造（このドキュメント）
    ├── component-structure.md    # コンポーネント構造ルール
    └── data-model.md             # データモデル
```

#### `/public` - 静的ファイル

Next.js の静的ファイル配信用ディレクトリです。

```text
public/
├── favicon.ico           # ファビコン
└── *.svg                 # アイコン類（arrow / callout / home / update など）
```
