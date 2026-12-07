import type { Metadata, Viewport } from "next";
import "./globals.css";
import Topbar from "@/components/common/Topbar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ScrollReveal from "@/components/common/ScrollReveal";
import ScrollToTop from "@/components/common/ScrollToTop";
import { fonts, siteMeta, siteUrl, structuredData } from "@/data/data";

export const viewport: Viewport = {
  themeColor: "#0b3b1f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteMeta.title, template: `%s | ${siteMeta.name}` },
  description: siteMeta.description,
  applicationName: siteMeta.name,
  keywords: siteMeta.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteMeta.name,
    locale: "en_US",
    title: siteMeta.title,
    description: siteMeta.description,
    images: [siteMeta.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: [siteMeta.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

const HEADINGS = "[:where(&)_:where(h1,h2,h3,h4,h5,h6)]";
const bodyClass = [
  "relative flex min-h-screen max-w-full flex-col overflow-x-clip bg-[#fdfcfa] text-[#0b3b1f] font-(family-name:--font-body)",
  `${HEADINGS}:font-(family-name:--font-heading) ${HEADINGS}:text-[#0b3b1f] ${HEADINGS}:tracking-[-0.01em]`,
  "[:where(&)_:where(h3,h4,h5,h6)]:font-bold [:where(&)_:where(h1,h2)]:font-extrabold",
  "[&_:where(h1,h2,h3,h4,h5,h6)_*]:[font-family:inherit]!",
  `[:where(&)_:where(h1,h2,h3,h4,h5,h6)_*]:[font-size:inherit] [:where(&)_:where(h1,h2,h3,h4,h5,h6)_*]:[line-height:inherit]`,
  `[:where(&)_:where(h1,h2,h3,h4,h5,h6)_*]:[font-weight:inherit] [:where(&)_:where(h1,h2,h3,h4,h5,h6)_*]:[letter-spacing:inherit]`,
].join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fonts.classes} max-w-full scroll-smooth overflow-x-clip`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.googleFontsHref} />
      </head>
      <body suppressHydrationWarning className={bodyClass}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <ScrollToTop />
        <ScrollReveal />
        <Topbar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
