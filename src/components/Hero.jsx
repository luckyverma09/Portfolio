import { motion } from 'framer-motion';

import { styles } from '../styles';
import { ComputersCanvas } from './canvas';

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto flex items-center justify-center overflow-hidden`}>
      {/* Background elements */}
      <div className='absolute inset-0 overflow-hidden -z-10'>
        <div className='absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl animate-pulse-slow' />
        <div className='absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl' />
        <div className='absolute top-1/2 right-1/4 w-80 h-80 bg-teal-400/20 rounded-full filter blur-3xl' />
      </div>

      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-20`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-accent animate-pulse-slow' />
          <div className='w-1 sm:h-80 h-40 gradient-primary' />
        </div>

        <div className='flex flex-col justify-center mt-5'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm <span className='text-accent'>Lucky</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className={`${styles.heroSubText} mt-4 text-white-100 max-w-xl`}>
              I'm a versatile, tech-savvy individual passionate
              <br className='sm:block hidden' />
              about learning and creative expression.{' '}
            </p>
          </motion.div>
        </div>
      </div>

      <div className='absolute inset-0 z-0 pointer-events-none'>
        <ComputersCanvas />
      </div>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-20'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 bg-card-bg backdrop-blur-sm shadow-lg'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className='w-3 h-3 rounded-full bg-accent mb-1'
            />
          </div>
        </a>
      </div>

      {/* Gradient overlay is behind everything */}
      <div className='absolute inset-0 -z-50 bg-gradient-to-br from-primary via-dark-bg to-primary opacity-60' />
    </section>
  );
};

export default Hero;