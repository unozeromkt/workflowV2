import { ContactPage, getMetadata } from "@/components/pages/ContactPage";

export const metadata = getMetadata("en");

export default function Page() {
  return <ContactPage locale="en" />;
}
