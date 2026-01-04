import logoIcon from '../../../../../assets/icons/logo.png';

const Logo = () => {
    return (
        <a 
            className="flex items-center justify-center gap-2 text-gray-900 hover:opacity-80 transition-opacity" 
            href="/"
        >
            <img src={logoIcon} alt="Coup" className="h-8 w-auto" />
            <span className="font-bold -mb-1" style={{ fontSize: '2rem' }}>coup.</span>
        </a>
    )
}

export default Logo