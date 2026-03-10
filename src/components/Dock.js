import React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Folder } from "lucide-react";

const Dock = ({ isOpen, setIsOpen, dockApps }) => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 120, damping: 20 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]"
    >
      <div className="flex items-end gap-2.5 px-3 py-3 bg-white/5 backdrop-blur-3xl border border-white/20 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Launchpad Specific Button */}
        <motion.button
          whileHover={{ scale: 1.3, y: -15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`
            relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center
            shadow-lg transition-colors group
            ${
              isOpen
                ? "bg-white text-black"
                : "bg-white/10 text-white hover:bg-white/20"
            }
          `}
        >
          <LayoutGrid className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2} />

          <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/90 backdrop-blur-md rounded-lg text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
            Launchpad
          </div>

          {isOpen && (
            <motion.div
              layoutId="indicator"
              className="absolute -bottom-2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]"
            />
          )}
        </motion.button>

        <div className="w-[1px] h-10 bg-white/10 mx-1 self-center" />

        {/* Regular Dock Apps */}
        {dockApps.map((app) => (
          <motion.button
            key={app.name}
            whileHover={{
              scale: 1.3,
              y: -15,
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }}
            whileTap={{ scale: 0.9 }}
            className={`
              relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center
              shadow-lg overflow-hidden group
              ${app.color}
            `}
          >
            <app.icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2} />

            <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/90 backdrop-blur-md rounded-lg text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
              {app.name}
            </div>
          </motion.button>
        ))}

        <div className="w-[1px] h-10 bg-white/10 mx-1 self-center" />

        <motion.button
          whileHover={{ scale: 1.3, y: -15 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-white/15 transition-colors group"
        >
          <Folder className="w-6 h-6 text-white/50 group-hover:text-white/80" />
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/90 backdrop-blur-md rounded-lg text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
            Downloads
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Dock;
