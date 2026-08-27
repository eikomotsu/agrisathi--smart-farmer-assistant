import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, User, Bot, Sparkles, MessageCircle, Info, Trash2, FileDown, MicOff, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { getExpertAdvice } from '../services/geminiService';
import { startSpeechRecognition, speakText, stopAllSpeech, isSpeechRecognitionSupported } from '../services/speechService';
import { Language, ChatMessage } from '../types';
import { translations } from '../services/i18n';
import ReactMarkdown from 'react-markdown';

interface ExpertChatProps {
  lang?: Language;
  onShowToast?: (msg: string) => void;
}

export const ExpertChat: React.FC<ExpertChatProps> = ({ lang = 'en', onShowToast }) => {
  const t = translations[lang] || translations.en;

  const initialBotMessage: ChatMessage = {
    id: '1',
    text:
      lang === 'hi'
        ? '👋 **नमस्ते किसान भाई!** मैं आपका कृषि साथी एआई सहायक हूँ। आज मैं आपकी खेती में क्या सहायता कर सकता हूँ?'
        : lang === 'te'
        ? '👋 **నమస్కారం రైతు సోదరులారా!** నేను మీ అగ్రిసాథి ఏఐ సహాయకుడిని. ఈ రోజు మీ పంటల గురించి ఎలా సహాయపడగలను?'
        : lang === 'mr'
        ? '👋 **नमस्कार शेतकरी मित्र!** मी आपला कृषी साथी एआई सहाय्यक आहे. आज मी आपल्या शेतीसाठी काय मदत करू शकतो?'
        : '👋 **Namaste!** I am your AgriSathi AI Agronomy Expert. How can I assist you with your crops, fertilizers, pest control, or mandi prices today?',
    sender: 'bot',
    timestamp: new Date(),
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialBotMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [activeSpeechStop, setActiveSpeechStop] = useState<{ stop: () => void } | null>(null);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      stopAllSpeech();
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  const quickPrompts = [
    lang === 'hi' ? 'गेहूं में यूरिया की सही मात्रा?' : 'Best fertilizer dosage for Wheat?',
    lang === 'hi' ? 'कपास में सफेद मक्खी की रोकथाम?' : 'How to control Whitefly in Cotton?',
    lang === 'hi' ? 'पीएम-किसान 16वीं किस्त का विवरण?' : 'PM-KISAN scheme eligibility checklist?',
    lang === 'hi' ? 'आज का सोयाबीन मंडी भाव?' : 'Current Soyabean Mandi trends?',
  ];

  const handleSend = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: textToSend,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map(m => `${m.sender === 'user' ? 'Farmer' : 'Expert'}: ${m.text}`);
      const response = await getExpertAdvice(textToSend, history, lang);

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleToggleVoice = () => {
    if (isVoiceActive) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsVoiceActive(false);
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      // Simulate voice capture if browser doesn't support Web Speech API
      setIsVoiceActive(true);
      setTimeout(() => {
        setIsVoiceActive(false);
        const sampleQuery = lang === 'hi' ? 'गेहूं में पहली सिंचाई कब करें?' : 'When to do first irrigation in Wheat?';
        setInput(sampleQuery);
        handleSend(sampleQuery);
      }, 3500);
      return;
    }

    setIsVoiceActive(true);
    const recognizer = startSpeechRecognition(
      lang,
      (transcript) => {
        setIsVoiceActive(false);
        if (transcript) {
          setInput(transcript);
          handleSend(transcript);
        }
      },
      (err) => {
        setIsVoiceActive(false);
        if (onShowToast) onShowToast(err);
      },
      () => {
        setIsVoiceActive(false);
      }
    );

    recognitionRef.current = recognizer;
  };

  const handleReadAloud = (msg: ChatMessage) => {
    if (speakingMessageId === msg.id) {
      stopAllSpeech();
      setSpeakingMessageId(null);
      return;
    }

    stopAllSpeech();
    setSpeakingMessageId(msg.id);
    const speechController = speakText(
      msg.text,
      lang,
      () => setSpeakingMessageId(msg.id),
      () => setSpeakingMessageId(null)
    );
    setActiveSpeechStop(speechController);
  };

  const handleClearHistory = () => {
    stopAllSpeech();
    setMessages([initialBotMessage]);
    if (onShowToast) onShowToast('Chat conversation cleared.');
  };

  const handleExportChat = () => {
    const transcriptText = messages
      .map(m => `[${m.timestamp.toLocaleTimeString()}] ${m.sender.toUpperCase()}: ${m.text}`)
      .join('\n\n');

    const blob = new Blob([transcriptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `agrisathi-chat-transcript-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    if (onShowToast) onShowToast('Chat transcript exported.');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-13rem)] max-h-[820px] glass-pro rounded-[48px] overflow-hidden mx-2 relative border border-white/60 shadow-2xl">
      {/* Liquid Voice Overlay */}
      {isVoiceActive && (
        <div className="absolute inset-0 z-50 glass-midnight flex flex-col items-center justify-center animate-fade-in-up">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 bg-agri-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="flex items-center gap-2 h-20">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div
                  key={i}
                  className="w-2 bg-amber-400 rounded-full animate-wave"
                  style={{
                    height: `${25 + Math.random() * 60}%`,
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="text-white text-2xl font-black mt-8 tracking-tight animate-pulse text-center px-4">
            {t.expert.sathiListening}
          </p>
          <p className="text-agri-300 text-xs mt-2 uppercase tracking-widest">
            Listening in {lang.toUpperCase()}
          </p>
          <button
            onClick={handleToggleVoice}
            className="mt-10 w-20 h-20 bg-rose-500 hover:bg-rose-600 text-white rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-all border-4 border-white/30"
          >
            <MicOff size={32} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-agri-950 p-6 sm:p-7 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 bg-amber-400 text-agri-950 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/20">
              👨‍🌾
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-agri-400 border-2 border-agri-950 rounded-full animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight leading-none">{t.expert.title}</h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-agri-400">{t.expert.role}</span>
              <span className="w-1 h-1 bg-slate-600 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">{t.expert.status}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleExportChat}
            className="p-3 hover:bg-white/10 rounded-2xl transition-colors text-slate-400 hover:text-white"
            title={t.expert.exportChat}
          >
            <FileDown size={19} />
          </button>
          <button
            onClick={handleClearHistory}
            className="p-3 hover:bg-white/10 rounded-2xl transition-colors text-slate-400 hover:text-rose-400"
            title={t.expert.clearChat}
          >
            <Trash2 size={19} />
          </button>
        </div>
      </div>

      {/* Quick Prompts Strip */}
      <div className="bg-white/80 px-6 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap pl-1">
          💡 Suggestions:
        </span>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-agri-100 hover:text-agri-800 text-slate-700 whitespace-nowrap transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 no-scrollbar bg-slate-50/40">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex items-start gap-3.5 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                message.sender === 'user'
                  ? 'bg-agri-950 text-white'
                  : 'bg-white text-agri-700 border border-slate-100'
              }`}
            >
              {message.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>

            <div className={`flex flex-col max-w-[85%] sm:max-w-lg ${message.sender === 'user' ? 'items-end' : ''}`}>
              <div
                className={`p-6 rounded-[30px] shadow-sm text-sm leading-relaxed ${
                  message.sender === 'user'
                    ? 'bg-agri-950 text-white rounded-tr-none font-bold'
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 font-medium'
                }`}
              >
                {message.sender === 'bot' ? (
                  <div className="prose prose-slate prose-sm max-w-none prose-headings:font-black prose-p:my-1.5 prose-ul:my-1.5">
                    <ReactMarkdown>{message.text}</ReactMarkdown>
                  </div>
                ) : (
                  message.text
                )}
              </div>

              <div className="flex items-center gap-2 mt-2 px-1">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {message.sender === 'bot' && (
                  <button
                    onClick={() => handleReadAloud(message)}
                    className="text-slate-400 hover:text-agri-600 transition-colors p-1"
                    title={speakingMessageId === message.id ? 'Stop Speech' : 'Listen Voice'}
                  >
                    {speakingMessageId === message.id ? (
                      <VolumeX size={14} className="text-amber-500 animate-pulse" />
                    ) : (
                      <Volume2 size={14} />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-3.5 animate-fade-in-up">
            <div className="w-11 h-11 bg-white border border-slate-100 text-agri-700 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles size={20} className="animate-pulse text-amber-500" />
            </div>
            <div className="bg-white border border-slate-100 p-5 rounded-[28px] rounded-tl-none shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-duration:0.8s]" />
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white/70 backdrop-blur-xl border-t border-white/60 shrink-0">
        <div className="relative flex items-center gap-3 bg-white p-2 rounded-[28px] border border-slate-200/80 shadow-xl shadow-agri-900/5">
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder={t.expert.placeholder}
              className="w-full pl-4 pr-12 py-4 bg-transparent text-sm font-bold focus:ring-0 outline-none text-slate-800 placeholder:text-slate-400"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                input.trim() ? 'bg-agri-950 text-white shadow-md active:scale-90' : 'bg-slate-100 text-slate-400'
              }`}
            >
              <Send size={18} strokeWidth={2.5} />
            </button>
          </div>

          <button
            onClick={handleToggleVoice}
            className="p-4 bg-amber-400 text-agri-950 hover:bg-amber-300 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-amber-200/40 flex items-center justify-center shrink-0"
            title={t.expert.startVoice}
          >
            <Mic size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};