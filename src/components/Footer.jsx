import React from 'react';
import { motion } from 'framer-motion';

import { github, linkedin, twitter } from '../assets';

const Footer = () => {
  return (
    <footer className='relative z-10 mt-16 py-10 px-6 bg-card-bg border-t border-border-color'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='text-center md:text-left'
        >
          <h3 className='text-white font-bold text-[24px] mb-2'>Lucky Verma</h3>
          <p className='text-secondary text-[14px]'>Full-Stack Developer | Software Engineer</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className='flex gap-6'
        >
          <a
            href='https://github.com/luckyverma09'
            target='_blank'
            rel='noopener noreferrer'
            className='text-secondary hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-tertiary'
          >
            <img src={github} alt='github' className='w-5 h-5' />
          </a>
          <a
            href='https://linkedin.com/in/luckyverma09'
            target='_blank'
            rel='noopener noreferrer'
            className='text-secondary hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-tertiary'
          >
            <img src={linkedin} alt='linkedin' className='w-5 h-5' />
          </a>
          <a
            href='https://twitter.com/luckyverma09'
            target='_blank'
            rel='noopener noreferrer'
            className='text-secondary hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-tertiary'
          >
            <img src={twitter} alt='twitter' className='w-5 h-5' />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='text-secondary text-[12px] text-center md:text-right'
        >
          <p>&copy; {new Date().getFullYear()} Lucky Verma. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;