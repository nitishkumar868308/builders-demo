
import type { Metadata } from "next";
import { Suspense } from "react";

import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "Builders Consulting Group | Real Estate & Development",
    template: "%s | Builders Consulting Group",
  },
  description:
    "Explore real estate development concepts, property opportunities and consultancy services with Builders Consulting Group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--page-bg)] font-body text-[var(--page-text)] antialiased">
        <ThemeProvider>
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>

          <Suspense
            fallback={
              <div className="min-h-screen bg-[#101B29]" />
            }
          >
            {children}
          </Suspense>

          <SiteFooter />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "var(--surface-bg)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-color)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
