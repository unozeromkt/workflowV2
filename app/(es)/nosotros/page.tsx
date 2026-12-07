import { AboutPage, getMetadata } from "@/components/pages/AboutPage";

export const metadata = getMetadata("es");

export default function Page() {
  return <AboutPage locale="es" />;
}
