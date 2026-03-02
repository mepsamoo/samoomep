import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { cn } from '../types';

interface NavbarProps {
  onNavigate: (view: string, section?: string) => void;
  language: 'KO' | 'EN';
  onLanguageChange: (lang: 'KO' | 'EN') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, language, onLanguageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { 
      name: 'COMPANY', 
      sub: [
        { name: language === 'KO' ? '회사연혁' : 'History', id: 'history' },
        { name: language === 'KO' ? 'CEO 인사말' : 'CEO Message', id: 'ceo' },
        { name: language === 'KO' ? '임직원소개' : 'Our Team', id: 'team' },
        { name: language === 'KO' ? '조직도' : 'Organization', id: 'org' },
        { name: language === 'KO' ? '오시는 길' : 'Location', id: 'location' }
      ] 
    },
    { 
      name: 'BUSINESS', 
      sub: [
        { name: language === 'KO' ? '사업개요' : 'Overview', id: 'overview' },
        { name: language === 'KO' ? '기계 설비설계' : 'Mechanical', id: 'mechanical' },
        { name: language === 'KO' ? '전기통신 설비설계' : 'Electrical', id: 'electrical' },
        { name: language === 'KO' ? '소방 설비설계' : 'Fire Protection', id: 'fire' },
        { name: language === 'KO' ? '하이테크 설비설계' : 'High-Tech', id: 'hightech' },
        { name: language === 'KO' ? 'TAB & 커미셔닝' : 'TAB & Commissioning', id: 'tab' },
        { name: language === 'KO' ? '감리' : 'Supervision', id: 'supervision' },
        { name: language === 'KO' ? 'BIM' : 'BIM', id: 'bim' },
        { name: language === 'KO' ? '연구소' : 'R&D Center', id: 'rnd' }
      ] 
    },
    { name: 'PROJECTS', sub: [] },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-black/20 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('HOME')}
        >
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-black text-xl">S</div>
          <div className="flex flex-col">
            <span className="text-xl font-display font-bold tracking-tighter leading-none">SAMOO MEP</span>
            <span className="text-[10px] tracking-[0.2em] opacity-60 font-medium">ENGINEERING & CONSULTING</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <div key={item.name} className="group relative">
              <button 
                onClick={() => {
                  if (item.name === 'PROJECTS') onNavigate('PROJECTS');
                  if (item.name === 'COMPANY') onNavigate('COMPANY', 'history');
                  if (item.name === 'BUSINESS') onNavigate('BUSINESS', 'overview');
                }}
                className="flex items-center gap-1 text-sm font-medium tracking-wide hover:text-white/70 transition-colors"
              >
                {item.name}
                {item.sub.length > 0 && <ChevronDown size={14} className="opacity-40 group-hover:rotate-180 transition-transform" />}
              </button>
              {item.sub.length > 0 && (
                <div className="absolute top-full left-0 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                  <div className="glass-panel rounded-xl p-4 min-w-[200px]">
                    {item.sub.map((sub) => (
                      <button 
                        key={sub.name} 
                        onClick={() => onNavigate(item.name, sub.id)}
                        className="w-full text-left block py-2 px-3 text-xs opacity-60 hover:opacity-100 hover:bg-white/5 rounded-lg transition-all"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <button 
            onClick={() => onLanguageChange(language === 'KO' ? 'EN' : 'KO')}
            className="flex items-center gap-2 text-xs font-bold border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all"
          >
            <Globe size={14} />
            {language === 'KO' ? 'EN' : 'KO'}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel mt-4 rounded-2xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              {menuItems.map((item) => (
                <div key={item.name}>
                  <div 
                    className="text-lg font-bold mb-2 cursor-pointer"
                    onClick={() => {
                      if (item.name === 'PROJECTS') {
                        onNavigate('PROJECTS');
                        setIsMobileMenuOpen(false);
                      } else if (item.name === 'COMPANY') {
                        onNavigate('COMPANY', 'history');
                        setIsMobileMenuOpen(false);
                      } else if (item.name === 'BUSINESS') {
                        onNavigate('BUSINESS', 'overview');
                        setIsMobileMenuOpen(false);
                      }
                    }}
                  >
                    {item.name}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {item.sub.map((sub) => (
                      <button 
                        key={sub.name} 
                        onClick={() => {
                          onNavigate(item.name, sub.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-left text-sm opacity-60 py-1"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
