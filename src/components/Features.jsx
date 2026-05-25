import { motion } from "framer-motion";
import {
  FaCreditCard,
  FaGift,
  FaShieldAlt,
  FaCoins,
} from "react-icons/fa";

function Features() {

  const features = [
    {
      icon: <FaCreditCard />,
      title: "bill payments",
      desc: "pay credit card bills instantly and securely.",
    },

    {
      icon: <FaGift />,
      title: "exclusive rewards",
      desc: "earn premium rewards and cashback everyday.",
    },

    {
      icon: <FaShieldAlt />,
      title: "secure payments",
      desc: "bank-grade encryption for complete safety.",
    },

    {
      icon: <FaCoins />,
      title: "CRED coins",
      desc: "collect coins and unlock premium benefits.",
    },
  ];

  return (
    <section
      id="features"
      className="bg-black text-white py-32 px-6"
    >

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-20">

        <p className="text-zinc-500 uppercase tracking-[5px] mb-4">
          FEATURES
        </p>

        <h2 className="text-5xl md:text-6xl font-bold">
          everything you need.
        </h2>

      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {features.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl hover:border-white/20 transition"
          >

            <div className="text-4xl mb-6 text-white">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {item.title}
            </h3>

            <p className="text-zinc-400 leading-relaxed">
              {item.desc}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Features;