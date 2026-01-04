import Header from './components/HeroSection/components/Header/Header'
import HeroContent from './components/HeroSection/components/HeroContent/HeroContent'
import HeroBackground from './components/HeroSection/components/HeroBackground/HeroBackground'

import { motion, AnimatePresence } from 'framer-motion'

function App() {

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <HeroBackground />
        <Header />
        <HeroContent />
      </motion.div>
    </AnimatePresence>
  )
}

export default App
