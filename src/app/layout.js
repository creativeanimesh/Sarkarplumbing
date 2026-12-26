import { Inter } from "next/font/google";
import { Siren } from "lucide-react";
import SiteChrome from "@/components/profile/SiteChrome";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  generator: "G Way Agency — https://gwayagency.com",
  other: {
    designer: "G Way Agency — https://gwayagency.com",
    "web-developer": "G Way Agency (https://gwayagency.com)",
  },
  title: "Sarkar Plumbing Works | Best Plumbing in Malda",
  description: "Modern and reliable plumbing services for societies and buildings in Malda, West Bengal. Quality plumbing works you can trust.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a href="#main-content" className="skipLink">Skip to content</a>
        <SiteChrome><div className="emergency-top-bar">
          <Siren size={18} /> Emergency Plumbing? Call Now: <a href="tel:+916295404001">+91 6295 404001</a>
        </div></SiteChrome>
        <main id="main-content" role="main">
          {children}
        </main>
      </body>
    </html>
  );
}
