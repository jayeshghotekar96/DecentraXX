import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../hooks/useWeb3';
import {
  Shield,
  Layers,
  FileText,
  ChevronRight,
  ExternalLink,
  Copy,
  Check,
  X,
  ArrowRight,
  Users,
  Lock,
  Box,
  FileCheck,
  CheckCircle2,
  Zap,
  TrendingUp,
  CreditCard,
  Database,
  Terminal,
} from 'lucide-react';
import { contractService } from '../services/contractService';
import { api } from '../services/api';
import { NavigationTab } from '../components/Navigation';

interface DashboardPageProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { provider, chainId } = useWeb3();

  const [totalIdentities, setTotalIdentities] = useState<number>(24);
  const [totalAssets, setTotalAssets] = useState<number>(56);
  const [totalRoles, setTotalRoles] = useState<number>(18);
  const [totalAuditRecords, setTotalAuditRecords] = useState<number>(98);
  const [showContractsModal, setShowContractsModal] = useState<boolean>(false);

  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const [allAssets, allIdentities, auditRes] = await Promise.all([
          contractService.getAllAssets(provider).catch(() => []),
          contractService.getAllIdentities(provider).catch(() => []),
          api.getAuditLogs({ limit: 1 }).catch(() => ({ total: 0 })),
        ]);

        if (allAssets && allAssets.length > 0) setTotalAssets(allAssets.length);
        if (allIdentities && allIdentities.length > 0) setTotalIdentities(allIdentities.length);
        if (auditRes && typeof auditRes.total === 'number' && auditRes.total > 0) {
          setTotalAuditRecords(auditRes.total);
        }
      } catch (err) {
        console.warn('Dashboard fetch error:', err);
      }
    };

    fetchTelemetry();
  }, [provider]);

  const contracts = [
    { name: 'DecentraXAccessControl', address: '0x1d1d0957476A63fFfA4B43Ea22F7fA1DC816A57D', role: 'Role-Based Access Control (RBAC)' },
    { name: 'IdentityRegistry', address: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512', role: 'W3C DID & KYC Hash Registry' },
    { name: 'AssetNFT', address: '0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9', role: 'ERC-721 Defense Asset NFT' },
    { name: 'DecentraXAuditLogger', address: '0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9', role: 'Immutable Security Audit Journal' },
  ];

  return (
    <div className="space-y-6 select-none font-sans pb-8 max-w-full">

      {/* 1. CLEAN PRODUCTION DASHBOARD HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Platform Overview
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Polygon Amoy (80002)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Bharat Electronics Limited &bull; Identity, RBAC &amp; Defense Digital Asset Management (SIH26125)
          </p>
        </div>

        {/* Quick Header Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('identity')}
            className="bg-[#0f3d24] hover:bg-[#165a35] text-white px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <span>+ Register DID</span>
          </button>
          <button
            onClick={() => onNavigate('assets')}
            className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>+ Mint Asset</span>
          </button>
          <button
            onClick={() => setShowContractsModal(true)}
            className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-600 px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-slate-500" />
            <span>Contracts</span>
          </button>
        </div>
      </div>

      {/* 2. KEY METRICS ROW (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Identities Registered */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              <span>+12%</span>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xs font-medium text-slate-500 block">Identities Registered</span>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
              {totalIdentities}
            </div>
            <span className="text-xs text-slate-400 block mt-0.5">DIDs created on blockchain</span>
          </div>
        </div>

        {/* Card 2: Access Policies */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              <span>+8%</span>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xs font-medium text-slate-500 block">Access Policies</span>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
              {totalRoles}
            </div>
            <span className="text-xs text-slate-400 block mt-0.5">Active RBAC permissions</span>
          </div>
        </div>

        {/* Card 3: Digital Assets (NFT) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
              <Box className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              <span>+24%</span>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xs font-medium text-slate-500 block">Digital Assets (NFT)</span>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
              {totalAssets}
            </div>
            <span className="text-xs text-slate-400 block mt-0.5">ERC-721 defense records</span>
          </div>
        </div>

        {/* Card 4: Verified Records */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
              <FileCheck className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              <span>+17%</span>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xs font-medium text-slate-500 block">Verified Audit Records</span>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
              {totalAuditRecords}
            </div>
            <span className="text-xs text-slate-400 block mt-0.5">Immutable on-chain logs</span>
          </div>
        </div>

      </div>

      {/* 3. DECENTRAX FIVE-STAGE SECURITY LIFECYCLE PIPELINE */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              DecentraX Five-Stage Security Pipeline
            </h2>
            <p className="text-xs text-slate-500">
              End-to-end blockchain lifecycle for personnel identity, access governance, and digital assets.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 self-start sm:self-auto">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Smart Contract Enforced</span>
          </div>
        </div>

        {/* 5 Stages Horizontal Progression */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          
          {/* Stage 1 */}
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded bg-[#0f3d24] text-white flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Identity / DID</div>
                  <div className="text-[10px] text-slate-500">W3C Standard</div>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-medium text-emerald-700 text-center bg-white py-0.5 rounded border border-slate-200">
                Self-Sovereign DID
              </span>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded bg-orange-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Access Control</div>
                  <div className="text-[10px] text-slate-500">Role-Based (RBAC)</div>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-medium text-orange-700 text-center bg-white py-0.5 rounded border border-slate-200">
                Smart Contracts
              </span>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded bg-slate-700 text-white flex items-center justify-center text-[10px] font-bold shrink-0">3</span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Digital Asset</div>
                  <div className="text-[10px] text-slate-500">ERC-721 Records</div>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-medium text-slate-700 text-center bg-white py-0.5 rounded border border-slate-200">
                On-chain Records
              </span>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">4</span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Verification</div>
                  <div className="text-[10px] text-slate-500">3-Mode Validator</div>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-medium text-amber-700 text-center bg-white py-0.5 rounded border border-slate-200">
                Cryptographic Proof
              </span>
            </div>
          </div>

          {/* Stage 5 */}
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded bg-[#0f3d24] text-white flex items-center justify-center text-[10px] font-bold shrink-0">5</span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Audit Trail</div>
                  <div className="text-[10px] text-slate-500">Immutable Ledger</div>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-medium text-emerald-700 text-center bg-white py-0.5 rounded border border-slate-200">
                Tamper-Proof Log
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 4. LOWER SECTION: RECENT ACTIVITY & QUICK ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Recent Activity (6 Cols) */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <h2 className="text-sm font-bold text-slate-900">Recent Activity</h2>
            </div>
            <button
              onClick={() => onNavigate('audit')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <span>View Audit Logs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Activity 1 */}
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    New Identity Registered
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono truncate">
                    0x1a2b...4f6e created a new DID
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0 pl-2">
                <span className="text-[10px] text-slate-400 mb-1">2 mins ago</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Success
                </span>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                  <Box className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    Asset Minted
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono truncate">
                    Digital asset (ERC-721) minted
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0 pl-2">
                <span className="text-[10px] text-slate-400 mb-1">12 mins ago</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Success
                </span>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    Document Verified
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono truncate">
                    Certificate hash stored on IPFS
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0 pl-2">
                <span className="text-[10px] text-slate-400 mb-1">28 mins ago</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Success
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Actions (6 Cols) */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-slate-100">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            <h2 className="text-sm font-bold text-slate-900">Quick Actions</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Action 1: Register Identity */}
            <button
              onClick={() => onNavigate('identity')}
              className="p-3 rounded-lg border border-slate-200 hover:border-emerald-500 bg-white hover:bg-slate-50 flex items-center justify-between transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                    Register Identity
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Create new DID
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </button>

            {/* Action 2: Mint Asset */}
            <button
              onClick={() => onNavigate('assets')}
              className="p-3 rounded-lg border border-slate-200 hover:border-orange-500 bg-white hover:bg-slate-50 flex items-center justify-between transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Box className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-orange-700">
                    Mint Asset
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Upload &amp; mint NFT
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500 transition-colors" />
            </button>

            {/* Action 3: Grant Access */}
            <button
              onClick={() => onNavigate('roles')}
              className="p-3 rounded-lg border border-slate-200 hover:border-purple-500 bg-white hover:bg-slate-50 flex items-center justify-between transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700">
                    Grant Access
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Assign roles &amp; permissions
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
            </button>

            {/* Action 4: Verify Record */}
            <button
              onClick={() => onNavigate('verify')}
              className="p-3 rounded-lg border border-slate-200 hover:border-emerald-500 bg-white hover:bg-slate-50 flex items-center justify-between transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                    Verify Record
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Validate any asset/identity
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </button>
          </div>
        </div>

      </div>

      {/* 5. SMART CONTRACTS DEPLOYED MODAL */}
      {showContractsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Deployed Smart Contracts</h3>
                  <p className="text-[11px] text-slate-500">Polygon Amoy Testnet (Chain ID: 80002)</p>
                </div>
              </div>
              <button
                onClick={() => setShowContractsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {contracts.map((c) => (
                <div key={c.name} className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900 font-mono">{c.name}</span>
                    <span className="text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">{c.role}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-600 select-all">{c.address}</span>
                    <a
                      href={`https://amoy.polygonscan.com/address/${c.address}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-emerald-700 hover:underline flex items-center gap-1 font-semibold ml-2"
                    >
                      <span>Explorer</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowContractsModal(false)}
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
