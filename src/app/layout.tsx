import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// JetBrains Mono drives the whole terminal aesthetic: headings, prompts, chips.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://marioaraya.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s — Mario Araya",
    default: "Mario Araya — Fullstack Dev",
  },
  description:
    "Portafolio de Mario Araya. Desarrollador fullstack: React, Next.js, Go, TypeScript. Proyectos con demo en vivo y CV descargable.",
  openGraph: {
    title: "Mario Araya — Fullstack Dev",
    description:
      "Portafolio de Mario Araya. React, Next.js, Go, TypeScript. Demos en vivo y CV.",
    url: SITE_URL,
    siteName: "Mario Araya",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mario Araya — Fullstack Dev",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes writes the theme class on <html>
    // before hydration, so the server/client class attribute will differ.
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
