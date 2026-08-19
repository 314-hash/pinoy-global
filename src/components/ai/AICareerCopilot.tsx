"use client";

import React, { useState } from "react";
import Link from "next/link";
import { processAICareerAssistantQuery, AIChatMessage } from "@/lib/aiService";
import { Sparkles, Send, Bot, User, ArrowRight, Building2, DollarSign } from "lucide-react";

export const AICareerCopilot: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      role: "assistant",
      content: `👋 Hello! I am your **PinoyGlobal AI Career & Fair Pay Copilot**.
      
I am directly connected to our live indexed database of verified global opportunities, ATS feeds (Greenhouse, Lever, Ashby, Workday), and 2026 Fair Rate benchmarks.

How can I assist your global career today?`,
    },
  ]);

  const quickPrompts = [
    "Find me remote AI jobs paying at least $35/hour",
    "Show companies verified to hire Filipino developers",
    "Am I being underpaid as a Senior Full Stack Engineer?",
    "Show me Web3 smart contract opportunities with direct ATS apply",
  ];

  const handleSend = (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const userMsg: AIChatMessage = { role: "user", content: textToSend };
    const response = processAICareerAssistantQuery(textToSend);

    setMessages((prev) => [...prev, userMsg, response]);
    setInput("");
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 flex flex-col h-[650px]">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 rounded-t-2xl">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-950">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>PinoyGlobal AI Career Assistant</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
                Grounded Live DB
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Zero hallucinations • Direct ATS links & wage analytics</p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                msg.role === "user" ? "bg-blue-600 text-white" : "bg-slate-800 text-blue-400 border border-slate-700"
              }`}
            >
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-slate-900/90 text-slate-200 border border-slate-800"
              }`}
            >
              <div className="whitespace-pre-line">{msg.content}</div>

              {/* Action button if present */}
              {msg.suggestedAction && (
                <div className="mt-3 pt-3 border-t border-slate-800">
                  <Link
                    href={msg.suggestedAction.url || "/jobs"}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-colors shadow-sm"
                  >
                    <span>{msg.suggestedAction.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {/* Referenced jobs card preview */}
              {msg.referencedJobs && msg.referencedJobs.length > 0 && (
                <div className="mt-3 space-y-2">
                  {msg.referencedJobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-white">{job.title}</div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2">
                          <span>{job.companyName}</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-medium">
                            ${job.salaryMin}–${job.salaryMax}/hr
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/jobs/${job.id}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold flex-shrink-0"
                      >
                        Inspect
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Prompts */}
      <div className="px-4 py-2 bg-slate-950/40 border-t border-slate-900 overflow-x-auto flex gap-1.5 no-scrollbar">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 border border-slate-800 whitespace-nowrap transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-950/80 border-t border-slate-800 rounded-b-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything (e.g. Find remote AI jobs, evaluate my salary, check companies)..."
            className="flex-1 glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500"
          />
          <button
            type="submit"
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-md shadow-blue-950 flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
