"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { navbarLinks } from "@/constants";
import NavLink from "../navbar/NavLink";
import { FadeInUp } from "@/lib/animations/components";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations/variants";

const Footer = () => {
  return (
    <footer className="footer-gradient relative w-full p-4">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col items-center gap-8">
          <FadeInUp>
            <div className="w-24 md:w-32">
              <Image
                src="/logo-icon-white.svg"
                alt="MenaSYP logo"
                width={120}
                height={100}
              />
            </div>
          </FadeInUp>

          <FadeInUp>
            <nav className="w-full">
              <motion.ul
                className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-8"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {navbarLinks.map((link, index) => (
                  <motion.li
                    key={link.route}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <NavLink href={link.route}>{link.label}</NavLink>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
          </FadeInUp>

          <FadeInUp>
            <motion.div
              className="flex gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="https://www.facebook.com/menasyp2025"
                  aria-label="Facebook"
                  className="text-white hover:text-primary100 transition-colors duration-300"
                  target="_blank"
                >
                  <Facebook
                    size={24}
                    strokeWidth={1.5}
                    className="w-6 h-6 md:w-8 md:h-8"
                  />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="https://www.instagram.com/menasyp2025"
                  aria-label="Instagram"
                  className="text-white hover:text-primary100 transition-colors duration-300"
                  target="_blank"
                >
                  <Instagram
                    size={24}
                    strokeWidth={1.5}
                    className="w-6 h-6 md:w-8 md:h-8"
                  />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="https://www.linkedin.com/company/ieee-mesyp-2023/"
                  aria-label="LinkedIn"
                  className="text-white hover:text-primary100 transition-colors duration-300"
                  target="_blank"
                >
                  <Linkedin
                    size={24}
                    strokeWidth={1.5}
                    className="w-6 h-6 md:w-8 md:h-8"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </FadeInUp>

          <FadeInUp>
            <p className="text-sm md:text-base text-center text-[#675973]">
              IEEE MENASYP Tunisia 2025 - All Rights Reserved
            </p>
          </FadeInUp>
        </div>
      </div>
      <FadeInUp>
        <div className="w-full bg-repeat-x h-12 md:h-20 red-pattern"></div>
      </FadeInUp>
    </footer>
  );
};

export default Footer;
