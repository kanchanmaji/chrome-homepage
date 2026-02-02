import React from 'react';
import { 
  Github, Layers, MessageSquare, Mail, Linkedin, Youtube, Code, Triangle, 
  Plus, Trash2, Globe, Box 
} from 'lucide-react';
import { Shortcut } from '../types';

interface ShortcutsProps {
  shortcuts: Shortcut[];
  onAdd: () => void;
  onDelete: (id: string) => void;
  isEditing: boolean;
}

const IconMap: Record<string, React.ElementType> = {
  Github, Layers, MessageSquare, Mail, Linkedin, Youtube, Code, Triangle, Globe, Box
};

const Shortcuts: React.FC<ShortcutsProps> = ({ shortcuts, onAdd, onDelete, isEditing }) => {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-8 w-full justify-items-center perspective-1000">
      {shortcuts.map((shortcut) => {
        const Icon = IconMap[shortcut.iconName] || Globe;
        return (
          <div key={shortcut.id} className="flex flex-col items-center space-y-2 group relative w-20">
            <a
              href={isEditing ? undefined : shortcut.url}
              onClick={(e) => isEditing && e.preventDefault()}
              className={`
                w-[72px] h-[72px] ios-glass rounded-[22px] flex items-center justify-center
                transition-all duration-300 ease-out shadow-lg relative overflow-hidden
                ${!isEditing 
                  ? 'hover:-translate-y-2 hover:shadow-blue-500/20 active:scale-95 cursor-pointer' 
                  : 'cursor-default animate-pulse'}
                bg-gradient-to-br from-surface to-surfaceHighlight border-0
              `}
            >
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Icon size={32} className="text-white drop-shadow-md transition-transform duration-300 group-hover:scale-110" />
            </a>
            
            {isEditing && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(shortcut.id);
                }}
                className="absolute -top-2 -right-2 p-1.5 bg-gray-500 text-white rounded-full hover:bg-red-500 transition-colors shadow-md z-10 animate-fade-in"
              >
                <Trash2 size={12} />
              </button>
            )}

            <span className="text-[11px] font-medium text-slate-300 text-center w-full truncate px-1 transition-colors group-hover:text-white">
              {shortcut.title}
            </span>
          </div>
        );
      })}
      
      {/* Add Button */}
      <div className="flex flex-col items-center space-y-2 w-20 group">
        <button
          onClick={onAdd}
          className="w-[72px] h-[72px] rounded-[22px] bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white transition-all duration-300 ease-out border-2 border-dashed border-white/10 hover:border-white/30 hover:-translate-y-1 active:scale-95"
        >
          <Plus size={28} />
        </button>
        <span className="text-[11px] font-medium text-slate-500 group-hover:text-slate-300 transition-colors">Add</span>
      </div>
    </div>
  );
};

export default Shortcuts;