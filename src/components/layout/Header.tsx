import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headerVariants = {
    initial: {
      y: -100,
      opacity: 0
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  };

  const menuItems = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Analyse', href: '#analyse' },
    { name: 'Recommandations', href: '#recommandations' },
    { name: 'Suivi', href: '#suivi' },
    { name: 'À propos', href: '#apropos' },
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 ${
        scrolled ? 'bg-white/90 shadow-lg backdrop-blur-sm' : 'bg-transparent'
      } transition-all duration-300`}
      initial="initial"
      animate="animate"
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-[#007BFF] text-2xl font-bold tracking-tight">Skin<span className="text-[#40E0D0]">AI</span></span>
        </motion.div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex space-x-6">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-gray-700 hover:text-[#007BFF] font-medium transition duration-200"
              whileHover={{ scale: 1.1, color: '#007BFF' }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { delay: index * 0.1 + 0.2 }
              }}
            >
              {item.name}
            </motion.a>
          ))}
          <motion.button
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium py-2 px-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0px 0px 8px rgba(64, 224, 208, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: menuItems.length * 0.1 + 0.2 }
            }}
          >
            Scanner ma peau
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 hover:text-[#007BFF] focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div 
          className="md:hidden bg-white shadow-lg py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: 1,
            height: 'auto',
            transition: { duration: 0.3 }
          }}
        >
          <div className="flex flex-col space-y-3 px-4">
            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className="text-gray-700 hover:text-[#007BFF] font-medium py-2 transition duration-200"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  transition: { delay: index * 0.05 }
                }}
              >
                {item.name}
              </motion.a>
            ))}
            <motion.button
              className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium py-2 px-4 rounded-full shadow-md w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: 1, 
                x: 0,
                transition: { delay: menuItems.length * 0.05 }
              }}
            >
              Scanner ma peau
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
