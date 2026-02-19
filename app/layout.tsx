import type { Metadata } from "next";

import { getDomain } from "@/utils/functions/domain";

import "./globals.css";

export const metadata: Metadata = {
  title: "Wallpaper Generator",
  description: "Generate a wallpaper for your phone.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const domain = await getDomain().catch(() => "unknown");
  const footerUrl = new URL("https://fari.sh");
  footerUrl.searchParams.set("utm_source", domain);
  footerUrl.searchParams.set("utm_medium", "footer");

  return (
    <html lang="en">
      <body className="flex min-h-screen w-screen flex-col overflow-x-hidden bg-neo-cream p-5">
        <main className="flex-1">{children}</main>
        <footer className="mt-auto py-6 text-center text-xs font-bold uppercase tracking-wide text-neo-black/60">
          Designed and developed by{" "}
          <a href={footerUrl.toString()} target="_blank" rel="noopener noreferrer" className="underline hover:text-neo-black">
            fari.sh
          </a>
        </footer>
      </body>
    </html>
  );
}
