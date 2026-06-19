import React from "react";
import { motion } from "framer-motion";
import client1 from "../assets/climg.jpg";
import client2 from "../assets/climg2.jpg";
import client3 from "../assets/climg3.jpg";

const Reviews = () => {
  return (
    <section className="py-20 bg-black text-white font-serif">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center"
        >
          What Our Customers Say
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white/70 text-center mt-4 max-w-2xl mx-auto"
        >
          Real experiences from people who love our food.
        </motion.p>

        <div className="grid gap-8 md:grid-cols-3 mt-12 font-poppins">
          {[
            {
              img: client1,
              name: "Sarah Khan",
              role: "Food Blogger",
              review:
                "Absolutely amazing food and great service. Every dish was fresh and full of flavor.",
            },
            {
              img: client2,
              name: "Ahmed Ali",
              role: "Regular Customer",
              review:
                "Fast delivery and delicious meals. This is my go-to place whenever I'm hungry.",
            },
            {
              img: client3,
              name: "Emily Brown",
              role: "Restaurant Critic",
              review:
                "High-quality ingredients and outstanding taste. Highly recommended!",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="bg-white/5 border border-white/10 rounded-xl p-8 text-center"
            >
              <motion.img
                whileHover={{ scale: 1.1 }}
                src={item.img}
                alt={item.name}
                className="w-20 h-20 rounded-full mx-auto object-cover mb-6 border-2 border-orange-500"
              />

              <p className="text-white/70 italic mb-6">
                “{item.review}”
              </p>

              <h3 className="font-semibold">{item.name}</h3>

              <span className="text-sm text-orange-500">
                {item.role}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;