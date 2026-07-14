"use client";

import { $createParagraphNode, $createTextNode, $getRoot, $getSelection, $isRangeSelection, COMMAND_PRIORITY_LOW, SELECTION_CHANGE_COMMAND, type EditorState } from "lexical";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect, useRef } from "react";
import { useCollaboration } from "@/features/collaboration";
import type { CollaborationUser } from "@/features/collaboration";
import styles from "./CollaborativeEditor.module.css";

interface CollaborativeEditorProps {
  documentId: string;
  initialContent: string;
  user: CollaborationUser;
}

const editorConfig = {
  namespace: "DocsheetEditor",
  onError(error: Error) { throw error; },
  theme: { paragraph: styles.paragraph },
};

export function CollaborativeEditor({ documentId, initialContent, user }: CollaborativeEditorProps) {
  const collaboration = useCollaboration({ documentId, initialContent, user });

  return (
    <div className={styles.editor}>
      <LexicalComposer initialConfig={editorConfig}>
        <RichTextPlugin contentEditable={<ContentEditable aria-label="Document content" className={styles.content} />} placeholder={<p className={styles.placeholder}>Start writing…</p>} ErrorBoundary={EditorErrorBoundary} />
        <HistoryPlugin />
        <EditorSyncPlugin onChange={collaboration.queueContent} onCursorChange={collaboration.updateCursor} remoteContent={collaboration.remoteContent} initialContent={initialContent} />
      </LexicalComposer>
      <p className={styles.connection}>{collaboration.isConnected ? "Live collaboration connected" : "Reconnecting collaboration…"} · {collaboration.collaborators.length} online · {collaboration.saveStatus === "saving" ? "Saving…" : collaboration.saveStatus === "error" ? "Save failed" : "Saved"}</p>
    </div>
  );
}

function EditorSyncPlugin({ onChange, onCursorChange, remoteContent, initialContent }: { onChange: (text: string) => void; onCursorChange: (offset: number | null, start: number | null, end: number | null, typing: boolean) => void; remoteContent: string | null; initialContent: string; }) {
  const [editor] = useLexicalComposerContext();
  const applyingRemote = useRef(false);
  const latestRemote = useRef<string | null>(null);

  useEffect(() => {
    const nextContent = remoteContent ?? initialContent;
    if (!nextContent || nextContent === latestRemote.current) return;
    latestRemote.current = nextContent;
    applyingRemote.current = true;
    editor.update(() => {
      const root = $getRoot();
      root.clear();
      nextContent.split("\n").forEach((line) => {
        const paragraph = $createParagraphNode();
        if (line) paragraph.append($createTextNode(line));
        root.append(paragraph);
      });
    });
    applyingRemote.current = false;
  }, [editor, initialContent, remoteContent]);

  useEffect(() => editor.registerCommand(SELECTION_CHANGE_COMMAND, () => {
    editor.getEditorState().read(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const offset = selection.anchor.offset;
        onCursorChange(offset, selection.anchor.offset, selection.focus.offset, false);
      } else {
        onCursorChange(null, null, null, false);
      }
    });
    return false;
  }, COMMAND_PRIORITY_LOW), [editor, onCursorChange]);

  function handleChange(editorState: EditorState) {
    if (applyingRemote.current) return;
    editorState.read(() => onChange($getRoot().getTextContent()));
  }

  return <OnChangePlugin onChange={handleChange} />;
}

function EditorErrorBoundary({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
