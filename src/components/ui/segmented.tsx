import clsx from 'clsx';

type Props<T extends string | number> = {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Pill-shaped group of buttons where one is active. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: Props<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={clsx(
        'pointer-events-auto flex gap-1 rounded-[30px] bg-white p-[5px] shadow-float',
        className,
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={clsx(
            'min-h-12 rounded-full px-3.5 font-semibold transition-colors duration-250 desk:px-5',
            option.value === value ? 'bg-brand text-white' : 'bg-white text-brand hover:bg-paper',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
