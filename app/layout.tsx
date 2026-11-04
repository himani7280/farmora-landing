import type { Metadata, Viewport } from "next";
import "./globals.css";
import Topbar from "@/components/common/Topbar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ScrollReveal from "@/components/common/ScrollReveal";
import ScrollToTop from "@/components/common/ScrollToTop";
import { fonts, homeContent, siteContent } from "@/data/data";

const fontVars = {
  "--font-heading": fonts.heading.fontFamily,
  "--font-body": fonts.body.fontFamily,
} as React.CSSProperties;

export const viewport: Viewport = {
  themeColor: "#0b3b1f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: siteContent.name || "Farmora Organics",
  description:
    homeContent.hero.text ||
    "Pure & organic food for a healthier tomorrow. Fresh, naturally grown, chemical-free produce from our farms to your table.",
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
    <html lang="en" suppressHydrationWarning style={fontVars} className="max-w-full scroll-smooth overflow-x-clip">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.googleFontsHref} />
      </head>
      <body suppressHydrationWarning className={bodyClass}>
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
