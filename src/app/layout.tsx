import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { createClient } from "@/lib/supabase/server";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Atlas WonderLab", template: "%s | Atlas WonderLab" },
  description: "Explore Wonder. Discover Intelligence. Create Possibility. An open intelligence discovery and experimentation platform by Atlas Sanctum.",
  keywords: ["AI", "open models", "experimentation", "discovery", "machine learning", "African languages"],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Nav user={user} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
