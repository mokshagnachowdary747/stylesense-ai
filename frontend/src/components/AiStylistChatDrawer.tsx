import React, { useState, useEffect, useRef } from 'react';
import { Outfit, ChatMessage } from '../types';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  RefreshCw,
  Sliders,
  TrendingDown,
  Crown,
  ChevronRight,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { DemoBadge } from './DemoBadge';
import { chatStylistApi } from '../services/api';

interface AiStylistChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeOutfit: Outfit | null;
  onApplyOutfit: (updated: Outfit) => void;
  onOpenVisualStyler?: (outfit: Outfit) => void;
}

export const AiStylistChatDrawer: React.FC<AiStylistChatDrawerProps> = ({
  isOpen,
  onClose,
  activeOutfit,
  onApplyOutfit,
  onOpenVisualStyler,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: 'Hello! I am Aura, your personal AI Fashion Stylist. Ask me anything about tailoring, color harmonies, budget dupes, or weather tweaks!',
      timestamp: 'Just now',
      suggestedChips: [
        '💰 Find a budget dupe under ₹2,000',
        '✨ Upgrade to Luxe Edition',
        '👟 Swap for casual sneakers',
        '🖤 Shift to all-black monochrome',
        '🌧️ Make it rain/monsoon friendly',
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsSending(true);

    try {
      const historyPayload = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text,
      }));

      const res = await chatStylistApi(text, activeOutfit, historyPayload);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: res.reply,
        timestamp: 'Just now',
        suggestedChips: res.suggested_chips || [
          '💰 Find another dupe',
          '👟 Change footwear',
          '✨ Elevate to formal',
          '🎨 Add warm accent color',
        ],
        updatedOutfit: res.updated_outfit || null,
      };

      setMessages((prev) => [...prev, botMsg]);

      if (res.updated_outfit) {
        onApplyOutfit(res.updated_outfit);
      }
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'assistant',
          text: 'I am calibrating fresh style connections right now. Could you please try asking again in a second?',
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn flex justify-end">
      <div className="w-full max-w-md bg-[#0D121F]/95 border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col h-full text-slate-100 backdrop-blur-2xl">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-slate-950/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">Aura • AI Fashion Stylist</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-slate-400 font-mono">Neural Co-Pilot • Real-time Tuning</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors border border-transparent hover:border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Context Snapshot Banner */}
        {activeOutfit && (
          <div className="p-3 bg-cyan-950/20 border-b border-cyan-500/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-cyan-500/30">
                <img src={activeOutfit.top?.image} alt={activeOutfit.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold block">
                  Active Context Outfit
                </span>
                <span className="text-xs font-bold text-white block truncate">{activeOutfit.name}</span>
              </div>
            </div>

            {onOpenVisualStyler && (
              <button
                type="button"
                onClick={() => onOpenVisualStyler(activeOutfit)}
                className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1"
              >
                <span>Styler</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {/* Chat History List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((m) => {
            const isBot = m.sender === 'assistant';
            return (
              <div key={m.id} className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} space-y-2`}>
                <div className="flex items-end gap-2 max-w-[88%]">
                  {isBot && (
                    <div className="w-7 h-7 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0 mb-0.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                  )}

                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isBot
                        ? 'bg-slate-900/90 text-slate-200 border border-white/10 rounded-bl-sm shadow-md'
                        : 'bg-cyan-500 text-slate-950 font-medium rounded-br-sm shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    }`}
                  >
                    <p>{m.text}</p>

                    {/* If message produced an updated outfit card preview */}
                    {m.updatedOutfit && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase">
                            ✨ Ensemble Updated!
                          </span>
                          <span className="text-xs font-mono font-extrabold text-white">
                            ₹{m.updatedOutfit.estimated_budget.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 truncate">
                          {m.updatedOutfit.name} ({m.updatedOutfit.top?.name})
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => onApplyOutfit(m.updatedOutfit!)}
                            className="flex-1 py-1 px-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-[10px] cursor-pointer"
                          >
                            Apply to Studio
                          </button>
                          {onOpenVisualStyler && (
                            <button
                              type="button"
                              onClick={() => onOpenVisualStyler(m.updatedOutfit!)}
                              className="py-1 px-2 rounded-lg bg-slate-900 border border-white/15 text-white font-semibold text-[10px] cursor-pointer"
                            >
                              Canvas View
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Suggested Chips if available on the latest bot message */}
                {isBot && m.suggestedChips && m.suggestedChips.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pl-9 pr-2 pt-1">
                    {m.suggestedChips.map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(chip)}
                        className="py-1 px-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/40 text-[11px] text-slate-300 hover:text-cyan-300 transition-all cursor-pointer text-left"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isSending && (
            <div className="flex items-center gap-2 pl-9 text-xs text-cyan-400 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Aura is formulating styling recommendations...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3.5 border-t border-white/10 bg-slate-950/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Aura (e.g. 'under ₹2,000 dupe', 'more formal')..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-white/15 bg-slate-900/90 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 cursor-pointer transition-all shadow-[0_0_12px_rgba(6,182,212,0.4)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
