import { Icons } from "@/components/icons";
import { CodeIcon, HomeIcon, NotebookIcon, PencilLine } from "lucide-react";

export const DATA = {
  name: "Yewande",
  initials: "AY",
  url: "https://pharmack.tech",
  location: "Nigeria",
  description: "Software Engineer | Frontend Developer",
  summary:
    "As a passionate Frontend Developer, I focus on building responsive, intuitive, and user-friendly web applications. My journey in web development has equipped me with a solid foundation in modern technologies such as HTML, CSS, JavaScript, React, and Next.js. I enjoy transforming ideas into functional digital experiences while continuously exploring new tools and best practices to create efficient, maintainable, and meaningful solutions.",
  avatarUrl: "/me.jpg",
  skills: [
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Javascript",
    "React",
    "Redux Toolkit",
    "React Router",
    "REST API Integration",
    "Next.js",
    "Git & GitHub",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
    // { href: "#", icon: CodeIcon, label: "Projects" },
    // { href: "#", icon: PencilLine, label: "Notes" },
  ],
  contact: {
    email: "adeyemiwande8@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Wandesanguine",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/joseph1809",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/wande113",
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
      school: "Self thought at Linkedin Learning",
      degree: "Cetificate in HTML5 and CSS3",
      logoUrl: "/linkedin-logo.png",
      start: "2020",
      end: "2021",
    },
    {
      school: "Self thought at Super Simple Dev on Youtube",
      degree: "Completed full Vanilla Javascript Course on the chanel",
      logoUrl: "/youtube-logo.jpg",
      start: "2022",
      end: "2023",
    },
    {
      school: "Self thought at Udemy",
      degree:
        "Completed The Ultimate React Course 2025: React, Next.js, Redux & More by Jonas Schmedtmann",
      logoUrl: "/udemy-logo.jpg",
      start: "2025",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Tourist Hub",
      href: "https://tourist-hub-nine.vercel.app/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "Tourist Hub is a responsive country-exploration web application built with React. It integrates the REST Countries API to provide detailed information about countries, allowing users to explore destinations, mark countries as visited or planned, and switch between light and dark themes. The project focuses on creating an interactive and user-friendly browsing experience.",
      technologies: [
        "React",
        "Javascript",
        "CSS",
        "Rest Countries API",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://tourist-hub-nine.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/tourist-hub.png",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "Lyamin Digital Studio Website",
      href: "https://www.lyamin.tech/",
      //dates: "Sept 2024 - Present",
      active: true,
      description:
        "Lyamin Digital Studio is a modern digital agency website built to showcase web development services and establish an online presence for the brand. It features a responsive interface, service showcases, client enquiry form, email integration and social media links, providing visitors with a simple way to explore services and connect with the studio.",
      technologies: ["React", "CSS", "Resend", "Javascript", "Vercel"],
      links: [
        {
          type: "Website",
          href: "https://www.lyamin.tech/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/lyamin-website.png",
      // video:
      //   "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
  ],
} as const;
