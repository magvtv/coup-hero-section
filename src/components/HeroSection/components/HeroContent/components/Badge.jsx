import ellipsisIcon from '../../../../../assets/icons/ellipsis.png';

const Badge = () => {
  return (
    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
      {/* iMessage icon using custom asset */}
      <img 
        src={ellipsisIcon} 
        alt="" 
        className="w-auto h-5"
      />
      <span className="text-coup-blue font-semibold text-sm">
        #1 iMessage Automation Tool
      </span>
    </div>
  );
};

export default Badge;
