'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Menu, X, ChevronDown, Sparkles, Moon, Sun } from 'lucide-react';
import { useSchedura } from '@/context/ScheduraContext';

export default function MarketingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useSchedura();

  const navLinks = [
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Security & HIPAA', href: '/security' },
    { name: 'Contact', href: '/contact' },
  ];

  const solutions = [
    { name: 'General Healthcare', href: '/solutions/healthcare', desc: 'SaaS for general practices & clinics.' },
    { name: 'Dental Care', href: '/solutions/dental', desc: 'Specialized workflow for dental offices.' },
    { name: 'Hospitals & Health Groups', href: '/solutions/hospitals', desc: 'Enterprise management for multi-clinic entities.' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="bg-primary/10 text-primary p-2 rounded-lg group-hover:bg-primary/20 transition-all duration-200">
                <Activity className="h-6 w-6 animate-pulse" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground flex items-center">
                Schedura<span className="text-primary font-black ml-0.5">AI</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Solutions Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                onBlur={() => setTimeout(() => setSolutionsOpen(false), 200)}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary py-2 px-1 focus:outline-none ${
                  pathname.startsWith('/solutions') ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`h-4 w-4 transform transition-transform duration-200 ${solutionsOpen ? 'rotate-180' : ''}`} />
              </button>

              {solutionsOpen && (
                <div className="absolute left-0 mt-2 w-80 rounded-xl bg-card border border-border shadow-2xl p-2 animate-fade-in z-50">
                  <div className="grid grid-cols-1 gap-1">
                    {solutions.map((sol) => (
                      <Link
                        key={sol.name}
                        href={sol.href}
                        className="flex flex-col p-2.5 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <span className="text-sm font-semibold text-foreground">{sol.name}</span>
                        <span className="text-xs text-muted-foreground mt-0.5">{sol.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(link.href) ? 'text-primary border-b-2 border-primary py-1' : 'text-muted-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* CTAs */}
            <div className="flex items-center space-x-3 pl-4 border-l border-border">
              <Link
                href="/dashboard"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2 px-3"
              >
                Dashboard Demo
              </Link>
              <Link
                href="/book-demo"
                className="inline-flex items-center justify-center text-sm font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 transition-all shadow-md shadow-primary/10 hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 duration-150"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                Book Demo
              </Link>
            </div>
          </div>

          {/* Mobile Menu & Theme button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors focus:outline-none"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-b border-border bg-card p-4 animate-fade-in space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-muted-foreground px-3 uppercase tracking-wider">Solutions</p>
            {solutions.map((sol) => (
              <Link
                key={sol.name}
                href={sol.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted"
              >
                {sol.name}
              </Link>
            ))}
          </div>

          <div className="space-y-1 border-t border-border pt-3">
            <p className="text-xs font-semibold text-muted-foreground px-3 uppercase tracking-wider">Product</p>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted ${
                  isActive(link.href) ? 'text-primary bg-primary/5' : 'text-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col space-y-2 pt-3 border-t border-border">
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted text-sm font-semibold"
            >
              Dashboard Demo
            </Link>
            <Link
              href="/book-demo"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 text-sm font-semibold shadow-md"
            >
              Book Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
