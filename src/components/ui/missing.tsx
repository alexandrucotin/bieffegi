/** Marks a value the company still has to provide. Switched off from the company settings. */
export function Missing({ children = 'da completare' }: { children?: string }) {
  return <span className="rounded-md bg-todo-bg px-2 py-0.5 text-todo">{children}</span>;
}
