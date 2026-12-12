import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaushal Saini — Software, Applied AI & Quantitative Research Explorer",
  description:
    "Personal portfolio of Kaushal Saini: Pre-Final Year B.Tech CSE (E-Commerce Technology) student at VIT Bhopal University and WorldQuant BRAIN Research Consultant exploring software engineering, applied AI, quantitative finance, data systems, and Edge AI.",
  keywords: [
    "Kaushal Saini",
    "Software Engineer",
    "WorldQuant BRAIN Research Consultant",
    "VIT Bhopal University",
    "Applied AI",
    "Quantitative Research",
    "Java Spring Boot",
    "Python",
    "Next.js",
    "Edge AI",
  ],
  authors: [{ name: "Kaushal Saini", url: "https://github.com/kaushal-saini" }],
  openGraph: {
    title: "Kaushal Saini — Engineering Systems & Modeling Signals",
    description:
      "Pre-Final Year CSE Undergraduate & WorldQuant BRAIN Research Consultant exploring Software Engineering, Applied AI, Quantitative Finance, and Emerging Systems.",
    type: "website",
    locale: "en_IN",
    siteName: "Kaushal Saini",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaushal Saini — Personal Portfolio",
    description:
      "Exploring the intersection of Software Engineering, Applied AI, Quantitative Research, and Edge IoT.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans bg-ivory text-charcoal antialiased selection:bg-beige selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
