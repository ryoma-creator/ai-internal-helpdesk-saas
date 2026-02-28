import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/lib/i18n/context";
import AppHeader from "@/components/AppHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Helpdesk",
  description: "Internal AI-powered helpdesk — upload docs, ask questions, get answers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <I18nProvider>
          <AppHeader />

          {/* ── Main content ────────────────────────── */}
          <main className="mx-auto max-w-4xl px-4 py-8">
            {children}
          </main>

          <Toaster richColors closeButton position="bottom-right" />
        </I18nProvider>
      </body>
    </html>
  );
}
