import { motion } from "framer-motion";

function Testimonials() {

  const stats = [
    {
      number: "10M+",
      label: "happy members",
    },

    {
      number: "₹25B+",
      label: "monthly transactions",
    },

    {
      number: "4.8★",
      label: "app rating",
    },
  ];

  return (
    <section className="bg-black text-white py-32 px-6">

      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-20">

        <p className="text-zinc-500 uppercase tracking-[5px] mb-4">
          TESTIMONIALS
        </p>

        <h2 className="text-5xl md:text-6xl font-bold leading-tight">
          loved by millions.
        </h2>

      </div>

      {/* Stats Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {stats.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center shadow-2xl"
          >

            <h3 className="text-5xl font-bold mb-4">
              {item.number}
            </h3>

            <p className="text-zinc-400 text-lg">
              {item.label}
            </p>

          </motion.div>

        ))}

      </div>

      {/* Review Box */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mt-20 bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center"
      >

        <p className="text-2xl md:text-3xl font-semibold leading-relaxed">
          “CRED completely changed the way I manage my credit cards.
          The rewards and experience feel truly premium.”
        </p>

        <p className="text-zinc-500 mt-6">
          — CRED Member
        </p>

      </motion.div>

    </section>
  );
}

export default Testimonials;