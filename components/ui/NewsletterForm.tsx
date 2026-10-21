'use client';
import { useEffect, useRef, useState } from 'react';
import { submitForm } from '@/lib/submit';
import { site } from '@/content/site';

const ring = 'focus-visible:shadow-[inset_0_0_0_2px_var(--color-mint)]'; // taste-skill-ignore: focus ring on a form field

type Props = { tone?: 'dark' | 'light'; /** Input above the button, for narrow columns. */ stacked?: boolean };

export function NewsletterForm({ tone = 'dark', stacked }: Props) {
  const [state, setState] = useState<'idle' | 'error' | 'failed' | 'sending' | 'done' | 'mailed'>('idle');
  const input = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const dark = tone === 'dark';
  const invalid = state === 'error' || state === 'failed';
  const finished = state === 'done' || state === 'mailed';

  useEffect(() => {
    if (finished) doneRef.current?.focus();
  }, [finished]);

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          setState('error');
          input.current?.focus();
          return;
        }
        setState('sending');
        try {
          const res = await submitForm('newsletter', { email });
          setState(!res.ok ? 'failed' : res.via === 'mail' ? 'mailed' : 'done');
        } catch {
          setState('failed');
        }
      }}
      className="w-full"
    >
      {finished ? (
        <p ref={doneRef} tabIndex={-1} className="mb-3 font-semibold outline-none">
          Join the newsletter
        </p>
      ) : (
        <label htmlFor="nl-email" className="mb-3 block font-semibold">
          Join the newsletter
        </label>
      )}
      {!finished && (
        <div className={stacked ? 'flex flex-col gap-2' : 'flex'}>
          <input
            ref={input}
            id="nl-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="you@example.com"
            aria-invalid={invalid}
            aria-describedby="nl-help"
            onInput={() => invalid && setState('idle')}
            className={`min-h-13 w-full min-w-0 px-4 text-base outline-none transition-[background-color,box-shadow] ${ring} ${
              dark ? 'bg-white/10 text-ground placeholder:text-ground/60 focus:bg-white/15' : 'bg-sand text-ink placeholder:text-muted'
            }`}
          />
          <button type="submit" disabled={state === 'sending'} className={`btn btn-mint shrink-0 disabled:opacity-60 ${stacked ? 'w-full' : ''}`}>
            {state === 'sending' ? 'Sending…' : 'Subscribe'}
          </button>
        </div>
      )}
      {/* Always mounted so screen readers announce each change */}
      <p
        id="nl-help"
        aria-live="polite"
        className={`t-small ${finished ? 'text-mint' : 'mt-2'} ${invalid ? 'text-[#ffb4a1]' : finished ? '' : dark ? 'text-ground/75' : 'text-muted'}`}
      >
        {state === 'error'
          ? 'Please enter a valid email address.'
          : state === 'failed'
            ? `Something went wrong. Email ${site.email} to join.`
            : state === 'mailed'
              ? 'Your email app has opened. Press send there to join the list.'
              : state === 'done'
                ? 'Thank you. Island news is on its way.'
                : 'We respect your privacy. Unsubscribe at any time.'}
      </p>
    </form>
  );
}
