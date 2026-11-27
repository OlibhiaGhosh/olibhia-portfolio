import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Olibhia Ghosh",
  initials: "OG",
  url: "https://dev.to/olibhiaghosh",
  location: "Kolkata, India",
  locationLink: "https://www.google.com/maps/place/kolkata",
  description:
    "Gen AI Developer, Full Stack Developer and Technical Writer. I love building projects and making open source contributions.",
  summary:
    "I started my journey as a developer in 2023. I have a passion for writing and sharing my knowledge with the community. I also love building projects and contributing to open source. I'm currently looking for new opportunities.",
  avatarUrl: "./myself.jpeg",
  skills: [
    "Generative AI",
    "RAG",
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Postgres",
    "NeonDB",
    "Prisma",
    "Postman",
    "JavaScript",
    "TailwindCSS",
    "Websockets",
    "Docker",
    "Git",
    "Java",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/resume", icon: Icons.resume, label: "Resume" },
    { href: "https://dev.to/olibhiaghosh", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "olibhia0712@gmail.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/OlibhiaGhosh",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/olibhiaghosh/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://twitter.com/OlibhiaGhosh",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "olibhia0712@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Pieces For Developers",
      href: "https://pieces.app/",
      badges: [],
      location: "Remote",
      title: "Freelance Technical Writer",
      logoUrl: "/pieces.png",
      start: "May 2024",
      end: "June 2024",
      description:
        "Wrote an freelance article on how Pieces for Developers can be used to increase developers productivity.",
    },
  ],
  education: [
    {
      school: "Makaut,WB",
      href: "https://buildspace.so",
      degree: "Bachelor of Technology in CSE",
      logoUrl: "/makaut.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "Arambagh Vivekanada Acadmey",
      href: "https://uwaterloo.ca",
      degree: "Secondary and Higher Secondary Education",
      logoUrl: "/school.png",
      start: "2020-21",
      end: "2022-23",
    },
  ],
  projects: [
    {
      title: "NyayLens",
      href: "https://github.com/OlibhiaGhosh/nyayalens",
      dates: "Oct 2026",
      active: true,
      description:
        "An offline AI assistant that explains loan and rent contracts in Bengali, Hindi or English. Snap a photo and it redacts Aadhaar/PAN, highlights risky clauses, computes the real repayment and APR, answers voice questions and drafts a letter asking for fairer terms, all on-device with Gemma 4.",
      technologies: [
        "Python",
        "FastAPI",
        "Gemma 4",
        "Ollama",
        "Tesseract OCR",
        "OpenCV",
        "React",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/nyayalens",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/nyaylens_cover.png",
      video: "",
    },
    {
      title: "BharatVoiceAI",
      href: "https://github.com/OlibhiaGhosh/BharatVoiceAI",
      dates: "Aug 2026 - Sep 2026",
      active: true,
      description:
        "A voice-first customer support assistant for Indian languages, with Sarvam speech-to-text and text-to-speech on top of an advanced RAG retrieval pipeline.",
      technologies: [
        "React",
        "Typescript",
        "Fastify",
        "Sarvam AI",
        "QdrantDB",
        "NeonDB",
        "Drizzle ORM",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/BharatVoiceAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/bharatvoice_cover.png",
      video: "",
    },
    {
      title: "Chatroom Application",
      href: "https://github.com/OlibhiaGhosh/Chatroom",
      dates: "July 2025",
      active: true,
      description:
        "An full stack chatroom app (kinda google meet version only for chatting)",
      technologies: [
        "React",
        "Typescript",
        "TailwindCSS",
        "Node.js",
        "Express",
        "Websockets",
        "NeonDB",
        "Prisma",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/Chatroom",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/LTbuICvgpNA?si=D4KW01_VRrgIC1Co",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project-1.png",
      video: "",
    },
    {
      title: "Invoice Manager",
      href: "https://github.com/OlibhiaGhosh/Invoice_manager",
      dates: "February 2026",
      active: true,
      description:
        "An full stack invoice manager app with features like creating, editing, previewing, downloading and deleting invoices. Also includes a AI drivenn dashboard to get insights on the invoices.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "NextAuth",
        "NeonDB",
        "Drizzle ORM",
        "Tambo AI"
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/Invoice_manager",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://invoice-manager-six-indol.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project-7.png",
      video: "",
    },
    {
      title: "NotebookLM",
      href: "https://github.com/OlibhiaGhosh/NotebookLM",
      dates: "Sep 2025",
      active: true,
      description:
        "A Next.js application that allows users to chat with a large language model (LLM) with context from various sources, including uploaded files, websites, text, and YouTube videos.",
      technologies: [
        "Next.js",
        "Langchain",
        "QdrantDB",
        "OpenAI",
        "Nebius",
        "Typescript",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/NotebookLM",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/-jfrHNcel-M?si=D8DUpZqk-z_j2Jm1",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project-6.png",
      video: "",
    },
    {
      title: "AI Project Guide",
      href: "https://ai-project-guide-pv6fmz6je-olibhia-ghoshs-projects.vercel.app/",
      dates: "July 2025",
      active: true,
      description:
        " An AI integrated application built using NEBIUS, NextJs and Upstash for Rate limiting",
      technologies: ["Next.js", "Upstash", "NEBIUS", "TailwindCSS"],
      links: [
        {
          type: "Website",
          href: "https://ai-project-guide-pv6fmz6je-olibhia-ghoshs-projects.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/OlibhiaGhosh/ai-project-guide",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project-3.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "MLH Hack Day",
      dates: "",
      location: "",
      description: "Won MLH Hack Day.",
      image: "/mlh_logo.png",
      links: [],
    },
  ],
} as const;
