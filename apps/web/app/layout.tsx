import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "@workspace/ui/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { WalletProvider } from "@/hooks/use-wallet";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const sora = Sora({ subsets: ["latin"], weight: "600", variable: "--font-sora" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Argus — An auditable AI investment committee",
    template: "%s · Argus",
  },
  description:
    "Five AI analysts assess each crypto asset independently. Their votes, reasoning and source data are hashed and sealed on-chain, and every analyst's track record is public.",
  applicationName: "Argus",
  openGraph: {
    type: "website",
    siteName: "Argus",
    title: "Argus — An auditable AI investment committee",
    description: "Five AI analysts. One weighted consensus. Every decision sealed on-chain and scored in public.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
    { media: "(prefers-color-scheme: light)", color: "#F6F5F2" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${sora.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider defaultTheme="light">
          <WalletProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
          </WalletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
