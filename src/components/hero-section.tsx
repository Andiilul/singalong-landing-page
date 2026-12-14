import { useState } from "react";
import { Icon } from "./icon";
import { projectLinks } from "../project-links";
const demoLyrics = [
	"Stay a little longer",
	"Let the music guide you",
	"Lost in the moment",
];
export function Hero() {
	const [playing, setPlaying] = useState(true);
	const [progress, setProgress] = useState(45);
	const [line, setLine] = useState(0);
	function changeLine(direction: number) {
		setLine(
			(current) =>
				(current + direction + demoLyrics.length) % demoLyrics.length,
		);
		setProgress(0);
	}
	return (
		<section
			id="home"
			className="flex scroll-mt-6 flex-col items-stretch justify-between gap-8 pt-1.5 lg:flex-row lg:items-center lg:gap-9"
			aria-labelledby="hero-title"
		>
			<div className="flex min-w-0 flex-col items-start gap-4 lg:basis-[46%] lg:gap-4.5 2xl:basis-[43%]">
				<p className="text-[13px] font-bold tracking-wide text-secondary uppercase sm:text-[17px]">
					Spotify lyrics, anywhere
				</p>
				<h1
					id="hero-title"
					className="text-[48px] leading-[1.03] font-extrabold tracking-[-2px] sm:text-[64px] lg:text-[clamp(46px,5.1vw,72px)] lg:tracking-[-2.8px]"
				>
					Your lyrics.
					<br />
					Above the
					<br />
					<span className="text-accent">game.</span>
				</h1>
				<p className="max-w-[550px] text-lg leading-relaxed text-secondary sm:text-xl lg:max-w-[480px]">
					Sing along without switching windows. A simple lyric overlay for
					Spotify Desktop.
				</p>
				<div className="flex w-full flex-col gap-3 pt-2 sm:w-auto">
					<div className="flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center 2xl:flex-nowrap">
						<a
							className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-4 py-3 text-center font-semibold text-on-accent transition-colors hover:bg-accent-hover motion-reduce:transition-none"
							href={projectLinks.download}
							target="_blank"
							rel="noreferrer"
						>
							<Icon name="download" />
							Download for Windows
						</a>
						<a
							className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-accent px-4 py-3 text-center font-semibold text-primary transition-colors hover:bg-card motion-reduce:transition-none"
							href={projectLinks.github}
							target="_blank"
							rel="noreferrer"
						>
							<Icon name="code" />
							View on GitHub
						</a>
					</div>
					<p className="text-sm text-secondary">Windows 10+ · Free to use</p>
				</div>
			</div>

			<div
				className="relative flex aspect-[1.15] w-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border-2 border-accent bg-card p-2.5 text-[#f5f1ff] sm:aspect-[1.64] sm:p-4 lg:w-auto lg:flex-[1_1_54%]"
				aria-label="Interactive lyric overlay demo with landscape placeholder"
			>
				<div
					className="absolute inset-0 overflow-hidden bg-linear-to-b from-[#7164a9] via-[#ba92c6] to-[#302940]"
					aria-hidden="true"
				>
					<div className="absolute top-[5%] right-[12%] aspect-square w-2/5 rounded-full bg-radial from-[#f3c4d5]/40 to-transparent to-65%" />
					<div className="absolute inset-0 translate-y-[12%] bg-linear-to-br from-[#d4b9e0] via-[#8a79aa] to-[#615a86] [clip-path:polygon(0_90%,18%_60%,27%_69%,40%_40%,49%_57%,65%_13%,75%_48%,84%_36%,100%_70%,100%_100%,0_100%)]" />
					<div className="absolute inset-0 -translate-x-[12%] translate-y-[34%] scale-x-140 bg-linear-to-br from-[#74678f] to-[#423e61] [clip-path:polygon(0_90%,18%_60%,27%_69%,40%_40%,49%_57%,65%_13%,75%_48%,84%_36%,100%_70%,100%_100%,0_100%)]" />
					<div className="absolute inset-0 translate-x-[10%] translate-y-[55%] scale-x-150 bg-[#262c42] [clip-path:polygon(0_90%,18%_60%,27%_69%,40%_40%,49%_57%,65%_13%,75%_48%,84%_36%,100%_70%,100%_100%,0_100%)]" />
					<span className="absolute top-[42%] w-full text-center text-[10px] tracking-[3px] text-[#f5f1ff]/60">
						YOUR WORLD. YOUR SOUNDTRACK.
					</span>
				</div>
				<div className="relative flex items-center gap-2 self-start rounded-md bg-[#17121e]/45 px-2.5 py-2 text-[11px] backdrop-blur-md">
					<span className="size-1.5 rounded-full bg-[#bba6ff]" />
					Overlay preview
				</div>
				<div className="relative flex flex-col items-center gap-3 rounded-xl bg-[#100e19]/80 p-3 text-center backdrop-blur-md sm:px-5 sm:py-4">
					<div className="flex w-full flex-col gap-1" aria-live="polite">
						<p className="text-[11px] text-[#ded7eb]">Your favorite song</p>

						<h2 className="text-lg leading-tight font-bold tracking-tight sm:text-2xl">
							{demoLyrics[line]}
						</h2>

						<p className="text-sm text-[#ded7eb]">
							{demoLyrics[(line + 1) % demoLyrics.length]}
						</p>
					</div>

					<input
						className="h-1.5 w-full min-w-0 cursor-pointer appearance-none rounded-lg accent-accent [&::-webkit-slider-thumb]:size-2.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent [&::-moz-range-thumb]:size-2.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-accent"
						type="range"
						min="0"
						max="100"
						value={progress}
						onChange={(event) => setProgress(Number(event.target.value))}
						aria-label="Demo playback position"
						style={{
							background: `linear-gradient(to right, var(--accent) ${progress}%, rgb(255 255 255 / 25%) ${progress}%)`,
						}}
					/>

					<div className="flex items-center justify-center gap-4">
						<button
							className="flex min-h-9 min-w-7 cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-2 text-inherit hover:text-[#bba6ff] [&_svg]:size-4.5"
							type="button"
							aria-label="Previous demo lyric"
							onClick={() => changeLine(-1)}
						>
							<Icon name="previous" />
						</button>

						<button
							className="flex min-h-9 min-w-7 cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-2 text-inherit hover:text-[#bba6ff] [&_svg]:size-4.5"
							type="button"
							aria-label={playing ? "Pause demo" : "Play demo"}
							aria-pressed={playing}
							onClick={() => setPlaying((current) => !current)}
						>
							<Icon name={playing ? "pause" : "play"} />
						</button>

						<button
							className="flex min-h-9 min-w-7 cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-2 text-inherit hover:text-[#bba6ff] [&_svg]:size-4.5"
							type="button"
							aria-label="Next demo lyric"
							onClick={() => changeLine(1)}
						>
							<Icon name="next" />
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
