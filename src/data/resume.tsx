import { Icons } from "@/components/icons";
import { CodeIcon, HomeIcon, NotebookIcon, PencilLine } from "lucide-react";

export const DATA = {
  name: "Oluwashina",
  initials: "PH",
  url: "https://pharmack.tech",
  location: "Nigeria",
  description: "Software Engineer | Web Developer",
  summary:
    "As a passionate software developer, I specialize in building efficient, user-friendly web applications. My experience in web development has provided me with a strong foundation in modern technologies, frameworks, and best practices, allowing me to deliver high-quality solutions.",
  avatarUrl: "/me.jpeg",
  skills: [
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Express",
    "Go",
    "GORM",
    "Gin",
    "Git",
    "Github",
    "Prisma",
    "MongoDB",
    "Postgres",
    "Redis",
    "AWS",
    "Docker",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
    // { href: "#", icon: CodeIcon, label: "Projects" },
    // { href: "#", icon: PencilLine, label: "Notes" },
  ],
  contact: {
    email: "olumofe6@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/pharm-ack",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://ng.linkedin.com/in/pharm-ack",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/pharm_ack",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },
  education: [
    {
      school: "Fitzzy System Institute",
      degree: "Cetificate in System Engineer",
      logoUrl: "/Fitzzy.jpg",
      start: "2014",
      end: "2016",
    },
  ],
  projects: [
    {
      title: "Cbayt Studio",
      href: "https://cbayt.com/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "Cbayt Studio is a creative agency specializing in digital solutions and innovative design. We help businesses transform their ideas into reality with cutting-edge technology and creative strategies.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Shadcn UI",
        "Framer Motion",
        "Pwa",
      ],
      links: [
        {
          type: "Website",
          href: "https://cbayt.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/cbayt.jpg",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "Pennypay - Pennypay",
      href: "https://www.pennypay.ng/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "Pennypay is a fintech company focused on providing innovative financial solutions for individuals and businesses. We aim to simplify financial management and empower users with tools to make informed decisions.",
      technologies: [
        "Next.js",
        "Shadcn UI",
        "TailwindCSS",
        "Typescript",
        "MongoDB",
        "Prisma",
        "Nodejs",
        "Expressjs",
        "Firebase",
        "Framer Motion",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.pennypay.ng/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/pennypay.jpg",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "Affluence - Affluence",
      href: "https://www.affluenceng.com/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "Affluence is a financial technology company dedicated to providing innovative solutions for individuals and businesses. We strive to make financial management simple and accessible for everyone.",
      technologies: [
        "Next.js",
        "Shadcn UI",
        "TailwindCSS",
        "Typescript",
        "MongoDB",
        "Prisma",
        "Nodejs",
        "Expressjs",
        "Firebase",
        "Framer Motion",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.affluenceng.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/affluence.jpg",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "CozaConnect - COZA Connect",
      href: "https://ft.cozaconnect.com/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "A community engagement platform designed to help users connect, grow, and stay spiritually accountable within the COZA network. With user-centric signup, personal buddy support, and seamless navigation, it makes joining and participating in community life effortless and meaningful.",
      technologies: [
        "Next.js",
        "Shadcn UI",
        "TailwindCSS",
        "Typescript",
        "Prisma",
        "Nodejs",
        "Expressjs",
        "MongoDB",
        "Firebase",
      ],
      links: [
        {
          type: "Website",
          href: "https://ft.cozaconnect.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/coza-connect.png",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
  ],
} as const;
