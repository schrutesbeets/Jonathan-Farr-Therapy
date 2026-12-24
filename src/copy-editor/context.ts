import { createContext, useContext } from 'react';
import type { VariantId } from '../design-system/schema';
import type {
  ActiveEditSession,
  CopyEditorPanelAdapter,
  CopyEditsBundle,
  CopyNodeMeta,
  CopyNodeState,
  CopyStore,
} from './types';

export interface CopyEditorContextValue {
  variantId: VariantId;
  isEditMode: boolean;
  setEditMode: (next: boolean) => void;
  store: CopyStore;
  activeSession: ActiveEditSession | null;
  draftText: string | null;
  registerNode: (meta: CopyNodeMeta) => void;
  getValue: (id: string, defaultText: string) => string;
  isModified: (id: string, defaultText: string) => boolean;
  getEntry: (id: string) => CopyNodeState | undefined;
  startEditing: (session: ActiveEditSession) => void;
  updateDraft: (id: string, nextText: string) => void;
  commitEdit: (id: string, finalText: string, meta: CopyNodeMeta, instanceId?: string) => void;
  cancelActiveEdit: () => void;
  undo: (id: string) => void;
  redo: (id: string) => void;
  revertToOriginal: (id: string) => void;
  restoreRevision: (id: string, revIndex: number) => void;
  resetAllCopy: () => void;
  getCopyEditsBundle: () => CopyEditsBundle | undefined;
  importCopyEdits: (bundle: CopyEditsBundle) => number;
  jumpToEntry: (id: string, route: string) => void;
  panelAdapter: CopyEditorPanelAdapter;
}

export const CopyEditorContext = createContext<CopyEditorContextValue | null>(null);

export function useCopyEditor(): CopyEditorContextValue {
  const ctx = useContext(CopyEditorContext);
  if (!ctx) {
    throw new Error('useCopyEditor must be used inside <CopyEditorProvider>');
  }
  return ctx;
}
