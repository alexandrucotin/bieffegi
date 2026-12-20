import { machines } from './machines';
import { company, contact, design, home, machinesPage } from './pages';
import { settings } from './settings';

/** Content used while Payload is not connected, and first load of the database (pnpm seed). */
export const staticContent = { home, machinesPage, design, company, contact, settings, machines };
