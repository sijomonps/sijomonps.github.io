import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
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
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sijomonps.github.io"),
  title: {
    default: "Sijomon P S — Full-Stack Developer in Kerala",
    template: "%s | Sijomon P S",
  },
  description:
    "Explore projects by Sijomon P S, a freelance full-stack developer in Thiruvalla, Kerala, building web applications with Next.js, React, and Node.js.",
  keywords: [
    "Sijomon P S",
    "Sijomon PS",
    "Full-Stack Developer",
    "Web Developer",
    "Full-Stack Developer Kerala",
    "Web Developer Kerala",
    "Web Developer Thiruvalla",
    "Web Developer Pathanamthitta",
    "Next.js Developer",
    "React Developer",
    "Python Developer",
    "Cloud DevOps",
  ],
  authors: [{ name: "Sijomon P S", url: "https://sijomonps.github.io" }],
  creator: "Sijomon P S",
  publisher: "Sijomon P S",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sijomonps.github.io",
    siteName: "Sijomon P S | Full-Stack Developer",
    title: "Sijomon P S — Full-Stack Developer in Kerala",
    description:
      "Explore projects by Sijomon P S, a freelance full-stack developer in Thiruvalla, Kerala, building web applications with Next.js, React, and Node.js.",
    images: [
      {
        url: "/optimized/avatar.jpg.social.webp",
        width: 800,
        height: 800,
        alt: "Sijomon P S — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sijomon P S — Full-Stack Developer in Kerala",
    description:
      "Explore projects by Sijomon P S, a freelance full-stack developer in Thiruvalla, Kerala, building web applications with Next.js, React, and Node.js.",
    images: ["/optimized/avatar.jpg.social.webp"],
  },
  icons: {
    icon: "/favicon.ico",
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
    <html lang="en" className="dark" data-theme="dark">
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
