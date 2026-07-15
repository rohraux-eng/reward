import React, { useState } from 'react';
import { Transaction } from '../types';
import { History, TrendingUp, TrendingDown, RefreshCw, Calendar, ArrowUpRight, Search } from 'lucide-react';

interface TransactionLedgerPanelProps {
  transactions: Transaction[];
  onClearHistory?: () => void;
}

export default function TransactionLedgerPanel({ transactions, onClearHistory }: TransactionLedgerPanelProps) {
  const [filter, setFilter] = useState<'all' | 'earn' | 'deposit' | 'convert'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter = filter === 'all' || tx.type === filter;
    const matchesSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col h-full" id="transaction-ledger-panel">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <History className="w-4 h-4 text-gold" />
            Transaction Ledger Log
          </h2>
          <p className="text-[10px] text-slate-500 mt-0.5 font-sans">Audit log of system minting, conversions and bank settlements</p>
        </div>
        
        {onClearHistory && transactions.length > 0 && (
          <button
            onClick={onClearHistory}
            className="text-[10px] uppercase tracking-widest text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 font-bold px-3 py-1.5 rounded cursor-pointer self-start transition-all"
          >
            Clear Log
          </button>
        )}
      </div>

      {/* Filters & Search Row */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gold/60 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search ledger descriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-white/5 border border-white/10 rounded pl-9 pr-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold text-white placeholder-slate-500"
            id="search-ledger"
          />
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {(['all', 'earn', 'deposit', 'convert'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-2.5 rounded border transition-all cursor-pointer ${
                filter === type
                  ? 'bg-gold text-[#0C0C0E] border-gold'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {type === 'all' ? 'All Activity' : type === 'earn' ? 'Earnings' : type === 'deposit' ? 'Deposits' : 'Conversions'}
            </button>
          ))}
        </div>
      </div>

      {/* Ledger Log List */}
      <div className="flex-1 overflow-y-auto max-h-[320px] space-y-2.5 pr-1 font-mono text-xs" id="ledger-log-list font-sans">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl bg-white/5">
            <RefreshCw className="w-8 h-8 text-gold/60 mx-auto animate-spin duration-1000 mb-2" />
            <p className="text-xs font-semibold text-slate-400">No matching records found in this ledger session.</p>
            <p className="text-[10px] text-slate-500 mt-1">Earn rewards or initiate bot conversion protocols.</p>
          </div>
        ) : (
          filteredTransactions.map((tx) => {
            const isEarn = tx.type === 'earn';
            const isDeposit = tx.type === 'deposit';

            return (
              <div
                key={tx.id}
                className="p-3 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all flex items-center justify-between gap-4 font-sans"
                id={`ledger-row-${tx.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 border ${
                    isEarn 
                      ? 'bg-gold/10 border-gold/20 text-gold' 
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}>
                    {isEarn ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-white/95">{tx.description}</h4>
                    <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-500 font-mono">
                      <span className="flex items-center gap-0.5 font-medium">
                        <Calendar className="w-3 h-3 text-slate-600" />
                        {tx.date}
                      </span>
                      <span>•</span>
                      <span className={`uppercase font-bold tracking-wider ${
                        tx.status === 'completed' 
                          ? 'text-emerald-400' 
                          : tx.status === 'failed' 
                            ? 'text-red-400' 
                            : 'text-amber-400'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right font-mono">
                  {isEarn ? (
                    <div>
                      <span className="text-xs font-bold text-gold">+{tx.amountRWD.toLocaleString()} RWD</span>
                      <span className="text-[10px] text-slate-400 block">+${tx.amountUSD.toFixed(2)}</span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs font-bold text-slate-400">-{tx.amountRWD.toLocaleString()} RWD</span>
                      <span className="text-xs font-bold text-white block flex items-center justify-end gap-0.5">
                        <ArrowUpRight className="w-3.5 h-3.5 text-gold shrink-0" />
                        +${tx.amountUSD.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
