"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Search, Building2, Globe2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full glass-panel rounded-3xl p-8 border border-slate-800 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/20">
          <Globe2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black text-white">404 - Page Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            The requisition or page you were looking for is no longer active or has moved to an updated direct application URL.
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <Link
            href="/jobs"
            className="w-full py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Explore Active Vacancies</span>
          </Link>
          <Link
            href="/"
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
