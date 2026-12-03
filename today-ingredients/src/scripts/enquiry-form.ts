import { cleanPhone, isValidEmail, isValidPhone } from './form-rules';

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

  const errorText = (el: HTMLInputElement): string => {
    if (el.type === 'checkbox') return el.checked ? '' : 'Please tick this box to continue.';
    const value = el.value.trim();
    if (!value) return el.required ? 'This field is required.' : '';
    if (el.type === 'email') return isValidEmail(value) ? '' : 'Please enter a valid email address, for example name@company.com.';
    if (el.type === 'tel') return isValidPhone(value) ? '' : 'Please enter a valid phone number (7 to 15 digits).';
    return '';
  };

  /** Error message under the field or group; '' removes it. */
  const setMessage = (anchor: HTMLElement, text: string) => {
    const wrap = anchor.closest<HTMLElement>('.field, .choice--consent')!;
    let msg = wrap.nextElementSibling?.matches('.field__err') ? (wrap.nextElementSibling as HTMLElement) : wrap.querySelector<HTMLElement>(':scope > .field__err');
    if (!msg && text) {
      msg = document.createElement('p');
      msg.className = 'field__err';
      msg.setAttribute('role', 'alert');
      if (wrap.matches('.choice--consent')) wrap.after(msg);
      else wrap.append(msg);
    }
    if (msg) msg.textContent = text;
    if (msg && !text) msg.remove();
  };

  const validate = (scope: HTMLElement): boolean => {
    let firstBad: HTMLElement | null = null;
    const visible = (el: HTMLElement) => !el.closest('[hidden]');
    scope.querySelectorAll<HTMLInputElement>('input:not([type="radio"]):not([name="products"]), textarea, select').forEach((el) => {
      if (!visible(el)) return;
      const text = errorText(el);
      if (el.type === 'checkbox') el.closest('.choice')?.toggleAttribute('data-invalid', Boolean(text));
      el.setAttribute('aria-invalid', String(Boolean(text)));
      setMessage(el, text);
      if (text && !firstBad) firstBad = el;
    });
    // At least one product when the product list is shown.
    const products = Array.from(scope.querySelectorAll<HTMLInputElement>('input[name="products"]')).filter(visible);
    if (products.length) {
      const text = products.some((p) => p.checked) ? '' : 'Please choose at least one product.';
      setMessage(products[0].closest<HTMLElement>('.choices')!, text);
      if (text && !firstBad) firstBad = products[0];
    }
    if (firstBad) (firstBad as HTMLElement).focus();
    return !firstBad;
  };

  // Only numbers (and a leading +) can be typed in the phone field.
  form.querySelectorAll<HTMLInputElement>('input[type="tel"]').forEach((el) => {
    el.addEventListener('input', () => {
      const clean = cleanPhone(el.value);
      if (clean !== el.value) el.value = clean;
    });
  });
  // Text areas start one line high, so the text sits on the underline, and grow as needed.
  form.querySelectorAll<HTMLTextAreaElement>('textarea').forEach((el) => {
    el.addEventListener('input', () => {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight + 1}px`;
    });
  });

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
    const field = el.closest<HTMLElement>('.field, .choice--consent');
    if (field && !el.matches('[type="radio"]')) setMessage(el, '');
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
