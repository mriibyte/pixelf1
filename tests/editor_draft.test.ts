import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearEditorDraft,
  EDITOR_DRAFT_KEY,
  isEditorDirty,
  LEGACY_EDITOR_DRAFT_KEY,
  loadEditorDraft,
  NEW_TRACK_DRAFT_KEY,
  saveEditorDraft,
  trackDraftKey,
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

  it('keeps new-track and saved-track drafts in separate slots', () => {
    const newDoc = blankDoc('New Track Draft');
    newDoc.name = 'New Track Edited';
    const a = blankDoc('Saved A');
    a.id = 'saved-a';
    a.name = 'Saved A Edited';
    const b = blankDoc('Saved B');
    b.id = 'saved-b';
    b.name = 'Saved B Edited';

    saveEditorDraft(newDoc, NEW_TRACK_DRAFT_KEY);
    saveEditorDraft(a, trackDraftKey('saved-a'));
    saveEditorDraft(b, trackDraftKey('saved-b'));

    expect(loadEditorDraft(NEW_TRACK_DRAFT_KEY)).toEqual(newDoc);
    expect(loadEditorDraft(trackDraftKey('saved-a'))).toEqual(a);
    expect(loadEditorDraft(trackDraftKey('saved-b'))).toEqual(b);
    expect(loadEditorDraft(trackDraftKey('missing'))).toBeNull();

    clearEditorDraft(trackDraftKey('saved-a'));
    expect(loadEditorDraft(trackDraftKey('saved-a'))).toBeNull();
    expect(loadEditorDraft(trackDraftKey('saved-b'))).toEqual(b);
    expect(loadEditorDraft(NEW_TRACK_DRAFT_KEY)).toEqual(newDoc);
  });

  it('does not restore a saved track draft for a new track', () => {
    const savedDoc = blankDoc('Saved Track');
    savedDoc.id = 'saved-a';
    savedDoc.name = 'Saved Track Edited';
    saveEditorDraft(savedDoc, trackDraftKey('saved-a'));

    expect(loadEditorDraft(NEW_TRACK_DRAFT_KEY, ['saved-a'])).toBeNull();
    expect(loadEditorDraft(trackDraftKey('saved-a'), ['saved-a'])).toEqual(savedDoc);
  });

  it('migrates a legacy single draft only to its matching slot', () => {
    const legacy = blankDoc('Legacy Saved');
    legacy.id = 'legacy-id';
    legacy.name = 'Legacy Edited';
    localStorage.setItem(LEGACY_EDITOR_DRAFT_KEY, JSON.stringify({ savedAt: 1, doc: legacy }));

    expect(loadEditorDraft(trackDraftKey('legacy-id'), ['legacy-id'])).toEqual(legacy);
    expect(localStorage.getItem(LEGACY_EDITOR_DRAFT_KEY)).toBeNull();
    expect(loadEditorDraft(NEW_TRACK_DRAFT_KEY, ['legacy-id'])).toBeNull();
  });
});
