import {
  getDatabase,
  onDisconnect,
  onValue,
  ref,
  remove,
  serverTimestamp,
  set,
  update,
  type Unsubscribe,
} from "firebase/database";
import { firebaseApp } from "@/lib/firebase";
import type { CollaborativeContent, CollaboratorPresence, CollaborationUser } from "../types/collaboration.types";

const collaborationRoot = "documentCollaborations";

function getClientDatabase() {
  if (typeof window === "undefined") {
    throw new Error("Collaboration is only available in the browser.");
  }

  return getDatabase(firebaseApp);
}

function documentPath(documentId: string) {
  return `${collaborationRoot}/${documentId}`;
}

export const CollaborationService = {
  subscribeToConnection(onChange: (isConnected: boolean) => void): Unsubscribe {
    return onValue(ref(getClientDatabase(), ".info/connected"), (snapshot) => onChange(snapshot.val() === true));
  },

  subscribeToContent(documentId: string, onChange: (content: CollaborativeContent | null) => void): Unsubscribe {
    return onValue(ref(getClientDatabase(), `${documentPath(documentId)}/content`), (snapshot) => {
      onChange(snapshot.exists() ? snapshot.val() as CollaborativeContent : null);
    });
  },

  async updateContent(documentId: string, content: CollaborativeContent, previous: CollaborativeContent | null): Promise<void> {
    const nextBlocks = content.blocks;
    const previousBlocks = previous?.blocks ?? {};
    const changedBlocks: Record<string, string | null> = {};

    for (const [blockId, value] of Object.entries(nextBlocks)) {
      if (previousBlocks[blockId] !== value) changedBlocks[blockId] = value;
    }
    for (const blockId of Object.keys(previousBlocks)) {
      if (!(blockId in nextBlocks)) changedBlocks[blockId] = null;
    }

    if (Object.keys(changedBlocks).length === 0 && previous?.order.join("|") === content.order.join("|")) return;

    const changes = Object.fromEntries(
      Object.entries(changedBlocks).map(([blockId, value]) => [`blocks/${blockId}`, value]),
    );

    await update(ref(getClientDatabase(), `${documentPath(documentId)}/content`), {
      ...changes,
      order: content.order,
      revision: (previous?.revision ?? 0) + 1,
      updatedAt: serverTimestamp(),
    });
  },

  async connectPresence(documentId: string, user: CollaborationUser, color: string): Promise<() => Promise<void>> {
    const presenceRef = ref(getClientDatabase(), `${documentPath(documentId)}/presence/${user.uid}`);
    await onDisconnect(presenceRef).remove();
    await set(presenceRef, { ...user, color, cursorOffset: null, selectionEnd: null, selectionStart: null, typing: false, updatedAt: serverTimestamp() });
    return async () => remove(presenceRef);
  },

  subscribeToPresence(documentId: string, onChange: (users: CollaboratorPresence[]) => void): Unsubscribe {
    return onValue(ref(getClientDatabase(), `${documentPath(documentId)}/presence`), (snapshot) => {
      const values = snapshot.val() as Record<string, CollaboratorPresence> | null;
      onChange(values ? Object.values(values) : []);
    });
  },

  async updatePresence(documentId: string, uid: string, changes: Partial<CollaboratorPresence>): Promise<void> {
    await update(ref(getClientDatabase(), `${documentPath(documentId)}/presence/${uid}`), { ...changes, updatedAt: serverTimestamp() });
  },
};
