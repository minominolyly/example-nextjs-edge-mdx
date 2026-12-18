import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Antique_Soft } from "next/font/google";
import Registry from "./registry";
import AppConfig from "@/configurations/app.config";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-family--noto-sans-jp",
  subsets: ["latin"],
});

const zenAntiqueSoft = Zen_Antique_Soft({
  weight: "400",
  variable: "--font-family--zen-antique-soft",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: AppConfig.SITE_NAME,
  description: AppConfig.SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const htmlClassNames = [notoSansJp.variable, zenAntiqueSoft.variable];
  return (
    <html lang="ja" className={htmlClassNames.join(" ")}>
      <head></head>
      <body>
        <Registry>{children}</Registry>
      </body>
    </html>
  );
}
