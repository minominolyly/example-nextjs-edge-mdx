import fs from "node:fs";
import { blogs, news } from "./.velite";
import { Feed } from "feed";
import AppConfig from "@/configurations/app.config";
import RoutePath from "@/constants/RoutePath";

function generateFeed() {
  const date = new Date();
  const author = {
    name: AppConfig.AUTHOR,
    link: AppConfig.BASE_URL,
  };

  const feed = new Feed({
    title: AppConfig.SITE_NAME,
    description: AppConfig.SITE_DESCRIPTION,
    id: AppConfig.BASE_URL,
    link: AppConfig.BASE_URL,
    language: "ja",
    copyright: `All rights reserved ${date.getFullYear()}, ${AppConfig.AUTHOR}`,
    image: `${AppConfig.BASE_URL}/favicon.ico`,
    updated: date,
    feedLinks: {
      rss2: `${AppConfig.BASE_URL}/rss/feed.xml`,
      json: `${AppConfig.BASE_URL}/rss/feed.json`,
      atom: `${AppConfig.BASE_URL}/rss/atom.xml`,
    },
  });

  news.forEach((content) => {
    const url = `${AppConfig.BASE_URL}${RoutePath.NEWS}${content.slug}/`;
    feed.addItem({
      title: content.title,
      id: url,
      link: url,
      image: `${AppConfig.BASE_URL}${content.thumbnail.src}`,
      author: [author],
      description: `${content.excerpt}…`,
      date: new Date(content.datePublished),
    });
  });

  blogs.forEach((content) => {
    const url = `${AppConfig.BASE_URL}${RoutePath.NEWS}${content.slug}/`;
    feed.addItem({
      title: content.title,
      id: url,
      link: url,
      image: `${AppConfig.BASE_URL}${content.thumbnail.src}`,
      author: [author],
      description: `${content.excerpt}…`,
      date: new Date(content.datePublished),
    });
  });

  const basePath: string = "./public/rss";

  if (fs.existsSync(basePath)) {
    fs.rmSync(basePath, { recursive: true });
  }
  fs.mkdirSync(basePath, { recursive: true });
  fs.writeFileSync(`${basePath}/feed.xml`, feed.rss2());
  fs.writeFileSync(`${basePath}/atom.xml`, feed.atom1());
  fs.writeFileSync(`${basePath}/feed.json`, feed.json1());
}

generateFeed();
