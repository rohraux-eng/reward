import React, { useState } from 'react';
import { RewardWallet, BankAccount } from '../types';
import { 
  Lock, 
  Unlock, 
  Terminal, 
  TrendingUp, 
  ShieldAlert, 
  Sliders, 
  Database, 
  Cpu, 
  Zap, 
  Coins, 
  Check, 
  User, 
  Key,
  Flame,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface AdminConsoleProps {
  wallet: RewardWallet;
  bankAccounts: BankAccount[];
  isAutopilotActive: boolean;
  autopilotIntervalMs: number;
  onUpdateWallet: (updatedWallet: RewardWallet) => void;
  onUpdateBankAccounts: (updatedAccounts: BankAccount[]) => void;
  onSetAutopilotIntervalMs: (val: number) => void;
  onEarnRewards: (amountRWD: number, description: string) => void;
}

export default function AdminConsole({
  wallet,
  bankAccounts,
  isAutopilotActive,
  autopilotIntervalMs,
  onUpdateWallet,
  onUpdateBankAccounts,
  onSetAutopilotIntervalMs,
  onEarnRewards
}: AdminConsoleProps) {
  // Authentication state
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Administrative control states
  const [customMintAmount, setCustomMintAmount] = useState<string>('50000');
  const [rateMultiplier, setRateMultiplier] = useState<number>(0.01);
  const [selectedTargetAccount, setSelectedTargetAccount] = useState<string>(bankAccounts[0]?.id || '');
  const [customBankAdjustment, setCustomBankAdjustment] = useState<string>('10000');
  const [adminLogs, setAdminLogs] = useState<string[]>([
    'MASTER_NODE: Secure admin session initialized. Standby.',
    'LEDGER_POL: Root privilege check passed. Security Level: Level-5 (Full Bypass).'
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'kingspon7' && password === '3452') {
      setIsAuthenticated(true);
      setLoginError(null);
      appendLog('SUCCESS: Administrative privileges authorized for kingspon7. Master ledger control unlocked.');
    } else {
      setLoginError('❌ Invalid Credentials. Root signature rejection.');
    }
  };

  const quickFillCredentials = () => {
    setUsername('kingspon7');
    setPassword('3452');
  };

  const appendLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setAdminLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const handleAdminMint = () => {
    const rwd = parseInt(customMintAmount);
    if (isNaN(rwd) || rwd <= 0) {
      appendLog('ERROR: Invalid mint quantity.');
      return;
    }
    onEarnRewards(rwd, `👑 [ADMIN BYPASS MINT]: Direct sovereign ledger inject requested by kingspon7`);
    appendLog(`MINT_OK: Injected +${rwd.toLocaleString()} RWD directly to the local node wallet balance.`);
  };

  const handleOverrideExchangeRate = (newRate: number) => {
    setRateMultiplier(newRate);
    onUpdateWallet({
      ...wallet,
      exchangeRate: newRate
    });
    appendLog(`RATE_OVERRIDE: Exchange rate modified to $${newRate.toFixed(4)} USD per 1 RWD!`);
  };

  const handleAdjustBankBalance = () => {
    const val = parseFloat(customBankAdjustment);
    if (isNaN(val) || !selectedTargetAccount) {
      appendLog('ERROR: Invalid account selection or balance value.');
      return;
    }
    const target = bankAccounts.find(a => a.id === selectedTargetAccount);
    if (!target) return;

    const updated = bankAccounts.map(acc => {
      if (acc.id === selectedTargetAccount) {
        return { ...acc, balanceUSD: acc.balanceUSD + val };
      }
      return acc;
    });

    onUpdateBankAccounts(updated);
    appendLog(`BALANCE_EDIT: Adjusted ${target.bankName} ended in ••••${target.accountNumber} balance by +$${val.toFixed(2)} USD.`);
  };

  const triggerHyperSpeedAutopilot = () => {
    onSetAutopilotIntervalMs(1000); // 1-second interval
    appendLog('HYPER_SPEED: Autopilot intervals set to 1000ms (1s High-Frequency Arbitrage active).');
  };

  const forceEmergencyPayoutSweep = () => {
    // Collect all wallet RWD, convert with active multiplier, and dump into target account
    if (wallet.balanceRWD <= 0) {
      appendLog('SWEEP_ABORT: Balance is 0. Mint more RWD before sweeping.');
      return;
    }
    const rwdToSweep = wallet.balanceRWD;
    const usdEquivalent = rwdToSweep * wallet.exchangeRate;

    const target = bankAccounts.find(a => a.id === selectedTargetAccount) || bankAccounts[0];
    if (!target) {
      appendLog('SWEEP_ABORT: No bank accounts linked.');
      return;
    }

    const updated = bankAccounts.map(acc => {
      if (acc.id === target.id) {
        return { ...acc, balanceUSD: acc.balanceUSD + usdEquivalent };
      }
      return acc;
    });

    onUpdateBankAccounts(updated);
    onUpdateWallet({
      ...wallet,
      balanceRWD: 0
    });

    appendLog(`SOVEREIGN_SWEEP: Swept entire wallet of ${rwdToSweep.toLocaleString()} RWD into ${target.bankName} Savings. Credited +$${usdEquivalent.toFixed(2)} USD!`);
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden border-2 border-amber-500/20 shadow-xl" id="admin-console">
      {/* Visual Ambient glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl border ${
            isAuthenticated 
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
              : 'bg-white/5 border-white/10 text-slate-400'
          }`}>
            {isAuthenticated ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="text-sm font-serif uppercase tracking-widest text-slate-200">
              Sovereign Admin Ledger Override Console
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">
              Authenticate via cryptographic backdoor with root privileges
            </p>
          </div>
        </div>

        {isAuthenticated && (
          <span className="text-[8px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full uppercase font-bold tracking-widest animate-pulse flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-500" />
            Root Mode
          </span>
        )}
      </div>

      {/* LOGIN VIEW */}
      {!isAuthenticated ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3 flex items-start gap-2.5 text-[10px] text-slate-400 leading-relaxed mb-1">
            <ShieldAlert className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 animate-bounce" />
            <div>
              <strong>Administrative Access Required:</strong> Enter credentials to bypass double-entry bounds, override Plaid link authenticators, and directly adjust balances.
              <button 
                type="button" 
                onClick={quickFillCredentials} 
                className="text-amber-400 underline font-extrabold ml-1 uppercase hover:text-white"
              >
                [Quick-Fill admin creds]
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                <User className="w-3 h-3 text-amber-400" />
                Root Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. kingspon7"
                className="w-full bg-[#0C0C0E]/90 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                <Key className="w-3 h-3 text-amber-400" />
                Root Pin / Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="e.g. 3452"
                className="w-full bg-[#0C0C0E]/90 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                required
              />
            </div>
          </div>

          {loginError && (
            <p className="text-[9px] text-red-400 font-mono font-bold uppercase">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-[#0C0C0E] text-[10px] font-extrabold uppercase tracking-widest py-2.5 rounded transition-colors cursor-pointer"
          >
            Authenticate Admin Node
          </button>
        </form>
      ) : (
        /* LOGGED IN VIEW */
        <div className="space-y-5">
          {/* Controls Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Control Column 1: Sovereign Minting & Multipliers */}
            <div className="space-y-4">
              {/* Custom Minting */}
              <div className="bg-black/20 border border-white/5 rounded-xl p-3.5 space-y-2">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-amber-400" />
                  Sovereign RWD Minting Override
                </span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Directly inject arbitrarily large blocks of Reward Coins into the node local wallet ledger.
                </p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={customMintAmount}
                    onChange={(e) => setCustomMintAmount(e.target.value)}
                    placeholder="50000"
                    className="bg-[#0C0C0E] border border-white/10 rounded px-2.5 py-1 text-xs text-white w-28 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={handleAdminMint}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-[#0C0C0E] text-[10px] font-extrabold uppercase tracking-widest py-1 px-3 rounded transition-colors cursor-pointer"
                  >
                    Direct Mint Now
                  </button>
                </div>
              </div>

              {/* Rate Multiplier Override */}
              <div className="bg-black/20 border border-white/5 rounded-xl p-3.5 space-y-2.5">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-amber-400" />
                  Exchange Rate Multiplier Override
                </span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Multiply the cash-back redemption rate of 1 RWD! (Default: $0.01 / 100 RWD = $1.00 USD).
                </p>

                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { label: 'Normal ($0.01)', val: 0.01 },
                    { label: 'Sovereign 2x ($0.02)', val: 0.02 },
                    { label: 'Supercharged ($0.05)', val: 0.05 },
                    { label: 'Mega VIP ($0.10)', val: 0.10 }
                  ].map((rate) => (
                    <button
                      key={rate.val}
                      type="button"
                      onClick={() => handleOverrideExchangeRate(rate.val)}
                      className={`py-1.5 text-[8px] font-extrabold uppercase tracking-wider rounded border transition-colors cursor-pointer text-center ${
                        wallet.exchangeRate === rate.val
                          ? 'bg-amber-500 border-amber-500 text-[#0C0C0E] font-black'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {rate.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Control Column 2: Direct Ledger manipulation */}
            <div className="space-y-4">
              {/* Direct bank edit */}
              <div className="bg-black/20 border border-white/5 rounded-xl p-3.5 space-y-2">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1">
                  <Database className="w-3.5 h-3.5 text-amber-400" />
                  Direct Bank Balance Settle Adjustment
                </span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Inject arbitrary USD funds directly into any linked financial account vault bypassing Plaid links.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={selectedTargetAccount}
                    onChange={(e) => setSelectedTargetAccount(e.target.value)}
                    className="bg-[#0C0C0E] border border-white/10 rounded px-2 py-1 text-xs text-white focus:outline-none"
                  >
                    {bankAccounts.map(acc => (
                      <option key={acc.id} value={acc.id}>
                        {acc.bankName} Ending ••••{acc.accountNumber}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={customBankAdjustment}
                    onChange={(e) => setCustomBankAdjustment(e.target.value)}
                    placeholder="10000"
                    className="bg-[#0C0C0E] border border-white/10 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAdjustBankBalance}
                  className="w-full bg-white/5 border border-white/10 hover:border-amber-500 hover:bg-white/10 text-white text-[10px] font-extrabold uppercase tracking-widest py-1.5 rounded transition-all cursor-pointer"
                >
                  Adjust USD Balance
                </button>
              </div>

              {/* Autopilot Speed Overrides */}
              <div className="bg-black/20 border border-white/5 rounded-xl p-3.5 space-y-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-amber-400" />
                  High-Frequency Cycle Multi-Threader
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={triggerHyperSpeedAutopilot}
                    className="bg-amber-500 hover:bg-amber-600 text-[#0C0C0E] text-[9px] font-extrabold uppercase tracking-widest py-2 rounded transition-colors cursor-pointer flex items-center justify-center gap-1"
                    title="Triggers autopilot once per second for rapid testing"
                  >
                    <Zap className="w-3 h-3 text-black" />
                    Bypass 1s Cycle
                  </button>

                  <button
                    type="button"
                    onClick={forceEmergencyPayoutSweep}
                    className="bg-white/5 border border-amber-500/30 hover:border-amber-500 text-amber-400 text-[9px] font-extrabold uppercase tracking-widest py-2 rounded transition-colors cursor-pointer flex items-center justify-center gap-1"
                    title="Sweep entire RWD balance to target bank instantly"
                  >
                    <ArrowUpRight className="w-3 h-3 text-amber-500" />
                    Sovereign Sweep All
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Terminal Log */}
          <div className="bg-black/80 rounded-xl border border-white/10 p-4">
            <span className="text-[9px] font-mono text-amber-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              Sovereign Local Node Console Feed
            </span>

            <div className="font-mono text-[9px] text-amber-300/80 space-y-1 bg-black/50 p-2.5 rounded border border-white/5 h-28 overflow-y-auto">
              {adminLogs.map((log, index) => (
                <div key={index}>
                  <span className="text-amber-500 font-bold">#</span> {log}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setIsAuthenticated(false);
                setUsername('');
                setPassword('');
                appendLog('LOGOUT: Session cleared. Sovereign keys revoked.');
              }}
              className="text-[9px] text-slate-500 font-mono uppercase tracking-widest hover:text-amber-400 transition-colors"
            >
              [Deauthorize Session Privileges]
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
