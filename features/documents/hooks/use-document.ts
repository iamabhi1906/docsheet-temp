"use client";

import { useEffect, useState } from "react";
import { DocumentService } from "../services/document.service";
import type { DocumentRecord } from "../types/document.types";

interface DocumentState {
  document: DocumentRecord | null;
  error: string | null;
  isLoading: boolean;
}

const initialState: DocumentState = { document: null, error: null, isLoading: true };

export function useDocument(documentId: string): DocumentState {
  const [state, setState] = useState<DocumentState>(initialState);

  useEffect(() => {
    let isCurrent = true;
    DocumentService.get(documentId)
      .then((document) => isCurrent && setState({ document, error: null, isLoading: false }))
      .catch(() => isCurrent && setState({ document: null, error: "This document could not be loaded.", isLoading: false }));

    return () => { isCurrent = false; };
  }, [documentId]);

  return state;
}
