import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TimeDisplay = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time
    .toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .replace(" ", "");

  const dateString = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center justify-center select-none pointer-events-none z-10"
    >
      <h1 className="text-8xl sm:text-9xl font-semibold tracking-tighter text-white drop-shadow-2xl">
        {timeString.split(/(?=[AP]M)/)[0]}
        <span className="text-4xl sm:text-5xl ml-2 font-medium opacity-80 uppercase">
          {timeString.match(/[AP]M/)}
        </span>
      </h1>
      <p className="text-xl sm:text-2xl font-medium text-white/80 tracking-wide mt-2 drop-shadow-lg">
        {dateString}
      </p>
    </motion.div>
  );
};

export default TimeDisplay;
