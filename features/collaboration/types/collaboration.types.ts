export interface CollaborativeContent {
  blocks: Record<string, string>;
  order: string[];
  revision: number;
}

export interface CollaboratorPresence {
  color: string;
  cursorOffset: number | null;
  displayName: string;
  photoURL: string | null;
  selectionEnd: number | null;
  selectionStart: number | null;
  typing: boolean;
  uid: string;
}

export interface CollaborationUser {
  displayName: string;
  photoURL: string | null;
  uid: string;
}
