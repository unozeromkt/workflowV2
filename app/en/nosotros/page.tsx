import { AboutPage, getMetadata } from "@/components/pages/AboutPage";

export const metadata = getMetadata("en");

export default function Page() {
  return <AboutPage locale="en" />;
}
