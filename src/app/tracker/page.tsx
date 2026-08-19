"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INITIAL_TRACKER_ITEMS } from "@/lib/mockData";
import { ApplicationTrackerItem } from "@/types";
import {
  ClipboardList,
  Plus,
  Building2,
  Calendar,
  DollarSign,
  ExternalLink,
  CheckCircle2,
  Clock,
  User,
  Mail,
  FileText,
} from "lucide-react";

export default function TrackerPage() {
  const [items, setItems] = useState<ApplicationTrackerItem[]>(INITIAL_TRACKER_ITEMS);
  const [activeTab, setActiveTab] = useState<string>("ALL");

  const STAGES = [
    { id: "ALL", label: "All Applications" },
    { id: "SAVED", label: "Saved" },
    { id: "APPLIED", label: "Applied" },
    { id: "INTERVIEW", label: "Interviewing" },
    { id: "OFFER", label: "Offers" },
    { id: "HIRED", label: "Hired" },
  ];

  const filteredItems = items.filter((item) => {
    if (activeTab === "ALL") return true;
    return item.status === activeTab;
  });

  const handleStatusChange = (id: string, newStatus: ApplicationTrackerItem["status"]) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, status: newStatus, updatedAt: new Date().toISOString() } : it))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 mb-1">
            <ClipboardList className="w-4 h-4" />
            <span>DIRECT APPLICATION PIPELINE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Application Lifecycle Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track your direct ATS applications, interview rounds, recruiter notes, and compensation offers.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveTab(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === s.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredItems.map((app) => (
          <div
            key={app.id}
            className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    app.status === "INTERVIEW"
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                      : app.status === "OFFER"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-slate-800 text-slate-300 border border-slate-700"
                  }`}
                >
                  {app.status}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Updated: {new Date(app.updatedAt).toLocaleDateString()}</span>
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{app.jobTitle}</h3>
                <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold mt-0.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{app.companyName}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">{app.location}</span>
                </div>
              </div>

              {app.notes && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
                  <span className="font-semibold text-slate-400">Notes: </span>
                  {app.notes}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                {app.recruiterName && (
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>Recruiter: {app.recruiterName}</span>
                  </span>
                )}
                {app.interviewDate && (
                  <span className="flex items-center gap-1 text-amber-400 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Interview: {new Date(app.interviewDate).toLocaleDateString()}</span>
                  </span>
                )}
                {app.targetSalary && (
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Target Rate: ${app.targetSalary}/hr</span>
                  </span>
                )}
              </div>
            </div>

            {/* Actions & Stage Dropdown */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <select
                value={app.status}
                onChange={(e) => handleStatusChange(app.id, e.target.value as any)}
                className="glass-input rounded-xl px-3 py-2 text-xs text-white bg-slate-900 font-semibold"
              >
                <option value="SAVED">Move to: Saved</option>
                <option value="APPLIED">Move to: Applied</option>
                <option value="INTERVIEW">Move to: Interviewing</option>
                <option value="TECHNICAL_TEST">Move to: Tech Test</option>
                <option value="OFFER">Move to: Offer Received</option>
                <option value="HIRED">Move to: Hired 🎉</option>
                <option value="REJECTED">Move to: Archived / Closed</option>
              </select>

              <a
                href={app.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-blue-950"
              >
                <span>ATS Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
