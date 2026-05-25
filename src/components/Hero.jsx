import { motion } from "framer-motion";
import { useState } from "react";

function Hero() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    setPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  return (
    <section
      id="download"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-black text-white overflow-hidden flex items-center justify-center px-6"
    >

      {/* Mouse Glow */}
      <motion.div
        animate={{
          x: position.x - 150,
          y: position.y - 150,
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
        }}
        className="absolute w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Background Glow 1 */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-700 rounded-full blur-3xl opacity-20"></div>

      {/* Background Glow 2 */}
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-700 rounded-full blur-3xl opacity-20"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-blue-900/20 blur-3xl"></div>

      {/* Floating Card Left */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="hidden md:flex absolute left-20 top-40 bg-zinc-900 border border-zinc-800 px-6 py-4 rounded-3xl shadow-2xl"
      >
        <div>
          <p className="text-sm text-zinc-400">
            cashback earned
          </p>

          <h2 className="text-2xl font-bold">
            ₹12,540
          </h2>
        </div>
      </motion.div>

      {/* Floating Card Right */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="hidden md:flex absolute right-20 bottom-40 bg-zinc-900 border border-zinc-800 px-6 py-4 rounded-3xl shadow-2xl"
      >
        <div>
          <p className="text-sm text-zinc-400">
            CRED coins
          </p>

          <h2 className="text-2xl font-bold">
            8,450
          </h2>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          rewards for paying <br />
          credit card bills.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-zinc-400 mt-6 text-lg md:text-xl"
        >
          join the club that rewards you for everything.
        </motion.p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">

          {/* Download Button */}
          <a
            href="https://cred.club/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg shadow-[8px_8px_0px_#444] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300"
            >
              Download CRED
            </motion.button>
          </a>

          {/* Explore More Button */}
          <a href="#features">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-zinc-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300"
            >
              Explore More
            </motion.button>
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;