import { describe, expect, it } from 'vitest';
import { resumeError } from './career-form';

const file = (name: string, size: number) => ({ name, size });

describe('resumeError', () => {
  it('asks for a file when none is chosen', () => {
    expect(resumeError(undefined)).toBe('Please attach your resume.');
  });

  it('accepts PDF, DOC and DOCX up to 10 MB', () => {
    expect(resumeError(file('cv.pdf', 1_000))).toBe('');
    expect(resumeError(file('CV.DOCX', 10 * 1024 * 1024))).toBe('');
    expect(resumeError(file('cv.doc', 5))).toBe('');
  });

  it('rejects other file types', () => {
    expect(resumeError(file('cv.png', 1_000))).toBe('Please upload a PDF, DOC or DOCX file.');
    expect(resumeError(file('cv', 1_000))).toBe('Please upload a PDF, DOC or DOCX file.');
  });

  it('rejects files over 10 MB', () => {
    expect(resumeError(file('cv.pdf', 10 * 1024 * 1024 + 1))).toBe('The file is larger than 10 MB.');
  });
});
