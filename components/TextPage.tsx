import { FunctionComponent, ReactNode } from "react";
import { motion } from "framer-motion";
import { routerAnimation } from "../animations";
import Offer from "./Offer";
import PageEnd from "./PageEnd";

/** Frame for the pages that are mostly text. */
const TextPage: FunctionComponent<{ children: ReactNode }> = ({ children }) => (
  <motion.div
    className="flex-grow min-h-0 px-4 pt-1 pb-4 space-y-3 overflow-y-auto leading-relaxed sm:px-6 [&_h2]:pt-2 [&_h2]:text-xl [&_h2]:font-semibold [&_ul.text-list]:pl-5 [&_ul.text-list]:list-disc"
    variants={routerAnimation}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
    <Offer />
    <PageEnd />
  </motion.div>
);

export default TextPage;
