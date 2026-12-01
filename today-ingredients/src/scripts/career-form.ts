/**
 * Career application form (fields follow the reference https://chemlab.sites.locus-t.com/career).
 * Client-side only, like the enquiry form: it validates and shows a confirmation, nothing is sent.
 * A backend that emails the application and resume to HR is needed before launch.
 */
const MAX_RESUME_BYTES = 10 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|docx?)$/i;

/** Error text for the chosen resume file, or '' when it is fine. */
export function resumeError(file: { name: string; size: number } | undefined): string {
  if (!file) return 'Please attach your resume.';
  if (!RESUME_TYPES.test(file.name)) return 'Please upload a PDF, DOC or DOCX file.';
  if (file.size > MAX_RESUME_BYTES) return 'The file is larger than 10 MB.';
  return '';
}

const MESSAGES: Record<string, string> = {
  name: 'Please enter your full name.',
  phone: 'Please enter your phone number.',
  email: 'Please enter a valid email address.',
  position: 'Please choose a position.',
};

export function initCareerForm(form: HTMLFormElement): void {
  const fields = form.querySelector<HTMLElement>('[data-career-fields]')!;
  const done = form.querySelector<HTMLElement>('[data-career-done]')!;
  const resume = form.querySelector<HTMLInputElement>('input[name="resume"]')!;
  const fileName = form.querySelector<HTMLElement>('[data-file-name]')!;
  const fileHint = fileName.textContent ?? '';
  const position = form.querySelector<HTMLSelectElement>('select[name="position"]')!;

  const setError = (el: HTMLElement, text: string) => {
    el.setAttribute('aria-invalid', String(Boolean(text)));
    const err = form.querySelector<HTMLElement>(`[data-err="${el.getAttribute('name')}"]`);
    if (err) err.textContent = text;
  };

  const check = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string => {
    if (el.name === 'resume') return resumeError((el as HTMLInputElement).files?.[0]);
    if (!el.required) return '';
    return el.value.trim() !== '' && el.checkValidity() ? '' : (MESSAGES[el.name] ?? 'This field is required.');
  };

  resume.addEventListener('change', () => {
    const file = resume.files?.[0];
    fileName.textContent = file ? file.name : fileHint;
    setError(resume, file ? resumeError(file) : '');
  });

  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.getAttribute('aria-invalid') === 'true' && el.name !== 'resume') setError(el, check(el));
  });

  // "Apply Now" in a job card picks that position in the form.
  document.querySelectorAll<HTMLAnchorElement>('[data-apply]').forEach((link) => {
    link.addEventListener('click', () => {
      position.value = link.dataset.apply ?? '';
      setError(position, '');
      // Move focus after the scroll to #apply so keyboard users land in the form.
      setTimeout(() => form.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true }), 400);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Honeypot: a filled "website" field means a bot; pretend success.
    const trap = form.querySelector<HTMLInputElement>('input[name="website"]');
    let firstBad: HTMLElement | null = null;
    if (!trap?.value) {
      form.querySelectorAll<HTMLInputElement>('input[name]:not([name="website"]), select[name], textarea[name]').forEach((el) => {
        const text = check(el);
        setError(el, text);
        if (text && !firstBad) firstBad = el;
      });
    }
    if (firstBad) {
      (firstBad as HTMLElement).focus();
      return;
    }
    fields.hidden = true;
    done.hidden = false;
    done.focus();
  });
}
