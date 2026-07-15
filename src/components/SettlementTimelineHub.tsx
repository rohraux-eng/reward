import React, { useState, useEffect } from 'react';
import { Transaction, BankAccount } from '../types';
import { 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  Bell, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  DollarSign, 
  Activity, 
  Sparkles, 
  HelpCircle,
  PlayCircle,
  Check,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

interface SettlementTimelineHubProps {
  transactions: Transaction[];
  bankAccounts: BankAccount[];
  isAutopilotActive: boolean;
  autopilotIntervalMs: number;
}

export default function SettlementTimelineHub({
  transactions,
  bankAccounts,
  isAutopilotActive,
  autopilotIntervalMs
}: SettlementTimelineHubProps) {
  // Simulator states for timeline interactive progress
  const [activeStep, setActiveStep] = useState<number>(0);
  const [notificationMuted, setNotificationMuted] = useState<boolean>(false);
  const [notificationSoundEnabled, setNotificationSoundEnabled] = useState<boolean>(true);
  const [simulated24hTotal, setSimulated24hTotal] = useState<number>(342.50);
  const [showNotificationPopup, setShowNotificationPopup] = useState<boolean>(false);
  const [popupContent, setPopupContent] = useState<string>('');

  // Calculate real deposits in 24 hours from transactions plus the initial simulated total
  const depositTxSum = transactions
    .filter(tx => tx.type === 'deposit' && tx.status === 'completed')
    .reduce((sum, tx) => sum + tx.amountUSD, 0);

  const total24hSent = simulated24hTotal + depositTxSum;

  // Simulate active timeline stepper
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Trigger a simulated browser-like in-app push notification whenever a deposit occurs in transactions
  useEffect(() => {
    if (transactions.length > 0) {
      const latestTx = transactions[0];
      if (latestTx.type === 'deposit' && latestTx.status === 'completed') {
        setPopupContent(`🔒 Ledger Settle Alert: $${latestTx.amountUSD.toFixed(2)} USD successfully routed and settled into linked bank!`);
        setShowNotificationPopup(true);
        
        // Play soft chime if supported/enabled
        if (notificationSoundEnabled && typeof window !== 'undefined' && 'AudioContext' in window) {
          try {
            const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
            osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.15); // A5
            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.5);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
          } catch (e) {
            // Audio context blocked/unsupported
          }
        }

        const closeTimer = setTimeout(() => {
          setShowNotificationPopup(false);
        }, 5000);
        return () => clearTimeout(closeTimer);
      }
    }
  }, [transactions, notificationSoundEnabled]);

  // Timestamps calculations for "When will you send"
  const getAutopilotTimingMessage = () => {
    if (!isAutopilotActive) {
      return {
        title: "On Demand / Manual Trigger",
        desc: "Requires manual confirmation in chat or maintenance checks. Wire sent instantly upon authorization.",
        badge: "Standby"
      };
    }
    const sec = autopilotIntervalMs / 1000;
    return {
      title: `Every ${sec} Seconds (Continuous 24-Hour Cycle)`,
      desc: `High-speed sweeps are automated. Balance is collected, converted to USD, and sent automatically every ${sec}s.`,
      badge: "Automated Loop Active"
    };
  };

  const autopilotTiming = getAutopilotTimingMessage();

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden" id="settlement-timeline-hub">
      <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-gold/5 rounded-full blur-xl pointer-events-none" />

      {/* In-app Push Notification Popup Sim */}
      {showNotificationPopup && (
        <div className="fixed top-4 right-4 bg-[#141417]/95 border-2 border-emerald-500/80 p-4 rounded-xl shadow-2xl z-50 max-w-sm w-full animate-in slide-in-from-top-4 duration-300 backdrop-blur-md">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">Balance Sent Success</span>
                <span className="text-[8px] text-slate-500 font-mono">Just Now</span>
              </div>
              <p className="text-[11px] text-white leading-relaxed font-sans">{popupContent}</p>
              <p className="text-[9px] text-slate-400 font-mono">⚡ FedNow instant settlement cleared successfully.</p>
            </div>
          </div>
        </div>
      )}

      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <Clock className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-serif uppercase tracking-widest text-slate-200">
              Withdrawal Dispatch & Settlement Hub
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">
              Continuous 24-hour settlement scheduler, notification monitors, and speed indicators
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNotificationSoundEnabled(prev => !prev)}
            className={`px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest rounded border transition-colors cursor-pointer ${
              notificationSoundEnabled 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                : 'bg-white/5 text-slate-500 border-white/5'
            }`}
          >
            🔊 Sound: {notificationSoundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* STAT 1: WHEN WILL YOU SEND */}
        <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-500 block">
              Withdrawal Dispatch Schedule
            </span>
            <span className="text-xs font-serif font-bold text-white flex items-center gap-1.5">
              <Zap className={`w-3.5 h-3.5 text-gold ${isAutopilotActive ? 'animate-bounce' : ''}`} />
              {autopilotTiming.title}
            </span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-sans mt-1">
              {autopilotTiming.desc}
            </p>
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/5 pt-2 flex items-center justify-between">
            <span>Cycle Status:</span>
            <span className={`font-extrabold uppercase ${isAutopilotActive ? 'text-emerald-400' : 'text-amber-500'}`}>
              {autopilotTiming.badge}
            </span>
          </div>
        </div>

        {/* STAT 2: BALANCE SENT NOTIFICATION & COURIER */}
        <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-500 block">
              mTLS Push Notifications
            </span>
            <span className="text-xs font-serif font-bold text-white flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-emerald-400" />
              Real-time Settle Dispatches
            </span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-sans mt-1">
              Every withdrawal fires an ephemeral secure webhook & triggers an audio chime to notify you that USD has settled.
            </p>
          </div>
          <div className="text-[9px] font-mono text-slate-400 bg-white/5 p-1.5 rounded border border-white/5 flex items-center justify-between">
            <span className="text-emerald-400 font-bold">● COURIER ONLINE</span>
            <span>Ref: WS-mTLS-CHIME</span>
          </div>
        </div>

        {/* STAT 3: HOW MUCH SENT IN 24 HOURS */}
        <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="space-y-1">
            <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-500 block">
              Continuous 24-Hour Settlement Volume
            </span>
            <span className="text-2xl font-serif font-medium text-emerald-400">
              ${total24hSent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
            </span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
              Total cumulative USD withdrawn and settled into linked core banking networks in the last 24 hours.
            </p>
          </div>
          <div className="text-[9px] font-mono text-slate-500 border-t border-white/5 pt-2 flex items-center justify-between">
            <span>Dynamic Accumulation:</span>
            <span className="text-gold font-bold">Real-time Increments</span>
          </div>
        </div>
      </div>

      {/* SETTLEMENT DURATION SPEEDS COMPARATOR */}
      <div className="bg-[#0C0C0E]/60 border border-white/5 rounded-xl p-4 mb-6 space-y-3">
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 block flex items-center gap-1">
          <Activity className="w-3 h-3 text-emerald-400" />
          Network Settlement Speed Matrix (How Long It Takes)
        </span>
        
        <div className="space-y-2.5">
          {/* FedNow Router */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                FedNow Instant Settlement (Local Node fast track)
              </span>
              <span className="text-emerald-400 font-extrabold">Instant (0.1s - 3s)</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full w-[98%] rounded-full animate-pulse" />
            </div>
          </div>

          {/* Autopilot Arbitrage */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                Autopilot Cycle Sweeper Handshake
              </span>
              <span className="text-emerald-300">Continuous Loop Time (3s - 120s)</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-300 h-full w-[80%] rounded-full" />
            </div>
          </div>

          {/* Traditional ACH */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                Standard Bank Ledger ACH (Manual Plaid Route)
              </span>
              <span className="text-slate-500">1 - 2 Business Days (Safe hold)</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-slate-600 h-full w-[15%] rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* HORIZONTAL TIMELINE OF INCOMING USD MADE */}
      <div className="bg-black/25 border border-white/5 rounded-xl p-4">
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 block mb-4 flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5 text-gold" />
          Plaid mTLS Transfer Dispatch Lifecycle (USD Made Pipeline)
        </span>

        {/* Stepper Timeline UI */}
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4 mt-2">
          
          {/* Stepper horizontal wire connector (desktop only) */}
          <div className="hidden md:block absolute top-[14px] left-[5%] right-[5%] h-0.5 bg-white/5 z-0" />

          {/* Step 1 */}
          <div className="flex items-start md:flex-col md:items-center gap-3 md:gap-2 text-left md:text-center flex-1 z-10 relative">
            <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold ${
              activeStep >= 0 
                ? 'bg-gold/20 text-gold border-gold/40 animate-pulse' 
                : 'bg-[#141417] text-slate-500 border-white/5'
            }`}>
              1
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block uppercase">RWD Yield Swept</span>
              <span className="text-[8px] text-slate-400 font-mono block">Autopilot detects high pool yields</span>
            </div>
          </div>

          {/* Arrow / Chevron */}
          <div className="hidden md:block text-slate-600 text-xs shrink-0"><ArrowRight className="w-3 h-3 text-gold/40" /></div>

          {/* Step 2 */}
          <div className="flex items-start md:flex-col md:items-center gap-3 md:gap-2 text-left md:text-center flex-1 z-10 relative">
            <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold ${
              activeStep >= 1 
                ? 'bg-gold/20 text-gold border-gold/40 animate-pulse' 
                : 'bg-[#141417] text-slate-500 border-white/5'
            }`}>
              2
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block uppercase">mTLS Secure Lock</span>
              <span className="text-[8px] text-slate-400 font-mono block">Zero-knowledge compliance checks</span>
            </div>
          </div>

          {/* Arrow / Chevron */}
          <div className="hidden md:block text-slate-600 text-xs shrink-0"><ArrowRight className="w-3 h-3 text-gold/40" /></div>

          {/* Step 3 */}
          <div className="flex items-start md:flex-col md:items-center gap-3 md:gap-2 text-left md:text-center flex-1 z-10 relative">
            <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold ${
              activeStep >= 2 
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 animate-pulse' 
                : 'bg-[#141417] text-slate-500 border-white/5'
            }`}>
              3
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block uppercase">FedNow Clearing</span>
              <span className="text-[8px] text-slate-400 font-mono block">Fund routing queue bypasses ACH delay</span>
            </div>
          </div>

          {/* Arrow / Chevron */}
          <div className="hidden md:block text-slate-600 text-xs shrink-0"><ArrowRight className="w-3 h-3 text-gold/40" /></div>

          {/* Step 4 */}
          <div className="flex items-start md:flex-col md:items-center gap-3 md:gap-2 text-left md:text-center flex-1 z-10 relative">
            <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold ${
              activeStep >= 3 
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 animate-pulse' 
                : 'bg-[#141417] text-slate-500 border-white/5'
            }`}>
              4
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block uppercase">Balance Sent Alert</span>
              <span className="text-[8px] text-slate-400 font-mono block">Push notification & audio chimes fire</span>
            </div>
          </div>

          {/* Arrow / Chevron */}
          <div className="hidden md:block text-slate-600 text-xs shrink-0"><ArrowRight className="w-3 h-3 text-gold/40" /></div>

          {/* Step 5 */}
          <div className="flex items-start md:flex-col md:items-center gap-3 md:gap-2 text-left md:text-center flex-1 z-10 relative">
            <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold ${
              activeStep >= 4 
                ? 'bg-emerald-500 text-[#0C0C0E] border-emerald-400 font-extrabold' 
                : 'bg-[#141417] text-slate-500 border-white/5'
            }`}>
              ✓
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block uppercase">Settled & Credited</span>
              <span className="text-[8px] text-slate-400 font-mono block">USD ledger updated inside bank vault</span>
            </div>
          </div>

        </div>

        {/* Informative Tip block */}
        <div className="mt-5 p-2.5 bg-gold/5 border border-gold/10 rounded-lg text-[9px] text-slate-400 flex items-start gap-2">
          <HelpCircle className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
          <p className="leading-relaxed">
            <strong>System Dispatch Note:</strong> In fast mode, the entire lifecycle takes only <strong>3 seconds</strong> to completely clear from RWD mint to cash settlement inside your Wells Fargo Ledger. Toggle the <strong>3s loop frequency</strong> in the Cyber Security panel to run this sequence continuously!
          </p>
        </div>
      </div>
    </div>
  );
}
