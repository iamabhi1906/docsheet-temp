import { getDatabase, push, ref, set, get, update, serverTimestamp } from "firebase/database";
import { firebaseApp } from "@/lib/firebase";
import type { CreateDocumentInput, DocumentRecord } from "../types/document.types";

const documentsRoot = "documents";

function toDocumentRecord(id: string, data: Record<string, unknown>): DocumentRecord {
  const createdAtValue = data.createdAt;
  const updatedAtValue = data.updatedAt;

  return {
    content: typeof data.content === "string" ? data.content : "",
    createdAt: typeof createdAtValue === "number" ? new Date(createdAtValue) : null,
    id,
    ownerId: typeof data.ownerId === "string" ? data.ownerId : "",
    title: typeof data.title === "string" ? data.title : "",
    updatedAt: typeof updatedAtValue === "number" ? new Date(updatedAtValue) : null,
  };
}

function documentPath(documentId: string) {
  return `${documentsRoot}/${documentId}`;
}

function getClientDatabase() {
  if (typeof window === "undefined") {
    throw new Error("Document operations are only available in the browser.");
  }

  return getDatabase(firebaseApp);
}

export const DocumentService = {
  async create({ ownerId, title }: CreateDocumentInput): Promise<DocumentRecord> {
    const database = getClientDatabase();
    const documentRef = push(ref(database, documentsRoot));
    const documentId = documentRef.key as string;

    await set(documentRef, {
      content: "",
      createdAt: serverTimestamp(),
      ownerId,
      title,
      updatedAt: serverTimestamp(),
    });

    const snapshot = await get(ref(database, documentPath(documentId)));
    return toDocumentRecord(documentId, snapshot.val() ?? { ownerId, title });
  },

  async get(documentId: string): Promise<DocumentRecord | null> {
    const snapshot = await get(ref(getClientDatabase(), documentPath(documentId)));
    return snapshot.exists() ? toDocumentRecord(documentId, snapshot.val() as Record<string, unknown>) : null;
  },

  async persistContent(documentId: string, content: string): Promise<void> {
    await update(ref(getClientDatabase(), documentPath(documentId)), {
      content,
      updatedAt: serverTimestamp(),
    });
  },
};
