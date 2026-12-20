import type { SettingsContent } from '@/content/types';
import { SmartLink } from '../ui/smart-link';
import { NAVIGATION } from './navigation';

type Props = { settings: SettingsContent; machines: { name: string; slug: string }[] };

export function Footer({ settings, machines }: Props) {
  const [range, ...pages] = NAVIGATION;
  const links = [
    range,
    ...machines.map(({ name, slug }) => ({ label: name, href: `/macchine/${slug}` })),
    ...pages,
    ...(settings.instagram ? [{ label: 'Instagram', href: settings.instagram }] : []),
  ];

  return (
    <footer data-page className="relative bg-ink px-page pb-7 text-small text-mist">
      <div className="flex flex-wrap justify-between gap-x-14 gap-y-7 border-t border-[#39434e] pt-8">
        <p className="leading-[1.6]">
          {settings.name}
          <br />
          {settings.address}
          <br />
          P.IVA {settings.vat}
        </p>
        <nav aria-label="Pagine" className="flex max-w-[620px] flex-wrap gap-x-7 gap-y-1">
          {links.map(({ label, href }) => (
            <SmartLink
              key={href}
              href={href}
              className="py-2 text-paper transition-colors duration-200 hover:text-sky"
            >
              {label}
            </SmartLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
