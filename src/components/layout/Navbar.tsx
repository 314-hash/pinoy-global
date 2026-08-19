"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe2,
  Briefcase,
  Layers,
  Building2,
  Calculator,
  Compass,
  Sparkles,
  ClipboardList,
  FileSearch,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Jobs", href: "/jobs", icon: Briefcase },
    { name: "Opportunities", href: "/opportunities", icon: Layers },
    { name: "Companies", href: "/companies", icon: Building2 },
    { name: "Salary Explorer", href: "/salary-explorer", icon: Compass },
    { name: "Fair Rate Checker", href: "/fair-rate-checker", icon: Calculator },
    { name: "AI Copilot", href: "/ai-assistant", icon: Sparkles },
    { name: "Tracker", href: "/tracker", icon: ClipboardList },
    { name: "Resume Intel", href: "/resume-intelligence", icon: FileSearch },
    { name: "Admin Ops", href: "/admin", icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 p-[1.5px] shadow-lg shadow-blue-900/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-blue-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-black text-lg text-white tracking-tight">
                <span>PINOY</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-400">GLOBAL</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold ml-1">v1.0</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">Fair Rate Employment Intel</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/fair-rate-checker"
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-all flex items-center gap-1.5"
            >
              <span>🇵🇭 Check My Fair Pay</span>
            </Link>
            <Link
              href="/jobs"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-900/40 transition-all"
            >
              Explore Vacancies
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden px-4 pt-2 pb-6 bg-slate-950/95 border-b border-slate-800 backdrop-blur-2xl space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? "bg-blue-600/20 text-blue-400" : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 text-blue-400" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-2">
            <Link
              href="/fair-rate-checker"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/15 border border-amber-500/30"
            >
              🇵🇭 Check My Fair Pay Rate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
