import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { TranslationsProvider } from "@/components/providers/translations-provider";
import { initTranslations } from "@/lib/i18n/server";
import { isLocale, locales, type Locale } from "@/lib/i18n/settings";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "../globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "uz";
  const { t } = await initTranslations(locale);

  const title = `${t("meta.siteName")} — ${t("meta.tagline")}`;
  const description = t("meta.description");

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale;

  const { resources } = await initTranslations(locale);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TranslationsProvider key={locale} locale={locale} resources={resources}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer locale={locale} />
          <Toaster />
        </TranslationsProvider>
      </body>
    </html>
  );
}
