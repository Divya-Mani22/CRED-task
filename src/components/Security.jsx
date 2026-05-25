import { motion } from "framer-motion";
import {
  FaLock,
  FaShieldAlt,
  FaFingerprint,
} from "react-icons/fa";

function Security() {

  const securityData = [
    {
      icon: <FaLock />,
      title: "end-to-end encryption",
      desc: "your transactions and personal data stay fully protected.",
    },

    {
      icon: <FaShieldAlt />,
      title: "secure payments",
      desc: "industry-standard security for every payment you make.",
    },

    {
      icon: <FaFingerprint />,
      title: "privacy first",
      desc: "advanced authentication and privacy-focused systems.",
    },
  ];

  return (
    <section
      id="security"
      className="bg-black text-white py-32 px-6"
    >

      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-20">

        <p className="text-zinc-500 uppercase tracking-[5px] mb-4">
          SECURITY
        </p>

        <h2 className="text-5xl md:text-6xl font-bold leading-tight">
          your data stays yours.
        </h2>

      </div>

      {/* Security Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {securityData.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 shadow-2xl hover:border-white/20 transition"
          >

            <div className="text-5xl mb-6">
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

export default Security;