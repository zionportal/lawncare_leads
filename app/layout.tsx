import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const headingFont = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Lawn Care Services Near You | Lawn Mowing & Yard Maintenance",
  description:
    "Affordable lawn mowing and lawn care services near you. Call today for a fast free estimate."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <Script id="polyares-embed-script" strategy="beforeInteractive">
          {`var po_host=(("https:"==document.location.protocol)?"https://":"http://");
var script=document.createElement('script');
script.setAttribute('type', 'text/javascript');
script.src = unescape(po_host+"leads.polyares.com/js/embed/embed.js?apikey=792ecf797b80a5596c47b69d0f43ed465535c0d5&buttons=");
document.head.appendChild(script);`}
        </Script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
