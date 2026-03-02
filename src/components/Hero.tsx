import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Activity, Cpu, ShieldCheck } from 'lucide-react';

interface HeroProps {
  language: 'KO' | 'EN';
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Architecture"
          className="w-full h-full object-cover opacity-80 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/20 to-[#050505]" />
        
        {/* Animated Grid Lines */}
        <div className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {language === 'KO' ? '글로벌 MEP 엔지니어링 리더' : 'Global MEP Engineering Leader'}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8 tracking-tight">
              {language === 'KO' ? (
                <>고성능 시설을 위한 <span className="text-gradient">통합 MEP 엔지니어링</span></>
              ) : (
                <>Integrated <span className="text-gradient">MEP Engineering</span> for High-Performance Facilities</>
              )}
            </h1>
            
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed font-light">
              {language === 'KO' ? (
                '복잡한 산업 환경을 위한 정밀 중심의 기계, 전기 및 디지털 엔지니어링 솔루션을 제공합니다. 우리는 기술의 한계를 넘어 지속 가능한 인프라를 구축합니다.'
              ) : (
                'Providing precision-driven mechanical, electrical, and digital engineering solutions for complex industrial environments. We build sustainable infrastructure beyond technical limits.'
              )}
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-white/90 transition-all group">
                {language === 'KO' ? '프로젝트 보기' : 'View Projects'}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md font-bold rounded-full hover:bg-white/10 transition-all">
                {language === 'KO' ? '서비스 안내' : 'Our Services'}
              </button>
            </div>
          </motion.div>

          {/* Metrics Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="glass-panel p-10 rounded-[2.5rem] relative"
          >
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-4xl font-display font-bold">25+</div>
                <div className="text-xs uppercase tracking-widest opacity-40 font-bold">
                  {language === 'KO' ? '경력 연수' : 'Years of Experience'}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-display font-bold">1,200+</div>
                <div className="text-xs uppercase tracking-widest opacity-40 font-bold">
                  {language === 'KO' ? '완료 프로젝트' : 'Projects Completed'}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-display font-bold">350+</div>
                <div className="text-xs uppercase tracking-widest opacity-40 font-bold">
                  {language === 'KO' ? '전문 엔지니어' : 'Expert Engineers'}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-display font-bold">98%</div>
                <div className="text-xs uppercase tracking-widest opacity-40 font-bold">
                  {language === 'KO' ? '고객 만족도' : 'Client Satisfaction'}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 opacity-60">
                <Cpu size={24} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">High-Tech</span>
              </div>
              <div className="flex flex-col items-center gap-2 opacity-60">
                <Activity size={24} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Precision</span>
              </div>
              <div className="flex flex-col items-center gap-2 opacity-60">
                <ShieldCheck size={24} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Authority</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{language === 'KO' ? '스크롤' : 'Scroll'}</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};
