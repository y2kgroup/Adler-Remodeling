"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import EstimateModal from "./EstimateModal";

export default function Header() {
  const pathname = usePathname();
  
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Windows", href: "/windows" },
    { name: "Doors", href: "/doors" },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about" },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full z-40 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm dark:shadow-none transition-colors duration-300">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center">
            <img src="/logo.svg" alt="Adler Remodeling Logo" className="h-16 md:h-20 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={
                  pathname === link.href
                    ? "text-primary dark:text-primary-container border-b-2 border-primary dark:border-primary-container pb-1 font-headline font-bold tracking-tight"
                    : "text-zinc-600 dark:text-zinc-400 font-medium font-headline hover:text-primary dark:hover:text-primary-container transition-all"
                }
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-primary dark:text-primary-container font-bold font-headline">
              <span>Licence # 1051596</span>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-white px-6 py-2.5 rounded-lg font-headline font-bold tracking-tight shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all scale-95 active:scale-90 duration-200"
            >
              Get a Free Estimate
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Free Estimate Modal */}
      <EstimateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
