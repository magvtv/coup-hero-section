import { motion } from 'framer-motion';
import birdImage from '../../../../../assets/images/bird.png';

const Birds = () => {
  const birdPositions = [
    { left: '15%', top: '20%', delay: 0 },
    { left: '30%', top: '15%', delay: 0.5 },
    { left: '75%', top: '25%', delay: 1 },
    { left: '20%', top: '60%', delay: 1.5 },
    { left: '85%', top: '55%', delay: 2 }
  ];

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none" style={{ zIndex: 15 }}>
      {birdPositions.map((position, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: position.delay + 0.5, duration: 0.8 }}
          style={{
            position: 'absolute',
            left: position.left,
            top: position.top,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          {/* Bird Image */}
          <motion.img
            src={birdImage}
            alt=""
            animate={floatingAnimation}
            transition={{ delay: position.delay }}
            style={{
              width: '45px',
              height: 'auto',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
            }}
          />
          
          {/* Ellipsis Icon */}
          <motion.div
            animate={floatingAnimation}
            transition={{ delay: position.delay }}
            style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'center'
            }}
          >
            <div style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: '#1E3A8A',
              opacity: 0.8
            }} />
            <div style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: '#1E3A8A',
              opacity: 0.8
            }} />
            <div style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: '#1E3A8A',
              opacity: 0.8
            }} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default Birds;
