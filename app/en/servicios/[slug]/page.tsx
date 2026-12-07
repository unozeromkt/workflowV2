import { ServiceDetailPage, getMetadata } from "@/components/pages/ServiceDetailPage";
export { generateStaticParams } from "@/components/pages/ServiceDetailPage";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps) {
  return getMetadata("en", (await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <ServiceDetailPage locale="en" slug={(await params).slug} />;
}
