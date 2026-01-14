import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import NavBar from "@/components/NavBar";
import { ArtisticCursorEffects } from "@/components/ui/artistic-cursor-effects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yuya Lwin Oo",
  description: "YuyaLwinOo's Protfolio",
  icons: {
    icon: "/yylo.png", 
    shortcut: "/yylo.png", 
    apple: "/yylo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
          <ThemeProvider>
            <section className="">
            <ArtisticCursorEffects
                variant="trail"
                color="#6366f1"
                size={20}
                glowIntensity={1.5}
              >
                <NavBar/>
                {children}
              </ArtisticCursorEffects>
            </section>
          </ThemeProvider>
      </body>
    </html>
  );
}
