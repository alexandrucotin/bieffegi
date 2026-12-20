import type {
  Company,
  Contact,
  Design,
  Home,
  Machine,
  MachinesPage,
  Media,
  Setting,
} from '@/payload-types';

/** A document as the pages use it, whether it comes from Payload or from the static files. */
type Content<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt' | '_status'>;

export type HomeContent = Content<Home>;
export type MachinesPageContent = Content<MachinesPage>;
export type DesignContent = Content<Design>;
export type CompanyContent = Content<Company>;
export type ContactContent = Content<Contact>;
export type SettingsContent = Content<Setting>;
export type MachineContent = Content<Omit<Machine, 'compareWith'>> & {
  /** Slug of the machine whose page also covers this one. */
  compareWith?: string | null;
};

export type Family = Machine['family'];
export type Section = NonNullable<Home['sections']>[number];
export type PhotoField = number | Media | null | undefined;
