// Shared helpers for the site's email-based forms (Book a Shoot, Contact,
// Careers, client login).

/** One email rule for every form: a dotted domain with a 2+ letter ending. */
export const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

/**
 * The same rule written for an input's `pattern` attribute. Browsers compile
 * patterns in strict ("v") mode, where `-` inside [...] must be escaped.
 */
export const EMAIL_PATTERN = '[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9\\-]+(\\.[a-zA-Z0-9\\-]+)*\\.[a-zA-Z]{2,}';

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());

/** Builds a mailto: link with an encoded subject and body. */
export const buildMailto = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Copies text to the clipboard. Returns false if the browser refuses, so the
 * caller can tell the visitor to copy it by hand.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
