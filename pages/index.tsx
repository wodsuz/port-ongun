import { motion } from "framer-motion";
import { NextPage } from "next";
import { fadeInUp, stagger, routerAnimation } from "../animations";
import HomeAction from "../components/HomeAction";
import PageEnd from "../components/PageEnd";
import ProjectNumbers from "../components/ProjectNumbers";
import ServiceCard from "../components/ServiceCard";
import ShortAnswer from "../components/ShortAnswer";
import { services } from "../data";

const highlights = [
  { label: "Experience", value: "7+ years" },
  { label: "Focus", value: "Full-stack & automation" },
  { label: "Based in", value: "Poland, Europe" },
  { label: "Stack", value: "Next.js · React · Python" },
];

const index: NextPage = () => {
  return (
    <motion.div
      className="flex flex-col flex-grow min-h-0 px-4 pt-1 overflow-y-auto sm:px-6"
      variants={routerAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <ShortAnswer path="/" />
      <p className="my-3 text-base font-medium leading-relaxed text-left sm:text-lg sm:text-justify">
        Software & web developer with an engineering foundation — BSc in
        Electrical and Electronics Engineering and MSc in Mechatronics,
        Robotics and Automation Engineering from Poznan University of
        Technology, plus an Erasmus semester at Lodz University of Technology.
        Based in Poland, I build production web products, automation tools, and
        client platforms with{" "}
        <span className="font-semibold text-primary dark:text-[#b98cf0]">Next.js</span>,{" "}
        <span className="font-semibold text-primary dark:text-[#b98cf0]">React</span>,{" "}
        <span className="font-semibold text-primary dark:text-[#b98cf0]">TypeScript</span>, and{" "}
        <span className="font-semibold text-primary dark:text-[#b98cf0]">Python</span>.
      </p>

      <HomeAction />

      <p className="mb-3 text-sm leading-relaxed text-left text-gray-700 sm:text-base sm:text-justify dark:text-gray-300">
        Currently Senior Customer Support Engineer at Web Scribble (USA,
        remote), helping organizations ship and support web products with tools
        like HubSpot, Salesforce, Slack, and LiveChat — while also delivering
        responsive single-page applications. Previously a JavaScript & full-stack
        developer at Digital Strategies, working on cryptocurrency, blockchain,
        and Web3 experiences including MetaMask flows and ERC-20 / ERC-721
        integrations. Earlier roles at Arimed combined UI design, ECMAScript CAD
        tooling, and electrical engineering automation.
      </p>

      <p className="mb-2 text-sm leading-relaxed text-left text-gray-700 sm:text-base sm:text-justify dark:text-gray-300">
        Across freelance and product work since 2018, I have shipped company
        sites, marketplaces, mentorship platforms, job-automation products
        (Apllie / Automated Bots), dashboards, and SaaS-style apps. I care about
        modern frameworks, clean UX, and upgrading older systems with practical,
        maintainable technology.
      </p>

      <motion.div
        className="grid grid-cols-2 gap-2 my-4 sm:gap-3 md:grid-cols-4"
        variants={stagger}
        initial="initial"
        animate="animate"
      >
        {highlights.map((item) => (
          <motion.div
            key={item.label}
            variants={fadeInUp}
            className="px-3 py-3 text-center bg-gray-100 rounded-xl dark:bg-dark-200"
          >
            <p className="text-xs tracking-wide uppercase text-gray-500 dark:text-gray-400">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-semibold md:text-base">
              {item.value}
            </p>
          </motion.div>
        ))}
      </motion.div>
      <ProjectNumbers />

      <div className="flex-grow mt-2">
        <h2 className="my-1 text-xl font-semibold tracking-wide">
          What I bring
        </h2>
        <motion.div
          className="grid gap-6 my-3 md:grid-cols-2"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          {services.map((service) => (
            <motion.div
              variants={fadeInUp}
              className="col-span-2 p-1 bg-gray-200 rounded-lg dark:bg-dark-200 md:col-span-1 "
              key={service.title}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
      <PageEnd />
    </motion.div>
  );
};

export default index;
