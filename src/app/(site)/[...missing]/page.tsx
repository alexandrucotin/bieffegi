import { notFound } from 'next/navigation';

/** Any unknown address gets the "not found" page of the website. */
export default function MissingPage() {
  notFound();
}
