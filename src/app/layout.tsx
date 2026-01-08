import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from './contexts/LanguageContext';

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const cairo = Cairo({ 
  subsets: ["arabic"],
  variable: '--font-cairo',
});

export const metadata: Metadata = {
  title: "Promisify - IT Solutions & Services",
  description: "Leading IT services company specializing in web development, mobile apps, smart systems, and ERP solutions",
  keywords: "IT services, web development, mobile apps, ERP systems, smart systems, software development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable} antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
