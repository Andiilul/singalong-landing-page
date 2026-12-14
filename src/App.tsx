import { Hero } from "./components/hero-section";
import { BaseContainer } from "./components/layout/base-container";
import { BaseLayout } from "./components/layout/base-layout";
import { Navbar } from "./components/site-navbar";
import { Features } from "./components/features";
import { About } from "./components/about";
import { projectLinks } from "./project-links";
function App() {
	return (
		<BaseLayout>
			<BaseContainer>
				<Navbar />
				<main className="flex flex-col gap-10 lg:gap-14">
					<Hero />
					<About />
					<Features />
				</main>
				<footer className="flex flex-col items-start justify-between gap-4 border-t border-border-highlight pt-6 text-[15px] text-secondary sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
					<a className="text-[22px] font-bold tracking-tight text-primary" href="#home">
						SingAlong
					</a>
					<p>Built by Andiilul</p>
					<div className="flex items-center gap-6 lg:gap-9 [&_a:hover]:text-accent">
						<a href={projectLinks.github} target="_blank" rel="noreferrer">
							GitHub
						</a>
						<a href="https://lrclib.net" target="_blank" rel="noreferrer">
							Lyrics by LRCLIB
						</a>
					</div>
				</footer>
			</BaseContainer>
		</BaseLayout>
	);
}
export default App;
