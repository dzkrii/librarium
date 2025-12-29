import type { Metadata } from "next";
import { Merriweather_Sans, Merriweather, IBM_Plex_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import "./globals.css";

const merriweatherSans = Merriweather_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Librarium - Personal Media Tracker",
  description: "Track movies, anime, drama, manga, novels and more",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${merriweatherSans.variable} ${merriweather.variable} ${ibmPlexMono.variable} min-h-screen bg-background font-sans antialiased`}>
        <div className="flex">
          <Sidebar />
          {/* Add lg:pl-64 for desktop, no padding on mobile */}
          <div className="flex-1 lg:pl-64">
            <Header />
            <main className="p-4 lg:p-6">{children}</main>
          </div>
        </div>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
