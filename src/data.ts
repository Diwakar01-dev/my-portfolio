import {
  Home, User, Code2, Layers, Palette, Smartphone, Plug, Mail, FileText, Briefcase, Settings, MessageSquare, ArrowUp, Heart, ChevronRight,
} from "lucide-react";
import { Github, Linkedin, Twitter, Instagram } from "./components/BrandIcons";

export const profile = {
  name: "Diwakar Kumar",
  firstName: "Diwakar",
  roles: ["Full Stack Developer", "Frontend Developer", "Digital Marketer"],
  tagline: "Ready to handle your next project",
  intro:
    "I craft elegant, high-performance web experiences that blend clean design with scalable engineering. Turning ideas into pixel-perfect, production-ready products is what I do best.",
  email: "kumardiwakar0858@gmail.com",
  phone: "+91 88600685977",
  location: "Delhi, India",
};

export const socials = [
  { name: "GitHub", icon: Github, href: "https://github.com/Diwakar01-dev" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/diwakar-kumar-220154347" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "Email", icon: Mail, href: "mailto:kumardiwakar0858@gmail.com" },
];

export const stats = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Projects Completed", value: 5, suffix: "+" },
  { label: "Happy Clients", value: 5, suffix: "+" },
  { label: "Technologies", value: 20, suffix: "+" },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", level: 90 },
      { name: "CSS3 / Tailwind", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "React", level: 70 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 65 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 77 },
      { name: "Python", level: 65 },
      { name: "Express.js", level: 58 },
      { name: "MongoDB", level: 65 },
      { name: "REST APIs", level: 68 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Wordpress", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "CANVA", level: 95 },
      { name: "Figma", level: 80 },
      { name: "Vercel", level: 85 },
        ],
  },
];

export const education = [
  {
    period: "2021 — 2024",
    title: "Bachelor of Computer Applications (BCA)",
    place: "IGNOU - Indra Gandhi National Open University",
    desc: "Graduated with distinction, specializing in software development and web technologies.",
  },
  {
    period: "2023",
    title: "Full Stack Web Development Certification",
    place: "Meta / Coursera",
    desc: "Professional certification covering React, Node.js and modern deployment workflows.",
  },
  {
    period: "2022",
    title: "Advanced Digital marketing",
    place: "Self or Youtube",
    desc: "Hands-on training in design systems, prototyping and user research.",
  },
];

export const experience = [
  {
    period: "2024 — Present",
    title: "Freelance Full Stack Developer",
    place: "Self-employed",
    desc: "Building bespoke web apps and dashboards for clients across e-commerce, SaaS and fintech.",
  },
  {
    period: "2023 — 2024",
    title: "Frontend Developer Intern",
    place: "Nova Labs",
    desc: "Developed reusable React components and improved page performance by 40%.",
  },
  {
    period: "2022 — 2023",
    title: "Personal Projects & Open Source",
    place: "GitHub",
    desc: "Contributed to open-source libraries and shipped several side projects with 1k+ stars.",
  },
];

export const categories = [
  "All",
  "Web Development",
  "React Projects",
  "Full Stack Projects",
  "Wordpress Projects",
];

export const projects = [

  {
    id: 1,
    image: "/images/codeintips.png",
    slug: "codeintips-edtech-it-solutions-platform",
    title: "CodeInTips – EdTech & IT Solutions Platform",
    category: "Wordpress Projects",
    desc: "A professional EdTech and IT services website offering training programs, web development, digital marketing, AI solutions, and business services.",
    tech: ["WordPress", "Elementor", "PHP", "JavaScript", "HTML5", "CSS3", "SEO"],
    color: "from-amber-400 to-orange-500",
    overview: "CodeInTips is an EdTech and IT services platform built to showcase professional training programs and digital services. The website provides visitors with clear service information, course details, and easy ways to make enquiries.",
    features: [
      "Training and course showcase",
      "IT services and digital solutions pages",
      "Enquiry and contact forms",
      "Responsive website design",
      "SEO-friendly page structure"
    ],
    challenges: "Organising multiple services and training programs into a clear website structure while maintaining a consistent design across devices.",
    outcome: "Built and managed a responsive platform that presents CodeInTips' services and training programs in a professional way.",
    githubUrl: "#",
    liveUrl: "https://codeintips.com/",
  },
 
  {
    id: 2,
    image: "/images/portfolio.png",
    slug: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    category: "React Projects",
    desc: "A modern personal portfolio built with React and TypeScript to showcase projects, skills, experience, and contact information.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    color: "from-sky-400 to-indigo-500",
    overview: "This portfolio website presents my development skills, projects, and professional background through a clean and responsive interface.",
    features: [
      "Responsive portfolio layout",
      "Project listing and detail pages",
      "Animated UI elements",
      "Skills and experience sections",
      "Contact form integration"
    ],
    challenges: "Creating a consistent design and smooth navigation while keeping the website responsive and easy to maintain.",
    outcome: "Developed a personal portfolio to present my work, technical skills, and development experience.",
    githubUrl: "https://github.com/Diwakar01-dev/my-portfolio",
    liveUrl: "https://my-portfolio-nu-eight-hrwjqhns7g.vercel.app",
  },

  {
    id: 3,
    image: "/images/realestate.png",
    slug: "ai-real-estate-platform",
    title: "AI Real Estate Platform",
    category: "Full Stack Projects",
    desc: "A modern real estate platform concept built with React and TypeScript, featuring property discovery and AI-focused search experiences.",
    tech: ["React", "TypeScript", "AI Integration", "Tailwind CSS"],
    color: "from-blue-400 to-indigo-600",
    overview: "This project explores a modern real estate experience where users can browse properties through a clean interface, with a focus on smarter property discovery.",
    features: [
      "Modern property listing interface",
      "Property search and discovery layout",
      "AI-focused property suggestion concept",
      "Responsive user interface"
    ],
    challenges: "Designing a clear property browsing experience and organising property information for easier discovery.",
    outcome: "Created a modern real estate platform concept focused on user-friendly property discovery and AI-assisted experiences.",
    githubUrl: "https://github.com/Diwakar01-dev/EstateVista",
    liveUrl: "https://estatevista-dist-vercel.vercel.app/",
  },

  {
    id: 4,
    image: "/images/netflix.png",
    slug: "netflix-landing-page-clone",
    title: "Netflix Landing Page Clone",
    category: "Web Development",
    desc: "A responsive Netflix-inspired homepage built with HTML and CSS, focusing on layout, styling, and visual presentation.",
    tech: ["HTML", "CSS"],
    color: "from-red-400 to-rose-600",
    overview: "This project recreates the visual layout of a streaming platform homepage as a frontend practice project.",
    features: [
      "Netflix-inspired homepage design",
      "Responsive page layout",
      "Styled content and hero sections",
      "Clean HTML and CSS structure"
    ],
    challenges: "Recreating the visual layout while keeping the page organised and responsive across different screen sizes.",
    outcome: "Built a streaming-platform-inspired homepage to improve my HTML and CSS layout skills.",
    githubUrl: "https://github.com/Diwakar01-dev/netflix-clone",
    liveUrl: "#",
  },

  {
    id: 5,
    image: "/images/Login-system.png",
    slug: "Login-system",
    title: "Login System",
    category: "Full Stack Projects",
    desc: "A full-stack authentication system built with the MERN stack, featuring user registration, login, protected routes, and a responsive dashboard.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "JavaScript", "Tailwind CSS"],
    color: "from-blue-400 to-indigo-600",
   overview: "A full-stack authentication application connecting a React frontend with an Express.js backend and MongoDB database.",
    features: [
      "User registration and login",
      "JWT-based authentication",
      "Password hashing with bcrypt",
      "Protected dashboard routes",
      "Responsive authentication interface",
      "REST API integration"
    ],
     challenges: "Connecting the frontend and backend while managing authentication state and protected routes.",
    outcome: "Developed a full-stack authentication application with user management and a protected dashboard.",
    githubUrl: "https://github.com/Diwakar01-dev/login-system",
    liveUrl: "https://login-system-chi-one.vercel.app",
  },

  {
    id: 6,
    image: "/images/neon-particle.png",
    slug: "neon-particle-animation",
    title: "Neon Particle Animation",
    category: "Web Development",
    desc: "A visually engaging neon particle animation project built with JavaScript, featuring dynamic animated particles and glowing visual effects.",
    tech: ["HTML", "CSS", "JavaScript"],
    color: "from-fuchsia-400 to-cyan-500",
    overview: "An interactive visual animation project focused on creating a futuristic neon particle experience using JavaScript.",
    features: [
      "Dynamic particle animation",
      "Neon glow effects",
      "Continuous visual motion",
      "Modern animated background"
    ],
    challenges: "Maintaining smooth animation while managing multiple moving particles and visual effects.",
    outcome: "Built a creative JavaScript animation project to practise motion effects and interactive web visuals.",
    githubUrl: "https://github.com/Diwakar01-dev/neon-particle-animation",
    liveUrl: "#",
  },

  {
    id: 7,
    image: "/images/prompt-generator.png",
    slug: "website-prompt-generator",
    title: "Website Prompt Generator",
    category: "Web Development",
    desc: "A modern and responsive web application designed to help users create clear, detailed, and AI-ready prompts for website development.",
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    color: "from-teal-400 to-cyan-600",
    overview: "Website Prompt Generator converts simple website ideas into structured prompts for AI-assisted website development.",
    features: [
      "Website prompt generation",
      "Structured website requirements",
      "AI-ready prompt output",
      "Responsive user interface",
      "Custom website preferences"
    ],
    challenges: "Converting user requirements into clear and organised prompts for different website types.",
    outcome: "Developed a responsive tool that simplifies the process of creating detailed website development prompts.",
    githubUrl: "https://github.com/Diwakar01-dev/Website-prompt-generator",
    liveUrl: "#",
  },
];


export const services = [
  {
    icon: Code2,
    title: "Frontend web Development",
    desc: "Pixel-perfect, accessible interfaces built with React, Next.js and Tailwind CSS.",
  },
  {
    icon: Layers,
    title: "Full-Stack Web Development",
    desc: "End-to-end web applications with robust APIs, databases and authentication.",
  },
  {
    icon: Palette,
    title: "Website Design & UI/UX",
    desc: "Beautiful, modern UI/UX design crafted in Figma with strong visual hierarchy.",
  },
  {
    icon: Smartphone,
    title: "Responsive web design",
    desc: "Mobile-first layouts that look and feel perfect on every device and screen.",
  },
  // {
  //   icon: Plug,
  //   title: "API Integration",
  //   desc: "Seamless integration of third-party services, payments and REST/GraphQL APIs.",
  // },
  {
    icon: FileText,
    title: "Digital Marketing & SMM",
    desc: "SEO, Social Media Marketing, Meta Ads, Lead Generation and Growth Strategies.",
  },
];

export const testimonials = [
  {
    name: "Sofia Reyes",
    role: "Product Manager, Nova Labs",
    review:
      "Arjun delivered beyond expectations. The product was fast, polished and exactly what our users needed. A true professional.",
    rating: 5,
  },
  {
    name: "Daniel Kim",
    role: "Founder, Lumen Store",
    review:
      "Our conversion rate jumped after the redesign. Clean code, great communication and on-time delivery. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "CTO, Fintrack",
    review:
      "An exceptional developer with a designer's eye. Arjun built our dashboard with care and incredible attention to detail.",
    rating: 5,
  },
  {
    name: "Marco Rossi",
    role: "CEO, Aura Digital",
    review:
      "Working with Diwakar was effortless. He understood the vision instantly and turned it into a stunning, performant website.",
    rating: 5,
  },
];

export const navItems = [
  { id: "home", label: "Home" ,Icon: Home},
  { id: "about", label: "About", Icon: User},
  { id: "skills", label: "Skills", Icon: Code2},
  { id: "resume", label: "Resume", Icon: FileText},
  { id: "portfolio", label: "Portfolio", Icon: Briefcase},
  { id: "services", label: "Services", Icon: Settings},
  { id: "blog", label: "BLogs", Icon: Settings},
  { id: "testimonials", label: "Reviews", Icon: MessageSquare},
  { id: "contact", label: "Contact", Icon: Mail},
];
