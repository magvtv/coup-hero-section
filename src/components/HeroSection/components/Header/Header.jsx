import { useState } from 'react';
import { useMediaQuery } from '../../../../hooks/useMediaQuery';
import Logo from './components/Logo';
import Navigation from './components/Navigation';
import ContactSalesButton from './components/ContactSalesButton';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <div className="header-container">
        <Logo />
        
        {/* Mobile menu button */}
        {isMobile && (
          <button 
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        )}

        {/* Desktop navigation */}
        {!isMobile && <Navigation isMobile={false} />}

        {!isMobile && (
          <div className="header-right">
            <ContactSalesButton />
          </div>
        )}
      </div>

      {/* Mobile navigation */}
      {isMobile && (
        <Navigation isMobile={true} isOpen={isMenuOpen} />
      )}
    </header>
  );
};

export default Header;
