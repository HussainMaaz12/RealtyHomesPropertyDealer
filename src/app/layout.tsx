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
      <body className="min-h-full flex flex-col antialiased relative">
        {/* Cinematic Grain Overlay */}
        <div 
          className="fixed inset-0 z-50 pointer-events-none opacity-[0.03]" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
