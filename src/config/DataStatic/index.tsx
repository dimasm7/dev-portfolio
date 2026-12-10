import { faGit, faHtml5, faCss3Alt, faPhp, faLaravel, faJs, faAngular, faReact, faNpm, faNode, faGithub, faGitlab, faBootstrap, faLinkedin, faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export const menus = [
  { path: '/', name: 'Home' },
  { path: '/#about', name: 'About' },
  { path: '/#experience', name: 'Experience' },
  { path: '/portfolios', name: 'Portfolios' },
  { path: '/#contact', name: 'Contact' },
]

export const list_tech = [
  faLaravel,
  faPhp,
  faAngular,
  faReact,
  faJs,
  faCss3Alt,
  faHtml5,
  faBootstrap,
  faNode,
  faNpm,
  faGit,
  faGithub,
  faGitlab,
  faLaravel,
  faPhp,
  faAngular,
  faReact,
  faJs,
  faCss3Alt,
  faHtml5,
  faBootstrap,
  faNode,
  faNpm,
  faGit,
  faGithub,
  faGitlab,
]

export const social_media = [
  {
    icon: faLinkedin,
    link: 'https://www.linkedin.com/in/dimasmaulana7'
  },
  {
    icon: faGithub,
    link: 'https://github.com/dimasm7'
  },
  {
    icon: faInstagram,
    link: 'https://www.instagram.com/dimas.maulana_'
  },{
    icon: faWhatsapp,
    link: 'https://wa.me/0895808582000'
  }
]

export const portfolios = [
  {
    img_src: "/dummy/portfolio-1.png",
    slug: "djarum-foundation"
  },
  {
    img_src: "/dummy/portfolio-2.png",
    slug: "neraca-ruang"
  },
  {
    img_src: "/dummy/portfolio-5.png",
    slug: "bluebird-group"
  },
  {
    img_src: "/dummy/portfolio-4.png",
    slug: "vica"
  },
  {
    img_src: "/dummy/portfolio-6.png",
    slug: "mld-spot"
  },
]

export const portfolio_details = [
  {
    url: "https://www.djarumfoundation.org/",
    img_src: "/dummy/portfolio-1.png",
    slug: "djarum-foundation",
    description: "Djarum Foundation adalah organisasi nirlaba di Indonesia yang berfokus pada lima bidang utama: sosial, pendidikan, olahraga, budaya, dan lingkungan. Melalui berbagai program tersebut, Djarum Foundation berkomitmen untuk berkontribusi pada kemajuan dan kesejahteraan masyarakat Indonesia secara berkelanjutan."
  },
  {
    url: "https://sso.otonometer.neracaruang.com",
    img_src: "/dummy/portfolio-2.png",
    slug: "neraca-ruang",
    description: "Layanan single sign-on (SSO) terpusat untuk Neraca Ruang. Dibangun dengan Laravel, OAuth2 (Laravel Passport), jQuery, JavaScript dan MySQL."
  },
  {
    url: "https://www.bluebirdgroup.com/",
    img_src: "/dummy/portfolio-5.png",
    slug: "bluebird-group",
    description: "Website company profile Bluebird Group, grup transportasi dan mobilitas di Indonesia. Dibangun dengan Laravel, PHP, jQuery, JavaScript dan MySQL."
  },
  {
    url: "https://vica.co.id/",
    img_src: "/dummy/portfolio-4.png",
    slug: "vica",
    description: "Website company profile PT Verentia Inti Cipta Alam. Dibangun dengan Laravel, PHP, jQuery, JavaScript dan MySQL."
  },
  {
    url: "https://member.mldspot.com/",
    img_src: "/dummy/portfolio-6.png",
    slug: "mld-spot",
    description: "Aplikasi web member MLDSpot dengan push notification melalui OneSignal. Dibangun dengan Angular, Laravel dan MySQL."
  },
]

export const profile = {
  name: "Dimas Maulana",
  role: "Full Stack Web Developer",
  location: "Jakarta, Indonesia",
  email: "dimasmaulana.dm89@gmail.com",
  roles: [
    "Full Stack Web Developer",
    "JavaScript Enthusiast",
    "Laravel & ASP.NET Builder",
    "React, Next.js & Angular",
  ],
  tagline: "I build enterprise and corporate web applications that are reliable, fast and pleasant to use.",
  summary: [
    "Full Stack Web Developer with 5+ years of experience building enterprise and corporate web applications, including a tax management system for PT Pelabuhan Indonesia II and websites for Bluebird Group and Djarum Foundation.",
    "Strong in JavaScript, Laravel and ASP.NET MVC with Oracle and MySQL, with working knowledge of TypeScript, React, Next.js and Angular. I work closely with product managers and UI/UX designers to deliver reliable, user-friendly products.",
  ],
}

export const stats = [
  { value: 5, suffix: "+", label: "Years of experience" },
  { value: 7, suffix: "", label: "Projects delivered" },
  { value: 3, suffix: "", label: "Tech companies" },
]

export const skill_groups = [
  {
    title: "Core",
    note: "Actively used",
    items: ["JavaScript", "jQuery", "PHP", "Laravel", "C#", "ASP.NET MVC", "REST APIs", "MySQL", "Oracle", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Working knowledge",
    note: "Comfortable shipping with",
    items: ["TypeScript", "React", "Next.js", "Angular", "Tailwind CSS"],
  },
  {
    title: "Prior exposure",
    note: "Used before",
    items: ["OAuth2 (Passport)", "SQL Server", "React Native", "Java Spring Boot", "Firebase RTDB"],
  },
  {
    title: "Tools",
    note: "Daily drivers",
    items: ["Git", "GitHub", "GitLab", "Figma", "phpMyAdmin", "OneSignal"],
  },
]

export type Project = {
  title: string
  client: string
  type: string
  description: string
  tech: string[]
  url: string
  img_src?: string
  slug?: string
  gradient?: string
}

export const projects: Project[] = [
  {
    title: "SIMTAX",
    client: "PT Pelabuhan Indonesia II",
    type: "Tax management system",
    description: "Web-based tax management system used internally at Pelindo, built with ASP.NET MVC on Oracle.",
    tech: ["ASP.NET", "jQuery", "Oracle"],
    url: "https://simtax.pelindo.co.id",
    gradient: "from-[#FF2E89] to-[#c2185b]",
  },
  {
    title: "Neraca Ruang SSO",
    client: "Neraca Ruang",
    type: "Single sign-on service",
    description: "Centralized SSO service using Laravel and OAuth2 (Laravel Passport) that signs users into every Neraca Ruang app.",
    tech: ["Laravel", "OAuth2", "MySQL"],
    url: "https://sso.otonometer.neracaruang.com",
    img_src: "/dummy/portfolio-2.png",
    slug: "neraca-ruang",
  },
  {
    title: "MLDSpot Member",
    client: "MLDSpot",
    type: "Member web app",
    description: "Member web app built with Angular and Laravel, including push notifications through OneSignal.",
    tech: ["Angular", "Laravel", "OneSignal", "MySQL"],
    url: "https://member.mldspot.com",
    img_src: "/dummy/portfolio-6.png",
    slug: "mld-spot",
  },
  {
    title: "Djarum Foundation",
    client: "Djarum Foundation",
    type: "Company profile",
    description: "Company profile website for one of Indonesia's best-known foundations, covering social, education, sports, culture and environment programs.",
    tech: ["Angular", "Laravel", "MySQL"],
    url: "https://www.djarumfoundation.org",
    img_src: "/dummy/portfolio-1.png",
    slug: "djarum-foundation",
  },
  {
    title: "Bluebird Group",
    client: "Bluebird Group",
    type: "Company profile",
    description: "Corporate website for Bluebird Group, featuring the MyBluebird app and mobility services.",
    tech: ["Laravel", "PHP", "jQuery", "MySQL"],
    url: "https://www.bluebirdgroup.com",
    img_src: "/dummy/portfolio-5.png",
    slug: "bluebird-group",
  },
  {
    title: "Lampu.id",
    client: "Lampu.id",
    type: "Company profile",
    description: "Company profile website built with Laravel and MySQL.",
    tech: ["Laravel", "MySQL"],
    url: "https://lampu.id",
    gradient: "from-[#030303] to-[#4b5563]",
  },
  {
    title: "Verentia Inti Cipta Alam",
    client: "PT Verentia Inti Cipta Alam",
    type: "Company profile",
    description: "Company profile website built with Laravel, jQuery and MySQL.",
    tech: ["Laravel", "PHP", "jQuery", "MySQL"],
    url: "https://vica.co.id",
    img_src: "/dummy/portfolio-4.png",
    slug: "vica",
  },
]

export const experiences = [
  {
    company: "PT Integrasi Logistik Cipta Solusi",
    role: "Developer Engineer",
    period: "Jul 2024 - Present",
    current: true,
    points: [
      "Develop and maintain internal web applications, including SIMTAX, a web-based tax management system for PT Pelabuhan Indonesia II.",
      "Build features with ASP.NET MVC, jQuery, JavaScript and Bootstrap on Oracle and SQL Server databases.",
      "Collaborate with the product manager and team to define objectives and write cleaner, more maintainable code.",
      "Analyze data, processes and code to troubleshoot problems and find areas for improvement.",
    ],
    tech: ["ASP.NET MVC", "jQuery", "JavaScript", "Bootstrap", "Oracle", "SQL Server"],
  },
  {
    company: "PT Redbuzz Mediatama",
    role: "Web Developer",
    period: "Aug 2021 - Jul 2024",
    current: false,
    points: [
      "Delivered company profile websites for Bluebird Group, Djarum Foundation, Lampu.id and PT Verentia Inti Cipta Alam.",
      "Built a centralized single sign-on (SSO) service for Neraca Ruang using Laravel and OAuth2 (Laravel Passport).",
      "Developed the MLDSpot member web app with Angular, Laravel and MySQL, including push notifications via OneSignal.",
      "Turned Figma designs into responsive interfaces with UI/UX designers and product managers.",
    ],
    tech: ["Angular", "Next.js", "React", "TypeScript", "Laravel", "Tailwind CSS", "MySQL", "Figma"],
  },
  {
    company: "PT Bina Informasi Optima Solusindo",
    role: "Software Engineer",
    period: "Sep 2020 - Apr 2021",
    current: false,
    points: [
      "Built web applications to client requirements using ASP.NET MVC, Java (Spring Boot), jQuery, JavaScript, Bootstrap and Oracle.",
      "Collaborated with UI/UX designers, the product manager and teammates; analyzed problems and proposed improvements.",
    ],
    tech: ["ASP.NET MVC", "Spring Boot", "jQuery", "Oracle"],
  },
  {
    company: "PT Pillar Utama Contrindo",
    role: "Elevator and Escalator Technician",
    period: "Jul 2019 - Jun 2020",
    current: false,
    points: [
      "Performed scheduled maintenance of client elevators and escalators and coordinated service schedules with the admin team.",
    ],
    tech: [] as string[],
  },
]

export const education = {
  school: "Universitas Muhammadiyah Surabaya",
  degree: "Bachelor's degree in Electrical Engineering",
  period: "2019 - 2024",
  gpa: "3.31 / 4.00",
  courses: [
    { name: "Build With Angga: Full Stack React Native Developer and TypeScript Frontend Developer", year: "2021" },
    { name: "Sekolah Koding: JavaScript, PHP and Laravel Basics for Beginners", year: "2020" },
  ],
}
