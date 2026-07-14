import { DocumentScreen } from "@/features/documents/components/DocumentScreen";

interface DocumentPageProps {
  params: Promise<{ documentId: string }>;
}

export default async function DocumentPage({ params }: DocumentPageProps) {
  const { documentId } = await params;
  return <DocumentScreen documentId={documentId} />;
}
