import { RiComputerLine, RiTeamLine } from "react-icons/ri";
import { FaServer, FaSlack } from "react-icons/fa";
import { AiOutlineAntDesign, AiOutlineApi } from "react-icons/ai";
import { CgPerformance } from "react-icons/cg";
import { HiOutlineDocumentText } from "react-icons/hi";
import { MdEdit } from "react-icons/md";
import { BsCircleFill } from "react-icons/bs";
import { VscVscode } from "react-icons/vsc";
import { IProject, IService, ISkill } from "./type";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiSass,
  SiTailwindcss,
  SiFirefoxbrowser,
  SiEclipseide,
  SiAutodesk,
  SiSelenium,
  SiHubspot,
  SiAsana,
  SiJira,
  SiMongodb,
  SiExpress,
  SiEthereum,
  SiBlockchaindotcom,
  SiScrumalliance,
  SiAntdesign,
} from "react-icons/si";

export const services: IService[] = [
  {
    Icon: RiComputerLine,
    title: "Front-end & product UI",
    about:
      "Build responsive, production-ready apps with <b>Next.js</b>, <b>React</b>, <b>TypeScript</b>, and <b>Tailwind CSS</b> — from company sites to SaaS dashboards and marketplaces.",
  },
  {
    Icon: FaServer,
    title: "Automation & scripting",
    about:
      "Ship browser and workflow automation with <b>Python</b>, <b>Selenium</b>, and custom tooling — including job-apply products like Apllie / Automated Bots.",
  },
  {
    Icon: AiOutlineApi,
    title: "APIs & integrations",
    about:
      "Connect front ends to APIs and third-party systems, optimize data flow, and support stacks involving <b>HubSpot</b>, <b>Salesforce</b>, Slack, and LiveChat.",
  },
  {
    Icon: SiEthereum,
    title: "Web3 & blockchain apps",
    about:
      "Experience with crypto/Web3 product work: MetaMask flows, helper scripts, and <b>ERC-20 / ERC-721</b> token integrations for play-to-earn and NFT experiences.",
  },
  {
    Icon: AiOutlineAntDesign,
    title: "UI / UX & engineering tools",
    about:
      "Design interactive interfaces with <b>Figma</b>, plus engineering-side UI work in <b>Qt</b> and <b>KivyMD</b>, and CAD/script automation from earlier electrical engineering roles.",
  },
  {
    Icon: CgPerformance,
    title: "Performance & maintenance",
    about:
      "Improve speed, scalability, and reliability of existing web apps — modernizing older codebases while keeping delivery practical for clients and teams.",
  },
  {
    Icon: HiOutlineDocumentText,
    title: "Support & documentation",
    about:
      "As a Senior Customer Support Engineer, translate product issues into clear fixes and docs so clients, support, and engineering stay aligned.",
  },
  {
    Icon: RiTeamLine,
    title: "Remote teamwork & delivery",
    about:
      "Comfortable in scrum/git environments across remote US and European teams. Strong English communication and collaborative delivery from concept to launch.",
  },
];

export const languages: ISkill[] = [
  {
    name: "Python (KivyMd,Keras)",
    level: "80%",
    Icon: SiPython,
  },
  {
    name: "Selenium (webdriver)",
    level: "90%",
    Icon: SiSelenium,
  },
  {
    name: "Java Script (Vanilla js)",
    level: "80%",
    Icon: SiJavascript,
  },
  {
    name: "React.js",
    level: "60%",
    Icon: SiReact,
  },
  {
    name: "Next.js",
    level: "60%",
    Icon: SiNextdotjs,
  },
  {
    name: "Node.js",
    level: "60%",
    Icon: SiNodedotjs,
  },
  {
    name: "TypeScript",
    level: "60%",
    Icon: SiTypescript,
  },
  {
    name: "HTML5",
    level: "90%",
    Icon: SiHtml5,
  },
  {
    name: "CS3",
    level: "90%",
    Icon: SiCss,
  },
  {
    name: "Bootstrap",
    level: "90%",
    Icon: SiBootstrap,
  },
  {
    name: "SASS & SCSS",
    level: "70%",
    Icon: SiSass,
  },
  {
    name: "Tailwind CSS",
    level: "50%",
    Icon: SiTailwindcss,
  },
  {
    name: "Express.js",
    level: "50%",
    Icon: SiExpress,
  },

  {
    name: "Ant Design",
    level: "80%",
    Icon: SiAntdesign,
  },
  {
    name: "MongoDb",
    level: "40%",
    Icon: SiMongodb,
  },
];

export const tools: ISkill[] = [
  {
    name: "VS Code",
    level: "80%",
    Icon: VscVscode,
  },
  {
    name: "Browser Console",
    level: "80%",
    Icon: SiFirefoxbrowser,
  },
  {
    name: "MATLAB",
    level: "80%",
    Icon: BsCircleFill,
  },
  {
    name: "QT Editor",
    level: "50%",
    Icon: MdEdit,
  },
  {
    name: "Eclipse IDE",
    level: "50%",
    Icon: SiEclipseide,
  },
  {
    name: "Auto CAD",
    level: "50%",
    Icon: SiAutodesk,
  },
  {
    name: "Hubspot",
    level: "80%",
    Icon: SiHubspot,
  },

  {
    name: "Asana",
    level: "80%",
    Icon: SiAsana,
  },

  {
    name: "Jira",
    level: "50%",
    Icon: SiJira,
  },

  {
    name: "Slack",
    level: "90%",
    Icon: FaSlack,
  },

  {
    name: "Scrum",
    level: "60%",
    Icon: SiScrumalliance,
  },
  {
    name: "Blockchain",
    level: "70%",
    Icon: SiBlockchaindotcom,
  },
];

export const projects: IProject[] = [
  {
    id: 1,
    name: "Personal website",
    description:
      "Personal portfolio website for Ongun Demirag. Built with Next.js, TypeScript and Tailwind.",
    image_path: "/images/Projectshots/ongundemirag.webp",
    deployed_url: "https://www.ongundemirag.com",
    github_url: "https://github.com/wodsuz/port-ongun",
    category: ["React", "Next", "UI", "Tailwind CSS", "TypeScript"],
    key_techs: ["React", "Next.js", "UI", "Tailwind CSS", "TypeScript"],
  },
  {
    id: 2,
    name: "Protna",
    description:
      "European software company site for products and platforms that give teams clarity. Smart Company workspace, integrations, and custom web applications for operations and finance.",
    image_path: "/images/Projectshots/protna.webp",
    deployed_url: "https://www.protna.com",
    github_url: "https://github.com/wodsuz/protna",
    category: ["React", "Next", "UI", "Tailwind CSS", "TypeScript"],
    key_techs: ["Next.js", "TypeScript", "Tailwind CSS", "Product platforms"],
  },
  {
    id: 3,
    name: "Apllie",
    description:
      "Job-application automation platform that applies on LinkedIn, Glassdoor, and Indeed from the browser so candidates save time and land more opportunities.",
    image_path: "/images/Projectshots/apllie.webp",
    deployed_url: "https://www.apllie.com",
    github_url: "https://github.com/wodsuz/EasyApplyJobsBot",
    category: ["React", "Next", "Python", "Selenium", "UI", "API"],
    key_techs: ["Next.js", "Python", "Selenium", "Automation", "Chrome extension"],
  },
  {
    id: 22,
    name: "Automated Bots",
    image_path: "/images/Projectshots/automatedbots.webp",
    deployed_url: "https://www.automated-bots.com/",
    github_url: "https://github.com/wodsuz/EasyApplyJobsBot",
    category: ["Next", "Node", "Tailwind CSS", "UI", "TypeScript", "Python"],
    description:
      "Automated Bots brand site for Python/Selenium automation tools — now evolved into Apllie with faster targeting and more features.",
    key_techs: ["Next.js", "Automation", "Rebrand", "Apllie"],
  },
  {
    id: 4,
    name: "ePassport NFT",
    description:
      "NFT experience to mint a virtual ePassport, collect travel stamps, and unlock rewards while exploring a space-themed collection.",
    image_path: "/images/Projectshots/epassportnft.webp",
    deployed_url: "https://e-passport-nft.vercel.app/",
    github_url: "https://github.com/wodsuz/ePassportNFT",
    category: ["React", "Next", "TypeScript", "UI", "API"],
    key_techs: ["Next.js", "TypeScript", "NFT", "Web3"],
  },
  {
    id: 5,
    name: "Cogrova",
    description:
      "Smart company dashboard with one URL per company, secure team sign-in, shared documents, and leadership views for operations and finance teams.",
    image_path: "/images/Projectshots/cogrova.webp",
    deployed_url: "https://www.cogrova.com",
    github_url: "https://github.com/wodsuz/cogrova",
    category: ["React", "Next", "UI", "Tailwind CSS", "TypeScript", "API"],
    key_techs: ["Next.js", "TypeScript", "Dashboards", "Auth", "Documents"],
  },
  {
    id: 6,
    name: "MentorConnect",
    description:
      "MentorConnect connects travelers with local mentors worldwide for housing, visa, city setup, banking, and career help.",
    image_path: "/images/Projectshots/mentorplatform.webp",
    deployed_url: "https://mentor-platform-ten.vercel.app/",
    github_url: "https://github.com/wodsuz/mentor-platform",
    category: ["React", "Next", "UI", "TypeScript", "API"],
    key_techs: ["Next.js", "React", "Mentorship", "Maps", "Auth"],
  },
  {
    id: 7,
    name: "SebPro",
    description:
      "Browser-based CAD workspace for electrical engineers: schematics, panel layouts, collaborative drafting, and fast GPU-accelerated canvas tools.",
    image_path: "/images/Projectshots/sebpro.webp",
    deployed_url: "https://sebpro.vercel.app/",
    github_url: "https://github.com/wodsuz/sebpro",
    category: ["React", "Next", "TypeScript", "UI", "API"],
    key_techs: ["Next.js", "TypeScript", "CAD", "WebGL", "Collaboration"],
  },
  {
    id: 8,
    name: "Boxorn",
    description:
      "Collectible and toy-car marketplace for die-cast models with trusted sellers and secure Iyzico checkout.",
    image_path: "/images/Projectshots/boxorn.webp",
    deployed_url: "https://www.boxorn.com",
    github_url: "https://github.com/wodsuz/boxorn",
    category: ["React", "Next", "UI", "API", "TypeScript"],
    key_techs: ["Next.js", "Ecommerce", "Iyzico", "Marketplace"],
  },
  {
    id: 9,
    name: "Kuzeyind",
    image_path: "/images/Projectshots/kuzeyindsite.webp",
    deployed_url: "https://www.kuzeyind.com/",
    github_url: "https://github.com/wodsuz/kuzeyind",
    category: ["Next", "Node", "Tailwind CSS", "UI", "TypeScript"],
    description:
      "Dynamic, responsive food and export company website with contact information and product presence.",
    key_techs: ["Next.js", "TypeScript", "Tailwind CSS", "Company site"],
  },
  {
    id: 10,
    name: "Bizmtch",
    description:
      "Bizmtch lists companies from Maps in the browser, enriches contacts, and helps sales teams build pipeline without manual copy-paste.",
    image_path: "/images/Projectshots/bizmtch.webp",
    deployed_url: "https://bizmtch-nine.vercel.app/en",
    github_url: "https://github.com/wodsuz/bizmtch",
    category: ["React", "Next", "UI", "API", "TypeScript"],
    key_techs: ["Next.js", "Maps listing", "Chrome extension", "Lead pipeline"],
  },
  {
    id: 11,
    name: "CGM Digital",
    description:
      "Growth partner site for early-stage fintech, SaaS, and eCommerce teams focused on digital sales, lead systems, and retention.",
    image_path: "/images/Projectshots/cgmdigital.webp",
    deployed_url: "https://cgm-digital.vercel.app/",
    github_url: "https://github.com/wodsuz/cgm-digital",
    category: ["React", "Next", "UI", "Tailwind CSS"],
    key_techs: ["Next.js", "Marketing site", "Growth strategy"],
  },
  {
    id: 12,
    name: "WS Tools Stats",
    description:
      "Monthly and yearly ticket analysis dashboard for WS Tools operations and reporting.",
    image_path: "/images/Projectshots/wscsstats.webp",
    deployed_url: "https://wscs-stats.vercel.app/",
    github_url: "https://github.com/wodsuz/wscs-stats",
    category: ["React", "Next", "UI", "API", "TypeScript"],
    key_techs: ["Next.js", "Dashboards", "Analytics", "Charts"],
  },
  {
    id: 13,
    name: "Barkher",
    description:
      "Product site for bathroom ceramics, porcelain, marble, and wood ground covers with a clean catalog-focused experience.",
    image_path: "/images/Projectshots/barkher.webp",
    deployed_url: "https://barkher.vercel.app/",
    github_url: "https://github.com/wodsuz/barkher",
    category: ["React", "Next", "UI", "Tailwind CSS"],
    key_techs: ["Next.js", "Catalog", "Product site"],
  },
  {
    id: 14,
    name: "Engineering company website",
    image_path: "/images/Projectshots/arimedNew.webp",
    deployed_url: "https://arimed.vercel.app/",
    github_url: "",
    category: ["Next", "Node", "Tailwind CSS", "UI", "TypeScript"],
    description: "Engineering company website with contact information.",
    key_techs: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 15,
    name: "Fungi todolist",
    image_path: "/images/Projectshots/todolist.webp",
    deployed_url: "https://wodsuz.github.io/Fungi-todolist/",
    github_url: "https://github.com/wodsuz/Fungi-todolist",
    category: ["React", "Vanilla(ES6)", "Bootstrap"],
    description:
      "Minimalistic to-do list for web and mobile with themes, fonts, and multiple languages.",
    key_techs: [
      "React",
      "Bootstrap",
      "Vanilla",
      "Javascript",
      "Multiple languages",
    ],
  },
  {
    id: 16,
    name: "React Rating",
    image_path: "/images/Projectshots/starrating.webp",
    deployed_url: "https://wodsuz.github.io/React-Rating-Design/",
    github_url: "https://github.com/wodsuz/React-Rating-Design",
    category: ["React", "SASS", "UI", "Bootstrap"],
    description:
      "React app where users can select stars and multiple rating styles.",
    key_techs: ["React", "SASS", "BEM", "Rating", "Mobile-Friendly"],
  },
  {
    id: 17,
    name: "Ecommerce website (ongoing)",
    image_path: "/images/Projectshots/ecommerce.webp",
    deployed_url: "",
    github_url: "https://github.com/wodsuz/Dot-ecommerce-byOngun",
    category: ["React", "API", "SASS", "UI"],
    description: "An ecommerce website template made with React and Sass.",
    key_techs: ["React", "SASS", "Responsive", "Async images"],
  },
  {
    id: 18,
    name: "DancingLens Photography Portfolio (ongoing)",
    image_path: "/images/Projectshots/dancinglensportf.webp",
    deployed_url: "https://wodsuz.github.io/DancingwiththeLens/#page-1",
    github_url: "https://github.com/wodsuz/DancingwiththeLens",
    category: ["React", "SASS", "Bootstrap"],
    description:
      "Responsive animated photography portfolio website with contact form.",
    key_techs: ["React", "Animation", "Minimalistic", "Sass"],
  },
  {
    id: 19,
    name: "Rock - Paper - Scissors game",
    image_path: "/images/Projectshots/rpsgame.webp",
    deployed_url: "https://wodsuz.github.io/RockPaperScissors/",
    github_url: "https://github.com/wodsuz/RockPaperScissors",
    category: ["React"],
    description:
      "Rock paper scissors game playable against the computer with multiple options.",
    key_techs: ["HTML", "CSS", "Bootstrap", "Game"],
  },
  {
    id: 20,
    name: "Movie-App",
    image_path: "/images/Projectshots/moviepnew.webp",
    deployed_url: "https://wodsuz.github.io/movie-app/",
    github_url: "https://github.com/wodsuz/movie-app",
    category: ["React", "SASS", "UI", "API"],
    description:
      "Movie discovery app with API-driven listings and a responsive multi-page UI.",
    key_techs: ["React", "API", "Framer Motion", "SCSS", "Responsive"],
  },
  {
    id: 21,
    name: "Tic Tac Toe Game",
    image_path: "/images/Projectshots/tictactoegame.webp",
    deployed_url: "https://tic-tac-toe-gamma-one.vercel.app/",
    github_url: "https://github.com/wodsuz/Tic-Tac-Toe-game-",
    category: ["Next", "SASS", "TypeScript"],
    description: "TicTacToe application built with Next.js and TypeScript.",
    key_techs: ["React", "Next.js", "TypeScript", "Framer Motion"],
  },
  {
    id: 23,
    name: "Consultancy company website (ongoing)",
    image_path: "/images/Projectshots/sarpconsult.webp",
    deployed_url: "https://www.sarpajans.com.tr/",
    github_url: "",
    category: ["Next", "Node", "Tailwind CSS", "UI", "TypeScript"],
    description:
      "Responsive consultancy company website with contact information.",
    key_techs: ["Next.js", "TypeScript", "Company site"],
  },
  {
    id: 27,
    name: "Kzy Rubber",
    image_path: "/images/Projectshots/kzyrubber.webp",
    deployed_url: "https://kzy-rubber.vercel.app/",
    github_url: "https://github.com/wodsuz/kzy-rubber",
    category: ["React", "Next", "UI", "Tailwind CSS"],
    description:
      "Industrial rubber company website showcasing products, careers, and contact with a product-focused landing experience.",
    key_techs: ["Next.js", "Company site", "Products", "Careers"],
  },
  {
    id: 24,
    name: "Python selenium Pionex crypto bot",
    image_path: "/images/Projectshots/cryp1.webp",
    deployed_url: "",
    github_url: "https://github.com/wodsuz/Crypto_bot",
    category: ["Python", "UI", "KivyMD", "Selenium", "Google Solutions"],
    description:
      "Bot that retrieves crypto prices from Pionex and recommends alt coins for a custom budget.",
    key_techs: ["Python", "Selenium", "Kivymd", "Google Sheets"],
  },
  {
    id: 25,
    name: "Python selenium Linkedin easy apply bot",
    image_path: "/images/Projectshots/linkedinbot.webp",
    deployed_url: "https://www.apllie.com/en",
    github_url: "https://github.com/wodsuz/EasyApplyJobsBot",
    category: ["Python", "UI", "KivyMD", "Selenium", "Google Solutions"],
    description:
      "Bot that automatically applies to LinkedIn Easy Apply jobs based on preferences.",
    key_techs: ["Python", "Selenium", "Automation", "LinkedIn"],
  },
  {
    id: 26,
    name: "Python selenium Instagram bot",
    image_path: "/images/Projectshots/EmbeddedImage.webp",
    deployed_url: "https://www.automatedbots.tk/insta",
    github_url: "",
    category: ["Python", "UI", "KivyMD", "Selenium", "Google Solutions"],
    description:
      "Bot to automate Instagram tasks such as follow, like, message, and group actions.",
    key_techs: ["Python", "Selenium", "Kivymd", "Automation"],
  },
];
