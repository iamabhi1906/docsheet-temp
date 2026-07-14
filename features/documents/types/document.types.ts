export interface DocumentRecord {
  content: string;
  createdAt: Date | null;
  id: string;
  ownerId: string;
  title: string;
  updatedAt: Date | null;
}

export interface CreateDocumentInput {
  ownerId: string;
  title: string;
}
