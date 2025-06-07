import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  as = 'button',
  to,
  disabled,
  fullWidth,
  icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) => {
  // สร้าง class ตาม variant, size และตัวเลือกอื่นๆ
  const classes = clsx(
    'inline-flex items-center justify-center font-medium rounded-md transition-colors',
    // Variants
    {
      'bg-orange-600 text-white hover:bg-orange-700': variant === 'primary',
      'border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white': variant === 'outline',
      'bg-gray-800 text-white hover:bg-black': variant === 'dark',
      'bg-white text-gray-800 border border-gray-300 hover:bg-gray-100': variant === 'light',
    },
    // Sizes
    {
      'px-3 py-1.5 text-sm': size === 'sm',
      'px-4 py-2': size === 'md',
      'px-6 py-3': size === 'lg',
    },
    // Fullwidth option
    {
      'w-full': fullWidth,
    },
    // Disabled state
    {
      'opacity-50 cursor-not-allowed': disabled,
    },
    className
  );

  // ส่วนแสดงผล icon
  const renderIcon = () => {
    if (!icon) return null;
    
    return (
      <span className={iconPosition === 'left' ? 'mr-2' : 'ml-2'}>
        {icon}
      </span>
    );
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && renderIcon()}
      {children}
      {icon && iconPosition === 'right' && renderIcon()}
    </>
  );

  // ถ้า as เป็น Link ให้ใช้ Link component จาก router
  if (as === 'link' && to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  // ถ้าไม่ใช่ Link ให้ใช้ button ปกติ
  return (
    <button 
      type={type} 
      className={classes} 
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;