import { motion } from 'framer-motion';
import birdImage from '../../../../../assets/images/bird.png';

const Birds = () => {
  const birdPositions = [
    // Top birds - No icons
    { left: '15%', top: '20%', showIcon: false, delay: 0 },
    { left: '75%', top: '25%', showIcon: false, delay: 1 },
    { left: '85%', top: '15%', showIcon: false, delay: 2 },
    
    // Bottom birds - With icons
    { left: '20%', bottom: '15%', showIcon: true, delay: 1.5 },
    { left: '60%', bottom: '20%', showIcon: true, delay: 0.5 },
    { left: '80%', bottom: '12%', showIcon: true, delay: 1.8 }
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
      {/* Static/Floating Birds */}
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
            bottom: position.bottom,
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
          
          {/* Ellipsis Icon - Only shown if showIcon is true */}
          {position.showIcon && (
            <motion.div
              animate={floatingAnimation}
              transition={{ delay: position.delay }}
              style={{
                display: 'flex',
                gap: '4px',
                alignItems: 'center',
                backgroundColor: '#0066FF',
                padding: '4px 8px',
                borderRadius: '20px'
              }}
            >
              <div style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                backgroundColor: 'white',
              }} />
              <div style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                backgroundColor: 'white',
              }} />
              <div style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                backgroundColor: 'white',
              }} />
            </motion.div>
          )}
        </motion.div>
      ))}

      {/* Flying Bird 1: Bottom-Left -> Top-Right (X Pattern Leg 1) */}
      <motion.div
        initial={{ left: '-10%', bottom: '0%', opacity: 0 }}
        animate={{ 
            left: '120%', 
            bottom: '100%', 
            opacity: 1 
        }}
        transition={{ duration: 8, ease: 'linear', delay: 1 }}
        style={{
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 20
        }}
      >
         <motion.img
            src={birdImage}
            alt=""
            animate={floatingAnimation}
            style={{
              width: '50px',
              height: 'auto',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
            }}
          />
          <motion.div
            animate={floatingAnimation}
            style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'center',
              backgroundColor: '#0066FF',
              padding: '4px 8px',
              borderRadius: '20px'
            }}
          >
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
          </motion.div>
      </motion.div>

      {/* Flying Bird 2: Bottom-Right -> Top-Left (X Pattern Leg 2) */}
      <motion.div
        initial={{ right: '-10%', bottom: '0%', opacity: 0 }}
        animate={{ 
            right: '120%', 
            bottom: '100%', 
            opacity: 1 
        }}
        transition={{ duration: 8, ease: 'linear', delay: 1.5 }}
        style={{
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 20,
          flexDirection: 'row-reverse' // Flip layout for right-side bird
        }}
      >
         <motion.img
            src={birdImage}
            alt=""
            animate={floatingAnimation}
            style={{
              width: '50px',
              height: 'auto',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
              transform: 'scaleX(-1)' // Flip bird image
            }}
          />
          <motion.div
            animate={floatingAnimation}
            style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'center',
              backgroundColor: '#0066FF',
              padding: '4px 8px',
              borderRadius: '20px'
            }}
          >
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'white' }} />
          </motion.div>
      </motion.div>
    </div>
  );
};

export default Birds;
