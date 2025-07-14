"use client";

import Image from "next/image";
import Link from "next/link";
import { navbarLinks } from "@/constants";
import { usePathname } from "next/navigation";
import NavLink from "./NavLink";
import ActionButton from "../ActionButton";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations/variants";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="relative">
      <motion.nav 
        className="w-full z-50 transition-all duration-300 flex items-center justify-between px-4 sm:px-6 py-4 absolute navbar-gradient text-white"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div
          variants={fadeInUp}
          transition={{ delay: 0.1 }}
        >
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-horizontal-white.svg"
              alt="MenaSYP logo"
              width={160}
              height={80}
              className="w-32 sm:w-40 md:w-48 lg:w-52 h-auto"
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div 
          className="hidden md:flex justify-center items-center space-x-6 lg:space-x-8"
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
        >
          {navbarLinks.map((link, index) => (
            <motion.div
              key={link.route}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
            >
              <NavLink
                href={link.route}
                isActive={pathname === link.route}
              >
                {link.label}
              </NavLink>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="hidden md:flex items-center"
          variants={fadeInUp}
          transition={{ delay: 0.5 }}
        >
          <Link href="/registration">
            <ActionButton text="Register Now!" disabled={false} />
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.95 }}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 cursor-pointer" />
          ) : (
            <Menu className="w-6 h-6 cursor-pointer" />
          )}
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="fixed inset-0 z-40 bg-dark bg-opacity-95 pt-20 px-4 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="flex flex-col items-center space-y-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {navbarLinks.map((link, index) => (
              <motion.div
                key={link.route}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + (index * 0.1) }}
              >
                <Link
                  href={link.route}
                  className={`text-xl font-medium ${
                    pathname === link.route
                      ? "text-primary100"
                      : "text-white hover:text-primary100"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div 
              className="pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/registration">
                <ActionButton
                  text="Register Now!"
                  disabled={false}
                  onClick={() => setMobileMenuOpen(false)}
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
