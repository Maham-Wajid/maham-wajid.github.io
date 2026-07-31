import type { Metadata } from "next";
import { Bodoni_Moda, IBM_Plex_Serif } from "next/font/google";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/lib/portfolio-data";
import "./globals.css";

/** High-contrast fashion serif — “Bella” / Bodoni Moda from the fonts reference */
const display = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/** Body copy — [IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif) */
const body = IBM_Plex_Serif({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.metadata.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.metadata.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  keywords: [
    "Software Engineer",
    "Python",
    "FastAPI",
    "LLM Evaluation",
    "Product HCI",
    "Maham Wajid",
  ],
  openGraph: {
    title: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Software Engineer",
  description: siteConfig.metadata.description,
  url: siteConfig.siteUrl,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
