import React from 'react';
import {
  LayoutDashboard,
  User,
  Shield,
  Layers,
  ShieldCheck,
  FileText,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import { NavigationTab } from './Navigation';
import { useWeb3 } from '../hooks/useWeb3';
import { Role } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenDocs?: () => void;
  onOpenHelp?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenDocs,
  onOpenHelp,
}) => {
  const { chainId, isConnected, detectedRole, switchRole } = useWeb3();

  // All 6 core DecentraX system modules for SIH prototype evaluation
  const mainNav = [
    { id: 'dashboard' as NavigationTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'identity' as NavigationTab, label: 'Identity / DID', icon: User },
    { id: 'roles' as NavigationTab, label: 'Access Control (RBAC)', icon: Shield },
    { id: 'assets' as NavigationTab, label: 'Digital Assets / NFT', icon: Layers },
    { id: 'verify' as NavigationTab, label: 'Verification Suite', icon: ShieldCheck },
    { id: 'audit' as NavigationTab, label: 'Immutable Audit Trail', icon: FileText },
  ];

  const secondaryNav = [
    { id: 'docs', label: 'Documentation', icon: BookOpen, action: onOpenDocs },
    { id: 'help', label: 'Help & Support', icon: HelpCircle, action: onOpenHelp },
  ];

  return (
    <aside className="w-64 bg-[#0a1e17] text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 border-r border-[#123126] select-none font-sans z-30 overflow-y-auto">
      {/* Top Section */}
      <div>
        {/* Brand Header */}
        <div className="px-5 py-5 flex items-center space-x-3 border-b border-[#14362a]">
          {/* DecentraX Gold Cube Logo */}
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 p-0.5 shadow-md flex items-center justify-center shrink-0">
            <svg
              className="w-7 h-7 text-[#0a1e17]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-white font-extrabold text-base tracking-wide flex items-center">
              Decentra<span className="text-emerald-400">X</span>
            </div>
            <div className="text-[11px] text-emerald-300/70 font-medium tracking-tight">
              Bharat Electronics Limited
            </div>
          </div>
        </div>

        {/* Active Evaluation Role Banner */}
        <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-[#0d2a1f] border border-[#164332] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <div className="text-[11px] font-bold text-white tracking-wide uppercase">
              Role: <span className="text-emerald-300 font-black">{detectedRole || 'ADMIN'}</span>
            </div>
          </div>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/60 uppercase">
            SIH LIVE
          </span>
        </div>

        {/* Main Navigation */}
        <nav className="p-3 space-y-1.5">
          {mainNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                  isActive
                    ? 'bg-[#15803d] text-white shadow-sm shadow-emerald-950/30'
                    : 'text-slate-300 hover:text-white hover:bg-[#122e23]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 pb-1 px-3">
            <div className="h-px bg-[#14362a] w-full" />
          </div>

          {/* Secondary Navigation */}
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.action) item.action();
                }}
                className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-[#122e23] transition-colors cursor-pointer text-left"
              >
                <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="p-3 space-y-3">
        {/* Network Status Pill */}
        <div className="bg-[#102920] border border-[#163a2d] rounded-xl p-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center space-x-2.5">
            {/* Polygon Logo */}
            <div className="w-6 h-6 rounded-full bg-[#7B3FE4] flex items-center justify-center shrink-0 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.5 7.5L12 4.88 7.5 7.5v5.25L12 15.38l4.5-2.63V7.5zm-4.5 9.75L7.5 14.62v2.63L12 19.88l4.5-2.63v-2.63L12 17.25z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-white text-xs font-bold">Polygon Amoy</div>
              <div className="text-[10px] text-slate-400 font-mono">
                Chain ID: {chainId || 80002}
              </div>
            </div>
          </div>
          <div className="relative flex items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
          </div>
        </div>

        {/* Clean Footer Brand */}
        <div className="rounded-xl bg-[#0d261d] border border-[#14362a] p-3 text-center">
          <div className="text-xs font-bold text-slate-200">
            DecentraX <span className="text-emerald-400 font-mono text-[11px] font-normal">v1.0</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            Bharat Electronics Limited
          </div>
          <div className="mt-2 pt-2 border-t border-[#163a2d] text-[10px] text-emerald-400/80 font-medium">
            Ministry of Defence &bull; Govt. of India
          </div>
        </div>
      </div>
    </aside>
  );
};
