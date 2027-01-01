import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { DM_Mono, Handjet, Inter, Just_Me_Again_Down_Here } from "next/font/google";
import { JSON_LD } from "@/lib/jsonLd";
import { DEFAULT_DESC, DEFAULT_TITLE } from "@/lib/seo";
import { ORIGIN } from "@/lib/site";
import CookieConsent from "@/components/cookie-consent";
import Preloader from "@/ui/preloader";
import SmoothScroll from "@/ui/smooth-scroll";
import MotionProvider from "@/ui/motion-provider";
import PageTransitionLoader from "@/utilities/LightsaberLoader";
import "@/index.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });
const handjet = Handjet({ subsets: ["latin"], weight: "variable", variable: "--font-handjet", display: "swap" });
const hand = Just_Me_Again_Down_Here({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESC,
  authors: [{ name: "Rahul Goswami" }],
  keywords: ["Rahul Goswami", "Software Engineer", "React Developer", "TypeScript", "Next.js", "React Native", "Fintech", "Mumbai"],
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
  verification: { google: "tUsHdBF6Nxbnkm0jD-AQd_s8ZSr-ZZMqnwJNOzyGlw4" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Rahul Goswami Portfolio",
    locale: "en_US",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESC },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#FDFDFB" };
// Reading the request headers renders every page per request, which a per-request CSP nonce requires.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${dmMono.variable} ${handjet.variable} ${hand.variable}`}>
      <body suppressHydrationWarning>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("rg_theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
        <MotionProvider>
          <Preloader />
          <PageTransitionLoader />
          <SmoothScroll />
          {children}
          <CookieConsent />
        </MotionProvider>
        <Script src="/sw-register.js" strategy="afterInteractive" nonce={nonce} />
      </body>
    </html>
  );
}
