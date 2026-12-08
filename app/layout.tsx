import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu, Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ldScript, physicianJsonLd, SITE_URL } from "@/lib/schema";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

/** Urdu script font, only downloaded when Urdu text is on screen (the language switch). */
const urdu = Noto_Nastaliq_Urdu({ variable: "--font-urdu-src", subsets: ["arabic"], weight: ["400", "700"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dr. Khawar Anwar - Expert Neurosurgeon Lahore",
  description:
    "Dr. Khawar Anwar, Consultant Neurosurgeon & Spine Surgeon in Lahore. MBBS, MS Neurosurgery, FACS (USA), FISR.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${urdu.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(physicianJsonLd)} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollReveal />
      </body>
    </html>
  );
}
