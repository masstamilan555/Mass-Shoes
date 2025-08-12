import React from 'react';

const Button = ({ label, iconurl, backgroundColor, borderColor, textColor, fullWidth }) => {
  const defaultClasses = 'flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none rounded-full';
  const widthClass = fullWidth ? 'w-full' : '';
  const customClasses = backgroundColor && borderColor && textColor
    ? `${backgroundColor} ${textColor} ${borderColor}`
    : 'bg-coral-red text-white border-coral-red hover:border-[#ffffff] hover:shadow-lg transition duration-300';

  return (
    <div>
      <button className={`${defaultClasses} ${customClasses} ${widthClass}`}>
        {label}
        {iconurl && <img src={iconurl} alt="right arrow" className='ml-2 rounded-full w-5 h-5' />}
      </button>
    </div>
  );
};

export default Button;
