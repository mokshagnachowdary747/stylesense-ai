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
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-[#1A1918] text-white shadow-xl hover:shadow-2xl hover:bg-neutral-800 transition-all flex items-center gap-2.5 cursor-pointer border border-[#C5A880]/30 group"
          title="Chat with your AI Stylist"
        >
          <div className="w-6 h-6 rounded-full bg-[#C5A880] text-black flex items-center justify-center font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-xs font-semibold tracking-wide">AI Stylist Chat</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      )}

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-96 h-[520px] bg-white rounded-3xl border border-[#EBE7E0] shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="px-5 py-4 border-b border-neutral-200 bg-[#FAF8F5] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#1A1918] text-[#C5A880] flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-neutral-900">StyleSense Assistant</h4>
                  <DemoBadge label="AI Stylist" variant="gold" size="sm" />
                </div>
                <span className="text-[10px] text-neutral-500">Live outfit refinement</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-neutral-200 text-neutral-400 hover:text-neutral-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Outfit Context Bar */}
          {currentOutfit && (
            <div className="px-4 py-2 bg-neutral-100/70 border-b border-neutral-200 text-[11px] text-neutral-600 flex items-center justify-between">
              <span className="truncate">Styling: <strong>{currentOutfit.name}</strong></span>
              <span className="font-semibold text-neutral-800">₹{currentOutfit.estimated_budget.toLocaleString()}</span>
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
                  <div className="w-6 h-6 rounded-full bg-[#FAF8F5] border border-neutral-300 text-[#C5A880] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1A1918] text-white rounded-br-xs'
                      : 'bg-[#FAF8F5] text-neutral-800 border border-[#EBE7E0] rounded-bl-xs'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 items-center text-xs text-neutral-400 italic">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C5A880]" />
                <span>Stylist is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Prompts Chips */}
          <div className="px-3 py-1.5 bg-[#FAF8F5] border-t border-neutral-200 overflow-x-auto flex gap-1.5 scrollbar-none">
            {presetPrompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={loading}
                className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 hover:border-[#C5A880] text-[11px] text-neutral-700 whitespace-nowrap transition-colors shrink-0 cursor-pointer disabled:opacity-50"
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
            className="p-3 border-t border-neutral-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask stylist to modify look..."
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-hidden focus:border-[#C5A880]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 rounded-xl bg-[#1A1918] hover:bg-neutral-800 text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
