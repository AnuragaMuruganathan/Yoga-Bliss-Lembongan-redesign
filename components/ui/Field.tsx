type Props = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  textarea?: boolean;
  options?: string[];
  autoComplete?: string;
  help?: string;
  defaultValue?: string;
};

export function Field({ label, name, type = 'text', required, error, textarea, options, autoComplete, help, defaultValue }: Props) {
  const id = `f-${name}`;
  const describedBy = [error && `${id}-err`, help && `${id}-help`].filter(Boolean).join(' ') || undefined;
  const base =
    'w-full bg-ground px-4 text-base text-ink outline-none transition-[box-shadow,background-color] placeholder:text-muted focus:shadow-[inset_0_0_0_2px_var(--color-mint-deep)]'; // taste-skill-ignore: focus ring on a form field
  const errCls = error ? 'shadow-[inset_0_0_0_2px_#b3412b]' : ''; // taste-skill-ignore: error ring on a form field
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-mint-deep"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>
      {options ? (
        <select id={id} name={name} required={required} defaultValue={defaultValue ?? ''} aria-invalid={!!error} aria-describedby={describedBy} className={`${base} ${errCls} min-h-13 cursor-pointer`}>
          <option value="" disabled>
            Choose one
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : textarea ? (
        <textarea id={id} name={name} required={required} rows={5} aria-invalid={!!error} aria-describedby={describedBy} className={`${base} ${errCls} py-3`} />
      ) : (
        <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} spellCheck={type === 'email' ? false : undefined} aria-invalid={!!error} aria-describedby={describedBy} className={`${base} ${errCls} min-h-13`} />
      )}
      {help && (
        <p id={`${id}-help`} className="t-small text-muted">
          {help}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="t-small font-semibold text-[#b3412b]">
          {error}
        </p>
      )}
    </div>
  );
}
