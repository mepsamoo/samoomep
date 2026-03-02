import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_AREAS } from '../types';
import { GlassCard } from './GlassCard';
import * as Icons from 'lucide-react';

interface BusinessGridProps {
  language: 'KO' | 'EN';
}

export const BusinessGrid: React.FC<BusinessGridProps> = ({ language }) => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Engineering <span className="text-gradient">{language === 'KO' ? '핵심 역량' : 'Capabilities'}</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed">
                {language === 'KO' ? (
                  '우리는 기획부터 시공, 운영까지 시설의 전 생애주기를 아우르는 최첨단 엔지니어링 역량을 통해 최적의 가치를 창출합니다.'
                ) : (
                  'We create optimal value through state-of-the-art engineering capabilities covering the entire life cycle of facilities from planning to construction and operation.'
                )}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold opacity-30 tracking-[0.4em] uppercase">Business Areas</div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_AREAS.map((area, index) => {
            const IconComponent = (Icons as any)[area.icon];
            return (
              <GlassCard key={area.id} delay={index * 0.1} className="group cursor-pointer">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <IconComponent size={120} strokeWidth={1} />
                </div>
                
                <div className="mb-8 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <IconComponent size={24} />
                </div>

                <div className="mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1 block">
                    {area.titleEn}
                  </span>
                  <h3 className="text-2xl font-bold">{language === 'KO' ? area.title : area.titleEn}</h3>
                </div>

                <p className="text-sm text-white/50 leading-relaxed mb-8 line-clamp-2 group-hover:text-white/80 transition-colors">
                  {language === 'KO' ? area.description : area.descriptionEn || area.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  {language === 'KO' ? '자세히 보기' : 'Learn More'} <Icons.ArrowUpRight size={14} />
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
