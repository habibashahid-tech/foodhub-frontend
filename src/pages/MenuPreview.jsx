import React, { useState } from "react";
import { motion } from "framer-motion";

import menu1 from "../assets/food1.jpg";
import menu2 from "../assets/food2.jpg";
import menu3 from "../assets/gfood3.jpg";
import menu4 from "../assets/food4.jpg";

const MenuPreview = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

const [menuItems, setMenuItems] = useState([]);

  const menuItems = [
    {
      id: 1,
      img: menu1,
      name: "Cheese Burger",
      category: "Burger",
      price: "$8.99",
      description: "Juicy beef patty with melted cheese and fresh veggies.",
    },
    {
      id: 2,
      img: menu2,
      name: "Italian Pizza",
      category: "Pizza",
      price: "$11.99",
      description: "Stone-baked pizza topped with mozzarella and herbs.",
    },
    {
      id: 3,
      img: menu3,
      name: "Grilled Chicken",
      category: "Chicken",
      price: "$12.49",
      description: "Tender grilled chicken served with special seasoning.",
    },
    {
      id: 4,
      img: menu4,
      name: "Pasta Delight",
      category: "Pasta",
      price: "$9.99",
      description: "Creamy pasta made with rich sauce and fresh ingredients.",
    },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="min-h-screen bg-black text-white pt-32 pb-20 font-serif">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            Our <span className="text-orange-500">Menu</span>
          </h1>

          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            Discover our delicious dishes made with fresh ingredients
            and prepared by experienced chefs.
          </p>
        </motion.div>

        {/* Search */}
        <div className="mt-12 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search your favorite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white outline-none focus:border-orange-500"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {["All", "Burger", "Pizza", "Chicken", "Pasta"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full transition ${
                category === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white/5 border border-white/10 hover:bg-orange-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-white/60 text-sm mt-3">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-orange-500 font-bold text-lg">
                    {item.price}
                  </span>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-full text-sm font-semibold"
                  >
                    Order Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center mt-16">
            <h3 className="text-2xl font-semibold">
              No food found
            </h3>

            <p className="text-white/60 mt-2">
              Try searching with another keyword.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuPreview;