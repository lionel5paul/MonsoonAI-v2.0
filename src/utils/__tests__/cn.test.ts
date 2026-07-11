import { describe, it, expect } from 'vitest';
import { cn } from '../cn';

describe('cn utility', () => {
  it('combines string classes correctly', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('filters out falsy values', () => {
    expect(cn('class1', null, undefined, false, 'class2')).toBe('class1 class2');
  });

  it('handles object classes correctly', () => {
    expect(cn('class1', { active: true, disabled: false }, 'class2')).toBe('class1 active class2');
  });

  it('returns empty string if no valid classes are provided', () => {
    expect(cn(null, undefined, false)).toBe('');
  });
});
