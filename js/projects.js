/* =========================================================
   ISLAM ADEL — PROJECTS DATABASE
   Add new projects here only.
========================================================= */

const PROJECTS = [
  {
    id: "student-management",
    title: "Student Management Platform",
    type: "Full-Stack Web Application",
    category: ["full-stack", "backend", "web"],
    status: "completed",
    featured: true,

    description:
      "A web platform designed to organize student information and academic operations through a centralized management system.",

    problem:
      "Managing student records and academic activities manually can create scattered information and inefficient workflows.",

    solution:
      "A centralized platform that organizes student data and administrative operations in one place.",

    role: "Full-Stack Developer",
    focus: "Backend, Database & UI",

    features: [
      "Student management",
      "Authentication",
      "CRUD operations",
      "Academic records",
      "Administrative dashboard",
    ],

    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],

    cover: "assets/projects/student-management/cover.webp",

    gallery: [
      "assets/projects/student-management/screen-1.webp",
      "assets/projects/student-management/screen-2.webp",
      "assets/projects/student-management/screen-3.webp",
    ],

    links: {
      github: "",
      demo: "",
    },
  },

  {
    id: "sohag-services-hub",
    title: "Sohag Services Hub",
    type: "Real-World Platform",
    category: ["full-stack", "backend", "web"],
    status: "in-progress",
    featured: false,

    description:
      "A unified services platform concept connecting people with medical, legal and engineering service providers across Sohag.",

    problem:
      "Finding reliable local service providers often depends on scattered information and word of mouth.",

    solution:
      "A centralized platform for discovering providers by location and service category, with provider registration and admin approval.",

    role: "Backend Developer",
    focus: "API Design & Database",

    features: [
      "Service discovery",
      "Provider profiles",
      "Location-based browsing",
      "Service categories",
      "Provider registration",
      "Admin approval",
    ],

    stack: ["Java", "SQL", "REST API", "JavaScript"],

    cover: "assets/projects/sohag-services/cover.webp",

    gallery: [
      "assets/projects/sohag-services/screen-1.webp",
      "assets/projects/sohag-services/screen-2.webp",
    ],

    links: {
      github: "",
      demo: "",
    },
  },
];
