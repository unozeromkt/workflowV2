import type { ReactNode } from "react";
import { getSiteMetadata, SiteLayout } from "@/components/SiteLayout";

export function generateMetadata() {
  return getSiteMetadata("es");
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="es">{children}</SiteLayout>;
}
