import React from "react";
import Tilt from 'react-parallax-tilt';
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary/50 p-6 rounded-2xl sm:w-[360px] w-full border border-border-color shadow-[0_35px_120px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_45px_80px_rgba(0,0,0,0.5)] transition-all duration-300"
      >
        <div className='relative w-full h-[200px] rounded-2xl overflow-hidden'>
          <img
            src={image}
            alt='project_image'
            className='w-full h-full object-cover transition-transform duration-300 hover:scale-105'
          />

          <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-all duration-300 flex justify-end m-4'>
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className='card-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-[0_10px_20px_rgba(0,0,0,0.5)]'
            >
              <img
                src={github}
                alt='source code'
                className='w-5 h-5 object-contain filter invert brightness-75'
              />
            </div>
          </div>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[20px] leading-tight'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px] line-clamp-3'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <span
              key={`${name}-${tag.name}`}
              className={`text-[12px] px-2 py-1 rounded-full font-medium ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} mx-auto`}>My work</p>
        <h2 className={`${styles.sectionHeadText} mx-auto`}>Projects.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-6 text-center max-w-3xl mx-auto'
      >
        <p className={`${styles.sectionDescription} mx-auto`}>
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </p>
      </motion.div>

      <div className='mt-20 flex flex-wrap gap-7 justify-center'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");