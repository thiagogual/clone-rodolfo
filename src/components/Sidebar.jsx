import { motion } from 'framer-motion';
import { Code2, TrendingUp, Flame, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'Mentoria Técnica',
    description: 'Ajuda em lógica, HTML, CSS, JavaScript e carreira Dev.'
  },
  {
    icon: TrendingUp,
    title: 'Panorama de Carreira',
    description: 'Traça planos personalizados com base nas suas metas.'
  },
  {
    icon: Flame,
    title: 'Motivacional',
    description: 'Frases inspiradoras e estratégias para manter o foco.'
  },
  {
    icon: BookOpen,
    title: 'Clone Napoleon Hill',
    description: 'Respostas baseadas em "Pense e Enriqueça" e outros clássicos.'
  }
];

const Sidebar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full lg:w-80 bg-white dark:bg-dark-card rounded-3xl shadow-xl p-6 border-2 border-gray-200 dark:border-gray-800 hover:border-primary-green/20 transition-colors duration-300"
    >
      <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
        <span className="text-2xl">⚡</span>
        Minhas Habilidades
      </h2>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.03, y: -3 }}
            className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-gray-900 border-2 border-gray-200 dark:border-gray-800 hover:border-primary-green/50 hover:shadow-xl hover:shadow-primary-green/10 transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary-green/10 to-dark-green/10 flex items-center justify-center group-hover:from-primary-green/20 group-hover:to-dark-green/20 transition-colors">
                <feature.icon className="w-5 h-5 text-primary-green group-hover:text-dark-green transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary-green/10 to-dark-green/10 border border-primary-green/30"
      >
        <p className="text-xs text-center text-gray-700 dark:text-gray-300 italic leading-relaxed">
          "O sucesso não é acidental. É trabalho duro, perseverança, aprendizado, estudo e sacrifício."
          <span className="block mt-2 text-primary-green font-bold text-sm">
            - Rodolfo Mori
          </span>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;
