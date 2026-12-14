import type { ReactNode } from 'react';
export function BaseContainer({ children }: { children?: ReactNode }) {
  return <div className="flex w-full max-w-[1440px] flex-col gap-8 px-5 pt-6 pb-7 sm:gap-10 sm:px-6 md:px-8 lg:gap-13 xl:px-16 2xl:gap-15">{children}</div>;
}
