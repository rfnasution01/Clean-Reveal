import { type FormEvent, useEffect, useState } from "react";

import { portfolio } from "@/data/portfolio";

const navItems = ["about", "skills", "projects", "experience", "contact"];

function App() {
	useRevealOnScroll();

	return (
		<main className="min-h-screen bg-white text-[#111827]">
			<Navbar />
			<Hero />
			<About />
			<Skills />
			<Projects />
			<Experience />
			<Contact />
			<Footer />
		</main>
	);
}

function useRevealOnScroll() {
	useEffect(() => {
		const elements = document.querySelectorAll<HTMLElement>(".reveal, .progress-bar");
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.16 },
		);

		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, []);
}

function Navbar() {
	const [open, setOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 h-16 border-b border-[#E5E7EB] bg-white/80 backdrop-blur-xl">
			<nav className="container flex h-full items-center justify-between">
				<a href="#hero" className="text-base font-bold tracking-tight text-[#111827]" onClick={() => setOpen(false)}>
					{portfolio.profile.name}
				</a>

				<div className="hidden items-center gap-8 text-sm font-medium text-[#6B7280] md:flex">
					{navItems.map((item) => (
						<a key={item} href={`#${item}`} className="capitalize transition hover:text-[#111827]">
							{item}
						</a>
					))}
				</div>

				<button
					className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] md:hidden"
					aria-label="Toggle navigation menu"
					onClick={() => setOpen((value) => !value)}
				>
					<span className="text-xl">{open ? "×" : "☰"}</span>
				</button>
			</nav>

			{open && (
				<div className="border-b border-[#E5E7EB] bg-white md:hidden">
					<div className="container grid gap-1 py-3">
						{navItems.map((item) => (
							<a key={item} href={`#${item}`} className="rounded-lg px-3 py-3 text-sm font-medium capitalize text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]" onClick={() => setOpen(false)}>
								{item}
							</a>
						))}
					</div>
				</div>
			)}
		</header>
	);
}

function Hero() {
	return (
		<section id="hero" className="section min-h-[calc(100vh-64px)] bg-white">
			<div className="container grid min-h-[calc(100vh-224px)] items-center gap-12 md:grid-cols-[1.12fr_0.88fr]">
				<div className="reveal">
					<p className="mb-4 text-lg font-medium leading-normal text-[#3B82F6] md:text-xl">{portfolio.profile.role}</p>
					<h1 className="max-w-3xl text-[40px] font-bold leading-[1.05] tracking-[-0.02em] text-[#111827] md:text-[64px]">
						{portfolio.profile.tagline}
					</h1>
					<p className="mt-6 max-w-2xl text-base leading-[1.6] text-[#6B7280] md:text-lg">{portfolio.profile.description}</p>
					<div className="mt-8 flex flex-wrap gap-4">
						<a className="btn-primary" href={portfolio.profile.resumeUrl} target="_blank" rel="noreferrer">Download CV</a>
						<a className="btn-ghost" href="#projects">View Projects</a>
					</div>
				</div>

				<div className="reveal flex justify-center md:justify-end">
					<div className="relative h-[280px] w-[280px] overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F9FAFB] shadow-[0_12px_24px_rgba(17,24,39,0.08)] md:h-[400px] md:w-[400px]">
						<img className="h-full w-full object-cover" src={portfolio.profile.portrait} alt={`Portrait of ${portfolio.profile.name}`} />
					</div>
				</div>
			</div>
		</section>
	);
}

function About() {
	return (
		<section id="about" className="section min-h-[80vh] bg-[#F9FAFB]">
			<div className="container grid items-center gap-10 md:grid-cols-3">
				<div className="reveal card min-h-80 overflow-hidden bg-white p-3">
					<img className="h-full min-h-80 w-full rounded-lg object-cover" src={portfolio.profile.aboutImage} alt="Frontend workspace and portfolio planning" />
				</div>
				<div className="reveal md:col-span-2">
					<p className="section-label">About Me</p>
					<h2 className="section-title mt-4">{portfolio.profile.aboutTitle}</h2>
					<p className="mt-6 text-base leading-[1.6] text-[#6B7280] md:text-lg">{portfolio.profile.about}</p>
					<p className="mt-4 text-base leading-[1.6] text-[#6B7280] md:text-lg">{portfolio.profile.aboutSecond}</p>
					<div className="mt-8 grid gap-4 sm:grid-cols-3">
						{portfolio.stats.map((stat) => (
							<div key={stat.label} className="card p-5">
								<p className="text-3xl font-bold text-[#111827]">{stat.value}</p>
								<p className="mt-2 text-sm leading-[1.5] text-[#6B7280]">{stat.label}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

function Skills() {
	return (
		<section id="skills" className="section min-h-[70vh] bg-white">
			<div className="container">
				<div className="reveal max-w-3xl">
					<h2 className="section-title">Technical Skills</h2>
					<p className="mt-4 text-base leading-[1.6] text-[#6B7280] md:text-lg">
						These are the tools and technologies I use to build clean and reliable web interfaces.
					</p>
				</div>
				<div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
					{portfolio.skills.map((skill) => (
						<div key={skill.name} className="card reveal p-6">
							<div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF6FF] text-lg font-bold text-[#3B82F6]">{skill.name.charAt(0)}</div>
							<h3 className="text-xl font-semibold leading-[1.3] text-[#111827] md:text-[22px]">{skill.name}</h3>
							<div className="mt-4 flex items-center justify-between text-sm text-[#6B7280]"><span>Progress</span><span>{skill.progress}%</span></div>
							<div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E5E7EB]"><div className="progress-bar h-full rounded-full bg-[#10B981]" style={{ "--progress": `${skill.progress}%` } as React.CSSProperties} /></div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function Projects() {
	return (
		<section id="projects" className="section min-h-[150vh] bg-[#F9FAFB]">
			<div className="container">
				<div className="reveal max-w-3xl">
					<h2 className="section-title">Selected Projects</h2>
					<p className="mt-4 text-base leading-[1.6] text-[#6B7280] md:text-lg">A collection of projects that show my ability to turn ideas into structured and usable interfaces.</p>
				</div>
				<div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{portfolio.projects.map((project) => (
						<a key={project.title} href={project.link} target="_blank" rel="noreferrer" className="card reveal group overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,24,39,0.08)]" aria-label={`Open case study for ${project.title}`}>
							<div className="aspect-video bg-white p-3"><img className="h-full w-full rounded-lg object-cover" src={project.image} alt={`${project.title} preview`} /></div>
							<div className="p-6">
								<h3 className="text-xl font-semibold leading-[1.3] text-[#111827] md:text-[22px]">{project.title}</h3>
								<p className="mt-3 text-sm leading-[1.5] text-[#6B7280]">{project.description}</p>
								<div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#6B7280]">{tag}</span>)}</div>
								<p className="mt-6 text-sm font-semibold text-[#3B82F6] group-hover:text-[#2563EB]">View Case →</p>
							</div>
						</a>
					))}
				</div>
			</div>
		</section>
	);
}

function Experience() {
	return (
		<section id="experience" className="section min-h-screen bg-white">
			<div className="container">
				<div className="reveal max-w-3xl">
					<h2 className="section-title">Experience</h2>
					<p className="mt-4 text-base leading-[1.6] text-[#6B7280] md:text-lg">My learning journey includes academic projects, internships, and hands-on product development experience.</p>
				</div>
				<div className="relative mt-10 grid gap-6 pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-[#E5E7EB]">
					{portfolio.experience.map((item) => (
						<div key={`${item.role}-${item.company}`} className="reveal relative">
							<span className="absolute -left-[29px] top-6 h-4 w-4 rounded-full border-4 border-white bg-[#3B82F6]" />
							<div className="card p-6">
								<div className="flex flex-wrap items-start justify-between gap-3">
									<div><h3 className="text-xl font-semibold text-[#111827] md:text-[22px]">{item.role}</h3><p className="mt-1 font-medium text-[#3B82F6]">{item.company}</p></div>
									<span className="rounded-full bg-[#F9FAFB] px-3 py-1 text-sm text-[#6B7280]">{item.period}</span>
								</div>
								<ul className="mt-5 grid gap-2 text-sm leading-[1.5] text-[#6B7280]">{item.details.map((detail) => <li key={detail}>- {detail}</li>)}</ul>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function Contact() {
	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const name = String(form.get("name") || "").trim();
		const email = String(form.get("email") || "").trim();
		const subject = String(form.get("subject") || "Portfolio Inquiry").trim();
		const message = String(form.get("message") || "").trim();
		const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
		window.location.href = `mailto:${portfolio.contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
	}

	return (
		<section id="contact" className="section min-h-[70vh] bg-[#F9FAFB]">
			<div className="container grid gap-8 md:grid-cols-2">
				<div className="reveal">
					<h2 className="section-title">{portfolio.contact.cta}</h2>
					<p className="mt-4 text-base leading-[1.6] text-[#6B7280] md:text-lg">{portfolio.contact.description}</p>
					<div className="mt-8 grid gap-3 text-[#6B7280]"><a href={`mailto:${portfolio.contact.email}`} className="hover:text-[#111827]">{portfolio.contact.email}</a><a href={`https://${portfolio.contact.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-[#111827]">{portfolio.contact.linkedin}</a></div>
					<a className="btn-primary mt-8 inline-flex" href={`https://wa.me/${portfolio.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">Contact via WhatsApp</a>
				</div>
				<form className="card reveal grid gap-4 p-6" onSubmit={handleSubmit}>
					<input className="form-field" name="name" placeholder="Nama" required />
					<input className="form-field" name="email" placeholder="Email" type="email" required />
					<input className="form-field" name="subject" placeholder="Subjek" required />
					<textarea className="form-field min-h-32 resize-y" name="message" placeholder="Pesan" required />
					<button className="btn-primary" type="submit">Send Message</button>
				</form>
			</div>
		</section>
	);
}

function Footer() {
	return (
		<footer className="bg-white py-8">
			<div className="container flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-8 text-sm text-[#6B7280] md:flex-row">
				<p>© 2026 Rivai Nasution. Designed with clarity, built with care.</p>
				<div className="flex gap-4">{portfolio.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="hover:text-[#111827]">{social.label}</a>)}</div>
			</div>
		</footer>
	);
}

export default App;
