import React from "react";
import { motion } from "framer-motion";
import menu1 from "../assets/food1.jpg";
import menu2 from "../assets/food2.jpg";
import menu3 from "../assets/gfood3.jpg";
import menu4 from "../assets/food4.jpg";

const Menu = () => {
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
          Our Menu
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white/70 text-center mt-4 max-w-2xl mx-auto"
        >
          Discover our most popular dishes made with love and fresh ingredients.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {[
            { img: menu1, name: "Cheese Burger", price: "$8.99" },
            { img: menu2, name: "Italian Pizza", price: "$11.99" },
            { img: menu3, name: "Grilled Chicken", price: "$12.49" },
            { img: menu4, name: "Pasta Delight", price: "$9.99" },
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
                y: -10,
                scale: 1.03,
              }}
              className="bg-white/5 rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold">{item.name}</h3>

                <p className="text-white/60 text-sm mt-2">
                  Delicious and freshly prepared for you.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-orange-500 font-bold">
                    {item.price}
                  </span>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-orange-500 hover:bg-orange-600 transition px-4 py-2 rounded-full text-sm font-semibold"
                  >
                    Order
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Menu;
