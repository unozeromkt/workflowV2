import { Voice24Page, getMetadata } from "@/components/pages/Voice24Page";

export const metadata = getMetadata("en");

export default function Page() {
  return <Voice24Page locale="en" />;
}
