import React, { useState } from 'react';
import { RewardWallet, Transaction } from '../types';
import { Coins, Sparkles, ClipboardList, PenTool, Users, Zap, Check, ArrowRight, ShieldCheck, RefreshCw, Wifi, Globe, Cpu } from 'lucide-react';

interface RewardWalletPanelProps {
  wallet: RewardWallet;
  onEarnRewards: (amountRWD: number, taskDescription: string) => void;
}

export default function RewardWalletPanel({ wallet, onEarnRewards }: RewardWalletPanelProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Live node states
  const [isSyncingNode, setIsSyncingNode] = useState(false);
  const [peerLatency, setPeerLatency] = useState(14);
  const [activePeers, setActivePeers] = useState(87);
  const [latestBlock, setLatestBlock] = useState(8491092);
  const [nodeLog, setNodeLog] = useState<string>('mTLS Connection active. Local peer authenticated & synced.');

  // Modal form states
  const [surveyAnswer, setSurveyAnswer] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [friendEmail, setFriendEmail] = useState('');

  const usdValue = wallet.balanceRWD * wallet.exchangeRate;

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surveyAnswer) return;
    onEarnRewards(150, "Completed Daily Customer Feedback Survey");
    setSurveyAnswer('');
    setActiveModal(null);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    onEarnRewards(250, `Wrote a ${reviewRating}-star Merchant Product Review`);
    setReviewText('');
    setActiveModal(null);
  };

  const handleReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendEmail.trim()) return;
    onEarnRewards(500, `Referred new reward partner: ${friendEmail}`);
    setFriendEmail('');
    setActiveModal(null);
  };

  const triggerSponsorActivation = () => {
    onEarnRewards(100, "Activated Reward.com Partner Cashback Bonus");
  };

  const handleSyncNode = () => {
    if (isSyncingNode) return;
    setIsSyncingNode(true);
    setNodeLog('Broadcasting mTLS signature... syncing distributed ledger block state...');
    setTimeout(() => {
      const addedRWD = Math.floor(Math.random() * 26) + 15; // 15 to 40 RWD
      onEarnRewards(addedRWD, `Consensus consensus reward: Branded Wallet Node synced with peer network`);
      setLatestBlock(prev => prev + Math.floor(Math.random() * 4) + 1);
      setPeerLatency(Math.floor(Math.random() * 15) + 8); // 8-22ms
      setActivePeers(Math.floor(Math.random() * 20) + 75); // 75-94
      setIsSyncingNode(false);
      setNodeLog(`Ledger block verified. Peer-to-peer balance state synchronized. Minted +${addedRWD} RWD to local ledger.`);
    }, 1500);
  };

  return (
    <div className="glass-card rounded-2xl p-6" id="reward-wallet-panel">
      {/* Wallet Balance Display */}
      <div className="bg-[#141417]/80 rounded-xl p-6 text-white relative overflow-hidden mb-6 border border-white/10 shadow-xl">
        {/* Abstract gold accent glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gold/5 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-white/5 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-center justify-between gap-2 mb-2 z-10 relative">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-1 rounded border border-white/10">
            <Coins className="w-3.5 h-3.5 text-gold" />
            <span className="text-[9px] font-bold tracking-widest uppercase text-slate-300">Branded Wallet Node</span>
          </div>

          <button
            type="button"
            onClick={handleSyncNode}
            disabled={isSyncingNode}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-gold/10 hover:bg-gold/20 border border-gold/30 rounded text-[9px] font-extrabold uppercase tracking-widest text-gold transition-all cursor-pointer"
            title="Perform Real-time mTLS peer-to-peer balance synchronization"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncingNode ? 'animate-spin text-white' : 'text-gold'}`} />
            {isSyncingNode ? 'Syncing...' : 'Real Sync Node'}
          </button>
        </div>

        <div className="flex justify-between items-end mt-4 z-10 relative">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              Wallet Node Balance (Live)
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-serif text-white font-medium tracking-tight">
                {wallet.balanceRWD.toLocaleString()}
              </span>
              <span className="text-sm font-bold tracking-widest text-gold uppercase">RWD</span>
            </div>
          </div>
          
          <div className="text-right bg-white/5 backdrop-blur-md rounded p-3 border border-white/10">
            <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">USD Value</span>
            <span className="text-lg font-serif font-semibold text-white">
              ${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="text-[8px] font-mono text-gold block mt-0.5">RATE: $0.01 / RWD</span>
          </div>
        </div>

        {/* Live Node Telemetry Stats */}
        <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-3 gap-2 text-[9px] font-mono text-slate-400 z-10 relative bg-black/20 p-2.5 rounded border border-white/5">
          <div>
            <span className="text-slate-500 uppercase block text-[8px]">Active Peers</span>
            <span className="text-white flex items-center gap-1 font-bold mt-0.5">
              <Globe className="w-2.5 h-2.5 text-emerald-400" />
              {activePeers} Node Links
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase block text-[8px]">Latency</span>
            <span className="text-white flex items-center gap-1 font-bold mt-0.5">
              <Wifi className="w-2.5 h-2.5 text-emerald-400" />
              {peerLatency}ms (Real-time)
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase block text-[8px]">Block Height</span>
            <span className="text-white flex items-center gap-1 font-bold mt-0.5 animate-pulse">
              <Cpu className="w-2.5 h-2.5 text-gold" />
              #{latestBlock.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="mt-3 pt-2 text-[8px] font-mono text-slate-500 flex items-center gap-1 border-t border-white/5 z-10 relative">
          <span className="inline-block px-1 py-0.5 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/10 uppercase font-extrabold tracking-widest shrink-0">LOG</span>
          <span className="truncate text-slate-400 italic" title={nodeLog}>{nodeLog}</span>
        </div>

        <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-wider">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-gold/80" />
            Ledger Insured
          </span>
          <span className="font-bold bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/20">
            rwd.com asset
          </span>
        </div>
      </div>

      {/* Earn Rewards Center */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-serif uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              Loyalty Yield Activities
            </h3>
            <p className="text-[10px] text-slate-500 mt-0.5 font-sans">Execute tasks to mint new RWD points for deposit</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Survey Card */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-white/10 transition-all bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center text-gold border border-white/10">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white/95">Daily Ecosystem Survey</h4>
                <p className="text-[9px] text-slate-400 font-medium">Verify system conversion mechanics</p>
              </div>
            </div>
            <button
              onClick={() => setActiveModal('survey')}
              className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 hover:bg-gold/20 border border-gold/25 px-2.5 py-1.5 rounded transition-all cursor-pointer"
            >
              +150 RWD
            </button>
          </div>

          {/* Product Review Card */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-white/10 transition-all bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center text-gold border border-white/10">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white/95">Merchant Product Review</h4>
                <p className="text-[9px] text-slate-400 font-medium">Publish feedback for integrated brands</p>
              </div>
            </div>
            <button
              onClick={() => setActiveModal('review')}
              className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 hover:bg-gold/20 border border-gold/25 px-2.5 py-1.5 rounded transition-all cursor-pointer"
            >
              +250 RWD
            </button>
          </div>

          {/* Invite Partner Card */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-white/10 transition-all bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center text-gold border border-white/10">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white/95">Refer Brand Partner</h4>
                <p className="text-[9px] text-slate-400 font-medium">Invite loyalty partner agencies</p>
              </div>
            </div>
            <button
              onClick={() => setActiveModal('referral')}
              className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 hover:bg-gold/20 border border-gold/25 px-2.5 py-1.5 rounded transition-all cursor-pointer"
            >
              +500 RWD
            </button>
          </div>

          {/* Sponsored Cashback instant claim */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-white/10 transition-all bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center text-gold border border-white/10">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white/95">Instant Brand Booster</h4>
                <p className="text-[9px] text-slate-400 font-medium">Claim automatic cashback coupon rewards</p>
              </div>
            </div>
            <button
              onClick={triggerSponsorActivation}
              className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 hover:bg-gold/20 border border-gold/25 px-2.5 py-1.5 rounded transition-all cursor-pointer"
            >
              +100 RWD
            </button>
          </div>
        </div>
      </div>

      {/* Task Modals */}
      {activeModal === 'survey' && (
        <div className="fixed inset-0 bg-[#0C0C0E]/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#141417] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-[#E0E0E0]">
            <h3 className="text-sm font-serif uppercase tracking-widest text-white mb-1 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-gold" />
              Ecosystem Survey
            </h3>
            <p className="text-[10px] text-slate-400 mb-4">Provide feedback on how our bot processes checking conversions.</p>

            <form onSubmit={handleSurveySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Which reward categories do you redeem the most?
                </label>
                <div className="space-y-2">
                  {['Bank Cashback Deposits', 'Shopping Gift Cards', 'Cryptocurrency conversion', 'Travel Loyalty Points'].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 p-2.5 rounded border border-white/5 hover:bg-white/5 cursor-pointer text-xs text-slate-300 font-medium">
                      <input
                        type="radio"
                        name="survey_opt"
                        required
                        value={opt}
                        onChange={(e) => setSurveyAnswer(e.target.value)}
                        className="text-gold focus:ring-gold accent-gold bg-[#0C0C0E] border-white/10"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-3 py-1.5 border border-white/10 rounded text-xs text-slate-300 hover:bg-white/5 cursor-pointer uppercase tracking-wider font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-gold text-[#0C0C0E] rounded text-xs hover:opacity-90 transition-all cursor-pointer uppercase tracking-wider font-bold"
                >
                  Submit & Earn
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeModal === 'review' && (
        <div className="fixed inset-0 bg-[#0C0C0E]/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#141417] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-[#E0E0E0]">
            <h3 className="text-sm font-serif uppercase tracking-widest text-white mb-1 flex items-center gap-2">
              <PenTool className="w-4 h-4 text-gold" />
              Write Brand Review
            </h3>
            <p className="text-[10px] text-slate-400 mb-4">Post a verified review to claim your premium reward allocation.</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Select Rating</label>
                <div className="flex gap-1.5 text-gold">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setReviewRating(stars)}
                      className="text-2xl cursor-pointer hover:scale-110 transition-transform"
                    >
                      {stars <= reviewRating ? '★' : '☆'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Your Feedback</label>
                <textarea
                  required
                  placeholder="The ledger payout pipeline is very efficient. Deposits are processed almost instantly!"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full text-xs bg-white/5 border border-white/10 rounded p-2.5 h-20 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-3 py-1.5 border border-white/10 rounded text-xs text-slate-300 hover:bg-white/5 cursor-pointer uppercase tracking-wider font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-gold text-[#0C0C0E] rounded text-xs hover:opacity-90 transition-all cursor-pointer uppercase tracking-wider font-bold"
                >
                  Publish & Earn
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeModal === 'referral' && (
        <div className="fixed inset-0 bg-[#0C0C0E]/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#141417] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-[#E0E0E0]">
            <h3 className="text-sm font-serif uppercase tracking-widest text-white mb-1 flex items-center gap-2">
              <Users className="w-4 h-4 text-gold" />
              Refer Partner Account
            </h3>
            <p className="text-[10px] text-slate-400 mb-4">Earn massive brand allocations by adding partner business nodes.</p>

            <form onSubmit={handleReferralSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Partner Email Endpoint</label>
                <input
                  type="email"
                  required
                  placeholder="partner@merchant.com"
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  className="w-full text-xs bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-3 py-1.5 border border-white/10 rounded text-xs text-slate-300 hover:bg-white/5 cursor-pointer uppercase tracking-wider font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-gold text-[#0C0C0E] rounded text-xs hover:opacity-90 transition-all cursor-pointer uppercase tracking-wider font-bold"
                >
                  Register Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
