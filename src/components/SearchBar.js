import React from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="pt-12 pb-6 flex flex-col items-center px-6"
    >
      <div className="relative w-full max-w-md group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-white/80 transition-colors" />
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 
                     outline-none focus:ring-1 focus:ring-white/20 focus:bg-white/10 text-white transition-all text-center placeholder:text-white/20"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
      </div>
    </motion.div>
  );
};

export default SearchBar;
