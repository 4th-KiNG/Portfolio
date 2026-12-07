import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LOCALES, getContent, isLocale } from "@/content";
import "../globals.scss";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_URL = "https://alexander-pisanko-portfolio.vercel.app";

export const dynamicParams = false;

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const generateMetadata = async ({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> => {
  if (!isLocale(params.locale)) return {};

  const { title, description } = getContent(params.locale).meta;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      type: "website",
      locale: params.locale === "ru" ? "ru_RU" : "en_US",
      title,
      description,
      url: `${SITE_URL}/${params.locale}`,
    },
    alternates: {
      canonical: `/${params.locale}`,
      languages: { ru: "/ru", en: "/en", "x-default": "/en" },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
};

export const viewport: Viewport = {
  themeColor: "#0a192f",
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <html lang={params.locale} className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        {children}
        <noscript>
          <style>{`[class*="Reveal_reveal"] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </body>
    </html>
  );
}
