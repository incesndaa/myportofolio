"use client";
import { motion } from "framer-motion";

interface HeroProps {
  onScrollToProjects: () => void;
}

export default function Hero({ onScrollToProjects }: HeroProps) {
  const openWhatsApp = () => {
    const phoneNumber = "6288296787962";
    const message = "Halo Adinda, saya tertarik dengan portofolio Anda!";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
      
      {/* Background Animated Elements - Elegan tanpa berisik */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 -left-20 w-72 h-72 bg-olive rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.03, 0.08, 0.03]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-olive rounded-full blur-3xl"
        />
      </div>

      <div className="text-center max-w-5xl mx-auto relative z-10">
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-olive mb-4 tracking-wide text-lg font-light"
        >
          Hello, I'm
        </motion.p>

        {/* <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800"
        >
          Adinda Angesti Chandra
        </motion.h1> */}
         <div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight py-2"
            style={{
              background: "linear-gradient(135deg, #5A5F3A, #8A9060, #3D4028, #5A5F3A, #8A9060)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              animation: "gradientMove 8s ease infinite"
            }}
          >
            Adinda Angesti Chandra
          </motion.h1>
        </div>

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 96, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-0.5 bg-olive mx-auto my-6 rounded-full"
        />

        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.7, type: "spring", stiffness: 100 }}
          className="text-xl md:text-2xl text-gray-600 mt-4"
        >
          Aspiring Full Stack Developer
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
        >
          Passionate about web development, data analysis, and building meaningful digital solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-10 flex gap-5 justify-center flex-wrap"
        >
          <motion.button 
            onClick={onScrollToProjects}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(90, 95, 58, 0.2)" }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-olive text-white rounded-full hover:bg-opacity-90 transition-all shadow-md cursor-pointer"
          >
            View Projects
          </motion.button>
          
          <motion.button 
            onClick={openWhatsApp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 border border-olive text-olive rounded-full hover:bg-olive hover:text-white transition-all cursor-pointer"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Scroll Indicator - Minimalis */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 cursor-pointer"
            onClick={onScrollToProjects}
          >
      
          </motion.div>
        </motion.div>
      </div>
      <style jsx>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
}