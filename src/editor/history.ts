import type { EditorDoc, EditorSnapshot } from './document';
import { cloneDoc } from './document';

/** Undo/redo stack for editor documents. */
export class History {
  private undoStack: EditorSnapshot[] = [];
  private redoStack: EditorSnapshot[] = [];
  private pending: EditorSnapshot | null = null;

  begin(doc: EditorDoc, selection: string | null): void {
    this.pending = { doc: cloneDoc(doc), selection: selection ?? null };
  }

  /** Commit the pending edit. Returns true when the document changed. */
  commit(doc: EditorDoc, selection: string | null): boolean {
    if (!this.pending) return false;
    const before = this.pending;
    this.pending = null;
    if (
      JSON.stringify(before.doc) === JSON.stringify(doc) &&
      before.selection === (selection ?? null)
    ) {
      return false;
    }
    this.undoStack.push(before);
    if (this.undoStack.length > 80) this.undoStack.shift();
    this.redoStack.length = 0;
    return true;
  }

  cancel(): void {
    this.pending = null;
  }

  undo(doc: EditorDoc, selection: string | null): EditorSnapshot | null {
    const prev = this.undoStack.pop();
    if (!prev) return null;
    this.redoStack.push({ doc: cloneDoc(doc), selection: selection ?? null });
    return prev;
  }

  redo(doc: EditorDoc, selection: string | null): EditorSnapshot | null {
    const next = this.redoStack.pop();
    if (!next) return null;
    this.undoStack.push({ doc: cloneDoc(doc), selection: selection ?? null });
    return next;
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  reset(): void {
    this.undoStack = [];
    this.redoStack = [];
    this.pending = null;
  }
}
