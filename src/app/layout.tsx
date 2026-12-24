import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { asset, origin } from "@/lib/site";
import "./globals.css";
import "./design.css";
import "./navigation.css";
import "./portfolio.css";
import "./studio.css";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: "Hardik Choudhary" }],
  icons: { icon: asset("/favicon.svg") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const theme=localStorage.getItem('portfolio-theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}`,
          }}
        />
      </head>
      <body id="top">
        <noscript>
          <style>{".enhance{display:none!important}"}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
