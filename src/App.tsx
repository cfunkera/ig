/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Search, 
  Bell, 
  Volume2, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { 
  NAV_ITEMS, 
  LANGUAGE_DATA, 
  PageType, 
  LanguageWord 
} from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('language');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(3);
  const [selectedWord, setSelectedWord] = useState<LanguageWord | null>(null);

  const playPronunciation = (word: string, meaning: string) => {
    const utterance = new SpeechSynthesisUtterance(`${word}. ${meaning}`);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 glass flex flex-col border-r border-slate-700/50 
        transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-4 border-b border-slate-700/50">
          <div className="w-11 h-11 bg-linear-to-br from-cyan-400 to-teal-400 rounded-2xl flex items-center justify-center text-2xl shadow-[0_0_25px_#22d3ee] neon-text">
            🌌
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tighter neon-text uppercase leading-none">Indigenous</h1>
            <p className="text-cyan-400 text-sm font-medium tracking-[4px] uppercase">Genius</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-5 py-8 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id as PageType)}
                className={`
                  w-full flex items-center gap-4 px-6 py-4 rounded-3xl text-base font-medium transition-all relative
                  ${isActive ? 'bg-white/10 text-cyan-400' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}
                `}
              >
                <Icon size={20} />
                <span>{item.label}</span>
                {isActive && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]" />}
              </button>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-6 border-t border-slate-700/50 flex items-center gap-4">
          <div className="w-10 h-10 bg-linear-to-br from-cyan-400 to-teal-300 rounded-2xl flex items-center justify-center text-slate-900 font-bold shadow-inner">
            C
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate text-slate-100">Cecelia</div>
            <div className="text-xs text-cyan-400/70">Coast Miwok • Connected</div>
          </div>
          <button 
            onClick={() => setIsLoggedIn(!isLoggedIn)}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-cyan-400/40 rounded-2xl text-xs font-medium"
          >
            {isLoggedIn ? 'Sign Out' : 'Sign In'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent">
        {/* Top Bar */}
        <header className="h-16 glass border-b border-slate-700/50 flex items-center px-5 justify-between z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-cyan-400 p-2 -ml-2"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-semibold tracking-tight neon-text flex items-center gap-2">
              {NAV_ITEMS.find(i => i.id === currentPage)?.label}
              {currentPage === 'language' && (
                <span className="text-[10px] bg-cyan-400/20 text-cyan-400 px-2 py-0.5 rounded-full uppercase tracking-wider">Revival</span>
              )}
            </h2>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden sm:flex items-center bg-slate-900/70 border border-slate-700 rounded-full px-4 py-1.5 text-sm hover:border-cyan-400 transition-colors cursor-pointer group">
              <Search size={16} className="mr-3 text-slate-500 group-hover:text-cyan-400" />
              <span className="text-slate-500">Search...</span>
            </div>
            
            <button 
              onClick={() => setNotifCount(prev => prev + 1)}
              className="relative p-2 text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Bell size={22} />
              {notifCount > 0 && (
                <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {notifCount}
                </span>
              )}
            </button>
            
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="font-medium text-sm hidden sm:block text-slate-300 group-hover:text-white">Cecelia</span>
              <div className="w-8 h-8 bg-linear-to-br from-cyan-300 to-teal-300 rounded-xl flex items-center justify-center text-slate-900 font-bold text-xs">
                C
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-6xl mx-auto"
            >
              {currentPage === 'language' && (
                <LanguageLab 
                  onWordClick={setSelectedWord} 
                  onPlay={playPronunciation}
                />
              )}
              {currentPage === 'home' && (
                <HomePage onNavigate={navigateTo} />
              )}
              {currentPage !== 'language' && currentPage !== 'home' && (
                <PlaceholderPage page={currentPage} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Language Modal */}
      <AnimatePresence>
        {selectedWord && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWord(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass max-w-md w-full rounded-[2.5rem] p-8 border-cyan-400/30 relative z-10"
            >
              <div className="text-center">
                <div className="text-6xl sm:text-7xl font-bold text-cyan-300 mb-3 font-display">{selectedWord.word}</div>
                <div className="text-cyan-400 text-lg font-medium">{selectedWord.pron}</div>
                <div className="text-2xl font-light mt-2 text-slate-200">{selectedWord.meaning}</div>
                
                <button 
                  onClick={() => playPronunciation(selectedWord.word, selectedWord.meaning)}
                  className="mx-auto mt-12 w-24 h-24 bg-linear-to-br from-cyan-400 to-teal-400 rounded-full flex items-center justify-center text-5xl shadow-[0_0_50px_rgba(34,211,238,0.4)] hover:scale-105 active:scale-95 transition-transform"
                >
                  <Volume2 size={48} className="text-slate-900" />
                </button>
                <p className="text-[10px] tracking-[0.2em] text-slate-500 mt-4 uppercase font-bold">Tap to hear</p>
                
                <div className="mt-12 bg-slate-900/60 rounded-3xl p-6 text-left border border-slate-800">
                  <div className="uppercase text-[10px] font-bold text-slate-500 mb-2 tracking-widest">In context</div>
                  <p className="italic text-slate-300 leading-relaxed">"{selectedWord.ex}"</p>
                </div>
                
                <div className="flex gap-4 mt-10">
                  <button 
                    onClick={() => setSelectedWord(null)}
                    className="flex-1 py-4 border border-slate-700 rounded-2xl text-sm font-medium hover:bg-white/5"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => {
                      alert("Practice session started!");
                      setSelectedWord(null);
                    }}
                    className="flex-1 py-4 bg-cyan-400 text-slate-950 font-bold rounded-2xl text-sm hover:bg-cyan-300"
                  >
                    Practice
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LanguageLab({ onWordClick, onPlay }: { onWordClick: (w: LanguageWord) => void, onPlay: (w: string, m: string) => void }) {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-5xl sm:text-6xl font-bold tracking-tighter neon-text font-display">Language Lab</h2>
        <p className="text-slate-400 text-lg">Revive • Practice • Preserve</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {LANGUAGE_DATA.map((item) => (
          <motion.div 
            key={item.id}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onWordClick(item)}
            className="bg-slate-900/50 border border-cyan-400/20 rounded-[2rem] p-7 cursor-pointer hover:border-cyan-400/50 transition-colors group"
          >
            <div className="flex justify-between items-start">
              <div className="text-4xl font-bold text-cyan-300 font-display group-hover:text-cyan-200">{item.word}</div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay(item.word, item.meaning);
                }}
                className="w-12 h-12 bg-cyan-400/10 hover:bg-cyan-400/30 text-cyan-400 rounded-2xl flex items-center justify-center transition-colors"
              >
                <Volume2 size={24} />
              </button>
            </div>
            <div className="mt-6">
              <div className="text-cyan-400/50 text-[10px] font-bold tracking-[0.2em] uppercase">Meaning</div>
              <div className="text-xl font-medium text-slate-200">{item.meaning}</div>
            </div>
            <div className="mt-2 text-xs text-slate-500 font-medium">{item.pron}</div>
            <div className="mt-8 pt-6 border-t border-slate-800 text-sm italic text-slate-400 group-hover:text-slate-300">
              "{item.ex}"
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <button 
          onClick={() => alert("Daily lesson started!")}
          className="relative group px-10 py-5 bg-linear-to-r from-cyan-400 to-teal-400 text-slate-950 font-bold rounded-3xl flex items-center gap-3 text-lg overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.3)]"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-20" />
          <Sparkles size={20} />
          Daily Lesson
        </button>
      </div>
    </div>
  );
}

function HomePage({ onNavigate }: { onNavigate: (p: PageType) => void }) {
  return (
    <div className="max-w-4xl mx-auto text-center py-12 space-y-16">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-3 bg-slate-800/80 border border-slate-700 px-6 py-2 rounded-full text-sm">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_#34d399]" />
          <span className="text-slate-300">1,928 kin online</span>
        </div>
        <h1 className="text-6xl sm:text-8xl font-bold tracking-tighter neon-text leading-[0.9] font-display">
          THE FUTURE<br />IS INDIGENOUS
        </h1>
        <p className="text-xl text-slate-400 max-w-md mx-auto leading-relaxed">
          A glowing sanctuary for knowledge, creation, language, and connection.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { id: 'language', emoji: '🗣️', title: 'Language Lab', desc: 'Interactive preservation tools' },
          { id: 'art', emoji: '🎨', title: 'Art Market', desc: 'Support Indigenous creators' },
          { id: 'community', emoji: '🔥', title: 'Community', desc: 'Live circles & conversations' }
        ].map((box) => (
          <motion.div 
            key={box.id}
            whileHover={{ y: -8, scale: 1.02 }}
            onClick={() => onNavigate(box.id as PageType)}
            className="glass rounded-[2.5rem] p-8 text-left cursor-pointer group hover:border-cyan-400/40 transition-all"
          >
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform origin-left">{box.emoji}</div>
            <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">{box.title}</h3>
            <p className="text-slate-400 mt-3 text-sm leading-relaxed">{box.desc}</p>
            <div className="mt-6 flex items-center text-cyan-400 text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ChevronRight size={14} className="ml-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PlaceholderPage({ page }: { page: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-slate-500 text-center space-y-6">
      <div className="text-8xl animate-pulse">🌌</div>
      <div className="space-y-2">
        <p className="text-2xl font-medium text-slate-300">{page.charAt(0).toUpperCase() + page.slice(1)} is expanding...</p>
        <p className="text-sm text-cyan-400/60 font-bold tracking-widest uppercase">Coming in the next build</p>
      </div>
    </div>
  );
}
