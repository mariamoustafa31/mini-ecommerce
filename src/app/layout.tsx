import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Footer from "@/features/layout/Footer";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { AppProviders } from "./providers";
import ConditionalNavbar from "@/features/layout/ConditionalNavbar";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Verano e-commerce",
 description:
    "Verano is a modern e-commerce platform offering a seamless shopping experience with elegant design and responsive performance.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppProviders>
            <ReactQueryProvider>
              <ConditionalNavbar />
              {children}
              <Toaster />
              <Footer />
            </ReactQueryProvider>
          </AppProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
