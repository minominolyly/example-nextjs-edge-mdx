# Edge Runtime 制約下で構築する、MDXブログ

このリポジトリは、Edge Runtime の制約を意識した MDX ブログのデモページです。Next.js 互換の `vinext` を使い、Cloudflare Workers 上での実行を想定した構成や、MDX を使った記事ページの作り方を確認できます。

完成イメージを試すためのサンプルであり、そのまま本番運用するための汎用ブログ製品ではありません。記事や設定にはデモ用の内容が含まれています。

## デモの内容

- お知らせ（NEWS）とブログ（BLOGS）の一覧・詳細ページ
- Velite による MDX コンテンツの読み込み、記事情報とサムネイルの生成
- Shiki によるコード表示、Mermaid 図の描画
- RSS / Atom / JSON フィードの生成
- Cloudflare Workers へのデプロイ設定

## 開発を始める

Node.js と npm を用意し、依存関係をインストールします。

```bash
npm ci
npm run dev
```

開発サーバーは <http://localhost:3001> で開きます。`npm run dev` は、MDX コンテンツとフィードを生成してから Vite の開発サーバーを起動します。

## ビルドとプレビュー

```bash
npm run build
npm run start:vinext
```

`npm run build` はコンテンツとフィードを生成してビルドします。`npm run start:vinext` は同じ生成処理を行ったあと、Vite の preview サーバーを起動します。

## 記事を追加する

記事は `contents/blogs/` または `contents/news/` 以下に、`<slug>/index.mdx` として追加します。各記事には `title`、`slug`、`dateCreated`、`datePublished`、`thumbnail`、`tags` を frontmatter に設定します。サムネイルなどの画像は記事ディレクトリ内に置き、相対パスで指定できます。

```mdx
---
slug: "my-first-post"
title: "記事のタイトル"
dateCreated: "2026-12-19T00:00:00Z"
datePublished: "2026-12-19T00:00:00Z"
thumbnail: "./images/thumbnail.webp"
tags: ["example"]
---

記事本文を Markdown / MDX で記述します。
```

記事の形式は既存の [ブログ記事サンプル](./contents/blogs/blog-example-1/index.mdx) と [お知らせサンプル](./contents/news/news-example-1/index.mdx) も参照してください。

## Cloudflare Workers へのデプロイ

Cloudflare の認証・設定を済ませてから、次のコマンドを実行します。

```bash
npm run deploy:vinext
```

プレビュー環境へのデプロイには `npm run deploy:vinext:preview` を使います。Worker とアセットの設定は [cloudflare.config.ts](./cloudflare.config.ts) にあります。
