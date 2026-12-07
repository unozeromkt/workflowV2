import { ServicesPage, getMetadata } from "@/components/pages/ServicesPage";

export const metadata = getMetadata("es");

export default function Page() {
  return <ServicesPage locale="es" />;
}
