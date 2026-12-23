import React from 'react';

interface SectionHeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  align?: 'left' | 'center' | 'right';
  subtitle?: string | React.ReactNode;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  children, 
  level = 2, 
  className = '',
  align = 'left',
  subtitle
}) => {
  const Tag: any = `h${level}`;
  
  const baseClasses = "font-serif text-slate-900 leading-tight";
  const alignClasses = align === 'center' ? 'text-center mx-auto' : align === 'right' ? 'text-right ml-auto' : 'text-left';
  
  let sizeClasses = "";
  switch (level) {
    case 1:
      sizeClasses = "text-4xl sm:text-5xl md:text-6xl lg:text-7xl";
      break;
    case 2:
      sizeClasses = "text-2xl sm:text-3xl md:text-4xl lg:text-5xl";
      break;
    case 3:
      sizeClasses = "text-xl sm:text-2xl md:text-3xl lg:text-4xl";
      break;
    default:
      sizeClasses = "text-lg sm:text-xl md:text-2xl lg:text-3xl";
      break;
  }

  return (
    <div className={`mb-8 ${alignClasses}`}>
      {subtitle && (
        <span className="block text-phase2-600 font-bold tracking-wider text-sm uppercase mb-3">
          {subtitle}
        </span>
      )}
      <Tag className={`${baseClasses} ${sizeClasses} ${className}`}>
        {children}
      </Tag>
    </div>
  );
};

export default SectionHeading;
