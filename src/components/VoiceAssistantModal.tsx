/**
 * AI Voice Search Assistant Modal
 * Listens in Urdu & English, communicates with Gemini 3.8 Flash, and executes structured marketplace filters
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext.tsx';
import {
  Mic,
  MicOff,
  Sparkles,
  X,
  Send,
  Volume2,
  CheckCircle2,
  Search,
  Filter,
} from 'lucide-react';

export const VoiceAssistantModal: React.FC = () => {
  const {
    t,
    language,
    voiceModalOpen,
    setVoiceModalOpen,
    applyVoiceIntent,
    speakText,
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [recognizedIntent, setRecognizedIntent] = useState<any | null>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (!voiceModalOpen) {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      setIsListening(false);
      setTranscript('');
      setRecognizedIntent(null);
      setErrorMsg('');
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = language === 'ur' ? 'ur-PK' : 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
          setErrorMsg('');
        };

        recognition.onresult = (event: any) => {
          let currentText = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentText += event.results[i][0].transcript;
          }
          setTranscript(currentText);
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition error:', event.error);
          setIsListening(false);
          if (event.error === 'not-allowed') {
            setErrorMsg(
              language === 'ur'
                ? 'مائیکروفون کی اجازت نہیں ملی۔ نیچے لکھ کر تلاش کریں۔'
                : 'Microphone permission denied. Please type your query below.'
            );
          }
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      } catch (e) {
        console.warn('SpeechRecognition initialization failed:', e);
      }
    }
  }, [voiceModalOpen, language]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setErrorMsg(
        language === 'ur'
          ? 'اس براؤزر میں وائس سپورٹ محدود ہے۔ براہِ کرم لکھ کر تلاش کریں۔'
          : 'Speech recognition is not supported in this browser. Please type below.'
      );
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      if (transcript) {
        processQuery(transcript);
      }
    } else {
      setTranscript('');
      setRecognizedIntent(null);
      try {
        recognitionRef.current.lang = language === 'ur' ? 'ur-PK' : 'en-US';
        recognitionRef.current.start();
      } catch (e) {
        console.error('Failed to start speech recognition:', e);
      }
    }
  };

  // Process text or transcript with Gemini 3.8 Flash
  const processQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsProcessing(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/ai/voice-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, language }),
      });

      if (!res.ok) throw new Error('AI search failed');
      const data = await res.json();
      setRecognizedIntent(data.intent);

      // Speak feedback aloud
      const feedback =
        language === 'ur'
          ? data.intent.friendlyExplanationUr
          : data.intent.friendlyExplanationEn;
      if (feedback) {
        speakText(feedback);
      }
    } catch (err: any) {
      setErrorMsg(
        language === 'ur'
          ? 'آواز کی پروسیسنگ میں دشواری۔ عام الفاظ میں دوبارہ کہیں۔'
          : 'Could not process query with AI. Please try again.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApply = () => {
    if (recognizedIntent) {
      applyVoiceIntent(recognizedIntent);
      setVoiceModalOpen(false);
    }
  };

  if (!voiceModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 text-base">
                {t.voiceAssistantTitle}
              </h3>
              <p className="text-[11px] text-stone-500">
                Powered by Gemini 3.8 Flash · English, اردو, Roman Urdu
              </p>
            </div>
          </div>
          <button
            onClick={() => setVoiceModalOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-stone-200 flex items-center justify-center text-stone-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big Interactive Microphone Hub */}
        <div className="py-8 flex flex-col items-center justify-center text-center">
          <button
            onClick={toggleListening}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-lg active:scale-95 ${
              isListening
                ? 'bg-red-600 text-white ring-8 ring-red-200 animate-pulse'
                : 'bg-[#1b4332] text-amber-400 hover:bg-[#2d6a4f] ring-4 ring-emerald-100'
            }`}
          >
            {isListening ? (
              <MicOff className="w-10 h-10" />
            ) : (
              <Mic className="w-10 h-10" />
            )}

            {/* Pulsing soundwave rings when listening */}
            {isListening && (
              <span className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-60" />
            )}
          </button>

          <p className="mt-4 text-xs font-semibold text-stone-800">
            {isListening
              ? t.voiceListening
              : isProcessing
              ? t.voiceProcessing
              : t.speakNow}
          </p>

          <p className="text-[11px] text-stone-500 max-w-xs mt-1">
            {language === 'ur'
              ? 'مثال: "میانوالی اصیل مرغا 15 ہزار تک" یا "لاہور میں لکا کبوتر"'
              : 'Example: "Pure Aseel rooster under 20k in Mianwali" or "White fantail pigeon pair"'}
          </p>
        </div>

        {/* Live Transcript Display */}
        {(transcript || isProcessing) && (
          <div className="mb-4 p-3.5 rounded-2xl bg-white border border-stone-200 shadow-xs">
            <div className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1">
              {language === 'ur' ? 'آپ کی بات' : 'Spoken Input'}
            </div>
            <p className="text-sm font-medium text-stone-900 italic">
              "{transcript || '...'}"
            </p>
            {isListening && (
              <button
                onClick={() => {
                  recognitionRef.current?.stop();
                  setIsListening(false);
                  processQuery(transcript);
                }}
                className="mt-2 text-xs font-bold text-emerald-800 underline block"
              >
                {language === 'ur' ? 'اب تلاش کریں' : 'Done Speaking — Search'}
              </button>
            )}
          </div>
        )}

        {/* Error message if any */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
            {errorMsg}
          </div>
        )}

        {/* Structured Intent Results Display */}
        {recognizedIntent && (
          <div className="mb-5 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-left rtl:text-right">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span className="text-xs font-bold text-emerald-900">
                {language === 'ur' ? 'سمجھا گیا مقصد' : 'Search Intent Extracted'}
              </span>
            </div>

            <p className="text-xs text-emerald-950 font-medium mb-3">
              {language === 'ur'
                ? recognizedIntent.friendlyExplanationUr
                : recognizedIntent.friendlyExplanationEn}
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              {recognizedIntent.categoryKey && (
                <span className="px-2.5 py-1 rounded-md bg-white border border-emerald-300 text-emerald-900 font-medium">
                  {language === 'ur' ? 'قسم' : 'Species'}: {recognizedIntent.categoryKey}
                </span>
              )}
              {recognizedIntent.city && (
                <span className="px-2.5 py-1 rounded-md bg-white border border-emerald-300 text-emerald-900 font-medium">
                  {language === 'ur' ? 'شہر' : 'City'}: {recognizedIntent.city}
                </span>
              )}
              {recognizedIntent.maxPrice && (
                <span className="px-2.5 py-1 rounded-md bg-white border border-emerald-300 text-emerald-900 font-medium">
                  {language === 'ur' ? 'زیادہ سے زیادہ' : 'Max Price'}: Rs {recognizedIntent.maxPrice.toLocaleString()}
                </span>
              )}
              {recognizedIntent.sex && (
                <span className="px-2.5 py-1 rounded-md bg-white border border-emerald-300 text-emerald-900 font-medium">
                  {language === 'ur' ? 'جنس' : 'Sex'}: {recognizedIntent.sex}
                </span>
              )}
            </div>

            <button
              onClick={handleApply}
              className="mt-4 w-full py-2.5 bg-[#1b4332] text-white rounded-xl text-xs font-bold hover:bg-[#2d6a4f] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Search className="w-4 h-4" />
              <span>{language === 'ur' ? 'یہ اشتہارات دکھائیں' : 'Apply Filters & View Results'}</span>
            </button>
          </div>
        )}

        {/* Typed Input Fallback */}
        <div className="pt-3 border-t border-stone-200">
          <form
            onSubmit={e => {
              e.preventDefault();
              if (typedInput.trim()) {
                processQuery(typedInput);
                setTypedInput('');
              }
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={typedInput}
              onChange={e => setTypedInput(e.target.value)}
              placeholder={t.typeQuery}
              className="flex-1 bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
            <button
              type="submit"
              disabled={!typedInput.trim() || isProcessing}
              className="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-900 disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
