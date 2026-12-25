import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearEditorDraft,
  EDITOR_DRAFT_KEY,
  isEditorDirty,
  loadEditorDraft,
  saveEditorDraft,
} from '../src/editor/editor';
import { blankDoc, cloneDoc } from '../src/editor/document';
import { installLocalStorage } from './helpers';

beforeEach(() => {
  installLocalStorage();
});

describe('Track Studio draft and unsaved changes', () => {
  it('autosaves and restores an editor draft', () => {
    const doc = blankDoc('Draft Circuit');
    const snapshot = JSON.stringify(cloneDoc(doc));
    expect(isEditorDirty(doc, snapshot)).toBe(false);
    doc.name = 'Changed Circuit';
    expect(isEditorDirty(doc, snapshot)).toBe(true);
    saveEditorDraft(doc);
    expect(loadEditorDraft()).toEqual(doc);
    clearEditorDraft();
    expect(loadEditorDraft()).toBeNull();
    expect(localStorage.getItem(EDITOR_DRAFT_KEY)).toBeNull();
  });

  it('ignores a malformed draft', () => {
    localStorage.setItem(EDITOR_DRAFT_KEY, '{"doc":{"nodes":[]}}');
    expect(loadEditorDraft()).toBeNull();
    localStorage.setItem(EDITOR_DRAFT_KEY, '{bad json');
    expect(loadEditorDraft()).toBeNull();
  });
});
