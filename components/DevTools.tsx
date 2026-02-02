import React, { useState } from 'react';
import { Braces, Binary, Fingerprint, Regex, Bot, Sparkles, Copy, Check, ChevronRight } from 'lucide-react';
import { Tab } from '../types';
import { askGeminiHelper } from '../services/geminiService';

const DevTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.JSON);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAction = async () => {
    setError('');
    setOutput('');
    
    if (!input && activeTab !== Tab.UUID) {
        setError("Input required");
        return;
    }

    try {
      switch (activeTab) {
        case Tab.JSON:
          const parsed = JSON.parse(input);
          setOutput(JSON.stringify(parsed, null, 2));
          break;
        case Tab.BASE64:
          try {
            if (input === btoa(atob(input))) {
               setOutput(atob(input));
            } else {
               setOutput(btoa(input));
            }
          } catch {
             setOutput(btoa(input));
          }
          break;
        case Tab.UUID:
          setOutput(crypto.randomUUID());
          break;
        case Tab.REGEX:
           const parts = input.split('||');
           if (parts.length === 2) {
             try {
                const re = new RegExp(parts[0]);
                setOutput(re.test(parts[1]) ? "Match Found: True" : "No Match: False");
             } catch(e) {
                setError("Invalid Regex");
             }
           } else {
             setOutput("Format: regex||string");
           }
           break;
        case Tab.AI:
          setIsLoading(true);
          const answer = await askGeminiHelper(input);
          setOutput(answer);
          setIsLoading(false);
          break;
      }
    } catch (e: any) {
      setError(e.message || 'Invalid input');
    }
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: Tab.JSON, label: 'JSON' },
    { id: Tab.BASE64, label: 'B64' },
    { id: Tab.UUID, label: 'UUID' },
    { id: Tab.REGEX, label: 'Re' },
    { id: Tab.AI, label: 'AI' },
  ];

  return (
    <div className="ios-glass rounded-[32px] overflow-hidden flex flex-col h-[500px] hover:shadow-2xl hover:shadow-black/50 transition-shadow duration-500">
      {/* Header */}
      <div className="p-5 pb-2">
        <h3 className="text-xl font-semibold text-white mb-4 pl-1">Dev Tools</h3>
        
        {/* iOS Segmented Control */}
        <div className="flex p-1 bg-surfaceHighlight rounded-xl overflow-hidden">
            {tabs.map((t) => (
            <button
                key={t.id}
                onClick={() => {
                    setActiveTab(t.id);
                    setInput('');
                    setOutput('');
                    setError('');
                }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 ease-out
                ${activeTab === t.id 
                  ? 'bg-[#636366] text-white shadow-md scale-100' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'}
                `}
            >
                {t.label}
            </button>
            ))}
        </div>
      </div>

      <div className="p-5 pt-2 flex-1 flex flex-col space-y-4">
        {/* Input Area */}
        {activeTab !== Tab.UUID && (
            <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
                activeTab === Tab.JSON ? 'Paste JSON...' :
                activeTab === Tab.BASE64 ? 'Text to encode/decode...' :
                activeTab === Tab.REGEX ? 'regex||string...' :
                activeTab === Tab.AI ? 'Ask coding question...' : ''
            }
            className="w-full h-32 ios-input rounded-xl p-3 text-sm font-mono text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none transition-all duration-300 focus:bg-white/10"
            />
        )}

        <button
            onClick={handleAction}
            disabled={isLoading}
            className="w-full py-3 bg-primary hover:bg-blue-500 active:bg-blue-600 active:scale-[0.98] text-white rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:scale-100 flex items-center justify-center space-x-2 shadow-lg shadow-blue-900/20"
        >
            {isLoading ? (
                <span className="animate-pulse">Processing...</span>
            ) : (
                <>
                  <Sparkles size={16} className="animate-pulse-slow" />
                  <span>
                      {activeTab === Tab.UUID ? 'Generate New UUID' : 'Run'}
                  </span>
                </>
            )}
        </button>

        {/* Output Area */}
        <div className="relative flex-1 bg-surfaceHighlight/50 rounded-xl border border-white/5 p-4 overflow-hidden flex flex-col transition-colors duration-300 hover:bg-surfaceHighlight/70">
            {error ? (
                <div className="text-red-400 text-sm font-medium animate-fade-in">{error}</div>
            ) : (
                <div className="flex-1 overflow-auto custom-scrollbar">
                    <pre className="text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap break-all leading-relaxed animate-fade-in">
                        {output || (activeTab === Tab.UUID ? 'Ready to generate' : 'Result...')}
                    </pre>
                </div>
            )}
            
            {output && (
                <button 
                    onClick={copyToClipboard}
                    className="absolute top-3 right-3 p-2 bg-surface rounded-lg text-slate-400 hover:text-white hover:scale-110 active:scale-95 transition-all duration-200 border border-white/5 shadow-sm"
                >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default DevTools;