import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Petrillo's Plumbing | Free Mockup by Ryan Cwynar",
  description: "A free website redesign mockup for Petrillo's Plumbing in Delray Beach, FL. This is a demo site created by Ryan Cwynar to showcase modern web design.",
  authors: [{ name: "Ryan Cwynar", url: "https://ryancwynar.com" }],
  creator: "Ryan Cwynar",
  publisher: "Byldr",
  robots: "noindex, nofollow",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%230066cc' width='100' height='100' rx='15'/><text x='50' y='70' text-anchor='middle' font-size='60' fill='white' font-family='system-ui'>P</text></svg>",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    title: "Petrillo's Plumbing | Free Mockup",
    description: "A free website redesign mockup created by Ryan Cwynar for Petrillo's Plumbing",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
