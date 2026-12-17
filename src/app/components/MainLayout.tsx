"use client";
import "../globals.css";
import Script from "next/script";
import { Suspense } from "react";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";
import { CustomDrawer } from "./CustomDrawer";
import { barlow, barlowCondensed } from "@/app/utils/fonts";

export const MainLayout = ({
  children,
  primaryColor,
  secondaryColor,
  gradientColor,
}: Readonly<{
  children: React.ReactNode;
  primaryColor: string;
  secondaryColor: string;
  gradientColor: string;
}>) => {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable}`}
      style={{
        ["--color-primary" as string]: primaryColor,
        ["--color-secondary" as string]: secondaryColor,
        ["--color-gradient" as string]: gradientColor,
      }}
    >
      <body>
        <div className="flex flex-col">
          <NavBar />
          <main>{children}</main>
          <Footer />
          <Suspense fallback={null}>
            <CustomDrawer />
          </Suspense>
        </div>
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "ce1225fa269c40778c7359777bdf2c08"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
};
