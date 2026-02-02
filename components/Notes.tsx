import React, { useState, useEffect } from 'react';
import { PenTool, CheckSquare, Plus, X, Circle, CheckCircle2 } from 'lucide-react';
import { Note, Todo } from '../types';

const Notes: React.FC = () => {
  const [activeView, setActiveView] = useState<'notes' | 'todos'>('notes');
  const [note, setNote] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  // Load data
  useEffect(() => {
    const savedNote = localStorage.getItem('devspace_note');
    if (savedNote) setNote(savedNote);

    const savedTodos = localStorage.getItem('devspace_todos');
    if (savedTodos) setTodos(JSON.parse(savedTodos));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('devspace_note', note);
  }, [note]);

  useEffect(() => {
    localStorage.setItem('devspace_todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now().toString(), text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="ios-glass rounded-[32px] overflow-hidden h-[500px] flex flex-col hover:shadow-2xl hover:shadow-black/50 transition-shadow duration-500">
      {/* Header with Segmented Control */}
      <div className="p-5 pb-2">
         <h3 className="text-xl font-semibold text-white mb-4 pl-1">Scratchpad</h3>
         <div className="flex p-1 bg-surfaceHighlight rounded-xl overflow-hidden">
            <button
            onClick={() => setActiveView('notes')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 ease-out flex justify-center items-center space-x-2
            ${activeView === 'notes' ? 'bg-[#636366] text-white shadow-md scale-100' : 'text-gray-400 hover:text-white hover:bg-white/5'}
            `}
            >
            <PenTool size={14} />
            <span>Note</span>
            </button>
            <button
            onClick={() => setActiveView('todos')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 ease-out flex justify-center items-center space-x-2
            ${activeView === 'todos' ? 'bg-[#636366] text-white shadow-md scale-100' : 'text-gray-400 hover:text-white hover:bg-white/5'}
            `}
            >
            <CheckSquare size={14} />
            <span>Tasks</span>
            </button>
         </div>
      </div>

      <div className="flex-1 p-0 overflow-hidden relative">
        {activeView === 'notes' ? (
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Type anything..."
            className="w-full h-full bg-transparent p-6 text-slate-200 text-base font-sans leading-relaxed focus:outline-none resize-none placeholder-gray-600 animate-fade-in"
          />
        ) : (
          <div className="flex flex-col h-full animate-fade-in">
            <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
              {todos.map(todo => (
                <div key={todo.id} className="group flex items-center space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`transition-all duration-200 text-gray-500 hover:text-primary hover:scale-110 active:scale-95`}
                  >
                    {todo.completed ? 
                        <CheckCircle2 size={22} className="text-primary" /> : 
                        <Circle size={22} />
                    }
                  </button>
                  <span className={`flex-1 text-sm transition-all duration-300 ${todo.completed ? 'text-gray-500 line-through opacity-60' : 'text-gray-200'}`}>
                    {todo.text}
                  </span>
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 active:scale-90 px-2"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {todos.length === 0 && (
                <div className="flex flex-col items-center justify-center h-40 text-gray-600 animate-pulse-slow">
                    <p className="text-sm">No tasks remaining</p>
                </div>
              )}
            </div>
            
            <form onSubmit={handleAddTodo} className="p-4 bg-surface/50 border-t border-white/5 backdrop-blur-md">
               <div className="flex items-center space-x-2 bg-surfaceHighlight rounded-xl px-3 py-2 border border-white/5 focus-within:ring-2 focus-within:ring-blue-500/50 transition-all duration-300">
                <Plus size={18} className="text-gray-500" />
                <input 
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="New Reminder"
                    className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder-gray-500"
                />
               </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;