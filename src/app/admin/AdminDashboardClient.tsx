"use client";

import { useState } from "react";
import FoundersManager from "./FoundersManager";
import CodesManager from "./CodesManager";
import RoundController from "./RoundController";

type Tab = "founders" | "codes" | "rounds";

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("founders");

  return (
    <div className="space-y-6">
      {/* Tabs Navigation */}
      <div className="flex gap-2 p-2 glass-panel-strong rounded-xl w-full sm:w-auto overflow-x-auto">
        <button
          onClick={() => setActiveTab("founders")}
          className={`px-4 py-2 rounded-lg font-display text-sm md:text-base whitespace-nowrap transition-colors ${
            activeTab === "founders"
              ? "bg-crew-red text-white"
              : "text-crew-white/70 hover:bg-glass-hover"
          }`}
        >
          Roster Manager
        </button>
        <button
          onClick={() => setActiveTab("codes")}
          className={`px-4 py-2 rounded-lg font-display text-sm md:text-base whitespace-nowrap transition-colors ${
            activeTab === "codes"
              ? "bg-crew-blue text-white"
              : "text-crew-white/70 hover:bg-glass-hover"
          }`}
        >
          Audience Codes
        </button>
        <button
          onClick={() => setActiveTab("rounds")}
          className={`px-4 py-2 rounded-lg font-display text-sm md:text-base whitespace-nowrap transition-colors ${
            activeTab === "rounds"
              ? "bg-crew-purple text-white"
              : "text-crew-white/70 hover:bg-glass-hover"
          }`}
        >
          Round Controller
        </button>
      </div>

      {/* Tab Content */}
      <div className="animate-slide-up">
        {activeTab === "founders" && <FoundersManager />}
        {activeTab === "codes" && <CodesManager />}
        {activeTab === "rounds" && <RoundController />}
      </div>
    </div>
  );
}
