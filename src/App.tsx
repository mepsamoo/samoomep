import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BusinessGrid } from './components/BusinessGrid';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Footer } from './components/Footer';
import { BusinessDetail } from './components/BusinessDetail';
import { ProjectsPage } from './components/ProjectsPage';
import { CompanyPage } from './components/CompanyPage';
import { BIMBackground } from './components/BIMBackground';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { BUSINESS_AREAS } from './types';

type View = 'HOME' | 'BUSINESS' | 'PROJECTS' | 'COMPANY';

export default function App() {
  const [view, setView] = useState<View>('HOME');
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null);
  const [companySection, setCompanySection] = useState<string>('history');
  const [language, setLanguage] = useState<'KO' | 'EN'>('KO');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Scroll to top when switching pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, selectedBusiness]);

  const currentBusiness = BUSINESS_AREAS.find(b => b.id === selectedBusiness);

  const handleNavigate = (targetView: View, section?: string) => {
    setView(targetView);
    if (targetView === 'BUSINESS' && section) {
      setSelectedBusiness(section);
    } else if (targetView === 'COMPANY' && section) {
      setSelectedBusiness(null);
      setCompanySection(section);
    } else {
      setSelectedBusiness(null);
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Pass navigation handler to Navbar */}
      <Navbar 
        onNavigate={(v, s) => handleNavigate(v as View, s)} 
        language={language}
        onLanguageChange={setLanguage}
      />
      
      <AnimatePresence mode="wait">
        {view === 'HOME' && !selectedBusiness && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            <BIMBackground />
            <Hero language={language} />
            
            {/* High-Tech Specialization Section */}
            <section className="py-32 px-6 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
              
              <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="aspect-square rounded-3xl overflow-hidden glass-panel p-2">
                    <img 
                      src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                      alt="High-Tech Cleanroom"
                      className="w-full h-full object-cover rounded-2xl opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-2xl max-w-[200px]">
                    <div className="text-xs font-bold opacity-40 uppercase mb-2">Cleanroom Class</div>
                    <div className="text-2xl font-display font-bold">ISO 1 - 9</div>
                    <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1.5 }}
                        className="h-full bg-white" 
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                    High-Tech <span className="text-gradient">{language === 'KO' ? '특화 솔루션' : 'Specialization'}</span>
                  </h2>
                  <p className="text-white/60 text-lg leading-relaxed mb-10">
                    {language === 'KO' ? (
                      '반도체, 이차전지, 바이오 플랜트 등 고도의 정밀성이 요구되는 하이테크 시설을 위한 특화 엔지니어링 솔루션을 제공합니다. 초순수(UPW) 시스템, 특수가스 설비, 클린룸 환경 제어 분야에서 독보적인 기술력을 보유하고 있습니다.'
                    ) : (
                      'Providing specialized engineering solutions for high-tech facilities requiring extreme precision, such as semiconductors, secondary batteries, and bio plants. We possess unrivaled technology in Ultra Pure Water (UPW) systems, specialty gas facilities, and cleanroom environmental control.'
                    )}
                  </p>
                  
                  <ul className="space-y-4">
                    {(language === 'KO' ? [
                      '반도체 및 배터리 제조 플랜트',
                      '클린룸 ISO 1-9 환경 제어',
                      '초순수(UPW) 및 PCW 시스템',
                      'BIM 기반 최첨단 생애주기 엔지니어링'
                    ] : [
                      'Semiconductor & Battery Manufacturing Plants',
                      'Cleanroom Class ISO 1-9 Environment Control',
                      'Ultra Pure Water (UPW) & PCW Systems',
                      'Advanced Life Cycle Engineering via BIM'
                    ]).map((item) => (
                      <li key={item} className="flex items-center gap-4 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </section>

            {/* Wrap BusinessGrid to pass selection handler */}
            <div onClick={(e) => {
              const card = (e.target as HTMLElement).closest('.glass-card');
              if (card) {
                // Find index of clicked card
                const cards = Array.from(document.querySelectorAll('.glass-card'));
                const index = cards.indexOf(card);
                if (index !== -1 && BUSINESS_AREAS[index]) {
                  setSelectedBusiness(BUSINESS_AREAS[index].id);
                  setView('BUSINESS');
                }
              }
            }}>
              <BusinessGrid language={language} />
            </div>
            
            <ProcessTimeline />

            <section className="py-32 px-6">
              <div className="max-w-7xl mx-auto glass-panel rounded-[3rem] overflow-hidden p-12 md:p-20 relative">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-40 pointer-events-none">
                  <img 
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000" 
                    alt="BIM Model"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="relative z-10 max-w-xl">
                  <div className="text-xs font-bold uppercase tracking-[0.4em] opacity-40 mb-6">Digital Transformation</div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">BIM & Digital Twin</h2>
                  <p className="text-white/60 text-lg leading-relaxed mb-10">
                    {language === 'KO' ? (
                      '단순한 3D 모델링을 넘어 간섭 체크(Clash Detection), 4D 시뮬레이션, 에너지 분석을 포함한 통합 BIM 프로세스를 통해 시공 오차를 최소화하고 운영 효율을 극대화합니다.'
                    ) : (
                      'Beyond simple 3D modeling, we minimize construction errors and maximize operational efficiency through an integrated BIM process that includes Clash Detection, 4D simulation, and energy analysis.'
                    )}
                  </p>
                  <button 
                    onClick={() => handleNavigate('PROJECTS')}
                    className="px-8 py-4 bg-white/10 border border-white/20 backdrop-blur-md font-bold rounded-full hover:bg-white hover:text-black transition-all"
                  >
                    {language === 'KO' ? 'BIM 솔루션 탐색' : 'Explore BIM Solutions'}
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {view === 'BUSINESS' && selectedBusiness && (
          <BusinessDetail 
            key={`business-${selectedBusiness}`}
            businessId={selectedBusiness}
            title={currentBusiness?.title || ''} 
            titleEn={currentBusiness?.titleEn || ''} 
            onBack={() => {
              setSelectedBusiness(null);
              setView('HOME');
            }} 
            language={language}
          />
        )}

        {view === 'PROJECTS' && (
          <ProjectsPage 
            key="projects"
            onBack={() => setView('HOME')} 
            language={language}
          />
        )}

        {view === 'COMPANY' && (
          <CompanyPage 
            key={`company-${companySection}`}
            initialSection={companySection}
            onBack={() => setView('HOME')}
            language={language}
          />
        )}
      </AnimatePresence>

      <Footer language={language} onNavigate={(v, s) => handleNavigate(v as View, s)} />
    </div>
  );
}
