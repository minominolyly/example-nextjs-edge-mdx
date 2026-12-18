import { Frame } from "@/components/Frame";
import { JsonLD } from "@/components/JsonLD";
import AppConfig from "@/configurations/app.config";
import JsonLDInformation from "@/constants/JsonLDInformation";
import RoutePath from "@/constants/RoutePath";
import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardBody, Container } from "react-minolith";
import {
  Breadcrumb,
  Breadcrumbs,
  Div,
  Heading,
  Section,
} from "react-minolith/components";
import { Centering, Column, Columns } from "react-minolith/layouts";
import type { Thing, WithContext } from "schema-dts";
import { news } from "../../../.velite";
import { MinolithLink } from "@/components/MinolithLink";
import Link from "next/link";
import { format } from "date-fns";

const TITLE = "NEWS";
const DESCRIPTION = "サイトからのお知らせや更新情報を掲載しています。";
const URL = `${AppConfig.BASE_URL}${RoutePath.NEWS}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["news"],
  openGraph: {
    siteName: AppConfig.SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: AppConfig.X_USERNAME,
    site: AppConfig.X_USERNAME,
    title: TITLE,
    description: DESCRIPTION,
  },
};

export function generateJsonLD(): WithContext<Thing>[] {
  const title = `${TITLE} / ${AppConfig.SITE_NAME}`;

  return [
    {
      "@context": "https://schema.org",
      ...JsonLDInformation.WEBPAGE,
      headline: TITLE,
      description: DESCRIPTION,
      url: URL,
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
          name: title,
          item: `${AppConfig.BASE_URL}${RoutePath.NEWS}`,
        },
      ],
    },
  ];
}

export default async function NewsPage() {
  return (
    <Frame>
      <Container gutter={{ x: "1.25rem" }}>
        <Section spacing={{ padding: { y: 1 } }}>
          <Breadcrumbs>
            <Breadcrumb>
              <MinolithLink href={RoutePath.INDEX}>{"TOP"}</MinolithLink>
            </Breadcrumb>
            <Breadcrumb>{"NEWS"}</Breadcrumb>
          </Breadcrumbs>
        </Section>
        <Section spacing={{ padding: { top: 1, bottom: 2 } }}>
          <Heading level={1} css={{ fontSize: "clamp(2rem, 6vw, 3.5rem)" }}>{"NEWS"}</Heading>
          <Div fore={{ color: { colorScheme: { light: { default: { name: "gray", lightness: 35 } }, dark: { default: { name: "gray", lightness: 70 } } } } }}>
            {DESCRIPTION}
          </Div>
        </Section>
        <Section spacing={{ padding: { bottom: 3 } }}>
          <Columns gutter={"1.25rem"}>
            {news.map((content) => {
              return (
                <Column key={content.slug} size={4} sizeMediumOrLess={6}>
                  <Centering>
                    <Card
                      as={Link}
                      href={`${RoutePath.NEWS}${content.slug}/`}
                      sizing={{ maxWidth: "22rem", width: "100%" }}
                      css={{
                        textDecoration: "none",
                        overflow: "hidden",
                        height: "100%",
                        transition: "transform 160ms ease, box-shadow 160ms ease",
                      }}
                    >
                      <CardBody spacing={{ padding: 0 }}>
                        <Image
                          src={content.thumbnail.src}
                          alt={content.title}
                          height={180}
                          style={{
                            boxSizing: "border-box",
                            width: "100%",
                            height: "auto",
                            aspectRatio: "16 / 9",
                            objectFit: "cover",
                          }}
                        />
                        <Div
                          spacing={{
                            padding: {
                              y: 0.25,
                            },
                          }}
                          css={{ fontWeight: 700, padding: "0.75rem 1rem 0" }}
                        >
                          {content.title}
                        </Div>
                        <Div
                          fore={{
                            color: {
                              colorScheme: {
                                light: {
                                  default: {
                                    name: "gray",
                                    lightness: 30,
                                  },
                                },
                                dark: {
                                  default: {
                                    name: "gray",
                                    lightness: 70,
                                  },
                                },
                              },
                            },
                            fontSize: "small",
                          }}
                          spacing={{
                            padding: {
                              y: 0.25,
                            },
                          }}
                          css={{ lineHeight: 1.7, padding: "0.75rem 1rem" }}
                        >
                          {content.excerpt}
                        </Div>
                        <Div
                          fore={{ color: { default: { name: "gray", lightness: 50 } }, fontSize: "small" }}
                          css={{ padding: "0 1rem 1rem" }}
                        >
                          {format(new Date(content.datePublished), "yyyy年M月d日")}
                        </Div>
                      </CardBody>
                    </Card>
                  </Centering>
                </Column>
              );
            })}
          </Columns>
        </Section>
      </Container>
      <JsonLD id={URL} jsonLD={generateJsonLD()} />
    </Frame>
  );
}
