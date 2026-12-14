import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Analytics from "@/components/Analytics";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import RevealObserver from "@/components/RevealObserver";
import VideoModal from "@/components/VideoModal";
import { site } from "@/lib/content";
import "./globals.css";

// Google Tag Manager, instalado como indica Google: script en el <head> y <noscript> al inicio del <body>
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-5S9D379Q";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Prevención del cáncer colorrectal`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.tagline,
    url: site.url,
    siteName: site.name,
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#015f86",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={montserrat.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        <Header />
        <main>{children}</main>
        <Newsletter />
        <Footer />
        <VideoModal />
        <BackToTop />
        <Analytics />
        <RevealObserver />
      </body>
    </html>
  );
}
