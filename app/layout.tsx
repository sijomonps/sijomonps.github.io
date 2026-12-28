import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { site } from "./data/site";
import "./globals.css";

const displayFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const handFont = Caveat({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Sijomon P S" },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [site.preview],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.preview],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 96x96" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/sijo.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  verification: {
    google: "TtdBbPpWogDiMgSiuz6zjh3gKCrhS_Ec_p8urZ-ZziM",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="dark" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try {
          if (localStorage.getItem('portfolio-theme') === 'light') {
            document.documentElement.dataset.theme = 'light';
            document.documentElement.classList.remove('dark');
            document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#faf9f3');
          }
        } catch {}` }} />
      </head>
      <body className={`${displayFont.variable} ${handFont.variable} ${bodyFont.variable} font-sans antialiased`}>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`(() => {
  window.history.scrollRestoration = "manual";
  if (!window.location.hash) window.scrollTo(0, 0);
})();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
