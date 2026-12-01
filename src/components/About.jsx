import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constants';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="xs:w-[280px] w-full">
    <motion.div
      variants={fadeIn('right', 'spring', index * 0.5, 0.75)}
      className="w-full card-gradient p-[1px] rounded-2xl shadow-[0_35px_120px_-15px_rgba(0,0,0,0.5)]"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary rounded-2xl py-6 px-8 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-2 ring-accent/30">
          <img src={icon} alt={title} className="w-full h-full object-cover" />
        </div>
        <h3 className="text-white text-[18px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} mx-auto`}>Introduction</p>
        <h2 className={`${styles.sectionHeadText} mx-auto`}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className={`${styles.sectionDescription} mx-auto`}
      >
        I'm a graduate with a BTech degree from GLA University, Mathura, specializing in software
        development. My expertise lies in Data Structures and Algorithms (DSA) using Java, and I'm
        proficient in the MERN (MongoDB, Express.js, React, Node.js) stack for full-stack web
        development. I have a strong command of JavaScript and enjoy creating efficient,
        user-friendly applications. My skills also include working with MongoDB for database
        management and using Git and GitHub for version control and collaboration. As a quick
        learner, I'm always eager to take on new challenges and expand my knowledge in the field of
        software development. I'm excited to apply my skills to real-world projects and contribute
        to innovative solutions.
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10 justify-center'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, 'about');