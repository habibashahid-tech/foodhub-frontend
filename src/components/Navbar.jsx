import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { path } from "framer-motion/client";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
    { name: "Reservation", path:"/reservation"},
    { name: "login" , path:"/login"}

  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-50"
    >
      <nav className="backdrop-blur-md bg-black/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between font-serif">

          {/* Logo */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white tracking-wider"
          >
            Food
            <motion.span
              animate={{ color: ["#f97316"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="ml-1"
            >
              Hub
            </motion.span>
          </motion.h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
            {navItems.map((item) => (
              <motion.li
                key={item.name}
                whileHover={{ scale: 1.1, color: "#fb923c" }}
                className="cursor-pointer"
              >
                <Link to={item.path}>{item.name}</Link>
              </motion.li>
            ))}
          </ul>

          {/* Desktop Button */}
          <Link to="/orders">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block border border-orange-400 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 hover:text-white"
          >
            Order Now
          </motion.button>
          </Link>
          
          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-2xl"
          >
            <FaBars />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/90 px-6 pb-6 overflow-hidden"
            >
              <ul className="flex flex-col gap-4 text-white text-sm">

                {navItems.map((item) => (
                  <motion.li
                    key={item.name}
                    whileHover={{ x: 10, color: "#fb923c" }}
                    className="cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    <Link to={item.path}>{item.name}</Link>
                  </motion.li>
                ))}
               <Link to="/orders">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 bg-orange-500 px-4 py-2 rounded text-sm font-semibold"
                >
                  Order Now
                </motion.button>
               </Link>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;