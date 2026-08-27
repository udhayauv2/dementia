import React, { useState, useEffect, useRef } from 'react';
import { PatientProfile, CaretakerInteractionResponse } from '../types';
import { api } from '../services/api';
import { 
  Sparkles, Send, Mic, MicOff, Volume2, VolumeX, 
  X, ArrowRight, Brain, Bot, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface AICaretakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: PatientProfile;
  onLaunchGame: (gameId: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'aria' | 'patient';
  text: string;
  timestamp: string;
  recommendation?: CaretakerInteractionResponse;
}

export const AICaretakerModal: React.FC<AICaretakerModalProps> = ({
  isOpen,
  onClose,
  patient,
  onLaunchGame,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceAutoPlay, setVoiceAutoPlay] = useState<boolean>(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const patientFirstName = patient?.fullName ? patient.fullName.split(' ')[0] : 'Arthur';
      const initialGreeting: ChatMessage = {
        id: 'msg_0',
        sender: 'aria',
        text: `Good day, ${patientFirstName}! It's so lovely to be with you. You've maintained a wonderful 7-day routine. How are you feeling this fine morning?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendation: {
          message: `Good day, ${patientFirstName}!`,
          observation: 'Patient has unbroken 7-day engagement streak with stable composite cognitive score.',
          recommendedAction: 'Engage in light morning conversation and start memory training.',
          recommendedGame: 'memory_training',
          difficulty: patient?.currentDifficulty?.memory_training || 3,
          priority: 'low',
        },
      };
      setMessages([initialGreeting]);
      if (voiceAutoPlay) {
        speakText(initialGreeting.text);
      }
    }
  }, [isOpen, patient]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Web Speech API - Text to Speech
  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const friendlyVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Samantha') || v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Karen')));
    if (friendlyVoice) utterance.voice = friendlyVoice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Web Speech API - Speech to Text
  const toggleListening = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported by this browser. Please type your message below.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputVal(transcript);
        setIsListening(false);
        handleSendMessage(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputVal;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'patient',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    try {
      const response = await api.interactWithCaretaker({
        patientId: patient.id,
        userMessage: textToSend,
        context: 'patient_chat',
      });

      const ariaMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        sender: 'aria',
        text: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendation: response,
      };

      setMessages(prev => [...prev, ariaMsg]);
      if (voiceAutoPlay) {
        speakText(response.message);
      }
    } catch (err) {
      console.error('Caretaker response error:', err);
      const fallbackMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        sender: 'aria',
        text: `You're doing great today, Arthur! Take a moment to enjoy a sip of water, and we can do a gentle memory exercise whenever you feel ready.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="bg-white w-full max-w-2xl h-[85vh] rounded-xs shadow-2xl flex flex-col overflow-hidden border-2 border-slate-900"
      >
        {/* Top Header */}
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b-2 border-slate-900">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-xs bg-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-xs uppercase tracking-wider font-mono">Aria AI Caretaker Companion</span>
                <span className="hd-badge hd-badge-emerald">Live</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => {
                const nextState = !voiceAutoPlay;
                setVoiceAutoPlay(nextState);
                if (!nextState && window.speechSynthesis) window.speechSynthesis.cancel();
              }}
              title={voiceAutoPlay ? 'Voice Auto-Play Enabled' : 'Voice Auto-Play Muted'}
              className="p-1 text-slate-300 hover:text-white rounded-xs border border-slate-700"
            >
              {voiceAutoPlay ? <Volume2 className="w-3.5 h-3.5 text-teal-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
            </button>

            <button
              onClick={() => {
                if (window.speechSynthesis) window.speechSynthesis.cancel();
                onClose();
              }}
              className="p-1 text-slate-300 hover:text-white rounded-xs border border-slate-700 font-mono text-xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
          {messages.map((msg) => {
            const isAria = msg.sender === 'aria';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isAria ? 'items-start' : 'items-end'}`}
              >
                <div className="flex items-start space-x-2 max-w-[85%]">
                  {isAria && (
                    <div className="w-6 h-6 rounded-xs bg-slate-900 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`rounded-xs p-3 text-xs leading-relaxed border ${
                      isAria
                        ? 'bg-white text-slate-900 border-slate-200'
                        : 'bg-slate-900 text-white border-slate-900'
                    }`}
                  >
                    <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
                    
                    {isAria && (
                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100 font-mono text-[10px]">
                        <span className="text-slate-400">{msg.timestamp}</span>
                        <button
                          onClick={() => speakText(msg.text)}
                          className="text-blue-600 hover:text-blue-800 font-bold uppercase flex items-center space-x-1 cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Speak</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Recommended Drill */}
                {isAria && msg.recommendation && msg.recommendation.recommendedGame && (
                  <div className="mt-1.5 ml-8 max-w-[85%] bg-blue-50/70 border border-blue-200 rounded-xs p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <Brain className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <div>
                        <span className="text-[9px] font-mono font-bold uppercase text-blue-800 block">Recommended Drill</span>
                        <span className="text-xs font-bold text-slate-800 capitalize">
                          {(msg.recommendation.recommendedGame || '').replace(/_/g, ' ')} (LVL {msg.recommendation.difficulty || 3})
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (window.speechSynthesis) window.speechSynthesis.cancel();
                        onClose();
                        onLaunchGame(msg.recommendation!.recommendedGame);
                      }}
                      className="flex items-center space-x-1 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xs text-[10px] font-bold uppercase cursor-pointer"
                    >
                      <span>Start</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center space-x-1.5 text-slate-500 font-mono text-[11px] pl-8">
              <RefreshCw className="w-3 h-3 animate-spin text-blue-600" />
              <span>Aria is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-3 py-1.5 bg-slate-100 border-t border-slate-200 overflow-x-auto flex space-x-1.5 text-[10px] font-mono">
          {[
            'How am I doing today?',
            'Remind me of my schedule',
            'Tell me about Clara & Cornwall',
            'Recommend a fun brain game',
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-2 py-1 bg-white hover:bg-slate-200 border border-slate-300 rounded-xs text-slate-700 whitespace-nowrap cursor-pointer uppercase"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-2.5 bg-white border-t border-slate-200 flex items-center space-x-2">
          <button
            onClick={toggleListening}
            title={isListening ? 'Stop Listening' : 'Speak to Aria'}
            className={`p-2 rounded-xs border transition-all cursor-pointer ${
              isListening
                ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={isListening ? 'Listening...' : 'Type a query or message for Aria...'}
            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xs text-xs focus:ring-1 focus:ring-blue-500 focus:bg-white focus:outline-none"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputVal.trim() || isLoading}
            className="p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xs transition-all cursor-pointer shadow-2xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
