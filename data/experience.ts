export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string; // e.g. "INTERNSHIP", "FULL-TIME", "CONTRACT"
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  description?: string;
  skills: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    id: "exp-norsu",
    role: "Software Engineering Intern",
    company: "Negros Oriental State University — Accounting Office",
    period: "JULY 2026 — NOVEMBER 2026",
    location: "Dumaguete City, Negros Oriental",
    type: "INTERNSHIP",
    description:
      "Developed automated accounting software solutions to streamline payment processing and financial ledger management for university records.",
    highlights: [
      "Engineered the Order of Payment System to automate fee calculations, transaction processing, and administrative tracking.",
      "Built the Graduate Ledger system to automate student financial ledger records and eliminate manual entry errors.",
      "Architected backend business logic, relational database schemas, and administrative data workflows using Laravel and MySQL.",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML5"],
  },
  {
    id: "exp-philx",
    role: "Website Development Intern",
    company: "Dumaguete PhilX Condev",
    period: "APRIL 2023 — MAY 2023",
    location: "Dumaguete City, Negros Oriental",
    type: "INTERNSHIP",
    description:
      "Gained hands-on experience in full-stack website development, responsive design, and relational database structuring.",
    highlights: [
      "Structured web interfaces using semantic HTML5 and created tailored custom styling with CSS3.",
      "Implemented responsive media queries to ensure full adaptability across diverse screen sizes and mobile viewports.",
      "Identified, diagnosed, and resolved web application bugs and layout anomalies.",
      "Structured relational databases utilizing tables, primary/foreign keys, and data relationships.",
      "Utilized PHP to process form data, handle user inputs, and generate dynamic page content.",
    ],
    techStack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
  },
];

export const certificates: Certificate[] = [
  {
    id: "cert-koica",
    title: "120-Hour Advanced Big Data Analytics & Artificial Intelligence",
    issuer: "KOICA DX Center • Hannam University & Silliman University",
    issueDate: "JULY 31, 2026",
    credentialId: "KOICA-DX-2026",
    image: "/certificates/koica-cert.jpg",
    description:
      "Completed an intensive 120-hour training program in Artificial Intelligence, Machine Learning, Big Data Analytics, and Data Science. Developed practical AI models using Python and modern machine learning techniques while working on real-world datasets.",
    skills: ["Artificial Intelligence", "Machine Learning", "Big Data Analytics", "Python", "Data Science"],
  },
];
