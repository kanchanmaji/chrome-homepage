import React, { useState, useEffect } from 'react';
import { 
  Eye, EyeOff, LayoutGrid, X, Plus,
  Github, Layers, MessageSquare, Mail, Linkedin, Youtube, Code, Triangle, Box, Globe 
} from 'lucide-react';
import Hero from './components/Hero';
import Shortcuts from './components/Shortcuts';
import Widgets from './components/Widgets';
import DevTools from './components/DevTools';
import Notes from './components/Notes';
import { Shortcut, AppSettings } from './types';
import { DEFAULT_SHORTCUTS, DEFAULT_SETTINGS } from './constants';

const ICON_MAP: Record<string, React.ElementType> = {
  Github, Layers, MessageSquare, Mail, Linkedin, Youtube, Code, Triangle, Box, Globe
};

const App: React.FC = () => {
  const [shortcuts, setShortcuts] = useState<Shortcut[]>(DEFAULT_SHORTCUTS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isEditingShortcuts, setIsEditingShortcuts] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newIcon, setNewIcon] = useState('Globe');

  useEffect(() => {
    const savedShortcuts = localStorage.getItem('devspace_shortcuts');
    if (savedShortcuts) {
      setShortcuts(JSON.parse(savedShortcuts));
    }
    
    const savedSettings = localStorage.getItem('devspace_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('devspace_shortcuts', JSON.stringify(shortcuts));
  }, [shortcuts]);

  useEffect(() => {
    localStorage.setItem('devspace_settings', JSON.stringify(settings));
  }, [settings]);

  const openAddModal = () => {
    setNewTitle('');
    setNewUrl('');
    setNewIcon('Globe');
    setIsModalOpen(true);
  };

  const handleAddShortcut = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;

    let finalUrl = newUrl;
    if (!/^https?:\/\//i.test(finalUrl)) {
        finalUrl = 'https://' + finalUrl;
    }

    const newShortcut: Shortcut = {
      id: Date.now().toString(),
      title: newTitle,
      url: finalUrl,
      iconName: newIcon
    };

    setShortcuts([...shortcuts, newShortcut]);
    setIsModalOpen(false);
  };

  const removeShortcut = (id: string) => {
    setShortcuts(shortcuts.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-blue-500/30 selection:text-blue-200 pb-20 overflow-x-hidden font-sans">
      
      {/* Top Controls */}
      <div className="fixed top-6 right-6 z-50 flex items-center space-x-3">
        <button
          onClick={() => setIsFocusMode(!isFocusMode)}
          className="p-3 ios-glass rounded-full text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95"
          title="Toggle Focus Mode"
        >
          {isFocusMode ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
        {!isFocusMode && (
          <button
            onClick={() => setIsEditingShortcuts(!isEditingShortcuts)}
            className={`p-3 ios-glass rounded-full transition-all hover:scale-105 active:scale-95 ${isEditingShortcuts ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/50' : 'text-slate-400 hover:text-white'}`}
            title="Edit Shortcuts"
          >
            <LayoutGrid size={20} />
          </button>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <Hero userName={settings.userName} />

        {!isFocusMode && (
          <div className="w-full space-y-12 animate-fade-in-up pb-10">
            
            {/* Section 1: Shortcuts */}
            <section className="w-full">
              <Shortcuts 
                  shortcuts={shortcuts} 
                  onAdd={openAddModal} 
                  onDelete={removeShortcut} 
                  isEditing={isEditingShortcuts} 
              />
            </section>

            {/* Section 2: Widgets */}
            {settings.widgetsEnabled && (
              <section className="w-full">
                <Widgets />
              </section>
            )}

            {/* Section 3: Tools & Notes Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
              <DevTools />
              <Notes />
            </section>

          </div>
        )}

        {/* Footer */}
        {!isFocusMode && (
          <footer className="mt-12 text-center text-slate-600 text-xs font-mono opacity-50">
            <p>DevSpace OS v1.0</p>
          </footer>
        )}
      </div>

      {/* Add Shortcut Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-[#1c1c1e] w-full max-w-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-white">Add Shortcut</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleAddShortcut} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Title</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. GitHub"
                    className="w-full ios-input rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    autoFocus
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">URL</label>
                  <input 
                    type="text" 
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="e.g. github.com"
                    className="w-full ios-input rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">Icon</label>
                  <div className="grid grid-cols-5 gap-3">
                    {Object.keys(ICON_MAP).map((iconKey) => {
                      const Icon = ICON_MAP[iconKey];
                      const isSelected = newIcon === iconKey;
                      return (
                        <button
                          key={iconKey}
                          type="button"
                          onClick={() => setNewIcon(iconKey)}
                          className={`
                            aspect-square rounded-xl flex items-center justify-center transition-all duration-200
                            ${isSelected ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25 scale-105' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'}
                          `}
                        >
                          <Icon size={20} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!newTitle || !newUrl}
                  >
                    Add Shortcut
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;