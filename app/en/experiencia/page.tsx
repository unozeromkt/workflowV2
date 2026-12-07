import { ExperiencePage, getMetadata } from "@/components/pages/ExperiencePage";

export const metadata = getMetadata("en");

export default function Page() {
  return <ExperiencePage locale="en" />;
}
