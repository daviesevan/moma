import React from "react";
import { motion } from "framer-motion";

const AppIcon = ({ app, variants, onClick }) => {
  const isSpecialColor = ["Calendar", "Health", "Browser", "Safari"].includes(
    app.name
  );

  return (
    <motion.button
      layout
      key={app.name}
      variants={variants}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex flex-col items-center gap-3 group outline-none"
    >
      <div
        className={`
        w-16 h-16 sm:w-20 sm:h-20 rounded-[1.5rem] 
        flex items-center justify-center
        shadow-2xl shadow-black/40
        ${app.color}
      `}
      >
        <app.icon
          className={`w-8 h-8 sm:w-10 sm:h-10 ${
            isSpecialColor ? "" : "text-white"
          }`}
          strokeWidth={1.5}
        />
      </div>
      <span className="text-[12px] font-medium text-white/70 group-hover:text-white transition-colors">
        {app.name}
      </span>
    </motion.button>
  );
};

export default AppIcon;
