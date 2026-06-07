import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Realty Homes | Luxury Property Dealer & Real Estate Consultant | Ludhiana",
  description:
    "Discover premium luxury properties in Ludhiana with Realty Homes. Expert real estate consultants Shashi & Abhishek offer exclusive residential, commercial, and investment opportunities from ₹1 Crore to ₹50 Crore+.",
  keywords: [
    "luxury properties Ludhiana",
    "premium real estate",
    "property dealer Ludhiana",
    "real estate consultant Punjab",
    "luxury homes",
    "commercial property",
    "investment property",
    "Realty Homes",
    "HNI property investment",
    "NRI property investment India",
  ],
  authors: [{ name: "Realty Homes" }],
  openGraph: {
    title: "Realty Homes | Luxury Property Dealer & Real Estate Consultant",
    description:
      "Premium luxury properties in Ludhiana. Residential, commercial, and investment opportunities.",
    type: "website",
    locale: "en_IN",
    siteName: "Realty Homes",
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#0B0B0B" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
