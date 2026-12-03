import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { SideSheet } from "@douyinfe/semi-ui";
import { IconMenu, IconMoon, IconSun } from "@douyinfe/semi-icons";
import { socials } from "../data/socials";
import Logo from "./Logo";

export default function Navbar({ theme = "light", onToggleTheme }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const dark = theme === "dark";

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 36;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  useEffect(() => {
    const sections = ["dialects", "features", "about"];
    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpenMenu(false);
  };

  const navItems = [
    { id: "features", label: "Features", type: "scroll" },
    { id: "dialects", label: "SQL Dialects", type: "scroll" },
    { id: "about", label: "About", type: "scroll" },
    { id: "templates", label: "Templates", type: "link", to: "/templates" },
    {
      id: "github",
      label: "GitHub",
      type: "external",
      href: socials.github,
      icon: "bi-github",
    },
  ];

  return (
    <div className="sticky top-0 z-40 pt-4 px-6 sm:px-4 pointer-events-none">
      <motion.header
        layout
        initial={{ opacity: 0, y: -18, scale: 0.98 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          maxWidth: scrolled ? 880 : 1040,
        }}
        transition={{
          opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          maxWidth: { type: "spring", stiffness: 260, damping: 28 },
          layout: { type: "spring", stiffness: 260, damping: 28 },
        }}
        className={`pointer-events-auto relative mx-auto rounded-full border backdrop-blur-xl overflow-hidden transition-[background-color,border-color,box-shadow,height,padding] duration-300 px-5 sm:px-4 flex items-center justify-between gap-4 ${
          scrolled ? "h-12" : "h-14"
        } ${
          dark
            ? scrolled
              ? "bg-slate-900/90 border-indigo-500/35 text-slate-100 shadow-lg shadow-indigo-950/50"
              : "bg-slate-900/80 border-slate-800 text-slate-100 shadow-xs"
            : scrolled
              ? "bg-white/92 border-indigo-200/90 text-zinc-900 shadow-lg shadow-indigo-500/10"
              : "bg-white/88 border-zinc-200 text-zinc-900 shadow-xs"
        }`}
      >
        {/* Subtle live scroll progress hairline along bottom edge of pill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-linear-to-r from-[#4F46E5] via-[#2563EB] to-[#06B6D4] opacity-85"
        />

        {/* Animated Brand Logo + Name */}
        <Link to="/" className="flex items-center shrink-0 group">
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="flex items-center"
          >
            <Logo
              iconSize={scrolled ? 25 : 28}
              textClassName={
                scrolled ? "text-[17px] transition-all" : "text-lg transition-all"
              }
              dark={dark}
            />
          </motion.div>
        </Link>

        {/* Center Nav Links with Gliding Hover Pill + Active Scroll Indicator */}
        <nav
          className="md:hidden flex items-center gap-1.5"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isHighlighted = hoveredLink === item.id || (!hoveredLink && isActive);
            const commonClass = `relative px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isActive
                ? dark
                  ? "text-cyan-300"
                  : "text-[#4F46E5]"
                : dark
                  ? "text-slate-300 hover:text-white"
                  : "text-zinc-700 hover:text-zinc-950"
            }`;

            const pill = isHighlighted && (
              <motion.span
                layoutId="navbarHoverPill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-full -z-10 ${
                  dark ? "bg-slate-800/90" : "bg-indigo-50/90"
                }`}
              />
            );

            if (item.type === "scroll") {
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredLink(item.id)}
                  onClick={() => scrollToSection(item.id)}
                  className={commonClass}
                >
                  {pill}
                  {item.label}
                </button>
              );
            }
            if (item.type === "link") {
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onMouseEnter={() => setHoveredLink(item.id)}
                  className={commonClass}
                >
                  {pill}
                  {item.label}
                </Link>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHoveredLink(item.id)}
                className={`${commonClass} inline-flex items-center gap-1.5`}
              >
                {pill}
                <i className={`bi ${item.icon}`} />
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Animated Theme Toggle + Open Editor CTA + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {onToggleTheme && (
            <motion.button
              type="button"
              onClick={onToggleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              className={`h-8 w-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer overflow-hidden ${
                dark
                  ? "border-slate-700 bg-slate-800 text-amber-300 hover:border-cyan-400/50"
                  : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-indigo-300 hover:text-[#4F46E5]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center justify-center"
                >
                  {dark ? <IconSun size="small" /> : <IconMoon size="small" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          )}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="md:hidden"
          >
            <Link
              to="/editor"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold text-white bg-linear-to-r from-[#4F46E5] to-[#06B6D4] hover:opacity-95 shadow-xs shadow-indigo-500/25 transition-opacity whitespace-nowrap"
            >
              Open Editor
            </Link>
          </motion.div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpenMenu((prev) => !prev)}
            aria-label="Open navigation menu"
            className="hidden md:inline-flex items-center justify-center h-8 w-8 rounded-full cursor-pointer"
          >
            <IconMenu size="large" />
          </motion.button>
        </div>
      </motion.header>

      <SideSheet
        title={<Logo iconSize={26} textClassName="text-lg" dark={dark} />}
        visible={openMenu}
        onCancel={() => setOpenMenu(false)}
        width={Math.min(320, window.innerWidth)}
      >
        <div className="flex flex-col gap-1">
          <button
            type="button"
            className="text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-3 text-base font-medium"
            onClick={() => scrollToSection("features")}
          >
            Features
          </button>
          <button
            type="button"
            className="text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-3 text-base font-medium"
            onClick={() => scrollToSection("dialects")}
          >
            SQL Dialects
          </button>
          <button
            type="button"
            className="text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-3 text-base font-medium"
            onClick={() => scrollToSection("about")}
          >
            About
          </button>
          <Link
            to="/templates"
            onClick={() => setOpenMenu(false)}
            className="hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-3 text-base font-medium"
          >
            Templates
          </Link>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-3 text-base font-medium inline-flex items-center gap-2"
          >
            <i className="bi bi-github" />
            GitHub
          </a>
          <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-700">
            <Link
              to="/editor"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-linear-to-r from-[#4F46E5] to-[#06B6D4]"
            >
              Open Editor
              <i className="bi bi-arrow-right text-xs" />
            </Link>
          </div>
        </div>
      </SideSheet>
    </div>
  );
}
