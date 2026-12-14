import type { ReactNode } from "react";
type IconName =
	| "spotify"
	| "windows"
	| "download"
	| "code"
	| "gamepad"
	| "sliders"
	| "music"
	| "play"
	| "pause"
	| "previous"
	| "next";
const paths: Record<IconName, ReactNode> = {
	spotify: <><circle cx="12" cy="12" r="10" /><path d="M6 9c4-1.5 8-1 12 1M7 12c3-1 6.5-.5 10 1M8 15c2.5-.7 5-.3 8 1" /></>,
	windows: <><path d="m3 5 8-1v7H3Zm10-1 8-1v8h-8ZM3 13h8v7l-8-1Zm10 0h8v8l-8-1Z" /></>,
	download: (
		<>
			<path d="M12 3v12m-5-5 5 5 5-5" />
			<path d="M4 15v5h16v-5" />
		</>
	),
	code: <path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18" />,
	gamepad: (
		<>
			<path d="M7 6h10c3 0 4 3 5 10s-3 5-6 1H8c-3 4-7 6-6-1S4 6 7 6Z" />
			<path d="M6 10v5m-2.5-2.5h5M16 11h.01M19 14h.01" />
		</>
	),
	sliders: (
		<>
			<path d="M2 5h5m4 0h11M2 12h11m4 0h5M2 19h5m4 0h11" />
			<circle cx="9" cy="5" r="2" />
			<circle cx="15" cy="12" r="2" />
			<circle cx="9" cy="19" r="2" />
		</>
	),
	music: (
		<>
			<path d="M9 18V5l12-3v13M9 9l12-3" />
			<ellipse cx="5" cy="18" rx="4" ry="3" />
			<ellipse cx="17" cy="15" rx="4" ry="3" />
		</>
	),
	play: <path d="m8 4 12 8-12 8Z" />,
	pause: <path d="M8 4v16M16 4v16" />,
	previous: <path d="M5 5v14m14-14L7 12l12 7Z" />,
	next: <path d="M19 5v14M5 5l12 7-12 7Z" />,
};
export function Icon({ name }: { name: IconName }) {
	return (
		<svg
			className="shrink-0"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{paths[name]}
		</svg>
	);
}
