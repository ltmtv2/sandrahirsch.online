import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  target?: string;
  rel?: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ 
  children, 
  as = 'button', 
  href, 
  variant = 'primary', 
  className = '', 
  target,
  rel,
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 text-center rounded-xl px-8 py-4 font-bold text-lg transition-all shadow-md hover:scale-[1.02] active:scale-95 w-full sm:w-auto";
  
  let variantClasses = "";
  switch (variant) {
    case 'primary':
      variantClasses = "bg-[#fdd13b] text-slate-900 hover:bg-[#fbd652]";
      break;
    case 'secondary':
      variantClasses = "bg-gradient-to-r from-[#9d814a] via-[#bd9e6b] to-[#c9af7e] text-white hover:shadow-xl border border-[#8b7241]/20";
      break;
    case 'outline':
      variantClasses = "bg-white text-slate-900 border border-slate-200 hover:border-slate-400 shadow-sm";
      break;
  }

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (as === 'a' && href) {
    return (
      <a href={href} className={combinedClasses} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default PrimaryButton;
