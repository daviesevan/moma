import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./SearchBar";
import AppIcon from "./AppIcon";

const Launchpad = ({ isOpen, setIsOpen, search, setSearch, filteredApps }) => {
  const containerVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: {
      opacity: 1,
      backdropFilter: "blur(40px)",
      transition: {
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
        staggerChildren: 0.02,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      backdropFilter: "blur(0px)",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.7, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 20 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={containerVariants}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full flex flex-col"
          >
            <SearchBar search={search} setSearch={setSearch} />

            <div className="flex-1 px-10 pb-40 overflow-y-auto custom-scrollbar">
              <motion.div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-y-12 gap-x-6 max-w-6xl mx-auto">
                <AnimatePresence mode="popLayout">
                  {filteredApps.map((app) => (
                    <AppIcon key={app.name} app={app} variants={itemVariants} />
                  ))}
                </AnimatePresence>
              </motion.div>

              <AnimatePresence>
                {filteredApps.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-20 text-white/30 italic"
                  >
                    No matching applications found
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Launchpad;
