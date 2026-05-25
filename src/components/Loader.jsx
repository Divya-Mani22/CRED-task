import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-[999]">

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="text-white text-6xl font-bold tracking-[10px]"
      >
        CRED
      </motion.h1>

    </div>
  );
}

export default Loader;