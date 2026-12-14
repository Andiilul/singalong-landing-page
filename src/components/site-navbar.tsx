import { ThemeSwitch } from './themeSwitch';
import { projectLinks } from '../project-links';
export function Navbar() {
  return <header className="w-full"><nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-5 lg:flex-nowrap lg:gap-6">
    <a className="flex items-center gap-4 text-[27px] font-bold tracking-tight lg:text-[32px]" href="#home" aria-label="SingAlong home"><span className="flex h-11 w-11 items-center justify-center gap-[5px] rounded-xl bg-linear-to-br from-accent-hover to-accent text-on-accent lg:h-12 lg:w-13 [&_i]:w-[5px] [&_i]:rounded-full [&_i]:bg-current [&_i:nth-child(1)]:h-[17px] [&_i:nth-child(2)]:h-[29px] [&_i:nth-child(3)]:h-[22px]" aria-hidden="true"><i /><i /><i /></span><span>SingAlong</span></a>
    <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-5 xl:gap-7">
      <a className="text-[15px] font-medium hover:text-accent sm:text-[17px]" href="#features">Features</a>
      <a className="text-[15px] font-medium hover:text-accent sm:text-[17px]" href={projectLinks.github} target="_blank" rel="noreferrer">GitHub</a>
      <a className="hidden min-h-12 items-center justify-center rounded-lg border border-accent px-4 py-3 text-center font-semibold text-primary transition-colors hover:bg-card motion-reduce:transition-none lg:inline-flex" href={projectLinks.download} target="_blank" rel="noreferrer">Download</a>
      <ThemeSwitch />
    </div>
  </nav></header>;
}
