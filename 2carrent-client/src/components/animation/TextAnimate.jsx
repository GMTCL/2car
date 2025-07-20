import { motion } from 'framer-motion';
import GraphemeSplitter from 'grapheme-splitter';

const TextAnimate = ({ children, once = true, className = "" }) => {
  // ใช้ grapheme-splitter เพื่อรองรับภาษาไทยและกลุ่มตัวอักษร
  const splitter = new GraphemeSplitter();
  const chars = typeof children === 'string' ? splitter.splitGraphemes(children) : [];
  const variants = {
    hidden: { opacity: 0, filter: 'blur(8px)', y: 20 },
    visible: (i) => ({
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { delay: i * 0.04, duration: 0.5 }
    })
  };
  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once }}
          variants={variants}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

export default TextAnimate; 