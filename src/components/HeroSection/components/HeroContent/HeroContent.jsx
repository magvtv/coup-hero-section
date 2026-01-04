// src/components/HeroSection/components/HeroContent/HeroContent.jsx

import { motion } from 'framer-motion';
import Badge from './components/Badge';
import HeroHeading from './components/HeroHeading';
import HeroSubtext from './components/HeroSubtext';
import CTAGroup from './components/CTAGroup';
// import ScrollIndicator from './components/ScrollIndicator';
import './HeroContent.css';

const HeroContent = () => {
  return (
    <motion.div 
      className="hero-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="hero-content-container">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Badge />
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <HeroHeading />
        </motion.div>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <HeroSubtext />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <CTAGroup />
        </motion.div>
      </div>

      {/* <ScrollIndicator /> */}
    </motion.div>
  );
};

export default HeroContent;
