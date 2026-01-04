import BackgroundGradient from './components/BackgroundGradient';
import Clouds from './components/Clouds';
import Birds from './components/Birds';

const HeroBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      <BackgroundGradient />
      <Clouds />
      <Birds />
    </div>
  );
};

export default HeroBackground;
