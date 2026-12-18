import { defineCollection, defineConfig, s, type ZodMeta } from "velite";

/**
 * 改行を取り除く
 * @param text
 * @returns
 */
export function stripLineBreak(text?: string): string {
  if (!text) {
    return "";
  }
  return text.replace(/\r\n/g, "").replace(/\r/g, "").replace(/\n/g, "");
}

/**
 * マークダウン構文を取り除く
 * @param markdown
 * @returns
 */
export function stripMarkdown(markdown?: string): string {
  if (!markdown) {
    return "";
  }
  return [
    // Frontmatter (--- title: ... ---) の除去
    (s: string) => s.replace(/^---[\s\S]+?---\n*/, ""),
    // 行頭記号 (見出し)
    (s: string) => s.replace(/^#+\s+/gm, ""),
    // 行頭記号 (引用)
    (s: string) => s.replace(/^\s*>\s+/gm, ""),
    // GFM: タスクリスト ( - [ ] or - [x] )
    (s: string) => s.replace(/^\s*[-*+]\s+\[[ xX]\]\s+/gm, ""),
    // GFM: テーブルの装飾行と枠線
    (s: string) =>
      s.replace(/^\|?([\s\S]*?)\|?$/gm, (match) =>
        match.includes("---") ? "" : match.replace(/\|/g, " "),
      ),
    // 行頭記号 (リスト)
    (s: string) => s.replace(/^\s*[-*+]\s+/gm, ""),
    // 行頭記号 (水平線)
    (s: string) => s.replace(/^\s*([-*_])\s*\1\s*\1\s*$/gm, ""),
    // コードブロック (```...```) の除去
    (s: string) => s.replace(/```[\s\S]*?```/g, ""),
    // 画像 (![alt](url))
    (s: string) =>
      s.replace(
        /!\[(.*?)\]\((.*?)\)/g,
        (_, alt, url) =>
          `<img className="u-photo" alt="${alt}" src="${url}" />`,
      ),
    // リンク ([text](url))
    (s: string) =>
      s.replace(
        /\[(.*?)\]\((.*?)\)/g,
        (_, text, url) =>
          `<a className="" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`,
      ),
    // リンク・画像 ([text](url) / ![alt](url))
    (s: string) => s.replace(/!?\[([^\]]+)\]\([^)]+\)/g, "" /* "$1: $2" */),
    // 自動リンク (<https://...>)
    (s: string) => s.replace(/<(https?:\/\/[^>]+)>/g, "$1"),
    // 打ち消し線 (~~text~~)
    (s: string) => s.replace(/~~([^~]+)~~/g, "$1"),
    // 太字・斜体
    (s: string) => s.replace(/([\*_]{1,3})(\S[\s\S]*?\S)\1/g, "$2"),
    // HTML/MDXタグ
    (s: string) => s.replace(/<[^>]*>/g, ""),
    // {"テキスト"}をテキストに変換
    (s: string) => s.replace(/\{"(.+)"\}/g, "$1"),
    // インラインコード (`code`)
    (s: string) => s.replace(/`([^`]+)`/g, "$1"),
    // 行ごとに空白とタブを集約してトリムしたあとに改行で結合
    (s: string) =>
      s
        .split(/\r?\n/)
        .map((line) => line.replace(/[^\S\r\n]+/g, " ").trim())
        .join("\n"),
    // 連続する改行を1つにまとめる
    (s: string): string => s.replace(/\n+/g, "\n"),
    // 先頭の改行を消す
    (s: string): string => s.replace(/^\n+/, ""),
  ].reduce((acc, transform) => transform(acc), markdown);
}

/**
 * 画像のパスをsrcに変換
 * @param raw
 * @param meta
 * @returns
 */
async function replaceStaticAssetPath(raw: string, meta: ZodMeta) {
  let rawContent = raw;
  const imageSchema = s.image();

  // 1. Markdownの画像構文 ![alt](path) を探す正規表現
  const imageRegex = /!\[([^\]]*)\]\((.*?)\)/g;
  const matches = Array.from(rawContent.matchAll(imageRegex));
  for (const match of matches) {
    const [fullMatch, alt, imagePath] = match;

    // リモートURL（httpなど）はスキップ
    if (imagePath.startsWith("http")) {
      continue;
    }

    try {
      // 2. 相対パスをVeliteのassetsとしてインポート/コピー
      // meta.path は現在のファイルの絶対パス
      const asset = await imageSchema.parseAsync(imagePath, {
        path: [meta.path],
        meta: meta,
      });

      // 3. 変換後のパス（/_next/static/chunks/...等）で本文を置換
      rawContent = rawContent.replace(fullMatch, `![${alt}](${asset.src})`);
    } catch (error) {
      console.warn(`Failed to process image: ${imagePath} in ${meta.path}`);
      if (error instanceof Error) {
        console.warn(error.message);
      }
    }
  }

  return rawContent;
}

const blogs = defineCollection({
  name: "Blog",
  pattern: ["blogs/**/*.mdx"],
  schema: s
    .object({
      title: s.string(),
      slug: s.string(),
      dateCreated: s.isodate(),
      dateModified: s.isodate().optional(),
      datePublished: s.isodate(),
      thumbnail: s.image(),
      tags: s.array(s.string()),
      rating: s.string().optional(),
      metadata: s.metadata(),
      toc: s.toc(),
      excerpt: s
        .custom()
        .transform((data, ctx) =>
          // 抜粋にあたり、テキストのみを抽出してから切り取る
          stripLineBreak(stripMarkdown(ctx.meta.content)).substring(0, 64),
        ),
      raw: s.raw(),
    })
    .transform(async (data, { meta }) => {
      const rawContent = await replaceStaticAssetPath(data.raw, meta);

      return {
        ...data,
        rawTransformed: rawContent,
      };
    }),
});

const news = defineCollection({
  name: "News",
  pattern: ["news/**/*.mdx"],
  schema: s
    .object({
      title: s.string(),
      slug: s.string(),
      dateCreated: s.isodate(),
      dateModified: s.isodate().optional(),
      datePublished: s.isodate(),
      thumbnail: s.image(),
      tags: s.array(s.string()),
      rating: s.string().optional(),
      metadata: s.metadata(),
      toc: s.toc(),
      excerpt: s
        .custom()
        .transform((data, ctx) =>
          // 抜粋にあたり、テキストのみを抽出してから切り取る
          stripLineBreak(stripMarkdown(ctx.meta.content)).substring(0, 64),
        ),
      raw: s.raw(),
    })
    .transform(async (data, { meta }) => {
      const rawContent = await replaceStaticAssetPath(data.raw, meta);

      return {
        ...data,
        rawTransformed: rawContent,
      };
    }),
});

export default defineConfig({
  root: "contents",
  collections: {
    blogs,
    news,
  },
  output: {
    clean: true,
  },
});
