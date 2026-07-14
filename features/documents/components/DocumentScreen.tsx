"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { Alert, Button, CircularProgress } from "@mui/material";
import Link from "next/link";
import { useAuth } from "@/features/auth";
import { useCollaboration } from "@/features/collaboration";
import { CollaborativeEditor } from "@/features/editor/components/CollaborativeEditor";
import { useDocument } from "../hooks/use-document";
import styles from "./DocumentScreen.module.css";

export function DocumentScreen({ documentId }: { documentId: string }) {
  const { document, error, isLoading: docLoading } = useDocument(documentId);
  const { user, isLoading: authLoading } = useAuth();

  if (authLoading || docLoading) {
    return <main className={styles.loading}><CircularProgress /><span>Loading document…</span></main>;
  }

  if (error || !document) return <main className={styles.loading}><Alert severity="error">{error ?? "Document not found."}</Alert></main>;

  const canEdit = user?.uid === document.ownerId;
  const collaborationUser = user ? { displayName: user.displayName || "Anonymous", photoURL: user.photoURL, uid: user.uid } : null;

  return (
    <main className={styles.page}>
      <header className={styles.header}><Button component={Link} href="/" startIcon={<ArrowBackRoundedIcon />}>Workspace</Button><span className={styles.status}>{canEdit ? "Editing enabled" : "View only"}</span></header>
      <section className={styles.content}><p className={styles.kicker}>DOCUMENT</p><h1>{document.title}</h1>{canEdit && collaborationUser ? <CollaborativeEditor documentId={document.id} initialContent={document.content} user={collaborationUser} /> : <LiveDocumentPreview documentId={document.id} initialContent={document.content} />}</section>
    </main>
  );
}

function LiveDocumentPreview({ documentId, initialContent }: { documentId: string; initialContent: string }) {
  const collaboration = useCollaboration({ documentId, initialContent, user: null });
  const content = collaboration.remoteContent ?? initialContent;

  return (
    <>
      <div className={styles.statusRow}>
        <span className={styles.liveBadge}>{collaboration.isConnected ? "Live" : "Reconnecting"}</span>
        <span className={styles.liveBadge}>{collaboration.saveStatus === "saving" ? "Saving…" : collaboration.saveStatus === "error" ? "Save failed" : "Saved"}</span>
        <span className={styles.liveBadge}>{collaboration.collaborators.length} online</span>
      </div>
      <article className={styles.readOnly}>{content || "This document is empty."}</article>
    </>
  );
}
