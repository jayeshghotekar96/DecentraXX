import React, { useState } from 'react';
import { Search, Bell, Copy, Check, ChevronDown, Wallet, ExternalLink, LogOut, Shield, Award, Sparkles } from 'lucide-react';
import { useWeb3 } from '../hooks/useWeb3';
import { contractService } from '../services/contractService';
import { Role } from '../types';

interface TopBarProps {
  onSearch?: (query: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onSearch }) => {
  const {
    account,
    isConnected,
    connectWallet,
    disconnectWallet,
    networkName,
    detectedRole,
    switchRole,
    claimAdminRole,
    signer,
  } = useWeb3();
  const [copied, setCopied] = useState(false);
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [isClaiming, setIsClaiming] = useState(false);

  const displayAddress = account
    ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}`
    : '0x3C6D...29Da';

  const fullAddress = account || '0x3C6D1506a12b48Ec3e9381Fa7bEA1CE2229Da';

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimAdmin = async () => {
    try {
      setIsClaiming(true);
      await claimAdminRole();
      setShowRoleMenu(false);
    } finally {
      setIsClaiming(false);
    }
  };

  const ROLES_LIST: { id: Role; label: string; desc: string; badge: string }[] = [
    { id: 'ADMIN', label: '👑 Administrator', desc: 'Full system governance, access control & audit', badge: 'bg-rose-100 text-rose-800' },
    { id: 'MANAGER', label: '🛠️ Manager', desc: 'Asset NFT minting, dossier custody & metadata', badge: 'bg-blue-100 text-blue-800' },
    { id: 'AUDITOR', label: '🔍 Auditor', desc: 'Identity verification & immutable log inspection', badge: 'bg-purple-100 text-purple-800' },
    { id: 'USER', label: '👤 User', desc: 'Personnel DID view & assigned asset custody', badge: 'bg-emerald-100 text-emerald-800' },
  ];

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20 select-none">
      {/* Search Input Bar */}
      <div className="flex-1 max-w-xl relative">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => {
              setSearchVal(e.target.value);
              if (onSearch) onSearch(e.target.value);
            }}
            placeholder="Search identities, assets, transactions, or documents..."
            className="w-full bg-[#f8fafc] border border-slate-200 hover:border-slate-300 focus:border-emerald-600 focus:bg-white rounded-xl pl-9 pr-14 py-2 text-xs text-slate-800 placeholder-slate-400 outline-none transition-all shadow-2xs"
          />
          <div className="absolute right-2.5 flex items-center space-x-1 pointer-events-none">
            <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded shadow-3xs">
              Ctrl K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right Actions: Role Switcher, Notification & Connected Wallet */}
      <div className="flex items-center space-x-2.5 sm:space-x-3">
        {/* Prototype Role Switcher for SIH Judges */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleMenu(!showRoleMenu);
              setShowWalletMenu(false);
            }}
            className="flex items-center space-x-1.5 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 border border-emerald-200/90 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs"
            title="Switch evaluation role for SIH prototype demo"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-700" />
            <span className="uppercase text-[11px] tracking-wide">
              Role: <span className="text-emerald-700 font-extrabold">{detectedRole || 'ADMIN'}</span>
            </span>
            <ChevronDown className="w-3 h-3 text-emerald-600" />
          </button>

          {/* Role Dropdown */}
          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  SIH Evaluator Role Switcher
                </div>
              </div>

              <div className="space-y-1.5 mb-3">
                {ROLES_LIST.map((r) => {
                  const isActive = detectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        switchRole(r.id);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl border text-xs transition-all cursor-pointer flex flex-col ${
                        isActive
                          ? 'bg-emerald-50 border-emerald-400 font-bold'
                          : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-bold text-slate-800">{r.label}</span>
                        {isActive && (
                          <span className="text-[10px] bg-emerald-700 text-white font-bold px-1.5 py-0.2 rounded-full">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 font-normal mt-0.5 leading-tight">
                        {r.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 1-Click Claim / Become Admin */}
              <button
                onClick={handleClaimAdmin}
                disabled={isClaiming}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-3 py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isClaiming ? 'Claiming Admin...' : '⚡ 1-Click: Become Admin (Full Rights)'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <button
          title="Notifications"
          className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4 text-slate-700" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border border-white rounded-full"></span>
        </button>

        {/* Connected Wallet Account Pill */}
        {!isConnected ? (
          <button
            onClick={connectWallet}
            className="flex items-center space-x-2 bg-[#0f3d24] hover:bg-[#155332] text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Wallet className="w-4 h-4" />
            <span>Connect Wallet</span>
          </button>
        ) : (
          <div className="relative">
            <button
              onClick={() => setShowWalletMenu(!showWalletMenu)}
              className="flex items-center space-x-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs"
            >
              {/* Fox Avatar */}
              <div className="w-6 h-6 rounded-md bg-[#F6851B]/10 p-0.5 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 318.6 318.6" fill="none">
                  <path fill="#E2761B" stroke="#E2761B" strokeLinecap="round" strokeLinejoin="round" d="M274.1 35.5l-99.5 73.9L194 65.4l80.1-29.9z" />
                  <path fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" d="M44.4 35.5l80.1 29.9 19.5 44-99.6-73.9z" />
                  <path fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" d="M238.3 206.8l-28.5 44.5 56.4 15.5 16.3-55.2-44.2-4.8z" />
                  <path fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" d="M35.6 211.6l16.3 55.2 56.4-15.5-28.5-44.5-44.2 4.8z" />
                  <path fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" d="M99.6 137.9l-22.3 33.7 44.6 1.8-6.1-41.9-16.2 6.4z" />
                  <path fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" d="M218.9 137.9l-16.1-6.5-6.1 42 44.5-1.8-22.3-33.7z" />
                  <path fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" d="M108.8 207.3l27.1 20.6-2.2-22.4-24.9 1.8z" />
                  <path fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" d="M209.7 207.3l-24.9-1.8-2.2 22.4 27.1-20.6z" />
                  <path fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" d="M109.8 173.4l-37.9-.7 23.8 28.5 14.1-27.8z" />
                  <path fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" d="M208.7 173.4l14.1 27.8 23.8-28.5-37.9.7z" />
                  <path fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" d="M71.9 172.7l17.7 34.6 44.6-1.8-3.4-33.5-58.9.7z" />
                  <path fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" d="M246.6 172.7l-58.9-.7-3.4 33.5 44.6 1.8 17.7-34.6z" />
                  <path fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" d="M133.7 205.5l-24.9 1.8 2.2 22.4 28.5-2.2-5.8-22z" />
                  <path fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" d="M184.8 205.5l-5.8 22 28.5 2.2 2.2-22.4-24.9-1.8z" />
                  <path fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" d="M184.8 205.5l5.8 22 20.1-20.2-25.9-1.8z" />
                  <path fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" d="M107.8 207.3l20.1 20.2 5.8-22-25.9 1.8z" />
                </svg>
              </div>

              <span className="text-xs font-mono font-bold text-slate-800">
                {displayAddress}
              </span>

              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {/* Wallet Popup Dropdown */}
            {showWalletMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Connected Wallet
                  </div>
                  <span className="inline-flex items-center text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
                    Polygon Amoy
                  </span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-700 truncate pr-2">
                    {fullAddress}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 hover:bg-white rounded-lg text-slate-500 hover:text-slate-800 border border-transparent hover:border-slate-200 transition-all cursor-pointer"
                    title="Copy full address"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="space-y-1">
                  <a
                    href={`https://amoy.polygonscan.com/address/${fullAddress}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <span>View on Amoy Explorer</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      disconnectWallet();
                      setShowWalletMenu(false);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Disconnect</span>
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
