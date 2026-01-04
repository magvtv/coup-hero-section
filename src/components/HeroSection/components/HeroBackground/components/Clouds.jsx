import { motion } from 'framer-motion';
import cloudOne from '../../../../../assets/images/cloud-one.png';
import cloudTwo from '../../../../../assets/images/cloud-two.png';

const Clouds = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[500px] overflow-hidden pointer-events-none select-none z-10">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        {/* Layer 1: Back, slower - large coverage */}
        <div className="absolute bottom-[-50px] left-[-10%] w-[120%] opacity-40">
           <img src={cloudTwo} alt="" className="w-full h-auto object-cover blur-[2px]" />
        </div>

        {/* Layer 2: Mid - main volume */}
        <div className="absolute bottom-[-20px] left-0 w-full flex items-end justify-between opacity-80">
          <img src={cloudOne} alt="" className="w-[60%] h-auto translate-y-[20%] -translate-x-[10%]" />
          <img src={cloudTwo} alt="" className="w-[70%] h-auto translate-y-[10%] translate-x-[20%]" />
        </div>

         {/* Layer 3: Front - Detail and softness */}
        <div className="absolute bottom-0 w-full flex items-end justify-center">
           <img src={cloudOne} alt="" className="w-[50%] h-auto translate-y-[30%] opacity-90" />
           <img src={cloudTwo} alt="" className="absolute right-[-10%] bottom-[-50px] w-[40%] h-auto opacity-70" />
           <img src={cloudOne} alt="" className="absolute left-[-5%] bottom-[-40px] w-[40%] h-auto opacity-70" />
        </div>
        
        {/* Layer 4: Overlay for blending */}
        <div className="absolute bottom-0 left-0 right-0 h-32 from-white/80 to-transparent"></div>
      </motion.div>
    </div>
  );
};

export default Clouds;
