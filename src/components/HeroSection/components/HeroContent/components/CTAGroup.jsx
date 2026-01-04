const CTAGroup = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      {/* Primary CTA - Get Started */}
      <button className="bg-coup-blue text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-600 transition-colors duration-300 shadow-lg hover:shadow-xl">
        Get Started
      </button>
      
      {/* Secondary CTA - Download Mac app */}
      <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 flex items-center gap-2">
        <svg 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-5 h-5"
        >
          <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5M13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
        </svg>
        Download the Mac app
      </button>
    </div>
  );
};

export default CTAGroup;
