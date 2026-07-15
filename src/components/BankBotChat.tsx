import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, BankAccount } from '../types';
import { Send, Bot, User, Loader2, Landmark, Check, X, ShieldCheck, Sparkles } from 'lucide-react';

interface BankBotChatProps {
  messages: ChatMessage[];
  loading: boolean;
  bankAccounts: BankAccount[];
  onSendMessage: (text: string) => void;
  onConfirmTransaction: (msgId: string, type: 'deposit' | 'convert', rwd: number, usd: number, bankAccountId?: string) => void;
  onDeclineTransaction: (msgId: string) => void;
}

export default function BankBotChat({
  messages,
  loading,
  bankAccounts,
  onSendMessage,
  onConfirmTransaction,
  onDeclineTransaction
}: BankBotChatProps) {
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleQuickPrompt = (text: string) => {
    if (loading) return;
    onSendMessage(text);
  };

  return (
    <div className="glass-card rounded-2xl flex flex-col h-[600px]" id="bank-bot-chat-container">
      {/* Bot Chat Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-white/5 border border-white/10 flex items-center justify-center text-gold relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-[#0C0C0E]" />
          </div>
          <div>
            <h3 className="text-xs font-serif uppercase tracking-widest text-white flex items-center gap-2">
              Reward.com Bank Bot
              <span className="text-[9px] bg-gold/10 text-gold font-bold px-2 py-0.5 rounded border border-gold/20">
                Active Node
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">AI Deposit Agent • Encrypted Pipe</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-medium font-mono">
          <ShieldCheck className="w-4 h-4 text-gold" />
          <span>AES-256 Protocol</span>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-messages-window">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="bg-gold/10 border border-gold/25 text-gold text-[10px] font-bold uppercase tracking-wider py-1 px-3.5 rounded flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 border ${
                isBot 
                  ? 'bg-white/5 border-white/10 text-gold' 
                  : 'bg-gold/10 border-gold/30 text-gold'
              }`}>
                {isBot ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
              </div>

              <div className="space-y-2">
                <div className={`rounded-xl p-3.5 text-sm leading-relaxed ${
                  isBot 
                    ? 'bg-white/5 text-[#E0E0E0] border border-white/10' 
                    : 'bg-gold text-[#0C0C0E] font-medium'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Render interactive transaction approval card if bot proposed one */}
                {isBot && msg.pendingTransaction && (
                  <div className="border border-gold/30 rounded-xl overflow-hidden bg-[#141417]/90 animate-in slide-in-from-bottom-2 duration-200 max-w-sm">
                    <div className="p-4 border-b border-white/5 bg-white/5">
                      <div className="flex items-center gap-1.5 text-[9px] text-gold font-bold uppercase tracking-widest mb-3">
                        <Landmark className="w-3.5 h-3.5" />
                        Conversion Intent Detected
                      </div>
                      <div className="grid grid-cols-2 gap-3 py-2">
                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-wider">Debit Balance</span>
                          <span className="text-sm font-serif font-medium text-white tracking-wide">
                            {msg.pendingTransaction.amountRWD.toLocaleString()} RWD
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-wider">Credit Payout</span>
                          <span className="text-sm font-serif font-medium text-gold tracking-wide">
                            ${msg.pendingTransaction.amountUSD.toFixed(2)} USD
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-white/5">
                        <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Destination</span>
                        <span className="text-xs text-slate-300 font-medium flex items-center gap-1 mt-0.5">
                          <Landmark className="w-3.5 h-3.5 text-gold/60" />
                          {
                            bankAccounts.find(a => a.id === msg.pendingTransaction?.bankAccountId)?.bankName || 
                            bankAccounts[0]?.bankName || 
                            "Reward Virtual Checking"
                          } ({
                            bankAccounts.find(a => a.id === msg.pendingTransaction?.bankAccountId)?.accountType || 
                            "Checking"
                          })
                        </span>
                      </div>
                    </div>

                    <div className="flex bg-[#0C0C0E]/50 p-2 gap-2">
                      <button
                        onClick={() => onDeclineTransaction(msg.id)}
                        className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-bold uppercase tracking-widest text-[10px] py-2 px-3 rounded cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          const tx = msg.pendingTransaction!;
                          onConfirmTransaction(msg.id, tx.type, tx.amountRWD, tx.amountUSD, tx.bankAccountId || bankAccounts[0]?.id);
                        }}
                        className="flex-1 bg-gold hover:opacity-95 text-[#0C0C0E] font-bold uppercase tracking-widest text-[10px] py-2 px-3 rounded cursor-pointer transition-all shadow-sm"
                      >
                        Approve Deposit
                      </button>
                    </div>
                  </div>
                )}

                <span className="text-[9px] text-slate-500 block px-1 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="w-8 h-8 rounded bg-white/5 border border-white/10 text-gold flex items-center justify-center shrink-0">
              <Bot className="w-4.5 h-4.5 animate-bounce" />
            </div>
            <div className="bg-white/5 text-[#E0E0E0] rounded-xl p-4 text-sm border border-white/10 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-gold" />
              <span className="text-xs text-slate-400 font-medium tracking-wide">Syncing secure ledger intent...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="px-4 py-2 bg-[#0C0C0E]/40 border-t border-white/10 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5" id="quick-prompts-container">
        {[
          'Deposit 500 Reward Coins',
          'Convert $10 USD rewards',
          'Show my wallet balance',
          'How do I earn points?',
        ].map((promptText) => (
          <button
            key={promptText}
            onClick={() => handleQuickPrompt(promptText)}
            disabled={loading}
            className="inline-block bg-white/5 hover:bg-white/10 border border-white/10 rounded px-3.5 py-1.5 text-xs text-slate-300 font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
          >
            {promptText}
          </button>
        ))}
      </div>

      {/* Message Typing Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-white/5 flex gap-2" id="chat-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Deposit 1000 Reward.com Coins to my Bank of America Checking..."
          disabled={loading}
          className="flex-1 text-sm bg-white/5 text-white placeholder-slate-500 border border-white/10 rounded px-4 py-3 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold disabled:opacity-50"
          id="chat-input-text"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-gold text-[#0C0C0E] rounded p-3 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
          id="btn-chat-send"
        >
          <Send className="w-4.5 h-4.5" />
        </button>
      </form>
    </div>
  );
}
