"use client";
import React, { useState, useEffect } from "react";
import {
  Mail,
  Camera,
  Music,
  Map,
  Calendar,
  Cloud,
  MessageCircle,
  Play,
  Phone,
  Chrome,
  Github,
  Twitter,
  Monitor,
  Heart,
  Palette,
  Compass,
  Zap,
  Folder,
  Settings,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

// Components
import DynamicBackground from "@/components/DynamicBackground";
import Launchpad from "@/components/Launchpad";
import Dock from "@/components/Dock";
import TimeDisplay from "@/components/TimeDisplay";

const APP_ICONS = [
  { name: "Mail", icon: Mail, color: "bg-blue-500" },
  {
    name: "Photos",
    icon: Camera,
    color: "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600",
  },
  { name: "Music", icon: Music, color: "bg-pink-500" },
  { name: "Maps", icon: Map, color: "bg-emerald-500" },
  { name: "Calendar", icon: Calendar, color: "bg-white text-red-500" },
  { name: "iCloud", icon: Cloud, color: "bg-sky-400" },
  { name: "Messages", icon: MessageCircle, color: "bg-green-500" },
  { name: "TV", icon: Play, color: "bg-slate-800" },
  { name: "Phone", icon: Phone, color: "bg-green-600" },
  { name: "Settings", icon: Settings, color: "bg-gray-500" },
  { name: "Browser", icon: Chrome, color: "bg-white text-blue-600" },
  { name: "Terminal", icon: Monitor, color: "bg-black text-green-400" },
  { name: "Health", icon: Heart, color: "bg-white text-pink-500" },
  { name: "GitHub", icon: Github, color: "bg-zinc-900" },
  { name: "Twitter", icon: Twitter, color: "bg-blue-400" },
  { name: "Design", icon: Palette, color: "bg-orange-500" },
  { name: "Safari", icon: Compass, color: "bg-white text-blue-500" },
  { name: "Shortcuts", icon: Zap, color: "bg-indigo-600" },
];

const DOCK_APPS = [
  { name: "Finder", icon: Folder, color: "bg-blue-500" },
  { name: "Safari", icon: Compass, color: "bg-white text-blue-600" },
  { name: "Messages", icon: MessageCircle, color: "bg-green-500" },
  { name: "Music", icon: Music, color: "bg-pink-500" },
];

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [randomApps, setRandomApps] = useState([]);

  useEffect(() => {
    const shuffled = [...APP_ICONS].sort(() => 0.5 - Math.random());
    setRandomApps(shuffled);
  }, []);

  const filteredApps = randomApps.filter((app) =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center p-4 overflow-hidden font-sans antialiased text-white relative">
      <DynamicBackground />

      <AnimatePresence>
        {!isOpen && (
          <div className="flex-1 flex items-center justify-center w-full">
            <TimeDisplay />
          </div>
        )}
      </AnimatePresence>

      <Launchpad
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        search={search}
        setSearch={setSearch}
        filteredApps={filteredApps}
      />

      <Dock isOpen={isOpen} setIsOpen={setIsOpen} dockApps={DOCK_APPS} />

      {/* Styling for scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 0px; }
        input::placeholder { color: rgba(255, 255, 255, 0.2); }
      `}</style>
    </div>
  );
};

export default App;
