import { site } from '@/content/site';

export type FormKind = 'newsletter' | 'contact' | 'application';

/** `mail` means the visitor's email app was opened and they still have to press send there. */
export type SubmitResult = { ok: boolean; via: 'endpoint' | 'mail' };

/**
 * Single place to wire a real backend (Mailchimp, ConvertKit, Formspree, Resend…).
 * Until then it opens the visitor's mail app with the form filled in, so nothing is lost.
 */
export async function submitForm(kind: FormKind, data: Record<string, string>): Promise<SubmitResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, ...data }),
    });
    return { ok: res.ok, via: 'endpoint' };
  }

  const subject =
    kind === 'newsletter' ? 'Newsletter sign-up' : kind === 'application' ? `YTTC application: ${data.course ?? ''}` : `Enquiry from ${data.name ?? 'the website'}`;
  const body = Object.entries(data)
    .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
    .join('\n');
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { ok: true, via: 'mail' };
}
