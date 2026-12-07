import { ContactPage, getMetadata } from "@/components/pages/ContactPage";

export const metadata = getMetadata("es");

export default function Page() {
  return <ContactPage locale="es" />;
}
