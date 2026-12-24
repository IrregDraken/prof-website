import { ContentDetail } from "@/components/content-detail";

type PageProps = { params: Promise<{ slug: string }> };

export default async function RecognitionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <ContentDetail type="award" slug={slug} />;
}
