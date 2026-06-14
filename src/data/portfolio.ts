export const portfolio = {
	profile: {
		name: "Rivai Nasution",
		role: "Fresh Graduate Frontend Developer",
		tagline: "Hi, I’m Rivai Nasution.",
		description:
			"I build clean, responsive, and user-friendly web interfaces with attention to detail and professional standards.",
		aboutTitle: "A detail-oriented graduate who enjoys building clean digital products.",
		about:
			"I am a fresh graduate with a strong interest in frontend development, user interface design, and building practical web applications that solve real user problems.",
		aboutSecond:
			"During my study, I worked on several academic and personal projects that helped me understand responsive layouts, component-based development, and clean code structure.",
		location: "Medan, Indonesia",
		resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
		portrait:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
		aboutImage:
			"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
	},
	socials: [
		{ label: "GitHub", href: "https://github.com/rivainasution" },
		{ label: "LinkedIn", href: "https://linkedin.com/in/rivaifnasution" },
		{ label: "Email", href: "mailto:rivaifnasution@email.com" },
	],
	stats: [
		{ value: "3+", label: "Completed Projects" },
		{ value: "6+", label: "Months Internship" },
		{ value: "10+", label: "UI Components Built" },
	],
	skills: [
		{ name: "HTML & CSS", progress: 90 },
		{ name: "JavaScript", progress: 85 },
		{ name: "React.js", progress: 80 },
		{ name: "TypeScript", progress: 75 },
		{ name: "Tailwind CSS", progress: 85 },
		{ name: "Git & GitHub", progress: 80 },
		{ name: "UI Design", progress: 70 },
		{ name: "Responsive Design", progress: 85 },
	],
	projects: [
		{
			title: "Digital Village Dashboard",
			description: "A clean admin dashboard designed to help village staff manage citizen data more efficiently.",
			tags: ["React", "Tailwind", "TanStack Query"],
			image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/digital-village-dashboard",
		},
		{
			title: "Employee Tax Calculator",
			description: "A web-based calculator that simplifies employee tax calculation and reduces manual input errors.",
			tags: ["React", "TypeScript", "Form Validation"],
			image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/employee-tax-calculator",
		},
		{
			title: "Official Letter Generator",
			description: "A document generation tool built to help users create consistent and professional official letters.",
			tags: ["React", "PDFMake", "Tailwind"],
			image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/official-letter-generator",
		},
		{
			title: "Attendance Print System",
			description: "A print-ready attendance layout that adapts to participant count and signature area.",
			tags: ["React", "PDF", "Layout Logic"],
			image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/attendance-print-system",
		},
		{
			title: "Portfolio Landing Page",
			description: "A personal website designed to present skills, projects, and experience in a professional way.",
			tags: ["React", "Framer Motion", "Responsive Design"],
			image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/portfolio-landing-page",
		},
		{
			title: "Local Data Sync Panel",
			description: "A sync management interface that compares local and online data status clearly.",
			tags: ["React", "Electron", "SQLite"],
			image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
			link: "https://github.com/rivainasution/local-data-sync-panel",
		},
	],
	experience: [
		{
			role: "Frontend Developer Intern",
			company: "PT Lorem Teknologi Indonesia",
			period: "2025",
			details: [
				"Built responsive dashboard interfaces using React.",
				"Converted design requirements into reusable UI components.",
				"Improved form usability and validation flow.",
			],
		},
		{
			role: "Academic Project Lead",
			company: "University Final Project",
			period: "2024",
			details: [
				"Designed and developed a web-based information system.",
				"Managed project structure, UI flow, and feature implementation.",
				"Presented the final product to lecturers and reviewers.",
			],
		},
		{
			role: "Freelance Web Developer",
			company: "Personal Client Project",
			period: "2024",
			details: [
				"Created landing pages and admin interfaces.",
				"Implemented responsive layouts for desktop and mobile.",
				"Delivered clean UI based on client requirements.",
			],
		},
	],
	contact: {
		email: "rivaifnasution@email.com",
		linkedin: "linkedin.com/in/rivaifnasution",
		whatsapp: "+62 812 3456 7890",
		cta: "Let’s Work Together",
		description:
			"I am open to internship, junior frontend developer roles, and professional collaboration opportunities.",
	},
} as const;
