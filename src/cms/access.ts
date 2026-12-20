import type { Access } from 'payload';

export const isLoggedIn: Access = ({ req }) => Boolean(req.user);

export const isAdmin: Access = ({ req }) => req.user?.role === 'admin';

/** Visitors read only what is published. */
export const publishedOrLoggedIn: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } };

/** Editors see and change only their own account. */
export const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  return req.user.role === 'admin' ? true : { id: { equals: req.user.id } };
};
