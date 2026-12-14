import type { ReactNode } from 'react';
export function BaseLayout({ children }: { children?: ReactNode }) {
  return <div className="flex min-h-svh justify-center bg-page font-sans text-primary antialiased [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-accent [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-accent [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-4 [&_input:focus-visible]:outline-accent">{children}</div>;
}
