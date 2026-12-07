import { Home, getMetadata } from "@/components/pages/Home";

export const metadata = getMetadata("es");

export default function Page() {
  return <Home locale="es" />;
}
