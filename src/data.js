// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Vivek Sharma",
  firstName: "Vivek",
  lastName: "Sharma",
  location: "Karnal, India",
  email: "vivek654shar@gmail.com",
  roles: ["MERN Stack Developer", "React Developer", "Frontend Engineer", "Problem Solver"],
  tagline:
    "I build fast, responsive web apps — from pixel-perfect React interfaces to the Node.js APIs behind them.",
  available: true,
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Vivek436", handle: "@Vivek436" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vivek-sharma-a77ab0385/",
    handle: "in/vivek-sharma",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_vivek_sharma987/",
    handle: "@_vivek_sharma987",
  },
];

export const about =
  "I'm a developer from Karnal who fell in love with building for the web. With a Diploma in Computer Science and hands-on MERN experience, I turn ideas into clean, responsive products — thoughtful on the front, solid on the back. Outside code you'll find me gaming, writing tech notes, or travelling somewhere new.";

export const stats = [
  { value: "2", label: "Industry roles" },
  { value: "MERN", label: "Core stack" },
  { value: "3+", label: "Years coding" },
];

export const skillGroups = [
  {
    title: "Languages & Frameworks",
    items: ["JavaScript", "React.js", "Node.js", "Express.js", "React Native", "MongoDB"],
  },
  {
    title: "Web & Styling",
    items: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Ant Design", "jQuery"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git & GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
  },
];

export const experience = [

{
  role: "Junior Software Developer",
  company: "Shaurya Software",
  place: "Zirakpur, Punjab",
  period: "Nov 2025 — Present",
  points: [
    "Developing and maintaining a comprehensive School ERP platform using Next.js, React.js, JavaScript, and modern frontend technologies.",
    "Building responsive and reusable UI components for various ERP modules, ensuring a consistent user experience across the application.",
    "Working on multiple school management modules including Student Management, Admissions, CRM, HR & Payroll, Inventory, Library, and Parent Dashboard.",
    "Integrating REST APIs and managing dynamic application data using TanStack Query for efficient data fetching and state synchronization.",
    "Implementing interactive dashboards, data tables, forms, filters, and complex UI workflows to streamline school operations.",
    "Collaborating with backend developers and UI/UX designers to develop scalable, maintainable, and user-friendly web applications.",
    "Optimizing frontend performance, debugging issues, and ensuring responsive layouts across different devices."
  ]
},

  {
    role: "MERN Stack Developer — Intern",
    company: "Think Next Technologies",
    place: "Mohali, India",
    period: "Jul 2025 — Nov 2025",
    points: [
      "Built and deployed responsive web apps with MongoDB, Express.js, React.js and Node.js.",
      "Designed component-based React UIs with clean state management.",
      "Implemented RESTful APIs with Node.js and Express for efficient server-side operations.",
      "Handled MongoDB schema design, CRUD operations and data management.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Novem Controls Pvt. Ltd.",
    place: "India",
    period: "Aug 2023 — Oct 2023",
    points: [
      "Developed responsive, user-friendly pages with HTML, CSS and JavaScript.",
      "Built interactive UI components and client-side functionality.",
      "Improved page structure and overall website usability.",
    ],
  },
  {
    role: "Diploma in Computer Science",
    company: "Govt. Polytechnic Umri",
    place: "Kurukshetra, India",
    period: "2022 — 2025",
    points: ["Core CS fundamentals, programming, databases and web development."],
  },
];

export const projects = [
  {
    title: "Airbnb Clone",
    status: "Live",
    description:
      "Property listing and booking platform with search and filters, responsive React UI and dynamic routing. Booking flow under active development.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Vivek436",
    demo: "https://final-airbnb-frontend-k5zk.vercel.app/",
    image: "/projects/airbnb.png",
    hue: 352,
  },
  {
  title: "LMS Platform",
  status: "Live",
  description:
    "Learning Management System with a responsive frontend, designed to provide an intuitive platform for accessing and managing online learning experiences.",
  tags: ["React", "JavaScript", "Vercel"],
  github: "https://github.com/Vivek436",
  demo: "https://lms-frontend-app-fawn.vercel.app/",
  image: "/projects/lms.png",
  hue: 220,
},
  
{
  title: "Real-Time Chat Application",
  status: "Live",
  description:
    "Real-time messaging application with a responsive chat interface, enabling users to connect and communicate through an interactive messaging experience.",
  tags: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"],
  github: "https://github.com/Vivek436",
  demo: "https://chat-application-eta-hazel-41.vercel.app/",
  image: "assets/projects/Screenshot 2026-12-11 170942.png",
  hue: 185,
},

  {
    title: "Payment Gateway",
    status: "Shipped",
    description:
      "Full-stack payment integration project — checkout flow on the client with secure order handling on an Express backend.",
    tags: ["React", "Express", "Node.js", "REST API"],
    github: "https://github.com/Vivek436/PaymentGateway",
    demo: null,
    hue: 200,
  },
  {
    title: "React Todo App",
    status: "Live",
    description:
      "Task manager with add, edit, delete and mark-complete. React hooks for state and Local Storage for persistence, wrapped in a smooth responsive UI.",
    tags: ["React", "JavaScript", "CSS", "Local Storage"],
    github: "https://github.com/Vivek436",
    demo: "https://todoapplication-blush.vercel.app/",
    hue: 78,
  },
  {
    title: "This Portfolio",
    status: "Live",
    description:
      "The site you're on — React + Vite with GSAP ScrollTrigger, Framer Motion and Lenis smooth scrolling for a motion-first experience.",
    tags: ["React", "GSAP", "Framer Motion", "Vite"],
    github: "https://github.com/Vivek436",
    demo: "https://vivek-portfolio-rust-delta.vercel.app/",
    hue: 268,
  },
];
