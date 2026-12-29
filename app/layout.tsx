import type { Metadata } from "next";
import localFont from "next/font/local";
import { title, description, name, origin } from "./site";
import "./style.css";

const display = localFont({
  variable: "--display",
  src: [
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2", weight: "400 800" },
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-italic.woff2", weight: "400 800", style: "italic" },
  ],
});
const sans = localFont({
  variable: "--sans",
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
});

export const metadata: Metadata = {
  title, description,
  metadataBase: origin ? new URL(origin) : null,
  alternates: { canonical: origin ?? "/" },
  robots: origin ? undefined : { index: false, follow: true },
  openGraph: { title, description, siteName: name, locale: "en_AU", type: "website", url: origin ?? undefined },
  twitter: { card: "summary_large_image", title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-AU" className={display.variable + " " + sans.variable}><body>{children}</body></html>;
}
