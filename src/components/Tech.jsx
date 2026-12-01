import React from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { textVariant, fadeIn } from "../utils/motion";

const TechItem = ({ technology, index }) => (
  <motion.div
    variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
    className="w-28 h-28 relative"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent-dark rounded-full blur-sm opacity-30"></div>
    <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-border-color bg-card-bg shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
      <BallCanvas icon={technology.icon} />
    </div>
  </motion.div>
);

const Tech = () => {
  return (
    <div className="flex flex-col items-center">
      <motion.div variants={textVariant()}>
        <p className="text-secondary text-center text-[18px] font-medium uppercase tracking-wider">
          Skills
        </p>
        <h2 className="text-white font-extrabold md:text-[40px] sm:text-[35px] text-[30px] text-center mt-2">
          Technologies I Work With
        </h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-12 text-center max-w-2xl mx-auto"
      >
        <p className="text-secondary text-[17px] leading-[30px]">
          I work with a variety of modern technologies, constantly expanding my skill set and staying
          updated with the latest industry trends and best practices.
        </p>
      </motion.div>

      <div className="mt-16 flex flex-wrap flex-wrap justify-center gap-12 items-center">
        {technologies.map((technology, index) => (
          <TechItem key={technology.name} technology={technology} index={index} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "tech");