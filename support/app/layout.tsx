import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reignsound Support™ | Central Main Pipeline",
  description: "Reignsound's central operational support and service desk.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
