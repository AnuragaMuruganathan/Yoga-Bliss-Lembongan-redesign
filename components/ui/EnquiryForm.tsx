'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Field } from './Field';
import { submitForm, type FormKind } from '@/lib/submit';
import { site } from '@/content/site';

type FieldDef = React.ComponentProps<typeof Field> & {
  wide?: boolean;
  /** Message shown when a required field is left empty. */
  errorText?: string;
  /** Short heading printed above this field to group the form. */
  group?: string;
};

type Props = { kind: Exclude<FormKind, 'newsletter'>; fields: FieldDef[]; submitLabel: string; doneText: string; id?: string };

/** Validated form with inline errors and a success state. Delivery goes through lib/submit. */
export function EnquiryForm({ kind, fields, submitLabel, doneText, id }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'done' | 'mailed'>('idle');
  const heading = useRef<HTMLParagraphElement>(null);
  const finished = state === 'done' || state === 'mailed';

  useEffect(() => {
    if (finished) heading.current?.focus();
  }, [finished]);

  return (
    <div id={id} tabIndex={id ? -1 : undefined} className="outline-none">
      {/* Mounted from the start so the result is announced */}
      <div role="status" aria-live="polite">
        {finished && (
          <div className="bg-mint p-8">
            <p ref={heading} tabIndex={-1} className="t-h2 outline-none">
              {state === 'mailed' ? 'Almost there.' : 'Thank you.'}
            </p>
            <p className="mt-3 max-w-[44ch]">
              {state === 'mailed' ? `Your email app has opened with your message filled in. Press send there and it reaches us at ${site.email}.` : doneText}
            </p>
          </div>
        )}
      </div>

      {!finished && (
        <form
          noValidate
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const data: Record<string, string> = {};
            const next: Record<string, string> = {};
            for (const f of fields) {
              const v = String(fd.get(f.name) ?? '').trim();
              data[f.name] = v;
              if (f.required && !v) next[f.name] = f.errorText ?? 'This field is required.';
              else if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) next[f.name] = 'Please enter a valid email address.';
            }
            setErrors(next);
            if (Object.keys(next).length) {
              e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
              return;
            }
            setState('sending');
            try {
              const res = await submitForm(kind, data);
              setState(!res.ok ? 'failed' : res.via === 'mail' ? 'mailed' : 'done');
            } catch {
              setState('failed');
            }
          }}
          className="grid gap-5 sm:grid-cols-2"
        >
          <p className="t-small text-muted sm:col-span-2">
            <span aria-hidden="true" className="text-mint-deep">*</span> Required
          </p>
          {fields.map(({ wide, errorText: _e, group, ...f }, i) => (
            <Fragment key={f.name}>
              {group && <h3 className="t-lead mt-4 font-display font-bold sm:col-span-2">{group}</h3>}
              <div data-reveal style={{ ['--i' as string]: i }} className={wide ? 'sm:col-span-2' : ''}>
                <Field {...f} error={errors[f.name]} />
              </div>
            </Fragment>
          ))}
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={state === 'sending'} className="btn min-h-14 disabled:opacity-60">
              {state === 'sending' ? 'Sending…' : submitLabel} <span className="arrow">→</span>
            </button>
            <p aria-live="polite" className={state === 'failed' ? 't-small font-semibold text-[#b3412b]' : 't-small text-muted'}>
              {state === 'failed' ? (
                <>
                  Sending failed. Please email us directly at{' '}
                  <a href={`mailto:${site.email}`} className="break-all underline">
                    {site.email}
                  </a>
                  .
                </>
              ) : (
                'We reply within 24–48 hours, in the order emails arrive.'
              )}
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
