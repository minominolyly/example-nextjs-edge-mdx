import type { Metadata } from "next";
import { type Blog, blogs } from "../../../../.velite";
import { Frame } from "@/components/Frame";
import AppConfig from "@/configurations/app.config";
import JsonLDInformation from "@/constants/JsonLDInformation";
import type { Thing, WithContext } from "schema-dts";
import RoutePath from "@/constants/RoutePath";
import { MDXRenderer } from "@/components/MDXRenderer";
import { JsonLD } from "@/components/JsonLD";
import { Container } from "react-minolith/layouts";
import ArticleContainer from "@/components/ArticleContainer";
import {
  Breadcrumb,
  Breadcrumbs,
  Div,
  Heading,
  Section,
} from "react-minolith/components";
import Image from "next/image";
import { format } from "date-fns";
import { MinolithLink } from "@/components/MinolithLink";

interface Params {
  slug: string;
}

const BlogsBySlug = Object.fromEntries(
  blogs.map((content) => [content.slug, content]),
);

export async function generateStaticParams() {
  const results: Params[] = [];
  for (const content of blogs) {
    results.push({
      slug: content.slug,
    });
  }
  return results;
}

export async function generateMetadata(props: {
  params: Promise<Blog>;
}): Promise<Metadata> {
  const params = await props.params;
  const content: Blog = BlogsBySlug[params.slug as keyof typeof BlogsBySlug];

  return {
    title: content.title,
    description: content.excerpt,
    keywords: params.tags,
    openGraph: {
      siteName: AppConfig.SITE_NAME,
      title: content.title,
      description: content.excerpt,
      images: [{ url: content.thumbnail.src, alt: content.title }],
      type: "article",
      publishedTime: content.datePublished,
      modifiedTime: content.dateModified,
      authors: [AppConfig.AUTHOR],
      tags: content.tags,
    },
    twitter: {
      card: "summary_large_image",
      creator: AppConfig.X_USERNAME,
      site: AppConfig.X_USERNAME,
      title: content.title,
      description: content.excerpt,
      images: [{ url: content.thumbnail.src, alt: content.title }],
    },
  };
}

export function generateJsonLD(content: Blog): WithContext<Thing>[] {
  const title = `${content.title} / ${AppConfig.SITE_NAME}`;
  const url = `${AppConfig.BASE_URL}${RoutePath.BLOGS}${content.slug}/`;
  const thumbnail = `${AppConfig.BASE_URL}${content.thumbnail.src}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: content.excerpt,
      mainEntityOfPage: {
        ...JsonLDInformation.WEBPAGE,
        "@id": url,
        headline: title,
        description: content.excerpt,
        url: url,
        isFamilyFriendly: content.rating === "adult" ? false : undefined,
      },
      dateCreated: content.dateCreated,
      dateModified: content.dateModified,
      datePublished: content.datePublished,
      image: [
        {
          "@type": "ImageObject",
          "@id": `${url}#thumbnail`,
          url: thumbnail,
          contentUrl: thumbnail,
          creator: JsonLDInformation.PERSON,
        },
      ],
      author: [JsonLDInformation.PERSON],
      publisher: [JsonLDInformation.PERSON],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: AppConfig.SITE_NAME,
          item: AppConfig.BASE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `BLOGS / ${AppConfig.SITE_NAME}`,
          item: `${AppConfig.BASE_URL}${RoutePath.BLOGS}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: url,
        },
      ],
    },
  ];
}

export default async function BlogsSlugPage(props: {
  params: Promise<Params>;
}) {
  const params = await props.params;

  const content: Blog = BlogsBySlug[params.slug as keyof typeof BlogsBySlug];

  const url = `${AppConfig.BASE_URL}${RoutePath.BLOGS}${content.slug}/`;

  return (
    <Frame>
      <Container gutter={{ x: "1.25rem" }}>
        <Section spacing={{ padding: { y: 1 } }}>
          <Breadcrumbs>
            <Breadcrumb>
              <MinolithLink href={RoutePath.INDEX}>TOP</MinolithLink>
            </Breadcrumb>
            <Breadcrumb>
              <MinolithLink href={RoutePath.BLOGS}>BLOGS</MinolithLink>
            </Breadcrumb>
            <Breadcrumb>{content.title}</Breadcrumb>
          </Breadcrumbs>
        </Section>
        <ArticleContainer>
          <Section spacing={{ padding: { bottom: 1 } }}>
            <Image
              id={"thumbnail"}
              src={content.thumbnail.src}
              alt={`${content.title} thumbnail`}
              height={180}
              style={{
                boxSizing: "border-box",
                width: "100%",
                height: "auto",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                borderRadius: "0.75rem",
              }}
            />
          </Section>
          <Section spacing={{ padding: { bottom: 1.5 } }}>
            <Heading level={1} css={{ fontSize: "clamp(2rem, 7vw, 3.5rem)", lineHeight: 1.25 }}>
              {content.title}
            </Heading>
            <Div
              fore={{ color: { default: { name: "gray", lightness: 50 } }, fontSize: "small" }}
              spacing={{ padding: { top: 0.5 } }}
            >
              {format(new Date(content.datePublished), "yyyy年M月d日")}
            </Div>
          </Section>
          <Section spacing={{ padding: { bottom: 2 } }}>
            <MDXRenderer source={content.rawTransformed} />
          </Section>
        </ArticleContainer>
      </Container>
      <JsonLD id={url} jsonLD={generateJsonLD(content)} />
    </Frame>
  );
}
