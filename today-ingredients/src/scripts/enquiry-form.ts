/**
 * Two-step enquiry form behaviour. Client-side only: nothing is sent.
 * Step 2 rules (Figma annotation on 4172:2435):
 *  - "Product Enquiry"        -> show Interested Products (multi-select)
 *  - "Export / Distribution"  -> show Destination Address
 *  - "OEM / Custom Formulation", "General Enquiry" -> message field only
 */
export function initEnquiryForm(form: HTMLFormElement): void {
  const step1 = form.querySelector<HTMLElement>('[data-step="1"]')!;
  const step2 = form.querySelector<HTMLElement>('[data-step="2"]')!;
  const actions1 = form.querySelector<HTMLElement>('[data-actions="1"]')!;
  const actions2 = form.querySelector<HTMLElement>('[data-actions="2"]')!;
  const dots = form.querySelectorAll<HTMLElement>('[data-dot]');
  const done = form.querySelector<HTMLElement>('.done')!;
  const steps = form.querySelector<HTMLElement>('.steps')!;

  const validate = (scope: HTMLElement): boolean => {
    let firstBad: HTMLElement | null = null;
    scope.querySelectorAll<HTMLInputElement>('input[required], textarea[required], select[required]').forEach((el) => {
      if (el.closest('[hidden]')) return;
      const ok = el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && el.checkValidity();
      if (el.type === 'checkbox') {
        const wrap = el.closest('.choice');
        if (ok) wrap?.removeAttribute('data-invalid');
        else wrap?.setAttribute('data-invalid', '');
      }
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad) (firstBad as HTMLElement).focus();
    return !firstBad;
  };

  const show = (n: 1 | 2) => {
    step1.hidden = n !== 1;
    actions1.hidden = n !== 1;
    step2.hidden = n !== 2;
    actions2.hidden = n !== 2;
    dots.forEach((d) => d.classList.toggle('is-active', d.dataset.dot === String(n)));
  };

  const applyEnquiryType = () => {
    const type = form.querySelector<HTMLInputElement>('input[name="enquiryType"]:checked')?.value;
    form.querySelectorAll<HTMLElement>('[data-when]').forEach((el) => {
      el.hidden = el.dataset.when !== type;
    });
  };

  form.querySelector('[data-next]')!.addEventListener('click', () => {
    if (validate(step1)) show(2);
  });
  form.querySelector('[data-prev]')!.addEventListener('click', () => show(1));
  form.querySelectorAll('input[name="enquiryType"]').forEach((r) => r.addEventListener('change', applyEnquiryType));
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLElement;
    if (el.getAttribute('aria-invalid') === 'true') el.setAttribute('aria-invalid', 'false');
    el.closest('.choice')?.removeAttribute('data-invalid');
  });

  // Enter inside a step-1 field moves to step 2 (with validation) instead of submitting.
  form.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key !== 'Enter' || t.tagName !== 'INPUT') return;
    if (!step1.hidden) {
      e.preventDefault();
      if (validate(step1)) show(2);
    } else if (!step2.hidden) {
      // Step 2 is only sent with the Submit button, never by Enter in a field.
      e.preventDefault();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (step2.hidden) {
      if (validate(step1)) show(2);
      return;
    }
    if (!validate(step2)) return;
    step1.hidden = step2.hidden = actions1.hidden = actions2.hidden = true;
    steps.hidden = true;
    done.hidden = false;
    done.focus();
  });

  applyEnquiryType();
}
