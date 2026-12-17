import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import { I18nProvider } from "@/lib/i18n";
import { SITE } from "@/lib/config";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B3147",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default:
      "Palmwave • Jhonanthan Phillips - Digital Studio, Kitesurf & Preá / Jericoacoara Hub",
    template: "%s | Palmwave • Jhonanthan Phillips",
  },
  description:
    "Jhonanthan Phillips & Palmwave: Full-stack web development, n8n automation, AI solutions, kitesurfing instruction, and trusted local guidance across Preá, Barrinha, Jericoacoara & Tatajuba (Ceará, Brazil) for global clients and travelers.",
  keywords: [
    "Palmwave",
    "Jhonanthan Phillips",
    "Preá",
    "Barrinha",
    "Jericoacoara",
    "Tatajuba",
    "Full-Stack Web Developer Brazil",
    "n8n Automation",
    "AI Solutions",
    "Digital Strategy",
    "Kitesurf Preá",
    "Kitesurfing Instructor Preá",
    "Preá Real Estate Land",
    "Praia do Preá Ceará",
  ],
  authors: [{ name: SITE.founderName, url: SITE.linkedin }],
  creator: SITE.founderName,
  publisher: SITE.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE.siteUrl,
    siteName: "Palmwave • Jhonanthan Phillips",
    title: "Palmwave • Jhonanthan Phillips · Connecting People, Business & Experiences",
    description:
      "Full-stack tech, AI & brand strategy (Palmwave) + safety-first kitesurfing, travel & local guidance in Preá and Jericoacoara, Ceará, Brazil.",
    locale: "en_US",
    alternateLocale: ["pt_BR", "de_DE", "fr_FR", "es_ES", "it_IT", "nl_NL"],
    images: [
      {
        url: "/brand/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Palmwave • Jhonanthan Phillips",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Palmwave • Jhonanthan Phillips",
    description:
      "Connecting People, Business & Experiences · From Preá & Jericoacoara to the World.",
    images: ["/brand/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white font-sans text-graphite antialiased selection:bg-palm/30 selection:text-deep"
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WG23NHN7"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WG23NHN7"
          strategy="afterInteractive"
        />
        <Script
          id="ga4-loader"
          src="https://www.googletagmanager.com/gtag/js?id=G-CCV4RK6EXF"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-CCV4RK6EXF');`}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zu60navqqa");`}
        </Script>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
