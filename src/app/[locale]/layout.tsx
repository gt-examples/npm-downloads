import { GTProvider } from "gt-next";
import { getGT, getLocale } from "gt-next/server";
import type { Metadata } from "next";
import "../globals.css";
import { Navigation } from "@/components/Navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const gt = await getGT();
  const title = gt("GT npm Downloads Dashboard | General Translation");
  const description = gt("Track weekly npm download trends for General Translation packages. Visualize adoption and growth across the GT ecosystem.");
  return {
    title,
    description,
    openGraph: { title, description, locale, type: "website", siteName: "General Translation" },
    twitter: { card: "summary", title, description },
    alternates: {
      canonical: "https://npm-downloads.generaltranslation.dev",
      languages: { en: "/en", es: "/es", ja: "/ja", fr: "/fr" },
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
  const { locale } = await params;
  return (
    <html lang={locale} className="dark">
      <body className="bg-gray-950 text-gray-100 min-h-screen antialiased">
        <GTProvider locale={locale}>
          <Navigation />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </GTProvider>
      </body>
    </html>
  );
}
