import type { Metadata } from "next";
import { AppProviders } from "@/components/app-providers";
import { PwaRegister } from "@/app/pwa-register";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrepFlow",
  description:
    "A minimal, syllabus-first government exam preparation workspace with curated resources, daily planning, and streak tracking.",
  manifest: "/manifest.webmanifest",
  applicationName: "Alphabet Place Value",
  appleWebApp: {
    capable: true,
    title: "Alphabet",
    statusBarStyle: "default"
  },
  icons: {
    icon: "/app-icon.svg",
    apple: "/app-icon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PwaRegister />
        <AppProviders>
          <div className="app-shell">
            <SiteHeader />
            <main className="main-shell">{children}</main>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
