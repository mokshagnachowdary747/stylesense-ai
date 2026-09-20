import React, { useState, useRef, useEffect } from 'react';
import { Outfit } from '../types';
import { chatStylistApi } from '../services/api';
import { MessageSquare, X, Send, Sparkles, RefreshCw, Bot, User, ArrowRight } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface AiChatStylistProps {
  currentOutfit?: Outfit | null;
  onOutfitUpdated: (updated: Outfit) => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiChatStylist: React.FC<AiChatStylistProps> = ({
  currentOutfit,
  onOutfitUpdated,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm your StyleSense AI fashion stylist. Ask me to tweak your outfit, adjust the formality, switch shoes, or optimize for a specific event!",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetPrompts = [
    'Make it more casual',
    'Make it more formal',
    'Give me a cheaper version',
    'Suggest another color',
    'Make it suitable for a wedding',
    'Give me a streetwear version',
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await chatStylistApi(messageText, currentOutfit, newMessages);
      setMessages([...newMessages, { role: 'assistant', content: res.reply }]);
      if (res.updated_outfit) {
        onOutfitUpdated(res.updated_outfit);
      }
    } catch (err: any) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: 'Sorry, I hit a momentary snag. Please try asking again!',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Stylist Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-slate-950/90 text-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.55)] hover:bg-slate-900 transition-all flex items-center gap-2.5 cursor-pointer border border-cyan-500/40 backdrop-blur-xl group"
          title="Chat with your AI Stylist"
        >
          <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center font-bold text-xs shadow-[0_0_10px_rgba(6,182,212,0.4)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 group-hover:rotate-12 transition-transform" />
          </div>
          <span className="text-xs font-bold tracking-wide text-slate-100 font-mono">AI Stylist // Active</span>
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00F5FF]" />
        </button>
      )}

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-96 h-[520px] bg-[#0D121F]/95 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden backdrop-blur-2xl animate-fadeIn text-slate-100">
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/10 bg-slate-900/70 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
                <Bot className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-slate-100">StyleSense Cyber Stylist</h4>
                  <DemoBadge label="Online" variant="gold" size="sm" />
                </div>
                <span className="text-[10px] text-slate-400 font-mono">Realtime outfit orchestration</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Outfit Context Bar */}
          {currentOutfit && (
            <div className="px-4 py-2 bg-slate-950/60 border-b border-white/10 text-[11px] text-slate-400 flex items-center justify-between">
              <span className="truncate">Styling: <strong className="text-slate-200">{currentOutfit.name}</strong></span>
              <span className="font-bold text-cyan-400 font-mono">₹{currentOutfit.estimated_budget.toLocaleString()}</span>
            </div>
          )}

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_8px_rgba(6,182,212,0.3)]">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-xs shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                      : 'bg-slate-900/80 text-slate-200 border border-white/10 rounded-bl-xs shadow-sm'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 items-center text-xs text-cyan-300 italic">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span>Stylist is calculating recommendations...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Prompts Chips */}
          <div className="px-3 py-2 bg-slate-950/50 border-t border-white/10 overflow-x-auto flex gap-1.5 scrollbar-none">
            {presetPrompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={loading}
                className="px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 hover:border-cyan-400/50 text-[11px] text-slate-300 hover:text-cyan-300 whitespace-nowrap transition-all shrink-0 cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-white/10 bg-slate-900/70 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask stylist to modify look..."
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-950/80 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-40 transition-all cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.3)]"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
