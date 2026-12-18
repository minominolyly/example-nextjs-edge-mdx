import AppConfig from "@/configurations/app.config";
import type { Person, WebPage, WebSite } from "schema-dts";

const PERSON: Person = {
  "@type": "Person",
  name: AppConfig.AUTHOR,
  url: AppConfig.BASE_URL,
  sameAs: [],
};

const WEBSITE: WebSite = {
  "@type": "WebSite",
  name: AppConfig.SITE_NAME,
  url: AppConfig.BASE_URL,
  author: [PERSON],
  publisher: [PERSON],
};

const WEBPAGE: WebPage = {
  "@type": "WebPage",
  author: [PERSON],
  publisher: [PERSON],
};

const JsonLDInformation = {
  WEBSITE,
  WEBPAGE,
  PERSON,
};

export default JsonLDInformation;
