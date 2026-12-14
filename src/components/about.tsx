import { Icon } from "./icon";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate flex scroll-mt-6 flex-col gap-7 overflow-hidden rounded-2xl border border-border bg-linear-to-br from-surface to-card p-6 sm:p-9 lg:flex-row lg:items-start lg:gap-9 lg:p-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 -z-10 size-64 rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent sm:size-16 [&_svg]:size-8">
        <Icon name="spotify" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
      <span className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">A little closer to your music</span>
      <h2
        id="about-title"
        className="text-[28px] leading-tight font-bold tracking-tight sm:text-[clamp(27px,3vw,38px)]"
      >
        Lyrics that stay with you.
      </h2>
      <p className="max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
        SingAlong is a lightweight-feeling desktop companion that brings
        synchronized Spotify lyrics above your apps and games. Built for those
        moments when you want to sing along without switching windows—or
        memorizing every line.
      </p>
      <div className="flex flex-wrap items-center gap-2.5 pt-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-page/40 px-3 py-2 text-xs font-medium text-secondary [&_svg]:size-4">
          <Icon name="windows" />Windows
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-page/40 px-3 py-2 text-xs font-medium text-secondary [&_svg]:size-4">
          <Icon name="spotify" />Spotify Desktop
        </span>
        <a href="https://lrclib.net" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent/20 motion-reduce:transition-none [&_svg]:size-4">
          <Icon name="code" />Lyrics by LRCLIB<span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="text-sm leading-relaxed text-muted">
        Made for Windows and Spotify Desktop. Lyrics provided by LRCLIB.
      </p>
      </div>
    </section>
  );
}
