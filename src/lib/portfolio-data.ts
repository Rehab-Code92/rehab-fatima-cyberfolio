// Editable portfolio content. Replace values marked "[EDIT]" with real information.
export const profile = {
  name: "Rehab Fatima",
  initials: "RF",
  title: "Aspiring Cyber Security Professional",
  email: "rehabfatima0987@gmail.com",
  // [EDIT] Add full profile URLs; empty values show as "Coming soon".
  github: "",
  linkedin: "",
  netlify: "",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type Project = {
  name: string;
  category: string;
  tagline?: string;
  description: string[];
  features?: string[];
  tech: string[];
  status: string;
  statusIsPlaceholder?: boolean;
  techNote?: string;
  github: string; // [EDIT] repository URL
  demo?: string; // [EDIT] live demo URL, where applicable
};

export const projects: Project[] = [
  {
    name: "Cyphra",
    category: "Cyber Security",
    tagline: "Cybersecurity Learning Game",
    description: [
      "An interactive cybersecurity game designed to make learning engaging through gameplay, challenges, and practical security concepts.",
    ],
    tech: ["Linux terminal"],
    status: "In Development",
    github: "",
  },
  {
    name: "PacketTrail",
    category: "Networking / Cyber Security",
    description: [
      "An interactive educational website that demonstrates how a message travels from one computer to another across a network.",
      "It visualizes network-layer encapsulation and decapsulation, demonstrates HTTP and HTTPS communication, and includes an educational attack-and-defence simulation mode.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    status: "[Update According to Actual Progress]",
    statusIsPlaceholder: true,
    github: "",
    demo: "",
  },
  {
    name: "CodeShield",
    category: "Static Code Analysis / Application Security",
    description: [
      "A basic static code analysis tool that checks source code for potentially insecure coding patterns without executing the code.",
    ],
    features: [
      "Hardcoded password detection",
      "Possible SQL injection risk identification",
      "Keyword searching",
      "Severity ranking",
      "Security scoring",
      "Report generation",
      "Code-version comparison",
    ],
    tech: ["C++"],
    techNote: "[Update if Additional Technologies Are Used]",
    status: "[Update According to Actual Progress]",
    statusIsPlaceholder: true,
    github: "",
  },
];
