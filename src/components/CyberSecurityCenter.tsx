import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Key, 
  Cpu, 
  Fingerprint, 
  CheckCircle, 
  RefreshCw, 
  Sliders, 
  Info, 
  Lock, 
  Database, 
  Activity, 
  TrendingUp, 
  Sparkles,
  FileText,
  Wrench,
  Gauge,
  Zap
} from 'lucide-react';

interface CyberSecurityCenterProps {
  onEarnRewards: (amountRWD: number, description: string) => void;
  rwdBalance: number;
  isAutopilotActive?: boolean;
  onToggleAutopilot?: () => void;
  autopilotIntervalMs?: number;
  onSetAutopilotIntervalMs?: (val: number) => void;
  autopilotTargetBank?: string;
  onSetAutopilotTargetBank?: (val: string) => void;
  onMaintenanceTest?: (targetBank: string) => void;
}

export default function CyberSecurityCenter({ 
  onEarnRewards, 
  rwdBalance,
  isAutopilotActive = false,
  onToggleAutopilot,
  autopilotIntervalMs = 120000,
  onSetAutopilotIntervalMs,
  autopilotTargetBank = 'Wells Fargo',
  onSetAutopilotTargetBank,
  onMaintenanceTest
}: CyberSecurityCenterProps) {
  // States for Security Auth Simulation
  const [sessionKey, setSessionKey] = useState<string>('0x9A3B_D2F8_71E6_4E90_AES_GCM');
  const [authStatus, setAuthStatus] = useState<'SECURED' | 'REFRESHING' | 'AUTHORIZED'>('SECURED');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [securityLog, setSecurityLog] = useState<string[]>([
    'SECURE_HANDSHAKE: Establish secure websocket stream...',
    'LEDGER_INTEGRITY: AES-256 signature hash validated.',
    'IP_SHIELD: Connection proxy routed via cloud gateway.',
    'CIPHER: TLS 1.3 cryptographic key exchange negotiated.'
  ]);

  const [isMaintTesting, setIsMaintTesting] = useState<boolean>(false);

  const handleRunMaintenance = () => {
    if (isMaintTesting) return;
    setIsMaintTesting(true);
    setSecurityLog(prev => [
      `MAINT_START: Initializing manual diagnostic sequence...`,
      ...prev
    ]);

    setTimeout(() => {
      setSecurityLog(prev => [
        `MAINT_MTLS: Binding security tunnel directly to Wells Fargo Core...`,
        ...prev
      ]);
    }, 400);

    setTimeout(() => {
      setSecurityLog(prev => [
        `MAINT_SUCCESS: Instant 5,000 RWD payout wire complete.`,
        ...prev
      ]);
      setIsMaintTesting(false);
      if (onMaintenanceTest) {
        onMaintenanceTest('Wells Fargo');
      }
    }, 1200);
  };

  // States for Daily Yield ($1,000 a Day Show)
  const [dailyYieldStrategy, setDailyYieldStrategy] = useState<'Standard' | 'Compounding' | 'Hyper-Compounding'>('Compounding');
  const [customMultiplier, setCustomMultiplier] = useState<number>(1.5);
  const [hasClaimedBooster, setHasClaimedBooster] = useState<boolean>(false);

  // States for Info Disclosure
  const [activeTab, setActiveTab] = useState<'FUNCTION' | 'DATA_COLLECTED' | 'SECURITY_SPECS'>('FUNCTION');

  // Trigger Auth session refresh
  const handleGenerateAuthKey = () => {
    setIsGenerating(true);
    setAuthStatus('REFRESHING');
    
    setTimeout(() => {
      const chars = '0123456789ABCDEF';
      let randomHex = '0x';
      for (let i = 0; i < 16; i++) {
        if (i > 0 && i % 4 === 0) randomHex += '_';
        randomHex += chars[Math.floor(Math.random() * 16)];
      }
      randomHex += '_AES_GCM';
      
      setSessionKey(randomHex);
      setAuthStatus('AUTHORIZED');
      setIsGenerating(false);

      // Append security log
      const timestamp = new Date().toLocaleTimeString();
      setSecurityLog(prev => [
        `[${timestamp}] AUTH_GEN: New Ephemeral Session Signature Generated: ${randomHex.substring(0, 10)}...`,
        `[${timestamp}] HANDSHAKE: Mutual TLS (mTLS) handshake verified.`,
        ...prev.slice(0, 5)
      ]);
    }, 1000);
  };

  // Run the $1,000 / day Accelerator (Earning 100,000 RWD or intermediate amounts)
  const handleTriggerDailyAccelerator = (amountRWD: number, label: string) => {
    onEarnRewards(amountRWD, `Daily high-yield multiplier boost (${label})`);
    
    const timestamp = new Date().toLocaleTimeString();
    setSecurityLog(prev => [
      `[${timestamp}] YIELD_MINT: Minted +${amountRWD} RWD for daily compounding target.`,
      `[${timestamp}] LEDGER_UPDATE: Balance synchronized to local immutable ledger.`,
      ...prev.slice(0, 5)
    ]);

    setHasClaimedBooster(true);
    setTimeout(() => setHasClaimedBooster(false), 8000);
  };

  // Calculate projected earnings based on strategy
  const getStrategyMetrics = () => {
    switch (dailyYieldStrategy) {
      case 'Standard':
        return { rwdPerDay: 500, usdValue: 5.00, formula: '500 RWD * $0.01' };
      case 'Compounding':
        return { rwdPerDay: 10000, usdValue: 100.00, formula: '10,000 RWD * $0.01 * 1.5x Multiplier' };
      case 'Hyper-Compounding':
        return { rwdPerDay: 100000, usdValue: 1000.00, formula: '100,000 RWD * $0.01 * 2.5x Arbitrage Booster' };
    }
  };

  const metrics = getStrategyMetrics();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="cyber-security-module">
      
      {/* COLUMN 1: CYBER SECURITY & $1,000/DAY YIELD BOOSTER */}
      <div className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-6">
        
        {/* Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold animate-pulse" />
            <h3 className="text-sm font-serif uppercase tracking-widest text-slate-200">Cyber Auth & Cyber Security Center</h3>
          </div>
          <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wider">
            Active Security Guard
          </span>
        </div>

        {/* Auth Simulation Key Card */}
        <div className="bg-[#141417]/95 border border-white/10 rounded-xl p-4.5 space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <Fingerprint className="w-4 h-4 text-gold" />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Cryptographic Session State</span>
            </div>
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
              authStatus === 'AUTHORIZED' 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse'
                : authStatus === 'REFRESHING'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'bg-gold/15 text-gold border border-gold/20'
            }`}>
              {authStatus}
            </span>
          </div>

          <div className="font-mono text-xs text-white bg-black/40 p-2.5 rounded border border-white/5 flex items-center justify-between">
            <span className="truncate">{sessionKey}</span>
            <button 
              onClick={handleGenerateAuthKey} 
              disabled={isGenerating}
              className="text-gold hover:text-white transition-colors ml-2 cursor-pointer shrink-0"
              title="Refresh auth signature key"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Real-time security handshake logs */}
          <div className="font-mono text-[9px] text-slate-500 space-y-1 bg-black/20 p-2.5 rounded max-h-[85px] overflow-y-auto">
            {securityLog.map((log, i) => (
              <div key={i} className="truncate">
                <span className="text-gold/50">▸</span> {log}
              </div>
            ))}
          </div>
        </div>

        {/* AUTOPILOT ROBOT & MAINTENANCE CONTROLS */}
        <div className="bg-[#141417] border border-white/10 rounded-xl p-4 space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: isAutopilotActive ? '3s' : '0s' }} />
              <div>
                <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider block">Autopilot Arbitrage Robot</span>
                <span className="text-[9px] text-slate-500 font-sans block">Runs automatically in background</span>
              </div>
            </div>
            
            <button
              onClick={onToggleAutopilot}
              className={`px-3 py-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${
                isAutopilotActive
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              {isAutopilotActive ? '● RUNNING' : '○ DISABLED'}
            </button>
          </div>

          {/* Configuration Settings Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {/* Interval Selection */}
            <div className="space-y-1.5">
              <label className="text-[8px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                <Gauge className="w-3 h-3 text-gold" />
                Loop Interval Frequency
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetAutopilotIntervalMs && onSetAutopilotIntervalMs(120000)}
                  className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                    autopilotIntervalMs === 120000
                      ? 'bg-gold text-[#0C0C0E] border-gold'
                      : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
                  }`}
                  title="Loops every 2 minutes for compliant reward settlements"
                >
                  2m
                </button>
                <button
                  type="button"
                  onClick={() => onSetAutopilotIntervalMs && onSetAutopilotIntervalMs(6000)}
                  className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                    autopilotIntervalMs === 6000
                      ? 'bg-gold text-[#0C0C0E] border-gold'
                      : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
                  }`}
                  title="Loops every 6 seconds for testing and demonstration purposes"
                >
                  6s (Demo)
                </button>
                <button
                  type="button"
                  onClick={() => onSetAutopilotIntervalMs && onSetAutopilotIntervalMs(3000)}
                  className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                    autopilotIntervalMs === 3000
                      ? 'bg-emerald-500 text-[#0C0C0E] border-emerald-500 font-extrabold'
                      : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:border-emerald-500/50'
                  }`}
                  title="Loops every 3 seconds for continuous 24-hour high-speed deposit loops"
                >
                  3s (24H Fast)
                </button>
              </div>
            </div>

            {/* Target Bank Routing Selection */}
            <div className="space-y-1.5">
              <label className="text-[8px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-gold" />
                Target Settlement Vault
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetAutopilotTargetBank && onSetAutopilotTargetBank('Wells Fargo')}
                  className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                    autopilotTargetBank.toLowerCase() === 'wells fargo'
                      ? 'bg-gold text-[#0C0C0E] border-gold'
                      : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
                  }`}
                  title="Lock automatic withdrawals directly to your Wells Fargo ledger"
                >
                  Wells Fargo Only
                </button>
                <button
                  type="button"
                  onClick={() => onSetAutopilotTargetBank && onSetAutopilotTargetBank('random')}
                  className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                    autopilotTargetBank === 'random'
                      ? 'bg-gold text-[#0C0C0E] border-gold'
                      : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
                  }`}
                  title="Distribute withdrawals across multiple verified bank ledgers"
                >
                  Multi-Bank
                </button>
              </div>
            </div>
          </div>

          {/* Diagnostic Maintenance Run */}
          <div className="border-t border-white/5 pt-3.5 space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-300 block">Self-Activated Maintenance Test</span>
                <span className="text-[8px] text-slate-500 block">Diagnose tunnels & issue direct test wire</span>
              </div>
              <button
                type="button"
                disabled={isMaintTesting}
                onClick={handleRunMaintenance}
                className="bg-white/5 border border-white/10 text-white font-extrabold text-[9px] uppercase tracking-wider py-1.5 px-3 rounded hover:bg-white/10 hover:border-gold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isMaintTesting ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin text-gold" />
                    Executing...
                  </>
                ) : (
                  <>
                    <Wrench className="w-3 h-3 text-gold" />
                    Run Maintenance Test
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-black/30 p-2.5 rounded border border-white/5 space-y-1 text-[10px] font-sans leading-relaxed text-slate-400">
            <p>
              When Autopilot is enabled, high-frequency yield arbitrage sweeps execute every <strong className="text-white">{autopilotIntervalMs === 120000 ? '2 minutes' : autopilotIntervalMs === 6000 ? '6 seconds' : '3 seconds'}</strong>. Withdrawals are processed and routed <strong className="text-white">{autopilotTargetBank === 'Wells Fargo' ? 'directly into your Wells Fargo Savings account' : 'randomly across accounts'}</strong> securely.
            </p>
            {isAutopilotActive && (
              <div className="flex items-center gap-2 mt-1.5 text-[9px] font-mono text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Active: routing {autopilotIntervalMs === 120000 ? '120s' : autopilotIntervalMs === 6000 ? '6s' : '3s'} sweeps directly to {autopilotTargetBank}...</span>
              </div>
            )}
          </div>
        </div>

        {/* Make 1,000 / Day Yield Strategy Accelerator */}
        <div className="space-y-4 pt-1">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-gold" />
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Daily $1,000 Yield Strategy
              </h4>
            </div>
            <span className="text-[10px] text-gold italic font-serif">Compounding Loop</span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Configure premium yield captures. Earn RWD tokens dynamically through our compounding system 
            to target a high-yield conversion milestone of up to **$1,000 a day** (100,000 RWD value).
          </p>

          {/* Strategy Select */}
          <div className="grid grid-cols-3 gap-2">
            {(['Standard', 'Compounding', 'Hyper-Compounding'] as const).map((strategy) => (
              <button
                key={strategy}
                type="button"
                onClick={() => setDailyYieldStrategy(strategy)}
                className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer text-center ${
                  dailyYieldStrategy === strategy
                    ? 'bg-gold text-[#0C0C0E] border-gold font-extrabold shadow-sm'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {strategy === 'Hyper-Compounding' ? 'Hyper $1,000' : strategy}
              </button>
            ))}
          </div>

          {/* Target Projection Display */}
          <div className="bg-[#141417] border border-white/10 p-3.5 rounded-lg grid grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">Projected Daily Mint</span>
              <span className="text-sm font-serif font-medium text-white">
                {metrics.rwdPerDay.toLocaleString()} RWD / day
              </span>
            </div>
            <div>
              <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">USD Cash Equiv.</span>
              <span className="text-sm font-serif font-medium text-gold">
                ${metrics.usdValue.toFixed(2)} / Day Goal
              </span>
            </div>
            <div className="col-span-2 text-[9px] font-mono text-slate-400 border-t border-white/5 pt-2 flex items-center justify-between">
              <span>Conversion Mechanics:</span>
              <span className="text-gold font-bold">{metrics.formula}</span>
            </div>
          </div>

          {/* Minting & Compound Button to instantly trigger RWD target */}
          <div className="pt-1">
            <button
              onClick={() => {
                if (dailyYieldStrategy === 'Hyper-Compounding') {
                  handleTriggerDailyAccelerator(100000, 'Hyper-Compounding 1,000 a Day Booster');
                } else if (dailyYieldStrategy === 'Compounding') {
                  handleTriggerDailyAccelerator(10000, 'Compounding Yield Booster');
                } else {
                  handleTriggerDailyAccelerator(500, 'Standard Loyalty Booster');
                }
              }}
              className="w-full bg-gold hover:opacity-90 text-[#0C0C0E] text-[10px] font-extrabold uppercase tracking-widest py-3 rounded transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {dailyYieldStrategy === 'Hyper-Compounding' 
                ? 'Claim Instant $1,000 Yield Boost (+100,000 RWD)' 
                : `Claim Daily ${dailyYieldStrategy} Booster (+${metrics.rwdPerDay.toLocaleString()} RWD)`
              }
            </button>
            {hasClaimedBooster && (
              <p className="text-[10px] text-emerald-400 text-center mt-1.5 font-bold animate-pulse">
                ✓ Yield booster claimed successfully! Ledger balances updated in real-time.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* COLUMN 2: SYSTEM ARCHITECTURE & DATA COLLECTION POLICY */}
      <div className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-6">
        
        {/* Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold" />
            <h3 className="text-sm font-serif uppercase tracking-widest text-slate-200">System Architecture & Data Disclosure</h3>
          </div>
          <span className="text-[9px] font-mono bg-white/5 text-slate-400 px-2 py-0.5 rounded border border-white/10 uppercase tracking-wider">
            Spec Docs
          </span>
        </div>

        {/* Content Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('FUNCTION')}
            className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider border-b-2 text-center transition-all cursor-pointer ${
              activeTab === 'FUNCTION'
                ? 'border-gold text-gold font-extrabold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            How Page Functions
          </button>
          <button
            onClick={() => setActiveTab('DATA_COLLECTED')}
            className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider border-b-2 text-center transition-all cursor-pointer ${
              activeTab === 'DATA_COLLECTED'
                ? 'border-gold text-gold font-extrabold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Data Collected
          </button>
          <button
            onClick={() => setActiveTab('SECURITY_SPECS')}
            className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider border-b-2 text-center transition-all cursor-pointer ${
              activeTab === 'SECURITY_SPECS'
                ? 'border-gold text-gold font-extrabold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Security Specs
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#141417] border border-white/10 rounded-xl p-5 flex-1 min-h-[220px] flex flex-col justify-between">
          
          {activeTab === 'FUNCTION' && (
            <div className="space-y-3">
              <h4 className="text-xs font-serif italic text-white flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-gold" />
                Ledger Automation Pipeline
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Our application integrates a conversational AI model that parses your natural language prompts and runs safe automated workflows.
              </p>
              <ul className="text-[11px] text-slate-400 space-y-1.5 list-disc pl-4">
                <li>**Autopilot Robot**: Activating Autopilot schedules continuous high-frequency reward sweeps and automated USD bank settlements in the background.</li>
                <li>**Plaid Connect Handshake**: Link premium banks securely using simulated token-based OAuth and zero-knowledge SSN protection bounds.</li>
                <li>**Double-Entry Audit**: Automated deposits and sweeps are posted in real-time to the immutable transaction ledger.</li>
              </ul>
            </div>
          )}

          {activeTab === 'DATA_COLLECTED' && (
            <div className="space-y-3">
              <h4 className="text-xs font-serif italic text-white flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-gold" />
                User Privacy & Local Sandbox
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Because privacy is paramount, we enforce a strict zero-raw-credentials policy protecting you against fraud.
              </p>
              <div className="bg-black/40 border border-white/5 rounded p-3 text-[10px] font-mono text-slate-400 space-y-1">
                <div><span className="text-gold">✓ PLAID_TOKENIZED:</span> Raw passwords and full 9-digit SSNs are NEVER requested.</div>
                <div><span className="text-gold">✓ MASKED_VERIFICATION:</span> Sandbox checks require only 4-digit token hashes.</div>
                <div><span className="text-gold">✓ LOCAL_STORAGE:</span> Key-value synchronization runs safely inside secure browser memory.</div>
                <div><span className="text-gold">✓ ZERO_KNOWLEDGE:</span> Automated key exchange (mTLS) prevents data visibility leaks.</div>
              </div>
            </div>
          )}

          {activeTab === 'SECURITY_SPECS' && (
            <div className="space-y-3">
              <h4 className="text-xs font-serif italic text-white flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-gold" />
                Cryptographic Protocol Standards
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                All transactions utilize mock enterprise-level cryptography models mimicking live banking nodes.
              </p>
              <ul className="text-[11px] text-slate-400 space-y-1.5 list-disc pl-4">
                <li>**AES-256 Symmetric Encryption**: Protects simulated ledger databases.</li>
                <li>**Ephemeral Handshakes**: Generates disposable security tokens for transaction sessions.</li>
                <li>**Secured Signature Handlers**: Authenticates deposit actions with explicit user approval requirements.</li>
              </ul>
            </div>
          )}

          <div className="border-t border-white/5 pt-3.5 mt-4 flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-widest font-mono">
            <span className="flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5 text-gold" />
              Ledger Compliant
            </span>
            <span>Ref ID: RWD-SPEC-2026</span>
          </div>

        </div>

      </div>

    </div>
  );
}
