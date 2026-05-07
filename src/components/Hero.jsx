import { motion } from "framer-motion";
import { Award, Bot } from "lucide-react";

const Hero = () => {
  return (
    <div className="text-center mb-12">
      {/* Logo DevClub - Destaque no topo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <div className="inline-block px-6 py-3 bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800">
          <img
            src="/logo-devclub.png"
            alt="DevClub"
            className="h-12 w-auto object-contain"
          />
        </div>
      </motion.div>

      {/* Foto do Rodolfo Mori - Banner superior */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
        className="mb-8"
      >
        <div className="relative inline-block">
          {/* Anel externo animado */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-green to-dark-green rounded-full blur-xl opacity-30 animate-pulse-slow"></div>

          {/* Container da foto */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-gradient-to-br from-primary-green to-dark-green p-1 shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-dark-bg">
              <img
                src="/rodolfo-mori.jpg"
                alt="Rodolfo Mori"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Badge IA */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
            className="absolute -bottom-2 -right-2 bg-primary-green text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1"
          >
            <Award className="w-3 h-3" />
            IA
          </motion.div>
        </div>
      </motion.div>

      {/* Título principal */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Bot className="w-8 h-8 sm:w-10 sm:h-10 text-primary-green" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white">
            Rodolfo Mori <span className="text-primary-green">IA</span>
          </h1>
        </div>

        <p className="text-lg sm:text-xl text-gray-text dark:text-gray-400 max-w-2xl mx-auto mb-6 leading-relaxed">
          Seu mentor do DevClub para estudos, motivação e crescimento de
          carreira.
        </p>

        {/* Badges informativos */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="px-5 py-2.5 rounded-xl bg-primary-green/10 border-2 border-primary-green/30 text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md hover:border-primary-green/50 transition-all cursor-default"
          >
            ⚡ Respostas Instantâneas
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-card border-2 border-gray-300 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md hover:border-gray-400 dark:hover:border-gray-600 transition-all cursor-default"
          >
            🎯 Mentoria Personalizada
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="px-5 py-2.5 rounded-xl bg-dark-green/10 border-2 border-dark-green/30 text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md hover:border-dark-green/50 transition-all cursor-default"
          >
            🚀 24/7 Disponível
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
