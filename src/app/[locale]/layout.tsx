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
    <html lang={locale}>
      <body className="bg-white text-gray-900 min-h-screen antialiased">
        <GTProvider locale={locale}>
          <Navigation />
          <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {children}
          </main>
          <footer className="border-t border-gray-100 mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-400">
              An example app built with{" "}
              <a href="https://generaltranslation.com" className="text-gray-500 hover:text-gray-700 underline underline-offset-2">
                General Translation
              </a>{" "}
              to demonstrate internationalization. Download data from the npm registry.
            </div>
          </footer>
        </GTProvider>
      </body>
    </html>
  );
}
