const Badge = () => {
  return (
    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
      {/* iMessage icon */}
      <div className="w-6 h-6 bg-coup-blue rounded-lg flex items-center justify-center">
        <svg 
          viewBox="0 0 24 24" 
          fill="white" 
          className="w-4 h-4"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l5.71-.97C9 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
        </svg>
      </div>
      <span className="text-coup-blue font-semibold text-sm">
        #1 iMessage Automation Tool
      </span>
    </div>
  );
};

export default Badge;
