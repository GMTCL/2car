import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AnimatedButton = ({ 
  children, 
  to, 
  onClick,
  className = "", 
  variant = "primary",
  size = "md",
  icon = null,
  iconPosition = "left",
  disabled = false,
  fullWidth = false,
  motionProps = {}
}) => {
  // สร้าง classes ตาม variant และ size
  const getBaseClasses = () => {
    let classes = "inline-flex items-center justify-center font-medium rounded-md transition-all";
    
    // Variant
    switch (variant) {
      case 'primary':
        classes += " bg-orange-600 text-white hover:bg-orange-700";
        break;
      case 'outline':
        classes += " border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white";
        break;
      case 'ghost':
        classes += " text-orange-600 hover:bg-orange-50";
        break;
      case 'dark':
        classes += " bg-gray-800 text-white hover:bg-black";
        break;
      default:
        classes += " bg-orange-600 text-white hover:bg-orange-700";
    }
    
    // Size
    switch (size) {
      case 'sm':
        classes += " px-3 py-1.5 text-sm";
        break;
      case 'md':
        classes += " px-4 py-2";
        break;
      case 'lg':
        classes += " px-6 py-3";
        break;
      default:
        classes += " px-4 py-2";
    }
    
    // Width
    if (fullWidth) {
      classes += " w-full";
    }
    
    // Disabled
    if (disabled) {
      classes += " opacity-50 cursor-not-allowed";
    }
    
    return classes + " " + className;
  };
  
  const buttonContent = (
    <>
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </>
  );
  
  // Default motion props
  const defaultMotionProps = {
    whileHover: { scale: disabled ? 1 : 1.03 },
    whileTap: { scale: disabled ? 1 : 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
    ...motionProps
  };

  // Return Link if 'to' prop is provided
  if (to) {
    return (
      <motion.div {...defaultMotionProps}>
        <Link to={to} className={getBaseClasses()} onClick={onClick}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  // Return button otherwise
  return (
    <motion.button
      type="button"
      className={getBaseClasses()}
      onClick={onClick}
      disabled={disabled}
      {...defaultMotionProps}
    >
      {buttonContent}
    </motion.button>
  );
};

export default AnimatedButton;