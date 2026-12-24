import { ContentDetail } from "@/components/content-detail";

type PageProps = { params: Promise<{ slug: string }> };

export default async function DetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <ContentDetail type="researchProject" slug={slug} />;
}
