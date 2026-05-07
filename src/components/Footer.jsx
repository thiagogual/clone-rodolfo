import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-16 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Logo DevClub */}
        <motion.a
          href="https://devclub.com.br"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mb-2"
        >
          <img
            src="/logo-devclub.png"
            alt="DevClub"
            className="h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
          />
        </motion.a>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          © 2025 Rodolfo Mori IA — O melhor caminho para estudar, crescer e conquistar.
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-text dark:text-gray-500">
          <span>Feito com</span>
          <Heart className="w-4 h-4 fill-primary-green text-primary-green animate-pulse-slow" />
          <span>por</span>
          <motion.a
            href="https://devclub.com.br"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="text-primary-green hover:text-dark-green transition-colors font-semibold"
          >
            DevClub
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
