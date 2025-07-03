import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { SiLine } from 'react-icons/si';
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io';

const FloatingSocialIcons = () => {
    const [isOpen, setIsOpen] = useState(true);

    const socialLinks = [
        {
            icon: <FaPhoneAlt className="px-0.5 w-5 h-5" color='white' />,
            url: 'tel:0991852000',
            label: 'Phone'
        },
        {
            icon: <SiLine className="w-5 h-5" color='white' />,
            url: 'https://page.line.me/217nnfht?oat_content=url&openQrModal=true',
            label: 'Line'
        },
        {
            icon: <FaWhatsapp className="w-5 h-5" color='white' />,
            url: 'https://wa.me/66991852000',
            label: 'WhatsApp'
        },
        {
            icon: <FaFacebook className="w-5 h-5 " color='white' />,
            url: 'https://www.facebook.com/profile.php?id=100083026577304',
            label: 'Facebook'
        },
        {
            icon: <FaInstagram className="w-5 h-5" color='white' />,
            url: 'https://www.instagram.com/2carrent/',
            label: 'Instagram'
        }
    ];

    return (
        <div className="fixed bottom-20 right-10 z-50  rounded-lg">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="flex flex-col rounded-lg gap-3 mb-3"
                    >
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.label}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-orange-600 p-3 rounded-full shadow-lg hover:bg-orange-700 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label={social.label}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* ปิดปุ่มควบคุมเเมนู */}
            {/* <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition-colors flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isOpen ? 'Hide social icons' : 'Show social icons'}
            >
                {isOpen ? <IoIosArrowDown className="w-5 h-5" /> : <IoIosArrowUp className="w-5 h-5" />}
            </motion.button> */}
        </div>
    );
};

export default FloatingSocialIcons; 