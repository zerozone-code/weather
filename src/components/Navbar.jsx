import { motion } from "motion/react";
import React, { useEffect, useState } from "react";
const Navbar = () => {
  const [isDark, setIsDark] = useState(() => {
    const theme = localStorage.getItem("theme");
    if (theme) {
      return theme === "dark";
    }

    return false;
  });

  useEffect(() => {
    const document = window.document.documentElement;
    if (isDark) {
      localStorage.setItem("theme", "dark");
      document.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      document.classList.remove("dark");
    }
  }, [isDark]);
  return (
    <nav className=" fixed top-0 left-0 w-full x-50 bg-white/70 dark:bg-[#0f172a]/65 backdrop-blur-2xl border-b border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className=" max-w-4xl mx-auto flex items-center justify-between h-20 px-6">
        <div className=" text-xl font-black tracking-wider uppercase text-text-body">
          SKY <span className=" text-blue-500">.CAST</span>
        </div>

        <button
          onClick={() => setIsDark(!isDark)}
          className=" p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 cursor-pointer w-10 h-10 flex items-center justify-center relative overflow-hidden  text-lg"
        >
          <motion.span
            initial={false}
            animate={{ opacity: isDark ? 0 : 1, y: isDark ? 35 : 0 }}
            className=" absolute"
          >
            ☀️
          </motion.span>
          <motion.span
            initial={false}
            animate={{ opacity: isDark ? 1 : 0, y: isDark ? 0 : -35 }}
            className=" absolute"
          >
            🌙
          </motion.span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
