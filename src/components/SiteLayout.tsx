import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Not faded in: an invisible page until the scripts load is slow for visitors and for Google */}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
