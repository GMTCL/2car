import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { SiLine } from 'react-icons/si';

const FloatingSocialIcons = () => {
    const socialLinks = [
        {
            icon: <FaFacebook className="w-5 h-5" color='white' />,
            url: 'https://www.facebook.com/profile.php?id=100083026577304',
            label: 'Facebook'
        },
        {
            icon: <FaInstagram className="w-5 h-5" color='white' />,
            url: 'https://www.instagram.com/2carrent/',
            label: 'Instagram'
        },
        {
            icon: <SiLine className="w-5 h-5" color='white' />,
            url: 'https://page.line.me/217nnfht?oat_content=url&openQrModal=true',
            label: 'Line'
        },
        {
            icon: <FaWhatsapp className="w-5 h-5" color='white' />,
            url: 'https://wa.me/66812345678',
            label: 'WhatsApp'
        }
    ];

    return (
        <div className="fixed bottom-20 right-10 z-50 flex flex-col gap-3">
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
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
        </div>
    );
};

export default FloatingSocialIcons; 