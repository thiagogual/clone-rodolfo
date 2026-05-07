import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChatBox from './components/ChatBox';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen particles-bg">
      <Navbar />

      <main className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <Hero />

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar - Hidden on mobile, visible on large screens */}
          <div className="hidden lg:block lg:sticky lg:top-24">
            <Sidebar />
          </div>

          {/* Chat Box */}
          <div className="flex-1 w-full">
            <ChatBox />
          </div>
        </div>

        {/* Mobile Sidebar - Shows below chat on small screens */}
        <div className="lg:hidden mt-8">
          <Sidebar />
        </div>

        <Footer />
      </main>

      {/* Animated Background Elements - Subtle green accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary-green/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-dark-green/20 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}

export default App;
