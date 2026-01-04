import { NAV_LINKS } from '../../../../../utils/constant';

const Navigation = ({ isMobile, isOpen }) => {
  if (isMobile && !isOpen) return null;

  return (
    <nav 
      className={`
        ${isMobile 
          ? 'absolute top-full left-0 right-0 bg-white shadow-lg py-4 flex flex-col gap-4' 
          : 'flex items-center gap-8'
        }
      `}
    >
      {NAV_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={`
            text-gray-700 hover:text-coup-blue transition-colors duration-200
            ${isMobile ? 'px-6 py-2' : ''}
          `}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
};

export default Navigation;
