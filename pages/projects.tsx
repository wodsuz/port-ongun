import { useState } from "react";

import { motion } from "framer-motion";
import { category } from "../type";

import { fadeInUp, routerAnimation, stagger } from "../animations";
import PageEnd from "../components/PageEnd";
import ProjectCard from "../components/ProjectCard";
import ProjectsNavbar from "../components/ProjectsNavbar";
import { projects as projectsData } from "../data";
const Projects = () => {
  const [projects, setprojects] = useState(projectsData);
  const [active, setActive] = useState("all");
  const [showDetail, setShowDetail] = useState<number | null>(null);

  const handlerfilterCategory = (category: category | "all") => {
    if (category === "all") {
      setprojects(projectsData);
      setActive(category);
      return;
    }
    const newArray = projectsData.filter((project) =>
      project.category.includes(category)
    );
    setprojects(newArray);
    setActive(category);
  };
  return (
    <motion.div
      className="flex-1 min-h-0 px-3 py-2 overflow-y-auto sm:px-5 h-[65vh] lg:h-[calc(100vh-9rem)]"
      variants={routerAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <p className="px-3 pt-1 leading-relaxed">
        Company websites, web apps, marketplaces and automation tools I have built since 2018, mostly
        with Next.js, React, TypeScript and Python. Choose a technology to filter the list, or open a
        picture for the links and details.
      </p>
      <ProjectsNavbar
        handlerFilterCategory={handlerfilterCategory}
        active={active}
      />
      <motion.div
        className="relative grid grid-cols-12 gap-4 my-3"
        variants={stagger}
        initial={false}
        animate="animate"
      >
        {projects.map((project) => (
          <motion.div
            className="col-span-12 p-2 bg-gray-200 rounded-lg sm:col-span-6 lg:col-span-4 xl:col-span-3 dark:bg-dark-200"
            variants={fadeInUp}
            key={project.id}
          >
            <ProjectCard
              project={project}
              showDetail={showDetail}
              setShowDetail={setShowDetail}
            />
          </motion.div>
        ))}
      </motion.div>
      <PageEnd />
    </motion.div>
  );
};

export default Projects;
