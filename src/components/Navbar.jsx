import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-[9999] bg-black/30 backdrop-blur-lg border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-widest text-white">
          CRED
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-zinc-300 font-medium">

          <li>
            <a
              href="#features"
              className="hover:text-white cursor-pointer transition"
            >
              Features
            </a>
          </li>

          <li>
            <a
              href="#security"
              className="hover:text-white cursor-pointer transition"
            >
              Security
            </a>
          </li>

          <li>
            <a
              href="#rewards"
              className="hover:text-white cursor-pointer transition"
            >
              Rewards
            </a>
          </li>

          <li>
            <a
              href="#download"
              className="hover:text-white cursor-pointer transition"
            >
              Download
            </a>
          </li>

        </ul>

        {/* Button */}
        <a href="#footer">
          <button className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
            Join CRED
          </button>
        </a>

      </div>
    </motion.nav>
  );
}

export default Navbar;