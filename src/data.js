// All portfolio content lives here — edit this file to update the site.

export const site = {
  url: "https://vivek-portfolio-rust-delta.vercel.app/",
};

export const profile = {
  name: "Vivek Sharma",
  firstName: "Vivek",
  lastName: "Sharma",
  location: "Karnal, India",
  email: "vivek654shar@gmail.com",
  roles: [
    "Frontend Developer",
    "React & Next.js Developer",
    "MERN Stack Developer",
    "Problem Solver",
  ],
  tagline:
    "I build fast, responsive web apps — from pixel-perfect React & Next.js interfaces to the Node.js APIs behind them.",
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
  "I'm a frontend-focused developer from Karnal, currently building a School ERP at Shaurya Software with Next.js, React, Redux Toolkit and RTK Query. With a Diploma in Computer Science and hands-on MERN experience, I turn complex workflows into clean, responsive products — thoughtful on the front, solid on the back. Outside code you'll find me gaming, writing tech notes, or travelling somewhere new.";

export const stats = [
  { value: "1.5+", label: "Years in industry" },
  { value: "3", label: "Companies" },
  { value: "6+", label: "Projects shipped" },
];

export const now = [
  "Building a multi-module School ERP at Shaurya Software",
  "Going deeper into Next.js, Redux Toolkit & RTK Query",
  "Exploring React Native for mobile",
];

// Skill tree shown in the Skills section.
// - A string is a single skill.
// - type: "branch" = big highlighted pill, "group" = dashed category label
//   (neither counts as a skill).
// - layout: "stack" = children hang below in a vertical chain;
//   otherwise children spread out sideways on curved lines.
// Icons are picked by label in Components/Skills.jsx.
export const skillTree = {
  label: "Full Stack",
  children: [
    {
      label: "Frontend",
      type: "branch",
      children: [
        "HTML5",
        {
          label: "CSS3",
          layout: "stack",
          children: ["Tailwind CSS", "Bootstrap", "Ant Design", "Responsive Design"],
        },
        {
          label: "JavaScript",
          children: [
            "jQuery",
            {
              label: "React.js",
              layout: "stack",
              children: ["Next.js", "React Native", "Redux Toolkit", "RTK Query", "TanStack Query"],
            },
          ],
        },
      ],
    },
    {
      label: "Backend",
      type: "branch",
      children: [
        {
          label: "Node.js",
          layout: "stack",
          children: ["Express.js", "REST APIs", "Socket.IO"],
        },
        { label: "Databases", type: "group", layout: "stack", children: ["MongoDB"] },
        {
          label: "DevOps & Tools",
          type: "group",
          layout: "stack",
          children: ["Git & GitHub", "Postman", "Vercel", "Netlify", "VS Code"],
        },
      ],
    },
  ],
};

export const experience = [
  {
    role: "Junior Software Developer",
    company: "Shaurya Software",
    place: "Zirakpur, Punjab",
    period: "Nov 2025 — Present",
    points: [
      "Building a School ERP platform with Next.js and React.js, covering 7+ modules — Student Management, Admissions, CRM, HR & Payroll, Inventory, Library and the Parent Dashboard.",
      "Managing global state with Redux Toolkit and server data with RTK Query and TanStack Query — caching, background refetching and cache invalidation.",
      "Creating reusable UI components (data tables, forms, filters, dashboards) shared across modules for a consistent experience.",
      "Integrating REST APIs alongside backend developers and turning UI/UX designs into responsive, production-ready screens.",
      "Improving frontend performance and fixing layout issues across desktop, tablet and mobile.",
    ],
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
    points: [
      "Core CS fundamentals, programming, databases and web development.",
    ],
  },
];

// image: file in /public. width/height = the file's real size (prevents layout shift).
// api: optional second repo (backend). private: client work with no public code.
export const projects = [
  {
    title: "School ERP Platform",
    status: "Client work",
    private: true,
    description:
      "Multi-module ERP for schools — Student Management, Admissions, CRM, HR & Payroll, Inventory, Library and a Parent Dashboard. Data-heavy tables, forms and dashboards on a shared component library.",
    tags: ["Next.js", "React", "Redux Toolkit", "RTK Query", "TanStack Query"],
    github: null,
    demo: null,
    hue: 42,
  },
  {
    title: "Airbnb Clone",
    status: "Live",
    description:
      "Property listing and booking platform with search and filters, responsive React UI and dynamic routing, backed by a Node/Express + MongoDB API.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Vivek436/final_airbnb_frontend",
    api: "https://github.com/Vivek436/final_airbnb_backend",
    demo: "https://final-airbnb-frontend-k5zk.vercel.app/",
    image: "air-bnb.png",
    width: 1280,
    height: 635,
    hue: 352,
  },
  {
    title: "LMS Platform",
    status: "Live",
    description:
      "Learning Management System where students browse and follow courses — a responsive React frontend on top of its own REST API.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Vivek436/LMS-Frontend",
    api: "https://github.com/Vivek436/LMS-backend",
    demo: "https://lms-frontend-app-fawn.vercel.app/",
    image: "lms.png",
    width: 1280,
    height: 639,
    hue: 220,
  },
  {
    title: "Real-Time Chat App",
    status: "Live",
    description:
      "Real-time messaging with Socket.IO — instant delivery, a responsive chat interface and conversations stored in MongoDB.",
    tags: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"],
    github: "https://github.com/Vivek436/Chat_Application_frontend",
    api: "https://github.com/Vivek436/Chat_Application_backend",
    demo: "https://chat-application-eta-hazel-41.vercel.app/",
    image: "chat-appp.png",
    width: 1280,
    height: 632,
    hue: 185,
  },
  {
    title: "Payment Gateway",
    status: "Shipped",
    description:
      "Full-stack payment integration — checkout flow on the client with secure order handling on an Express backend.",
    tags: ["React", "Express", "Node.js", "REST API"],
    github: "https://github.com/Vivek436/PaymentGateway",
    demo: null,
    hue: 200,
  },
  {
    title: "This Portfolio",
    status: "Live",
    description:
      "The site you're on — React + Vite with GSAP ScrollTrigger, Framer Motion and Lenis smooth scrolling, light/dark themes and a working contact form.",
    tags: ["React", "GSAP", "Framer Motion", "Vite"],
    github: "https://github.com/Vivek436/Vivek_Portfolio",
    demo: "https://vivek-portfolio-rust-delta.vercel.app/",
    image:"portfolio.png",
    hue: 268,
  },
  {
    title: "React Todo App",
    status: "Live",
    description:
      "Task manager with add, edit, delete and mark-complete. React hooks for state and Local Storage for persistence.",
    tags: ["React", "JavaScript", "Local Storage"],
    github: "https://github.com/Vivek436/todoapplication",
    demo: "https://todoapplication-blush.vercel.app/",
    hue: 78,
  },
];

// Short tech notes shown in the "Notes" section. Edit freely — the section
// hides itself if this list is empty.
export const notes = [
  {
    title: "RTK Query vs TanStack Query — when I reach for which",
    date: "Nov 2026",
    tags: ["Redux", "RTK Query", "TanStack Query"],
    summary:
      "Both cache server data and refetch it for you. The difference is where the cache lives and how much setup you want.",
    body: [
      "RTK Query lives inside the Redux store. If the app already uses Redux Toolkit, endpoints, cache tags and invalidation sit right next to the rest of global state, and DevTools show everything in one place.",
      "TanStack Query is store-agnostic: a QueryClient and a hook, nothing else. It shines when server state is most of what the app holds and you don't want Redux at all.",
      "My rule of thumb: Redux already in the project → RTK Query. Otherwise → TanStack Query. Either way, stop putting API responses into useState.",
    ],
  },
  {
    title: "Building reusable tables for an ERP",
    date: "Sep 2026",
    tags: ["React", "Components", "ERP"],
    summary:
      "Seven modules, dozens of list screens — one table component. What made it reusable instead of a prop soup.",
    body: [
      "Columns are config, not JSX: each column is an object with a key, a label and an optional render function. Screens only describe data.",
      "Sorting, filtering and pagination state live in the URL, so a filtered list can be shared and the back button just works.",
      "Empty, loading and error states are built in, so no screen can forget them.",
    ],
  },
  {
    title: "Smooth scroll without breaking ScrollTrigger",
    date: "Jun 2026",
    tags: ["GSAP", "Lenis", "Performance"],
    summary:
      "Lenis and GSAP ScrollTrigger fight unless they share one clock. Here's the three-line fix this site uses.",
    body: [
      "Drive Lenis from gsap.ticker instead of its own requestAnimationFrame loop, and call ScrollTrigger.update on every Lenis scroll event.",
      "Turn off gsap.ticker.lagSmoothing so the two never drift after a slow frame.",
      "Whenever layout changes after load — fonts, images, a lazy PDF — call ScrollTrigger.refresh() so pinned sections recalculate their start and end.",
    ],
  },
];

// Recommendations from managers, mentors or clients. Paste real quotes here
// (e.g. from LinkedIn recommendations) — the section stays hidden while empty.
export const testimonials = [
  //   {
  //     quote: "Vivek picked up our ERP codebase quickly and ....",
  //     name: "Full Name",
  //     role: "Team Lead, Shaurya Software",
  //   },
];
