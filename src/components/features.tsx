import { Icon } from "./icon";
const features = [
	{
		icon: "gamepad",
		title: "Stay in the game",
		description: "Lyrics above your apps, without the extra tabs.",
	},
	{
		icon: "sliders",
		title: "Make it yours",
		description: "Choose your palette, position, and size.",
	},
	{
		icon: "music",
		title: "Follow every line",
		description: "Current lyrics, next lines, and playback controls.",
	},
] as const;
export function Features() {
	return (
		<section
			id="features"
			className="flex scroll-mt-6 flex-col gap-6"
			aria-labelledby="features-title"
		>
			<h2
				id="features-title"
				className="text-[28px] leading-tight font-bold tracking-tight sm:text-[clamp(27px,3vw,38px)]"
			>
				Made for your next session.
			</h2>
			<div className="flex flex-col items-stretch gap-4 lg:flex-row lg:gap-6">
				{features.map(({ icon, title, description }) => (
					<article
						className="flex min-w-0 flex-1 items-start gap-6 rounded-xl border border-border bg-linear-to-br from-surface to-card p-6 lg:gap-4 lg:px-4.5 xl:gap-6 xl:px-6 xl:py-7 [&>svg]:size-10 [&>svg]:text-accent lg:[&>svg]:size-8 xl:[&>svg]:size-11"
						key={title}
					>
						<Icon name={icon} />
						<div className="flex flex-col gap-2">
							<h3 className="text-[22px] leading-tight font-bold tracking-tight lg:text-[19px] xl:text-[22px]">
								{title}
							</h3>
							<p className="text-[17px] leading-relaxed text-secondary lg:text-[15px] xl:text-[17px]">
								{description}
							</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
