import { ThemeSwitch } from './themeSwitch';
import { projectLinks } from '../project-links';
import logo from '../assets/Logo.png';
export function Navbar() {
  return <header className="w-full"><nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-5 lg:flex-nowrap lg:gap-6">
    <a className="flex items-center gap-4 text-[27px] font-bold tracking-tight lg:text-[32px]" href="#home" aria-label="SingAlong home"><img src={logo} alt="" className="size-11 shrink-0 object-contain lg:size-13" /><span>SingAlong</span></a>
    <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-5 xl:gap-7">
      <a className="text-[15px] font-medium hover:text-accent sm:text-[17px]" href="#features">Features</a>
      <a className="text-[15px] font-medium hover:text-accent sm:text-[17px]" href={projectLinks.github} target="_blank" rel="noreferrer">GitHub</a>
      <a className="hidden min-h-12 items-center justify-center rounded-lg border border-accent px-4 py-3 text-center font-semibold text-primary transition-colors hover:bg-card motion-reduce:transition-none lg:inline-flex" href={projectLinks.download} target="_blank" rel="noreferrer">Download</a>
      <ThemeSwitch />
    </div>
  </nav></header>;
}
