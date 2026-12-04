import React, { useState } from 'react';
import { Web3Provider, useWeb3 } from './hooks/useWeb3';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DemoSwitcher } from './components/DemoSwitcher';
import { DashboardPage } from './pages/DashboardPage';
import { IdentityPage } from './pages/IdentityPage';
import { RoleManagementPage } from './pages/RoleManagementPage';
import { AssetManagementPage } from './pages/AssetManagementPage';
import { VerificationPage } from './pages/VerificationPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { NavigationTab } from './components/Navigation';
import { X, BookOpen, HelpCircle, ExternalLink, ShieldCheck, Terminal, Award } from 'lucide-react';

const MainContent: React.FC = () => {
  const { role } = useWeb3();
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [showDocsModal, setShowDocsModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex bg-[#F4F7F6] text-slate-800 antialiased font-sans">
      {/* 1. Left Dark Green Sidebar (Matching DecentraX Design) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDocs={() => setShowDocsModal(true)}
        onOpenHelp={() => setShowHelpModal(true)}
      />

      {/* 2. Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top Header Bar with Search & Wallet */}
        <TopBar />

        {/* Dynamic Page Views */}
        <main className="flex-1 max-w-[1540px] w-full mx-auto p-4 sm:p-6 lg:p-7">
          {activeTab === 'dashboard' && <DashboardPage onNavigate={setActiveTab} />}
          {activeTab === 'identity' && <IdentityPage />}
          {activeTab === 'roles' && <RoleManagementPage />}
          {activeTab === 'assets' && <AssetManagementPage onNavigate={setActiveTab} />}
          {activeTab === 'verify' && <VerificationPage />}
          {activeTab === 'audit' && <AuditLogsPage />}
        </main>

        {/* Judge / Evaluator Demo Switcher (Floating / Bottom Helper) */}
        <div className="max-w-[1540px] w-full mx-auto px-4 sm:px-6 lg:px-7 pb-4">
          <DemoSwitcher />
        </div>

        {/* Enterprise Bottom Footer */}
        <footer className="bg-white/80 border-t border-slate-200/80 py-3.5 text-xs text-slate-500 select-none mt-auto">
          <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              © 2026 Bharat Electronics Limited (BEL) &nbsp;|&nbsp; Ministry of Defence, Government of India
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
              <button onClick={() => setShowDocsModal(true)} className="hover:text-slate-800 transition-colors cursor-pointer">
                Documentation
              </button>
              <span className="text-slate-300">|</span>
              <button onClick={() => setShowHelpModal(true)} className="hover:text-slate-800 transition-colors cursor-pointer">
                Support &amp; FAQs
              </button>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700 font-medium">SIH Problem Statement SIH26125</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Documentation Modal */}
      {showDocsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">DecentraX Documentation</h3>
                  <p className="text-xs text-slate-500">Defense Blockchain &amp; Self-Sovereign Identity Architecture</p>
                </div>
              </div>
              <button
                onClick={() => setShowDocsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-600 max-h-[60vh] overflow-y-auto pr-2">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  SIH26125 Problem Statement Overview
                </h4>
                <p>
                  DecentraX is an institutional-grade decentralized platform for Bharat Electronics Limited (BEL),
                  unifying W3C Self-Sovereign Identity (DIDs), Role-Based Access Control (RBAC), ERC-721 Defense Asset
                  Lifecycle Tracking, and immutable cryptographic audit logging.
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-600" />
                  Deployed Smart Contracts (Polygon Amoy)
                </h4>
                <ul className="list-disc list-inside space-y-1 font-mono text-[11px] text-slate-700">
                  <li>DecentraXAccessControl: 0x1d1d0957476A63fFfA4B43Ea22F7fA1DC816A57D</li>
                  <li>IdentityRegistry: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512</li>
                  <li>AssetNFT: 0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9</li>
                  <li>DecentraXAuditLogger: 0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  5-Stage Security Pipeline
                </h4>
                <p>
                  1. <strong>Identity / DID:</strong> Decentralized identifiers with SHA-256 KYC hashing.<br />
                  2. <strong>Access Control:</strong> Granular multi-role RBAC enforcement.<br />
                  3. <strong>Digital Assets:</strong> Unique ERC-721 tokens with IPFS metadata integrity.<br />
                  4. <strong>Verification:</strong> 3-mode validator for real-time cryptographic verification.<br />
                  5. <strong>Audit Trail:</strong> Append-only immutable ledger logs.
                </p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowDocsModal(false)}
                className="bg-[#0f3d24] hover:bg-[#165a35] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help & Support Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Help &amp; Support</h3>
                  <p className="text-[11px] text-slate-500">BEL DecentraX Technical Helpdesk</p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <p>
                Need assistance during the SIH evaluation or live demo? You can test each stage of the lifecycle:
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
                <div><strong>Wallet Not Connected?</strong> Use the "Judge / Evaluator Demo Switcher" at the bottom to quickly test all 4 roles (Admin, Manager, Auditor, User).</div>
                <div><strong>Testnet Tokens:</strong> Connect to Polygon Amoy Testnet (Chain ID 80002) for real on-chain transactions.</div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="bg-[#0f3d24] hover:bg-[#165a35] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Web3Provider>
      <MainContent />
    </Web3Provider>
  );
};

export default App;
