import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const steps = [
  { id: '01', title: '개념 설계', desc: 'Concept Design & Strategy' },
  { id: '02', title: '상세 설계', desc: 'Detailed Engineering' },
  { id: '03', title: 'BIM 조정', desc: 'BIM Coordination' },
  { id: '04', title: '시뮬레이션', desc: 'Simulation & Analysis' },
  { id: '05', title: '시공 지원', desc: 'Construction Support' },
  { id: '06', title: '시운전 지원', desc: 'Commissioning & T.A.B' }
];

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-bold mb-4">Engineering Process</h2>
          <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold">Standardized Workflow for Excellence</p>
        </div>

        <div className="relative">
          {/* Horizontal Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="lg:mb-12 flex flex-col items-center lg:items-start">
                  <div className="w-12 h-12 rounded-full bg-[#050505] border border-white/20 flex items-center justify-center mb-6 relative z-10 group-hover:border-white transition-colors">
                    <span className="text-xs font-bold font-mono">{step.id}</span>
                  </div>
                  <h4 className="text-lg font-bold mb-2">{step.title}</h4>
                  <p className="text-xs text-white/40 font-medium uppercase tracking-wider">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
