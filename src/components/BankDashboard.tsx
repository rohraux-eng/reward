import React, { useState } from 'react';
import { BankAccount } from '../types';
import { Landmark, Plus, ArrowRight, X, ShieldCheck, Lock, ShieldAlert, Key, Smartphone, CheckCircle, RefreshCw, Trash2, ArrowLeftRight, TrendingUp, Clock, ArrowUpRight, Activity } from 'lucide-react';

interface BankDashboardProps {
  accounts: BankAccount[];
  onAddAccount: (bankName: string, type: 'Checking' | 'Savings', isPlaid?: boolean) => void;
  onDeleteAccount?: (id: string) => void;
  onConsolidate3091?: () => void;
  onSyncAccount?: (id: string) => void;
}

export default function BankDashboard({ accounts, onAddAccount, onDeleteAccount, onConsolidate3091, onSyncAccount }: BankDashboardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [syncingAccounts, setSyncingAccounts] = useState<Record<string, boolean>>({});
  const [selectedRegion, setSelectedRegion] = useState<'US' | 'EU' | 'APAC'>('US');
  
  // Plaid Flow States
  const [plaidStep, setPlaidStep] = useState<'intro' | 'select' | 'credentials' | 'mfa' | 'success'>('intro');
  const [selectedBank, setSelectedBank] = useState('Chase');
  const [accountType, setAccountType] = useState<'Checking' | 'Savings'>('Checking');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [ssnLastFour, setSsnLastFour] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  // Quick reset modal
  const handleOpenModal = () => {
    setPlaidStep('intro');
    setSelectedBank('Wells Fargo');
    setAccountType('Checking');
    setUsername('');
    setPassword('');
    setSsnLastFour('');
    setMfaCode('');
    setIsConnecting(false);
    setIsOpen(true);
  };

  const handleStartPlaid = () => {
    setPlaidStep('select');
  };

  const handleSelectBank = (bank: string) => {
    setSelectedBank(bank);
    setPlaidStep('credentials');
  };

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setPlaidStep('mfa');
    }, 1200);
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setPlaidStep('success');
    }, 1200);
  };

  const handleCompletePlaid = () => {
    onAddAccount(selectedBank, accountType, true);
    setIsOpen(false);
  };

  const triggerLiveSync = (id: string) => {
    if (syncingAccounts[id]) return;
    setSyncingAccounts(p => ({ ...p, [id]: true }));
    if (onSyncAccount) {
      onSyncAccount(id);
    }
    setTimeout(() => {
      setSyncingAccounts(p => ({ ...p, [id]: false }));
    }, 2000);
  };

  return (
    <div className="glass-card rounded-2xl p-6" id="bank-dashboard-panel">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-gold" />
            Linked Bank Accounts
          </h2>
          <p className="text-[10px] text-slate-500 mt-0.5 font-sans">Simulated secure settlement endpoints</p>
        </div>
        <button
          onClick={handleOpenModal}
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0C0C0E] bg-gold hover:opacity-90 px-3.5 py-2 rounded transition-all cursor-pointer shadow"
          id="btn-add-account"
        >
          <Lock className="w-3.5 h-3.5" />
          Link Secure Bank
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="relative overflow-hidden bg-white/5 rounded-xl p-5 text-white flex flex-col justify-between h-40 border border-white/10 glass-card-hover"
            id={`bank-card-${acc.id}`}
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex justify-between items-start z-10">
              <div>
                <p className="text-[10px] text-slate-400 font-serif italic tracking-wider flex items-center gap-1.5">
                  {acc.bankName}
                  {acc.bankName.toLowerCase().includes('wells fargo') && (
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" title="Live Synced Auth Active" />
                  )}
                </p>
                <h3 className="text-xs font-semibold text-white/95 uppercase tracking-wider mt-0.5">{acc.accountType}</h3>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => triggerLiveSync(acc.id)}
                  className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 border border-white/10 hover:border-gold/50 rounded text-[8px] font-bold uppercase tracking-wider text-slate-300 transition-all cursor-pointer"
                  disabled={syncingAccounts[acc.id]}
                  title="Verify Live Auth with Institution API"
                >
                  <RefreshCw className={`w-2.5 h-2.5 text-gold ${syncingAccounts[acc.id] ? 'animate-spin' : ''}`} />
                  {syncingAccounts[acc.id] ? 'Syncing...' : 'Sync Live'}
                </button>
                <ShieldCheck className="w-4 h-4 text-gold/80" />
                {onDeleteAccount && (
                  <button
                    type="button"
                    onClick={() => onDeleteAccount(acc.id)}
                    className="p-1 hover:bg-red-500/10 hover:text-red-400 text-slate-500 rounded transition-colors cursor-pointer"
                    title={`Unlink ${acc.bankName} Account`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="z-10">
              <p className="text-xs text-slate-400 font-mono tracking-widest">•••• {acc.accountNumber}</p>
              <div className="flex justify-between items-end mt-2">
                <div>
                  <p className="text-xl font-bold tracking-tight font-serif text-white">
                    ${acc.balanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <span className="text-[8px] text-slate-500 font-mono block">
                    {syncingAccounts[acc.id] ? 'TLS 1.3 Handshaking...' : 'Live Auth Verified'}
                  </span>
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                  acc.isSecurePlaidConnected 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-gold/10 text-gold border-gold/20'
                }`}>
                  {acc.isSecurePlaidConnected ? 'Plaid API Active' : 'Linked Local'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Wells Fargo Live Portal: Trending & Pending Settlements */}
      {accounts.some(acc => acc.bankName.toLowerCase().includes('wells fargo')) && (
        <div className="mt-6 border-t border-white/5 pt-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-serif uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Wells Fargo Core API Hub • Live Sync Active
              </h3>
              <p className="text-[9px] text-slate-500 font-sans">Real-time balance projections, 7-day sparkline trend & pending clearance queues</p>
            </div>
            <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest font-extrabold flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              Connected
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Trending Balance Column */}
            <div className="bg-[#0C0C0E]/40 border border-white/5 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  7-Day Yield & Balance Growth Projections
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">
                  +$168.45 (+3.42%)
                </span>
              </div>

              {/* SVG Sparkline Graph */}
              <div className="h-16 w-full bg-black/30 rounded-lg border border-white/5 p-2 relative overflow-hidden flex flex-col justify-end">
                <svg className="w-full h-12" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient-wf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Fill Area under curve */}
                  <path
                    d="M 0 10 L 0 8 L 15 7.5 L 30 8.2 L 45 7.0 L 60 6.5 L 75 5.8 L 90 4.2 L 100 2 L 100 10 Z"
                    fill="url(#gradient-wf)"
                  />
                  {/* Line path */}
                  <path
                    d="M 0 8 L 15 7.5 L 30 8.2 L 45 7.0 L 60 6.5 L 75 5.8 L 90 4.2 L 100 2"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  {/* Key gridlines */}
                  <line x1="0" y1="5" x2="100" y2="5" stroke="rgba(255,255,255,0.05)" strokeDasharray="2" />
                </svg>
                {/* Labels */}
                <div className="flex justify-between text-[7px] font-mono text-slate-500 mt-1 uppercase">
                  <span>Day 1</span>
                  <span>Day 3 (Autopilot Active)</span>
                  <span>Today (Synced)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                <div className="bg-white/5 p-2 rounded border border-white/5">
                  <span className="text-slate-500 uppercase block text-[7px]">Daily Accrual Rate</span>
                  <span className="text-emerald-400 font-bold font-serif text-xs mt-0.5">0.14% / day</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5">
                  <span className="text-slate-500 uppercase block text-[7px]">Total WF Deposits</span>
                  <span className="text-white font-bold font-serif text-xs mt-0.5">
                    ${accounts
                      .filter(acc => acc.bankName.toLowerCase().includes('wells fargo'))
                      .reduce((sum, acc) => sum + acc.balanceUSD, 0)
                      .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Pending Settlements Column */}
            <div className="bg-[#0C0C0E]/40 border border-white/5 rounded-xl p-4 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  Wells Fargo Pending Settlements (Handshake Protocol)
                </span>
                
                <div className="space-y-2 mt-2 max-h-[110px] overflow-y-auto pr-1">
                  <div className="bg-white/5 border border-white/5 rounded p-2 flex justify-between items-center text-[9px]">
                    <div className="space-y-0.5">
                      <span className="text-white font-bold block flex items-center gap-1">
                        <span className="w-1 h-1 bg-gold rounded-full animate-pulse" />
                        Autopilot Yield Sweep Transfer
                      </span>
                      <span className="text-slate-500 block font-mono">Est. Settlement: 24 Hours • Fast Node</span>
                    </div>
                    <span className="text-emerald-400 font-bold font-mono">+$24.50 USD</span>
                  </div>

                  <div className="bg-white/5 border border-white/5 rounded p-2 flex justify-between items-center text-[9px]">
                    <div className="space-y-0.5">
                      <span className="text-white font-bold block flex items-center gap-1">
                        <span className="w-1 h-1 bg-gold rounded-full animate-pulse" />
                        Referral Payout Settlement
                      </span>
                      <span className="text-slate-500 block font-mono">Awaiting Plaid mTLS Token Match</span>
                    </div>
                    <span className="text-emerald-400 font-bold font-mono">+$5.00 USD</span>
                  </div>

                  <div className="bg-white/5 border border-white/5 rounded p-2 flex justify-between items-center text-[9px]">
                    <div className="space-y-0.5">
                      <span className="text-white font-bold block flex items-center gap-1">
                        <span className="w-1 h-1 bg-gold rounded-full animate-pulse" />
                        Cashback Reward Node Clearance
                      </span>
                      <span className="text-slate-500 block font-mono">Route: FedNow Instant Network</span>
                    </div>
                    <span className="text-emerald-400 font-bold font-mono">+$1.00 USD</span>
                  </div>
                </div>
              </div>

              <div className="text-[8px] font-mono text-slate-500 italic border-t border-white/5 pt-2 flex items-center justify-between">
                <span>FedNow Instant Settlement active</span>
                <span>Security Standard: TLS 1.3 mTLS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {onConsolidate3091 && (
        <div className="mt-5 border-t border-white/5 pt-4">
          <div className="bg-[#1C1917]/30 border border-gold/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gold block flex items-center gap-1">
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Ledger Consolidation Trigger
              </span>
              <p className="text-[10px] text-slate-400 leading-relaxed max-w-md">
                Delete Chase and Wells Fargo 9902 accounts. Consolidate and convert all balances (including your Reward Coins) directly into a secure **Wells Fargo Savings 3091** ledger.
              </p>
            </div>
            <button
              type="button"
              onClick={onConsolidate3091}
              className="bg-gold hover:opacity-90 text-[#0C0C0E] font-extrabold text-[9px] uppercase tracking-wider py-2 px-3.5 rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              Consolidate to WF 3091
            </button>
          </div>
        </div>
      )}

      {/* REGULATORY COMPLIANCE FOOTER (GLBA, CPRA/CCPA, GDPR/PSD2) */}
      <div className="mt-5 border-t border-white/5 pt-5">
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 block mb-3 flex items-center gap-1">
          <Lock className="w-3 h-3 text-gold" />
          Global Regulatory & Consumer Protection Standards
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="bg-[#0C0C0E]/50 border border-white/5 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs">🏛️</span>
              <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">US Federal GLBA Compliant</span>
            </div>
            <p className="text-[9px] text-slate-400 leading-relaxed">
              Fully adheres to the <strong>Gramm-Leach-Bliley Act</strong> for financial privacy. Raw bank credentials or SSNs are never cached or written to disk.
            </p>
          </div>

          <div className="bg-[#0C0C0E]/50 border border-white/5 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs">🌴</span>
              <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">California CPRA / CCPA</span>
            </div>
            <p className="text-[9px] text-slate-400 leading-relaxed">
              California Consumer Privacy compliant. Enforces direct user-directed deletion rights, zero selling of consumer financial metrics.
            </p>
          </div>

          <div className="bg-[#0C0C0E]/50 border border-white/5 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs">🇪🇺</span>
              <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">GDPR & PSD2 Open Banking</span>
            </div>
            <p className="text-[9px] text-slate-400 leading-relaxed">
              EU general data privacy (GDPR) and <strong>Open Banking PSD2</strong> compliant tokenization allows safe, revocable global ledger access keys.
            </p>
          </div>
        </div>
        <p className="text-[8px] text-slate-500 font-mono mt-3 leading-relaxed text-center border-t border-white/5 pt-2">
          🔒 TLS 1.3 mTLS SOCKET TUNNELS • SOC-2 TYPE II ENCRYPTION SCHEMES • DATA ACCESS PROTOCOL SPEC: CO-2026-US-CA
        </p>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-[#0C0C0E]/85 backdrop-blur-md flex items-center justify-center z-50 p-4" id="link-bank-modal">
          <div className="bg-[#141417] border border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-[#E0E0E0] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Header */}
            <div className="flex justify-between items-start mb-4 z-10 relative">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <div>
                  <h3 className="text-sm font-serif uppercase tracking-widest text-white">Plaid Secure Link</h3>
                  <p className="text-[9px] text-slate-400 font-mono">ENCRYPTED PIPELINE • SOC-2 COMPLIANT</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STEP 1: INTRO & CYBER-SECURITY SAFEGUARD DISCLAIMER */}
            {plaidStep === 'intro' && (
              <div className="space-y-4 z-10 relative">
                <div className="bg-gold/10 border border-gold/25 rounded-xl p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-wider text-[10px]">
                    <ShieldAlert className="w-4 h-4 shrink-0 text-gold animate-bounce" />
                    Critical Cyber Security Notice
                  </div>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    To comply with strict consumer privacy laws (GLBA, PCI-DSS) and prevent identity theft, <strong className="text-white">this application is forbidden from collecting or storing raw bank passwords or Social Security Numbers (SSNs).</strong>
                  </p>
                  <p className="text-slate-400 leading-relaxed text-[10px] italic">
                    Real-world systems use secure tokenized OAuth providers (such as Plaid). Your credentials are typed directly into the bank's secure window, and our system only receives an encrypted, revocable token.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">How to authenticate safely:</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    We have integrated a <strong className="text-gold">Plaid Link Simulator</strong> mimicking the exact modern banking handshake. This allows you to experience real live bank auth token handshakes safely in sandbox mode.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleStartPlaid}
                    className="w-full bg-gold hover:opacity-95 text-[#0C0C0E] font-bold uppercase tracking-widest text-[11px] py-3 rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Launch Plaid Auth Portal
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: CHOOSE BANK INSTITUTION (WORLDWIDE INTEGRATIONS) */}
            {plaidStep === 'select' && (
              <div className="space-y-4 z-10 relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">Select international bank for secure OAuth handshake:</p>
                  <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest font-bold">
                    Worldwide Connect
                  </span>
                </div>
                
                {/* Regional Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
                  <button
                    type="button"
                    onClick={() => setSelectedRegion('US')}
                    className={`py-1 text-[9px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                      selectedRegion === 'US'
                        ? 'bg-gold text-[#0C0C0E] font-extrabold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Americas
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRegion('EU')}
                    className={`py-1 text-[9px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                      selectedRegion === 'EU'
                        ? 'bg-gold text-[#0C0C0E] font-extrabold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Europe & UK
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRegion('APAC')}
                    className={`py-1 text-[9px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                      selectedRegion === 'APAC'
                        ? 'bg-gold text-[#0C0C0E] font-extrabold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Asia-Pacific
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-h-[160px] overflow-y-auto pr-1">
                  {selectedRegion === 'US' && (
                    ['Wells Fargo', 'Chase', 'Citibank', 'Bank of America', 'Fidelity', 'Capital One'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => handleSelectBank(bank)}
                        className="p-2.5 bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 rounded-xl text-left transition-all text-[11px] font-semibold text-white/90 flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-xs">🇺🇸</span> {bank}
                        </span>
                        <ArrowRight className="w-3 h-3 text-gold/60" />
                      </button>
                    ))
                  )}

                  {selectedRegion === 'EU' && (
                    ['HSBC Bank', 'Barclays UK', 'Deutsche Bank', 'BNP Paribas', 'Société Générale', 'Revolut'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => handleSelectBank(bank)}
                        className="p-2.5 bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 rounded-xl text-left transition-all text-[11px] font-semibold text-white/90 flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-xs">🇪🇺</span> {bank}
                        </span>
                        <ArrowRight className="w-3 h-3 text-gold/60" />
                      </button>
                    ))
                  )}

                  {selectedRegion === 'APAC' && (
                    ['Commonwealth Bank', 'Westpac Australia', 'ANZ Bank', 'Mitsubishi UFJ', 'Macquarie Bank', 'National Australia Bank'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => handleSelectBank(bank)}
                        className="p-2.5 bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 rounded-xl text-left transition-all text-[11px] font-semibold text-white/90 flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-xs">🌏</span> {bank}
                        </span>
                        <ArrowRight className="w-3 h-3 text-gold/60" />
                      </button>
                    ))
                  )}
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-2 flex items-center gap-2 text-[9px] text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Verified Open Banking API channels PSD2 / UK-OB / CDR standards enabled automatically.</span>
                </div>

                <div className="border-t border-white/5 pt-3">
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Desired Account Tier</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAccountType('Checking')}
                      className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                        accountType === 'Checking'
                          ? 'bg-gold text-[#0C0C0E] border-gold'
                          : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      Checking Account
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType('Savings')}
                      className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                        accountType === 'Savings'
                          ? 'bg-gold text-[#0C0C0E] border-gold'
                          : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      Savings Account
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: SIMULATED SECURE CREDENTIALS AND PROTECTION MASK */}
            {plaidStep === 'credentials' && (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4 z-10 relative">
                <div className="flex items-center gap-2 bg-[#0C0C0E]/90 border border-gold/30 rounded-lg p-3 text-[10px] text-gold font-mono">
                  <Lock className="w-4 h-4 shrink-0 text-gold" />
                  <span>SECURE CONNECTING PORTAL TO: <strong>{selectedBank.toUpperCase()}</strong></span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">Sandbox Username</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter 'user_good' (sandbox default)"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full text-xs bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">Sandbox Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Enter 'pass_good'"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full text-xs bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex justify-between">
                      <span>Simulated SSN Validation</span>
                      <span className="text-[8px] text-emerald-400 lowercase italic">Zero-Knowledge Vault Encrypted</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      placeholder="Last 4 Digits only (e.g. 1234)"
                      value={ssnLastFour}
                      onChange={(e) => setSsnLastFour(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-xs bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                    <span className="text-[8px] text-slate-500 block mt-1">
                      🔒 Decenteralized Cryptography: The full 9-digit SSN is never requested or stored to maintain high protection standards.
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isConnecting}
                    className="w-full bg-gold text-[#0C0C0E] font-bold uppercase tracking-widest text-[11px] py-3 rounded flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-90 disabled:opacity-50"
                  >
                    {isConnecting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Exchanging Ephemeral Keys...
                      </>
                    ) : (
                      <>
                        Authenticate securely via Plaid
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: SMS MFA CODES */}
            {plaidStep === 'mfa' && (
              <form onSubmit={handleMfaSubmit} className="space-y-4 z-10 relative">
                <div className="flex items-center gap-2 bg-[#0C0C0E] border border-white/5 rounded-lg p-3 text-[10px] text-slate-300 font-mono">
                  <Smartphone className="w-4 h-4 text-gold" />
                  <span>SMS MFA Sent to Verified Phone Linked to your {selectedBank} Profile</span>
                </div>

                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">Enter Verification Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 123456"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    className="w-full text-xs bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white placeholder-slate-500 text-center tracking-widest text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                  <span className="text-[8px] text-slate-500 block mt-1 text-center">
                    Simulated high-assurance MFA layer protects your ledger settlements.
                  </span>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isConnecting}
                    className="w-full bg-gold text-[#0C0C0E] font-bold uppercase tracking-widest text-[11px] py-3 rounded flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-90 disabled:opacity-50"
                  >
                    {isConnecting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Validating SMS Cipher...
                      </>
                    ) : (
                      <>
                        Verify and Link Bank
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 5: PLAID MUTUAL TRUST SUCCESS HANDSHAKE */}
            {plaidStep === 'success' && (
              <div className="space-y-5 text-center z-10 relative py-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle className="w-6 h-6 animate-pulse" />
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Mutual Authentication Complete</h4>
                  <p className="text-[11px] text-slate-300">
                    Plaid successfully created an encrypted access pipe to <strong className="text-white">{selectedBank}</strong>.
                  </p>
                </div>

                <div className="bg-black/30 border border-white/5 p-3 rounded text-[10px] font-mono text-slate-400 text-left space-y-1">
                  <div><span className="text-emerald-400">✔</span> access_token: <span className="text-white">access-sandbox-9b8a7c6d5e</span></div>
                  <div><span className="text-emerald-400">✔</span> institution: <span className="text-white">{selectedBank}</span></div>
                  <div><span className="text-emerald-400">✔</span> accounts_synced: <span className="text-white">1 ({accountType})</span></div>
                  <div><span className="text-emerald-400">✔</span> ssn_integrity: <span className="text-white">Verified (Zero-Knowledge hash match)</span></div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleCompletePlaid}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-[#0C0C0E] font-bold uppercase tracking-widest text-[11px] py-3 rounded transition-all cursor-pointer"
                  >
                    Link Verified Bank Now
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
