import { useState } from "react";

import { motion } from "framer-motion";
import { category } from "../type";

import { fadeInUp, routerAnimation, stagger } from "../animations";
import ProjectCard from "../components/ProjectCard";
import ProjectsNavbar from "../components/ProjectsNavbar";
import { projects as projectsData } from "../data";
import { Getday } from "../components/getday";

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
      className="flex-1 px-5 py-2 overflow-y-auto min-h-[70vh] lg:min-h-[78vh] xl:min-h-[84vh] 2xl:min-h-[88vh]"
      variants={routerAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Getday />

      <ProjectsNavbar
        handlerFilterCategory={handlerfilterCategory}
        active={active}
      />
      <motion.div
        className="relative grid grid-cols-12 gap-4 my-3"
        variants={stagger}
        initial="initial"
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
    </motion.div>
  );
};

export default Projects;
