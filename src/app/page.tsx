import { Frame } from "@/components/Frame";
import { JsonLD } from "@/components/JsonLD";
import { MinolithLink } from "@/components/MinolithLink";
import AppConfig from "@/configurations/app.config";
import JsonLDInformation from "@/constants/JsonLDInformation";
import RoutePath from "@/constants/RoutePath";
import type { Metadata } from "next";
import { Div, Section } from "react-minolith/components";
import { Container } from "react-minolith/layouts";
import type { Thing, WithContext } from "schema-dts";
import { Heading, Paragraph } from "react-minolith/components";

const TITLE = AppConfig.SITE_NAME;
const DESCRIPTION = AppConfig.SITE_DESCRIPTION;
const URL = AppConfig.BASE_URL;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
  return [
    {
      "@context": "https://schema.org",
      ...JsonLDInformation.WEBSITE,
    },
    {
      "@context": "https://schema.org",
      ...JsonLDInformation.WEBPAGE,
      headline: TITLE,
      description: DESCRIPTION,
      url: AppConfig.BASE_URL,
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
      ],
    },
  ];
}

export default function IndexPage() {
  const links = [
    { name: "NEWS", href: RoutePath.NEWS },
    { name: "BLOGS", href: RoutePath.BLOGS },
  ];
  return (
    <Frame>
      <Section
        back={{
          color: {
            colorScheme: {
              light: {
                default: {
                  name: "gray",
                  lightness: 95,
                },
              },
              dark: {
                default: {
                  name: "gray",
                  lightness: 10,
                },
              },
            },
          },
        }}
        sizing={{
          minHeight: "calc(100dvh - 8rem)",
        }}
        css={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container gutter={{ x: "1.25rem" }}>
          <Div sizing={{ width: "100%", maxWidth: "56rem" }} spacing={{ padding: { y: 4 } }}>
            <Heading level={1} css={{ fontSize: "clamp(2rem, 7vw, 4.5rem)", lineHeight: 1.15 }}>
              {TITLE}
            </Heading>
            <Paragraph fore={{ color: { colorScheme: { light: { default: { name: "gray", lightness: 30 } }, dark: { default: { name: "gray", lightness: 75 } } } } }} css={{ maxWidth: "42rem", lineHeight: 1.9 }}>
              {DESCRIPTION}
            </Paragraph>
            <Div
              css={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))",
                gap: "1rem",
              }}
              spacing={{ top: 2 }}
            >
              {links.map((link) => (
                <MinolithLink
                  key={link.href}
                  href={link.href}
                  back={{
                    color: {
                      colorScheme: {
                        light: { default: { name: "blue", lightness: 60 }, hover: { name: "blue", lightness: 55 } },
                        dark: { default: { name: "blue", lightness: 25 }, hover: { name: "blue", lightness: 30 } },
                      },
                    },
                  }}
                  fore={{ color: { colorScheme: { light: { default: { name: "gray", lightness: 10 } }, dark: { default: { name: "gray", lightness: 95 } } } } }}
                  border={{ radius: "medium" }}
                  sizing={{ width: "100%" }}
                  spacing={{ padding: "1.25rem" }}
                  positioning={{ display: "block" }}
                  css={{ textAlign: "center", fontWeight: 700, transition: "transform 160ms ease" }}
                >
                  {link.name}
                </MinolithLink>
              ))}
            </Div>
          </Div>
        </Container>
      </Section>
      <JsonLD id={URL} jsonLD={generateJsonLD()} />
    </Frame>
  );
}
