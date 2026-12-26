import Bar from "../components/Bar";
import PageEnd from "../components/PageEnd";
import ShortAnswer from "../components/ShortAnswer";
import { languages, tools } from "../data";
import { motion } from "framer-motion";
import { fadeInUp, routerAnimation } from "../animations";
const resume = () => (
  <div className="px-4 py-2 overflow-y-auto sm:px-6 min-h-0 h-[65vh] lg:h-[calc(100vh-9rem)]">
    <ShortAnswer path="/resume" />
    {/*  education & experience  */}

    <div className="grid gap-2 md:grid-cols-2">
      <motion.div variants={fadeInUp} initial="initial" animate="animate">
        <h2 className="my-1 text-2xl font-bold">Education</h2>
        <div>
          <h3 className="my-1 text-lg font-semibold">
            MSc Mechatronics, Robotics and Automation engineering{" "}
          </h3>
          <p className="text-base font-normal">
            {" "}
            Poznan University of Technology, Poland{" "}
          </p>
          <h3 className="my-1 text-lg font-semibold">
            BSc Electrical and Electronics engineering{" "}
          </h3>
          <p className="text-base font-normal">
            University of Turkish Education Association, Turkey{" "}
          </p>
          <h3 className="my-1 text-lg font-semibold">Erasmus Semester </h3>
          <p className="text-base font-normal">
            Lodz University of Technology, Poland{" "}
          </p>
        </div>
      </motion.div>
      <motion.div variants={fadeInUp} initial="initial" animate="animate">
        <h2 className="my-1 text-2xl font-bold">Experience</h2>
        <div className="h-48 overflow-auto " tabIndex={0} role="region" aria-label="Experience">
          <h3 className="my-1 text-lg font-bold">
            Web Scribble - Senior Customer Support Engineer - USA(Remote)
          </h3>
          <p className="text-base font-semibold"> Jan 2023 - Present </p>
          <p className="my-1">
            {" "}
            Provides support and upgrade to clients and organizations by using
            industry leading communication tools like Hubspot, liveChat, Slack,
            Zoom and SalesForce.Web development and creation of responsive
            Single page web applications{" "}
          </p>

          <h3 className="my-1 text-lg font-bold">
            Digital Strategies - Javascript & Full stack Developer - USA(Remote)
          </h3>
          <p className="text-base font-semibold"> May 2022 - Aug 2023 </p>
          <p className="my-1">
            Cryptocurrency, blockchain, web 3.0 applications, metamask
            integration, guilding, helper scripts for Play to Earn games. Work
            with smart contracts and token abis mostly in ERC20 and ERC721
            standards. standards.
          </p>

          <h3 className="my-1 text-lg font-bold">
            Remote web and application engineer, freelancer{" "}
          </h3>
          <p className="text-base font-semibold"> Jan 2018 - Present </p>
          <p className="my-1">Mobile responsive web applications </p>

          <h3 className="my-1 text-lg font-bold">
            Software & Electrical engineering, Arimed, Turkey{" "}
          </h3>
          <p className="text-base font-semibold">Jul 2017 - March 2018 </p>
          <p className="my-1">
            UI design, CAD software scripts with ECMAScript, Converting
            electrical Eng. formulas into add-ons and computer functions.{" "}
          </p>
          <h3 className="my-1 text-lg font-bold">
            Part time project management & consulting, Arimed, Turkey{" "}
          </h3>
          <p className="text-base font-semibold">Jul 2015 - Jul 2017 </p>
          <p className="my-1">
            Part time project drawing and calculation with AutoCAD{" "}
          </p>
        </div>
      </motion.div>
    </div>

    {/*  languages & tool  */}
    <div className="grid gap-2 md:grid-cols-2">
      <div>
        <h2 className="my-1 text-2xl font-bold">Languages & Frameworks</h2>
        <div className="my-2">
          {languages
            .sort((a, b) => (a.level > b.level ? 1 : -1))
            .map((Languages) => (
              <Bar data={Languages} key={Languages.name} />
            ))}
        </div>
      </div>

      <div>
        <h2 className="my-1 text-2xl font-bold">Tools & Softwares</h2>
        <div className="my-1">
          {tools
            .sort((a, b) => (a.level > b.level ? 1 : -1))
            .map((tool) => (
              <Bar data={tool} key={tool.name} />
            ))}
        </div>
      </div>
    </div>
    <PageEnd />
  </div>
);

export default resume;
