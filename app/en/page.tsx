import { Home, getMetadata } from "@/components/pages/Home";

export const metadata = getMetadata("en");

export default function Page() {
  return <Home locale="en" />;
}
