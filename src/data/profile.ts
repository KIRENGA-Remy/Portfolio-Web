export const PROFILE = {
  name: "GITORI Remy Claudien",
  role: "Backend-end Developer",
  email: "gitoliremy@gmail.com",
  phone: "+250792441050",
  location: "Ruhango, Southern Province",
  github: "https://github.com/KIRENGA-Remy",
  socials: {
    github: "https://github.com/KIRENGA-Remy",
  },
  // Provide a direct image URL if available. If left empty, a monogram avatar will be shown.
  photoUrl: "",
  resumeUrl: "https://cdn.builder.io/o/assets%2Fe1ecd20213a441548d51d4e1221e7c9f%2Fc2ad74a09c554469a25d233e8552e533?alt=media&token=72711928-1dbc-4d1d-b6bf-cbfc7d8f678a&apiKey=e1ecd20213a441548d51d4e1221e7c9f",
};

export type Skill = { name: string };

export const SKILLS: Skill[] = [
  { name: "ReactJS" },
  { name: "ExpressJS" },
  { name: "NodeJS" },
  { name: "Redux" },
  { name: "React Native" },
  { name: "Tensorflow" },
  { name: "MaterialUI" },
  { name: "Tailwindcss" },
  { name: "Bootstrap" },
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "JavaScript" },
  { name: "Java" },
  { name: "PHP" },
  { name: "Python" },
  { name: "C++" },
  { name: "MongoDB" },
  { name: "MySQL" },
  { name: "PostgreSQL" },
  { name: "Heroku" },
  { name: "GitHub" },
  { name: "Machine Learning" },
  { name: "CyberSecurity" },
  { name: "Responsive Designs" },
  { name: "Embedded Systems" },
  { name: "Figma" },
  { name: "Flutter" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Back-end developer",
    company: "Aidly",
    period: "2024 – Present",
    location: "Mukamira",
    highlights: [
      "Designed and implemented the core RESTful API that served as the critical communication bridge between the frontend and the database, ensuring efficient and reliable data flow for all application features.",
      "Achieved 4th place overall in the 3rd RCA Hackathon, competing against 42 teams, by delivering a robust and functional backend system.",
    ],
  },
  {
    role: "Full-stack developer",
    company: "EventConnect",
    period: "2022 – Present",
    location: "RCA",
    highlights: [
      "Contributed and hosted EventConnect, platform for managing the creation and organization of events.",
      "Event attenders can register and pay to attend events through a secure payment system.",
    ],
  },
  {
    role: "Junior Developer Mentor",
    company: "Brainiacs",
    period: "2023 – 2024",
    location: "RCA",
    highlights: [
      "Student-led initiative at Rwanda Coding Academy aimed at fostering a passion for software development among first-year students.",
      "Paired experienced students with beginners to guide them through foundational programming concepts.",
    ],
  },
];

export type Education = {
  school: string;
  title: string;
  period: string;
  location?: string;
  details?: string;
};

export const EDUCATION: Education[] = [
  {
    school: "Rwanda Coding Academy",
    title: "Advanced level in Software Programming and Embedded Systems (SPE)",
    period: "2022 – 2025",
    location: "Rwanda Coding Academy, Mukamira",
    details:
      "Curriculum includes hands-on experience with embedded systems, allowing work on diverse and impactful projects.",
  },
  {
    school: "College du Christ-Roi Nyanza",
    title: "Advanced level studies",
    period: "2019 – 2022",
    location: "Nyanza",
    details:
      "Achieved a top national ranking in the Rwandan National Examination through strong dedication, consistent effort, and analytical capabilities.",
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  live?: string;
  code?: string;
};

const BASE = "https://rutagengwa-asante-bruce.vercel.app";

export const PROJECTS: Project[] = [
  {
    title: "Spotify App",
    description: "A Spotify music streaming clone.",
    image: `${BASE}/assets/images/projects/spotify-app.jpg`,
    live: `${BASE}/projects/spotify-app.html`,
  },
  {
    title: "Egg care",
    description: "IoT powered egg incubation monitoring.",
    image: `${BASE}/assets/images/projects/egg-care.jpg`,
  },
  {
    title: "Play Chess",
    description: "Chess game implementation.",
    image: `${BASE}/assets/images/projects/chess-game.jpg`,
  },
  {
    title: "Route Distances",
    description: "Map route distances project.",
    image: `${BASE}/assets/images/projects/route-distances.jpg`,
  },
  {
    title: "Meditation App",
    description: "Guided meditation application.",
    image: `${BASE}/assets/images/projects/meditationApp.jpg`,
  },
];
