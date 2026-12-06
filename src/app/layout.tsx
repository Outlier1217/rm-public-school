
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://outlier.co.in"),
  title: {
    default: "R M Public Sr. Sec. School | Ballabgarh, Faridabad",
    template: "%s | R M Public Sr. Sec. School",
  },
  description:
    "Welcome to R M Public Sr. Sec. School, located in Sanjay Colony, Ballabgarh, Faridabad, Haryana. Explore our school, academics and admission enquiries.",
  keywords: [
    "R M Public Sr. Sec. School",
    "School in Ballabgarh",
    "School in Faridabad",
    "Sanjay Colony School",
  ],
  openGraph: {
    title: "R M Public Sr. Sec. School",
    description:
      "A place for learning, growth and a brighter future.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
