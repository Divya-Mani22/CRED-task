import { motion } from "framer-motion";

function About() {
  return (
    <section className="bg-black text-white py-32 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="text-zinc-500 uppercase tracking-[5px] mb-4">
            MEMBERSHIP
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            not everyone <br />
            gets access.
          </h2>

          <p className="text-zinc-400 mt-8 text-lg leading-relaxed">
            CRED is a members-only club that rewards trustworthy
            individuals for paying their credit card bills on time.
            Experience exclusivity, premium rewards, and complete
            financial control.
          </p>

          <button className="mt-10 bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Explore More
          </button>

        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >

          {/* Glow */}
          <div className="absolute inset-0 bg-purple-700 blur-3xl opacity-20 rounded-full"></div>

          {/* Glass Card */}
          <div className="relative bg-zinc-900/70 border border-zinc-800 backdrop-blur-xl rounded-3xl p-10 shadow-2xl">

            <h3 className="text-3xl font-bold mb-6">
              trusted by millions
            </h3>

            <div className="space-y-6">

              <div className="flex justify-between border-b border-zinc-800 pb-4">
                <span className="text-zinc-400">active members</span>
                <span className="font-bold">10M+</span>
              </div>

              <div className="flex justify-between border-b border-zinc-800 pb-4">
                <span className="text-zinc-400">monthly transactions</span>
                <span className="font-bold">₹25B+</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-400">app rating</span>
                <span className="font-bold">4.8 ★</span>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;