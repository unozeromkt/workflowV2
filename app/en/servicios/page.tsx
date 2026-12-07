import { ServicesPage, getMetadata } from "@/components/pages/ServicesPage";

export const metadata = getMetadata("en");

export default function Page() {
  return <ServicesPage locale="en" />;
}
