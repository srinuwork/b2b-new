import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import { client } from "@/sanity/lib/client";
import AnnouncementRibbon from "@/components/AnnouncementRibbon";
import { Mail, Phone } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium B2B Store | Modern Wholesale Marketplace",
  description: "The ultimate B2B ecommerce platform for professional business supplies and bulk procurement.",
};


async function getGlobalData() {
  const query = `{
    "announcement": *[_type == "announcements"][0],
    "contact": *[_type == "contactSection"] | order(order asc)[0]
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 0 } });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getGlobalData();
  const announcement = data?.announcement;
  const contact = data?.contact;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {/* ANNOUNCEMENT RIBBON */}
          {announcement?.content && <AnnouncementRibbon content={announcement.content} />}
          
          <Navbar />
          
          <main className="flex-1">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
