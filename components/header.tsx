"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50 border-b border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-serif font-bold text-primary">
            Bella Notte
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#about"
              className="text-foreground/70 hover:text-primary transition"
            >
              Our Story
            </Link>
            <Link
              href="#highlights"
              className="text-foreground/70 hover:text-primary transition"
            >
              Experience
            </Link>
            <Link
              href="#menu"
              className="text-foreground/70 hover:text-primary transition"
            >
              Menu
            </Link>
            <Link
              href="#contact"
              className="text-foreground/70 hover:text-primary transition"
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition text-sm font-medium">
              Reserve Table
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-3 border-t border-accent/20 pt-4">
            <Link
              href="#about"
              className="block text-foreground/70 hover:text-primary transition py-2"
            >
              Our Story
            </Link>
            <Link
              href="#highlights"
              className="block text-foreground/70 hover:text-primary transition py-2"
            >
              Experience
            </Link>
            <Link
              href="#menu"
              className="block text-foreground/70 hover:text-primary transition py-2"
            >
              Menu
            </Link>
            <Link
              href="#contact"
              className="block text-foreground/70 hover:text-primary transition py-2"
            >
              Contact
            </Link>
            <button className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition text-sm font-medium">
              Reserve Table
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
