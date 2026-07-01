import { describe, expect, it } from 'vitest';
import {
  MEDIA_FILE_KINDS,
  MEDIA_TYPES,
  isClientVisibleFileKind,
  isMediaType,
} from './media';

describe('media model constants', () => {
  it('keeps future media types available while MVP can implement photo first', () => {
    expect(MEDIA_TYPES).toEqual(['photo', 'live_photo', 'video']);
    expect(isMediaType('photo')).toBe(true);
    expect(isMediaType('live_photo')).toBe(true);
    expect(isMediaType('video')).toBe(true);
    expect(isMediaType('gallery')).toBe(false);
  });

  it('distinguishes preview files from original download files', () => {
    expect(MEDIA_FILE_KINDS).toEqual(['thumbnail', 'preview', 'original', 'motion']);
    expect(isClientVisibleFileKind('thumbnail')).toBe(true);
    expect(isClientVisibleFileKind('preview')).toBe(true);
    expect(isClientVisibleFileKind('original')).toBe(false);
    expect(isClientVisibleFileKind('motion')).toBe(false);
  });
});
