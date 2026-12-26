import { FunctionComponent, useRef } from "react";
import { AiFillGithub, AiFillProject } from "react-icons/ai";
import { MdClose } from "react-icons/md";
import { IProject } from "../type";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "../animations";

const ProjectCard: FunctionComponent<{
  project: IProject;
  showDetail: null | number;
  setShowDetail: (id: null | number) => void;
}> = ({
  project: {
    name,
    image_path,
    deployed_url,
    description,
    github_url,
    key_techs,
    id,
  },
  showDetail,
  setShowDetail,
}) => {
  const openButton = useRef<HTMLButtonElement>(null);
  return (
    <div>
      <button
        ref={openButton}
        type="button"
        className="relative block w-full overflow-hidden rounded-md cursor-pointer aspect-[16/10] bg-gray-300 dark:bg-dark-100"
        onClick={() => setShowDetail(id)}
        aria-label={`Open ${name} details`}
      >
        <Image
          src={image_path}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      </button>
      <h2 className="my-2 text-center dark:text-white">{name}</h2>
      <p className="mb-1 text-sm text-gray-700 dark:text-gray-300">{description}</p>

      {showDetail === id && (
        <div className="absolute top-0 left-0 z-10 grid w-full h-auto p-2 text-black bg-gray-100 rounded-lg md:p-10 md:grid-cols-2 gap-x-12 dark:text-white dark:bg-dark-100">
          <motion.div variants={stagger} initial="initial" animate="animate">
            <motion.div
              variants={fadeInUp}
              className="relative w-full overflow-hidden border-4 border-gray-100 aspect-[16/10]"
            >
              <Image
                src={image_path}
                alt={name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>

            <motion.div
              className="flex justify-center my-4 space-x-3"
              variants={fadeInUp}
            >
              <a
                href={github_url}
                className="flex items-center px-4 py-2 space-x-3 text-lg bg-gray-200 dark:bg-dark-200"
              >
                <AiFillGithub /> <span>Github</span>
              </a>
              <a
                href={deployed_url}
                className="flex items-center px-4 py-2 space-x-3 text-lg bg-gray-200 dark:bg-dark-200"
              >
                <AiFillProject /> <span>Project</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div variants={stagger} initial="initial" animate="animate">
            <motion.h2
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="mb-3 text-xl font-medium md:text-2xl"
            >
              {name}
            </motion.h2>
            <motion.h3
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="mb-3 font-medium"
            >
              {description}
            </motion.h3>

            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="flex flex-wrap mt-5 space-x-2 text-sm tracking-wider"
            >
              {key_techs.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 my-1 bg-gray-200 dark:bg-dark-200 rounde-sm"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <button
            aria-label="Close Modal"
            type="button"
            onClick={() => {
              setShowDetail(null);
              // This button disappears, so a keyboard user continues from the project's picture.
              openButton.current?.focus();
            }}
            className="absolute p-1 bg-gray-200 rounded-full top-3 right-3 dark:bg-dark-200"
          >
            <MdClose size={30} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
