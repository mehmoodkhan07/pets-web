/**
 * SellerChatModal Component
 * In-app messaging interface between buyer and breeder for specific bird inquiries
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp, ListingItem } from '../context/AppContext.tsx';
import {
  X,
  Send,
  ShieldCheck,
  MapPin,
  MessageCircle,
  Check,
  CheckCheck,
  Sparkles,
  Store,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller';
  text: string;
  timestamp: string;
}

interface SellerChatModalProps {
  listing: ListingItem;
  isOpen: boolean;
  onClose: () => void;
}

export const SellerChatModal: React.FC<SellerChatModalProps> = ({
  listing,
  isOpen,
  onClose,
}) => {
  const { language, currentUser } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const storageKey = `aseelbazaar_chat_${listing.id}`;

  // Quick suggestion chips for fast 1-tap inquiries
  const quickInquiries = [
    {
      en: 'Salam! Is this bird still available?',
      ur: 'اسلام علیکم! کیا یہ پرندہ ابھی دستیاب ہے؟',
    },
    {
      en: 'Is the price negotiable (kami beshi)?',
      ur: 'کیا قیمت میں کچھ کمی بیشی ہو سکتی ہے؟',
    },
    {
      en: 'Can you arrange delivery to my city?',
      ur: 'کیا میرے شہر میں کارگو / ڈیلیوری ممکن ہے؟',
    },
    {
      en: 'Can you share latest video and vaccine proof?',
      ur: 'کیا تازہ ترین ویڈیو اور ویکسین کی تصدیق مل سکتی ہے؟',
    },
  ];

  // Load chat history from localStorage
  useEffect(() => {
    if (!isOpen) return;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        // Initial seller welcome message
        const welcome: ChatMessage = {
          id: 'welcome-1',
          sender: 'seller',
          text:
            language === 'ur'
              ? `السلام علیکم! میں ${listing.sellerName || 'بریڈر'} ہوں۔ "${listing.titleUr || listing.title}" کے بارے میں کیا پوچھنا چاہتے ہیں؟`
              : `Hello! I am ${listing.sellerName || 'the breeder'}. How can I help you regarding "${listing.title}"?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages([welcome]);
      }
    } catch (e) {
      console.error('Failed to load chat history:', e);
    }
  }, [isOpen, listing.id, language]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Save to localStorage
  const saveMessages = (updated: ChatMessage[]) => {
    setMessages(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text) return;

    const buyerMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'buyer',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const next = [...messages, buyerMsg];
    saveMessages(next);
    setInputMessage('');

    // Trigger simulated realistic seller response
    setIsTyping(true);
    setTimeout(() => {
      let replyText = '';
      const lower = text.toLowerCase();

      if (lower.includes('available') || lower.includes('دستیاب') || lower.includes('hai')) {
        replyText =
          language === 'ur'
            ? 'جی بالکل، یہ پرندہ مکمل طور پر ایکٹیو اور دستیاب ہے۔ آپ فارم وزٹ کر کے بھی دیکھ سکتے ہیں۔'
            : 'Yes, this bird is 100% active, healthy, and currently available at our aviary!';
      } else if (lower.includes('price') || lower.includes('قیمت') || lower.includes('kami') || lower.includes('negotiable')) {
        replyText =
          language === 'ur'
            ? 'قیمت مناسب رکھی گئی ہے، لیکن سنجیدہ شوقین حضرات کے لیے موقع پر کچھ رعایت ہو سکتی ہے۔'
            : 'The price is fair for this pure bloodline, but small negotiation is possible for genuine bird lovers.';
      } else if (lower.includes('delivery') || lower.includes('ڈیلیوری') || lower.includes('cargo') || lower.includes('شہر')) {
        replyText =
          language === 'ur'
            ? `جی ہاں! ہم محفوظ بس کارگو کے ذریعے تمام بڑے شہروں میں ڈیلیوری کر سکتے ہیں۔`
            : `Yes! Safe pet cargo delivery can be arranged to your city with proper air-conditioned transit.`;
      } else {
        replyText =
          language === 'ur'
            ? 'آپ کا پیغام مل گیا ہے۔ آپ مجھے واٹس ایپ پر بھی میسج کر سکتے ہیں تاکہ میں تازہ ترین ویڈیو شیئر کر سکوں۔'
            : 'Thank you for your inquiry! You can also connect on WhatsApp for live video calls and health certificates.';
      }

      const sellerReply: ChatMessage = {
        id: `reply-${Date.now()}`,
        sender: 'seller',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      saveMessages([...next, sellerReply]);
      setIsTyping(false);
    }, 1200);
  };

  if (!isOpen) return null;

  const displayTitle = language === 'ur' && listing.titleUr ? listing.titleUr : listing.title;
  const primaryImage = listing.images?.[0] || '/src/assets/images/hero_aseel_rooster_1791697544720.jpg';

  const handleWhatsAppRedirect = () => {
    const phone = listing.sellerPhone || '923000000000';
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello! I was chatting with you on AseelBazaar regarding "${listing.title}" (Price: Rs ${listing.priceMinorUnits}). Could you share more details?`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-lg w-full h-[88vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden relative">
        
        {/* Chat Top Header */}
        <div className="bg-white px-5 py-3.5 border-b border-stone-200 flex items-center justify-between shrink-0 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#1b4332] text-amber-300 font-bold flex items-center justify-center text-sm">
                {listing.sellerName?.charAt(0) || 'B'}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-stone-900 text-sm">
                  {listing.sellerName || 'Verified Breeder'}
                </h3>
                {listing.sellerVerified && (
                  <span title="Verified Breeder">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  </span>
                )}
              </div>
              <div className="text-[11px] text-emerald-800 flex items-center gap-1">
                <span>{language === 'ur' ? 'آن لائن · چند منٹوں میں جواب' : 'Online · Quick replies'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleWhatsAppRedirect}
              className="p-2 text-[#25D366] hover:bg-emerald-50 rounded-full transition-colors"
              title="Switch to WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-[#25D366]" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pinned Mini Bird Context Card */}
        <div className="bg-stone-50/90 px-4 py-2.5 border-b border-stone-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={primaryImage}
              alt={displayTitle}
              className="w-10 h-10 rounded-lg object-cover bg-stone-200 shrink-0"
            />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-stone-900 truncate">
                {displayTitle}
              </h4>
              <div className="text-[11px] text-stone-500 flex items-center gap-1.5">
                <span className="font-mono font-bold text-emerald-900">
                  Rs {listing.priceMinorUnits.toLocaleString()}
                </span>
                <span>·</span>
                <span>{listing.city}</span>
              </div>
            </div>
          </div>

          <span className="text-[10px] bg-white border border-stone-200 px-2 py-0.5 rounded-md font-medium text-stone-600 shrink-0">
            {listing.breed}
          </span>
        </div>

        {/* Conversation Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'buyer' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                  msg.sender === 'buyer'
                    ? 'bg-[#1b4332] text-white rounded-br-xs'
                    : 'bg-white border border-stone-200/90 text-stone-900 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>

              <div className="flex items-center gap-1 mt-0.5 px-1 text-[10px] text-stone-400 font-mono">
                <span>{msg.timestamp}</span>
                {msg.sender === 'buyer' && (
                  <CheckCheck className="w-3 h-3 text-emerald-700" />
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3.5 py-2 rounded-2xl w-fit text-xs text-stone-500 shadow-2xs animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-bounce delay-100" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-bounce delay-200" />
              <span className="text-[11px] ml-1">
                {language === 'ur' ? 'سیلر لکھ رہا ہے...' : 'Breeder is typing...'}
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips (1-tap inquiry buttons) */}
        <div className="px-4 py-2 border-t border-stone-200/80 bg-white/70 overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
          {quickInquiries.map((chip, idx) => {
            const label = language === 'ur' ? chip.ur : chip.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(label)}
                className="text-[11px] font-medium text-stone-700 bg-stone-100 hover:bg-emerald-100 hover:text-emerald-900 border border-stone-200/90 rounded-full px-3 py-1 whitespace-nowrap transition-colors shrink-0 active:scale-95"
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Message Input Bar */}
        <div className="p-3 bg-white border-t border-stone-200 shrink-0">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              placeholder={
                language === 'ur'
                  ? 'پیغام لکھیں (مثلاً قیمت یا ویڈیو کے بارے میں)...'
                  : 'Type a message to the breeder...'
              }
              className="flex-1 text-xs py-2.5 px-3.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 text-stone-900 placeholder:text-stone-400"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="w-10 h-10 rounded-xl bg-[#1b4332] text-white flex items-center justify-center hover:bg-[#2d6a4f] disabled:opacity-40 transition-all shrink-0 active:scale-95 shadow-sm"
              title="Send message"
            >
              <Send className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
