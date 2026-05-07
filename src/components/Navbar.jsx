import { motion } from 'framer-motion';
import { Bot, HeadphonesIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-dark-bg/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo DevClub + Rodolfo Mori IA */}
          <div className="flex items-center gap-4">
            {/* Logo DevClub */}
            <div className="flex items-center gap-3 border-r border-gray-300 dark:border-gray-700 pr-4">
              <img
                src="/logo-devclub.png"
                alt="DevClub"
                className="h-10 w-auto object-contain"
              />
            </div>

            {/* Rodolfo Mori IA */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-green to-dark-green flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-green rounded-full animate-pulse"></div>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                Rodolfo Mori IA
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://api.whatsapp.com/send?phone=5511916115198&text=Ol%C3%A1,%20tudo%20bem%20?%20Preciso%20de%20ajuda%20do%20suporte"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-dark-card hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
            >
              <HeadphonesIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Suporte</span>
            </motion.a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
