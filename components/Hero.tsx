import React, { useState, useEffect, useRef } from 'react';
import { Search, Command, ArrowUpLeft, Clock } from 'lucide-react';
import { QUOTES } from '../constants';
import { generateTechQuote } from '../services/geminiService';

interface HeroProps {
  userName: string;
}

const Hero: React.FC<HeroProps> = ({ userName }) => {
  const [time, setTime] = useState(new Date());
  const [quote, setQuote] = useState(QUOTES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Suggestion State
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    
    const fetchQuote = async () => {
      try {
        const aiQuote = await generateTechQuote();
        if (aiQuote) {
          setQuote({ text: aiQuote, author: "AI Generated" });
        }
      } catch (e) {
        // Fallback silently
      }
    };
    
    fetchQuote();

    return () => clearInterval(timer);
  }, []);

  // Fetch Suggestions Debounced
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length > 1) {
        // Using JSONP to bypass CORS for Google Suggestions
        const script = document.createElement('script');
        const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
        
        // @ts-ignore
        window[callbackName] = (data: any) => {
          if (data && data[1]) {
            setSuggestions(data[1].slice(0, 6)); // Take top 6
            setShowSuggestions(true);
          }
          // @ts-ignore
          delete window[callbackName];
          document.body.removeChild(script);
        };

        script.src = `https://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(searchQuery)}&callback=${callbackName}`;
        document.body.appendChild(script);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle clicks outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleSearch = (e?: React.FormEvent, queryOverride?: string) => {
    if (e) e.preventDefault();
    const q = queryOverride || searchQuery;
    if (!q.trim()) return;
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestionIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : -1
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIndex(prev => 
        prev > -1 ? prev - 1 : -1
      );
    } else if (e.key === 'Enter') {
      if (activeSuggestionIndex > -1 && suggestions[activeSuggestionIndex]) {
        e.preventDefault();
        handleSearch(undefined, suggestions[activeSuggestionIndex]);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-20 space-y-10 text-center animate-fade-in w-full select-none z-20">
      
      {/* Clock Section */}
      <div className="flex flex-col items-center relative group cursor-default">
        <p className="text-lg md:text-xl text-blue-400 font-semibold tracking-[0.2em] uppercase font-mono mb-[-5px] transition-opacity duration-500 opacity-80 group-hover:opacity-100">
          {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        
        {/* Animated Gradient Clock */}
        <h1 className="text-[5.5rem] sm:text-[8rem] md:text-[10rem] font-bold tracking-tighter leading-none font-display tabular-nums text-gradient-animated drop-shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </h1>
      </div>

      <div className="space-y-3 max-w-lg mx-auto px-6">
        <h2 className="text-2xl font-medium text-slate-200">
          {getGreeting()}, <span className="font-semibold text-white">{userName}</span>
        </h2>
        <p className="text-sm text-slate-400 italic leading-relaxed font-serif opacity-80 transition-opacity duration-300 hover:opacity-100">
          "{quote.text}"
        </p>
      </div>

      {/* iOS Spotlight Search Style with Suggestions */}
      <div 
        ref={containerRef}
        className="w-full max-w-lg relative mt-6 px-4 z-50"
      >
        <div className={`
            relative transform transition-all duration-300 
            ${showSuggestions && suggestions.length > 0 ? 'scale-100' : 'focus-within:scale-105 focus-within:-translate-y-1'}
        `}>
          <form onSubmit={(e) => handleSearch(e)} className="relative z-20">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className={`h-5 w-5 transition-colors ${showSuggestions ? 'text-blue-400' : 'text-slate-400'}`} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveSuggestionIndex(-1);
              }}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search Google"
              className={`
                w-full pl-11 pr-12 py-3.5 
                rounded-2xl text-white placeholder-slate-400 
                focus:outline-none focus:ring-2 focus:ring-blue-500/50 
                transition-all text-lg shadow-lg
                ${showSuggestions && suggestions.length > 0 ? 'rounded-b-none bg-[#2c2c2e]' : 'ios-input'}
              `}
              autoComplete="off"
            />
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none opacity-50">
               <div className="bg-slate-700/50 p-1 rounded-md">
                   <Command className="h-3 w-3 text-slate-300" />
               </div>
            </div>
          </form>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute w-full bg-[#2c2c2e]/95 backdrop-blur-xl rounded-b-2xl shadow-2xl overflow-hidden border-t border-white/5 z-10 animate-fade-in origin-top">
              {suggestions.map((suggestion, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleSearch(undefined, suggestion)}
                    onMouseEnter={() => setActiveSuggestionIndex(index)}
                    className={`
                      w-full text-left px-4 py-3 flex items-center space-x-3 transition-colors
                      ${index === activeSuggestionIndex ? 'bg-blue-500/20 text-blue-100' : 'text-slate-300 hover:bg-white/5'}
                    `}
                  >
                    <div className="w-5 flex justify-center">
                        {index === activeSuggestionIndex ? (
                            <ArrowUpLeft size={14} className="text-blue-400" />
                        ) : (
                            <Clock size={14} className="text-slate-500" />
                        )}
                    </div>
                    <span className="flex-1 truncate font-medium">
                        {/* Highlight matching part could go here, keeping simple for now */}
                        {suggestion}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;