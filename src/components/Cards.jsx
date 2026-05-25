import { motion } from "framer-motion";

function Cards() {

  const cards = [
    {
      title: "Platinum",
      number: "**** 4587",
      color: "from-zinc-700 to-zinc-900",
    },

    {
      title: "Black Edition",
      number: "**** 9821",
      color: "from-purple-700 to-black",
    },

    {
      title: "Rewards+",
      number: "**** 1745",
      color: "from-blue-700 to-black",
    },
  ];

  return (
    <section
      id="rewards"
      className="bg-black text-white py-32 px-6 overflow-hidden"
    >

      {/* Heading */}
      <div className="max-w-6xl mx-auto text-center mb-20">

        <p className="text-zinc-500 uppercase tracking-[5px] mb-4">
          PREMIUM CARDS
        </p>

        <h2 className="text-5xl md:text-6xl font-bold">
          experience the future.
        </h2>

      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 justify-center items-center">

        {cards.map((card, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              rotate: index % 2 === 0 ? -5 : 5,
              scale: 1.05,
            }}
            className={`w-[320px] h-[200px] rounded-3xl bg-gradient-to-br ${card.color} p-8 shadow-2xl border border-white/10`}
          >

            <div className="flex flex-col justify-between h-full">

              <div>
                <p className="text-zinc-300 text-sm">
                  CRED MEMBER CARD
                </p>

                <h3 className="text-3xl font-bold mt-4">
                  {card.title}
                </h3>
              </div>

              <div>
                <p className="tracking-[4px] text-xl">
                  {card.number}
                </p>

                <p className="text-zinc-400 mt-3 text-sm">
                  valid thru 12/30
                </p>
              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Cards;