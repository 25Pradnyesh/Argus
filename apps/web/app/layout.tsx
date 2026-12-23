import type { Metadata, Viewport } from "next";
import { Inter, Jost, JetBrains_Mono } from "next/font/google";
import "@workspace/ui/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { WalletProvider } from "@/hooks/use-wallet";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
// --font-serif is the display face; a geometric sans here, for the Dune title look.
const display = Jost({ subsets: ["latin"], variable: "--font-serif" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Argus — An auditable AI investment committee",
    template: "%s · Argus",
  },
  description:
    "Five independent AI analysts debate every asset. Their votes, reasoning and source data are hashed and sealed on-chain, and every agent's track record is public.",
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
    { media: "(prefers-color-scheme: dark)", color: "#0F0B07" },
    { media: "(prefers-color-scheme: light)", color: "#EFE4CF" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider defaultTheme="dark">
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
