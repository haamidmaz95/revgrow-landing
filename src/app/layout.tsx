import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RevGrow — The CRM Built for Service Businesses",
  description:
    "Manage your pipeline, share a client portal, track every interaction. RevGrow is the all-in-one CRM that helps service businesses close more deals.",
  openGraph: {
    title: "RevGrow — The CRM Built for Service Businesses",
    description:
      "Manage your pipeline, share a client portal, track every interaction. Stop losing revenue to scattered tools.",
    type: "website",
    url: "https://revgrow.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "RevGrow — The CRM Built for Service Businesses",
    description:
      "Manage your pipeline, share a client portal, track every interaction.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
