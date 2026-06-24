import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Annesha ❤️",
  description: "A love letter to Annesha — every memory, every moment, every heartbeat.",
  openGraph: {
    title: "For Annesha ❤️",
    description: "A love letter to Annesha — every memory, every moment, every heartbeat.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#06000f" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>❤️</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  );
}
