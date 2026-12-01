import React from 'react';
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const feedbackData = [
  {
    quote:
      "Lucky's technical skills and dedication are truly impressive. He's a quick learner who can tackle complex problems with creative solutions.",
    author: "Project Mentor",
  },
  {
    quote:
      "Working with Lucky was a pleasure. His attention to detail and commitment to quality always stand out.",
    author: "Team Lead",
  },
  {
    quote:
      "Lucky's ability to learn new technologies quickly and apply them effectively is remarkable. He's a valuable team member.",
    author: "Senior Developer",
  },
];

const FeedbackCard = ({ index, quote, author }) => (
  <motion.div
    variants={fadeIn('up', 'spring', index * 0.5, 0.75)}
    className='bg-tertiary/50 backdrop-blur-sm rounded-2xl p-8 border border-border-color shadow-[0_35px_120px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_45px_80px_rgba(0,0,0,0.5)] transition-all duration-300 max-w-md w-full'
  >
    <div className='relative'>
      <svg
        className='absolute -top-4 -left-4 w-10 h-10 text-accent/20'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          d='M7 8h10M7 12h10M7 16h10'
        />
      </svg>
      <p className='text-white text-[16px] italic leading-relaxed z-10 relative'>
        {quote}
      </p>
    </div>
    <div className='mt-6'>
      <h4 className='text-white font-bold text-[16px]'>{author}</h4>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <section className='pb-12'>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} mx-auto`}>Testimonials</p>
        <h2 className={`${styles.sectionHeadText} mx-auto`}>What Others Say</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-8 text-center max-w-2xl mx-auto'
      >
        <p className={`${styles.sectionDescription} mx-auto`}>
          Feedback from mentors, colleagues, and project partners who have worked with me.
        </p>
      </motion.div>

      <div className='mt-20 flex flex-col md:flex-row justify-center items-center gap-8'>
        {feedbackData.map((feedback, index) => (
          <FeedbackCard
            key={`feedback-${index}`}
            index={index}
            {...feedback}
          />
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Feedbacks, "testimonials");