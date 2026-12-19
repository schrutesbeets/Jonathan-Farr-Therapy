import type { CopyEditsBundle, CopyRevision } from '../../../design-system/schema';

export type { CopyEditsBundle, CopyRevision };

export const MAX_HISTORY_ENTRIES = 25;

export interface CopyNodeState {
  current: string;
  original: string;
  label: string;
  route: string;
  history: CopyRevision[];
  historyIndex: number;
}

export type CopyStore = Record<string, CopyNodeState>;

export interface CopyNodeMeta {
  id: string;
  label: string;
  route: string;
  defaultText: string;
}

export interface ActiveEditSession {
  id: string;
  instanceId: string;
  label: string;
  route: string;
  original: string;
  valueAtFocus: string;
  element: HTMLElement;
  singleLine: boolean;
}

export interface CopyEditorPanelEntry {
  id: string;
  label: string;
  route: string;
  current: string;
  original: string;
  historyCount: number;
}

export interface CopyEditorPanelAdapter {
  isEditMode: boolean;
  onToggleEditMode: (next: boolean) => void;
  modifiedEntries: CopyEditorPanelEntry[];
  onJumpToEntry: (id: string, route: string) => void;
  onRevertEntry: (id: string) => void;
  onResetAllCopy: () => void;
}
