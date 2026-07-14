"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DocumentService } from "@/features/documents";
import { CollaborationService } from "../services/collaboration.service";
import type { CollaborativeContent, CollaboratorPresence, CollaborationUser } from "../types/collaboration.types";

type SaveStatus = "idle" | "saving" | "saved" | "error";

const presenceColors = ["#e96e68", "#5b58df", "#159a7d", "#c77d1f"];

function fromText(text: string, revision = 0): CollaborativeContent {
  const lines = text.split("\n");
  return { blocks: Object.fromEntries(lines.map((line, index) => [`block-${index}`, line])), order: lines.map((_, index) => `block-${index}`), revision };
}

function toText(content: CollaborativeContent) {
  return content.order.map((blockId) => content.blocks[blockId] ?? "").join("\n");
}

interface UseCollaborationInput {
  documentId: string;
  initialContent: string;
  user: CollaborationUser | null;
}

export function useCollaboration({ documentId, initialContent, user }: UseCollaborationInput) {
  const [collaborators, setCollaborators] = useState<CollaboratorPresence[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [remoteContent, setRemoteContent] = useState<string | null>(initialContent);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const previousContent = useRef<CollaborativeContent | null>(null);
  const pendingText = useRef(initialContent);
  const initializedContent = useRef(initialContent);
  const writeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const persistTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const unsubscribeContent = CollaborationService.subscribeToContent(documentId, (content) => {
      if (!content) {
        if (initializedContent.current !== initialContent) {
          initializedContent.current = initialContent;
        }
        return;
      }
      previousContent.current = content;
      initializedContent.current = toText(content);
      setRemoteContent(toText(content));
    });
    const unsubscribePresence = user ? CollaborationService.subscribeToPresence(documentId, setCollaborators) : () => undefined;
    const unsubscribeConnection = user ? CollaborationService.subscribeToConnection(setIsConnected) : () => undefined;

    let disconnect: (() => Promise<void>) | undefined;
    if (user) {
      const color = presenceColors[user.uid.charCodeAt(0) % presenceColors.length];
      void CollaborationService.connectPresence(documentId, user, color).then((cleanup) => {
        disconnect = cleanup;
      }).catch(() => setSaveStatus("error"));
    }

    return () => {
      unsubscribeContent();
      unsubscribePresence();
      unsubscribeConnection();
      if (writeTimer.current) clearTimeout(writeTimer.current);
      if (persistTimer.current) clearTimeout(persistTimer.current);
      void disconnect?.();
    };
  }, [documentId, initialContent, user]);

  const queueContent = useCallback((text: string) => {
    if (!user) return;
    setSaveStatus("saving");
    pendingText.current = text;
    if (writeTimer.current) clearTimeout(writeTimer.current);
    writeTimer.current = setTimeout(() => {
      const next = fromText(pendingText.current, previousContent.current?.revision ?? 0);
      void CollaborationService.updateContent(documentId, next, previousContent.current)
        .then(() => setSaveStatus("saved"))
        .catch(() => setSaveStatus("error"));
      previousContent.current = next;
    }, 600);
    if (persistTimer.current) clearTimeout(persistTimer.current);
    persistTimer.current = setTimeout(() => {
      void DocumentService.persistContent(documentId, pendingText.current)
        .then(() => setSaveStatus("saved"))
        .catch(() => setSaveStatus("error"));
    }, 2500);
  }, [documentId, user]);

  const updateCursor = useCallback((cursorOffset: number | null, selectionStart: number | null, selectionEnd: number | null, typing: boolean) => {
    if (user) void CollaborationService.updatePresence(documentId, user.uid, { cursorOffset, selectionEnd, selectionStart, typing });
  }, [documentId, user]);

  return { collaborators, isConnected, queueContent, remoteContent, saveStatus, updateCursor };
}
