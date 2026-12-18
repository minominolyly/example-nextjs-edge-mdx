const BASE_URL: string =
  process.env.NODE_ENV === "production"
    ? `https://minominolyly.github.io/example-nextjs-edge-mdx/`
    : "http://localhost:3001";

// サイト名
const SITE_NAME = "Edge Runtime 制約下で構築する、MDXブログ";

// サイトの説明
const SITE_DESCRIPTION = "「Edge Runtime 制約下で構築する、MDXブログ」の参考ページです";

// ページの作者
const AUTHOR = "test";

// Xのユーザー名
const X_USERNAME = "@test";

const AppConfig = {
  BASE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  AUTHOR,
  X_USERNAME,
};

export default AppConfig;
