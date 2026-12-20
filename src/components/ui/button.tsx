import clsx from 'clsx';
import type { ComponentProps } from 'react';
import { SmartLink } from './smart-link';

type Props = ComponentProps<typeof SmartLink> & {
  /** `light` is the white button for dark backgrounds. */
  variant?: 'brand' | 'light';
};

export function ButtonLink({ variant = 'brand', className, ...props }: Props) {
  return (
    <SmartLink
      className={clsx(
        'inline-block rounded-full px-7 py-4 text-center font-semibold transition-colors duration-250 hover:bg-accent hover:text-ink',
        variant === 'brand' ? 'bg-brand text-white' : 'bg-white text-brand',
        className,
      )}
      {...props}
    />
  );
}

export function TextLink({ variant = 'brand', className, ...props }: Props) {
  return (
    <SmartLink
      className={clsx(
        'inline-block py-2.5 font-semibold underline underline-offset-4 transition-colors duration-200',
        variant === 'brand' ? 'text-brand hover:text-link' : 'text-sky hover:text-white',
        className,
      )}
      {...props}
    />
  );
}
