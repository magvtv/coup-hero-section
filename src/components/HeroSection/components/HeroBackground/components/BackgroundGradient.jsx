import { motion } from 'framer-motion';

const BackgroundGradient = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="absolute inset-0 w-full h-full"
      style={{
        background: 'linear-gradient(to bottom, #E8F4FA 0%, #FFFFFF 100%)',
        zIndex: 0
      }}
    />
  );
};

export default BackgroundGradient;
