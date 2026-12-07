import type { ReactNode } from "react";
import { getSiteMetadata, SiteLayout } from "@/components/SiteLayout";

export function generateMetadata() {
  return getSiteMetadata("en");
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
