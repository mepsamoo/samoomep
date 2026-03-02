import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowLeft, X, ExternalLink } from 'lucide-react';
import { ProcessTimeline } from './ProcessTimeline';
import { GlassCard } from './GlassCard';
import { BUSINESS_AREAS } from '../types';

interface BusinessDetailProps {
  businessId: string;
  title: string;
  titleEn: string;
  onBack: () => void;
  language: 'KO' | 'EN';
}

export const BusinessDetail: React.FC<BusinessDetailProps> = ({ businessId, title, titleEn, onBack, language }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const getServiceScope = (id: string) => {
    if (language === 'KO') {
      switch (id) {
        case 'mechanical':
          return ['시스템 부하 분석 및 용량 산정', '에너지 절감형 최적 시스템 설계', '국제 표준(ASHRAE, ISO) 준수 설계', 'BIM 기반 간섭 체크 및 최적화', 'LCC(생애주기비용) 분석 및 제안', '시공성 검토 및 현장 기술 지원'];
        case 'electrical':
          return ['수변전 설비 및 전력 계통 설계', '비상 발전 및 UPS 시스템 구축', '지능형 조명 제어 시스템', '정보통신 및 네트워크 인프라', '신재생 에너지 연계 시스템', '전기 안전 및 방재 시스템'];
        case 'fire':
          return ['소방 기계/전기 통합 설계', '화재 시뮬레이션 및 피난 분석', '특수 소화 설비(가스, 미분무)', '제연 설비 및 방화 구획 설계', '소방 인허가 및 기술 컨설팅', '성능 위주 설계(PBD) 수행'];
        case 'hightech':
          return ['초정밀 클린룸 환경 제어', 'UPW(초순수) 및 PCW 시스템', '특수가스 및 케미컬 공급 설비', '진동 및 소음 제어 솔루션', '하이테크 플랜트 특화 BIM', '공기 단축형 모듈러 공법'];
        case 'tab':
          return ['공조/수배관 시스템 밸런싱', '클린룸 성능 시험 및 인증', '에너지 진단 및 성능 최적화', '커미셔닝(Cx) 프로세스 수행', '자동제어 시스템 연동 검증', '기술 리포트 및 운영 매뉴얼'];
        case 'bim':
          return ['3D 통합 모델링 및 간섭 체크', '4D/5D 공정 및 공사비 연동', '디지털 트윈 기반 유지관리', 'BIM 표준 라이브러리 구축', 'AR/VR 가상 시공 시뮬레이션', 'BIM 데이터 추출 및 분석'];
        case 'rnd':
          return ['친환경 에너지 절감 기술 연구', '특허 및 신기술 공법 개발', '국책 과제 및 산학 협력 수행', '엔지니어링 소프트웨어 고도화', '기술 세미나 및 교육 지원', '글로벌 기술 트렌드 분석'];
        default:
          return ['통합 엔지니어링 컨설팅', '기본 및 실시 설계 수행', '기술 타당성 검토(Feasibility)', '프로젝트 매니지먼트(PM)', '원가 절감 및 가치 공학(VE)', '사후 관리 및 기술 자문'];
      }
    } else {
      switch (id) {
        case 'mechanical':
          return ['System Load Analysis', 'Energy-Saving Optimal Design', 'International Standards Compliance', 'BIM-Based Clash Detection', 'LCC Analysis & Proposal', 'Construction Feasibility Review'];
        case 'electrical':
          return ['Substation & Power System Design', 'Emergency Power & UPS Systems', 'Intelligent Lighting Control', 'ICT & Network Infrastructure', 'Renewable Energy Integration', 'Electrical Safety & Disaster Prevention'];
        case 'fire':
          return ['Integrated Fire Protection Design', 'Fire Simulation & Evacuation Analysis', 'Special Extinguishing Systems', 'Smoke Control & Fire Zoning', 'Fire Permits & Consulting', 'Performance-Based Design (PBD)'];
        case 'hightech':
          return ['Ultra-Precision Cleanroom Control', 'UPW & PCW Systems', 'Specialty Gas & Chemical Supply', 'Vibration & Noise Control', 'High-Tech Specialized BIM', 'Modular Construction Methods'];
        case 'tab':
          return ['HVAC & Piping Balancing', 'Cleanroom Performance Testing', 'Energy Diagnosis & Optimization', 'Commissioning (Cx) Process', 'Control System Verification', 'Technical Reports & Manuals'];
        case 'bim':
          return ['3D Integrated Modeling', '4D/5D Process & Cost Integration', 'Digital Twin Maintenance', 'BIM Standard Library Creation', 'AR/VR Construction Simulation', 'BIM Data Extraction & Analysis'];
        case 'rnd':
          return ['Eco-Friendly Energy Research', 'Patent & New Technology Development', 'National R&D Projects', 'Engineering Software Advancement', 'Technical Seminars & Training', 'Global Tech Trend Analysis'];
        default:
          return ['Integrated Engineering Consulting', 'Basic & Detailed Design', 'Feasibility Studies', 'Project Management (PM)', 'Value Engineering (VE)', 'Technical Advisory Services'];
      }
    }
  };

  const services = getServiceScope(businessId);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 relative min-h-screen"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 h-[60vh]">
        <img 
          src={BUSINESS_AREAS.find(b => b.id === businessId)?.image || "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2000"} 
          alt={title}
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/40 to-[#050505]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          {language === 'KO' ? '목록으로 돌아가기' : 'Back to Overview'}
        </button>

        {/* SECTION A – Overview */}
        <div className="grid lg:grid-cols-2 gap-20 mb-32">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.4em] opacity-40 mb-6">{titleEn}</div>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">{language === 'KO' ? title : titleEn}</h1>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              {language === 'KO' ? (
                `SMCL은 최첨단 엔지니어링 기술과 풍부한 실무 경험을 바탕으로 복잡한 산업 시설의 ${title} 분야에서 혁신적인 솔루션을 제공합니다. 우리는 단순한 설계를 넘어 운영 효율과 지속 가능성을 동시에 고려합니다.`
              ) : (
                `SMCL provides innovative solutions in the field of ${titleEn} for complex industrial facilities based on state-of-the-art engineering technology and rich practical experience. We go beyond simple design to consider both operational efficiency and sustainability.`
              )}
            </p>
          </div>
          <div className="aspect-video rounded-3xl overflow-hidden glass-panel">
            <img 
              src={BUSINESS_AREAS.find(b => b.id === businessId)?.image || "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200"} 
              alt={title}
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* SECTION B – Scope of Services */}
        <div className="mb-32">
          <h2 className="text-3xl font-display font-bold mb-12">{language === 'KO' ? '서비스 범위' : 'Service Scope'}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <GlassCard key={i} delay={i * 0.05} className="p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  <span className="text-sm font-medium leading-relaxed">{service}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* SECTION C – Process */}
        <div className="mb-32 -mx-6">
          <ProcessTimeline />
        </div>

        {/* SECTION D – Technical Strength */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32">
          <GlassCard className="p-12">
            <h3 className="text-2xl font-bold mb-6">{language === 'KO' ? '기술적 강점' : 'Technical Strength'}</h3>
            <p className="text-white/50 leading-relaxed mb-8">
              {language === 'KO' ? (
                'SMCL은 독자적인 시뮬레이션 툴과 데이터 분석 역량을 통해 설계 단계에서 발생할 수 있는 리스크를 사전에 제거합니다. 에너지 효율 20% 향상 및 공기 단축 솔루션을 제공합니다.'
              ) : (
                'SMCL eliminates risks that may occur during the design stage through independent simulation tools and data analysis capabilities. We provide solutions for 20% energy efficiency improvement and construction period reduction.'
              )}
            </p>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-widest">ISO 9001</div>
              <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-widest">Green Building</div>
            </div>
          </GlassCard>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-6">{language === 'KO' ? '글로벌 표준' : 'Global Standards'}</h3>
            <p className="text-white/50 leading-relaxed">
              {language === 'KO' ? (
                '우리는 NFPA, ASHRAE, LEED 등 국제 엔지니어링 표준을 엄격히 준수하며, 글로벌 파트너사와의 협업을 통해 세계 최고 수준의 품질을 보장합니다.'
              ) : (
                'We strictly comply with international engineering standards such as NFPA, ASHRAE, and LEED, and guarantee world-class quality through collaboration with global partners.'
              )}
            </p>
          </div>
        </div>

        {/* SECTION E – Projects */}
        <div>
          <h2 className="text-3xl font-display font-bold mb-12">{language === 'KO' ? '주요 프로젝트' : 'Representative Projects'}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((p) => (
              <motion.div 
                key={p} 
                className="group cursor-pointer relative"
                initial="initial"
                whileHover="hover"
                viewport={{ once: true }}
                onClick={() => setSelectedProject(p)}
              >
                <motion.div 
                  variants={{
                    initial: { 
                      scale: 1, 
                      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                      borderColor: "rgba(255, 255, 255, 0.1)" 
                    },
                    hover: { 
                      scale: 1.02, 
                      boxShadow: "0 0 40px 0 rgba(255, 255, 255, 0.15)",
                      borderColor: "rgba(255, 255, 255, 0.4)"
                    }
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 glass-panel relative"
                >
                  <motion.img 
                    variants={{
                      initial: { scale: 1, opacity: 0.8 },
                      hover: { scale: 1.1, opacity: 1 }
                    }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    src={`https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800&sig=${p}`} 
                    alt="Project"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="px-6 py-3 bg-white text-black font-bold rounded-full text-xs flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {language === 'KO' ? '상세 보기' : 'View Project Details'} <ExternalLink size={14} />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={{
                    initial: { opacity: 0.3, y: 0 },
                    hover: { opacity: 1, y: -4 }
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2">Industrial Plant</div>
                  <h4 className="text-xl font-bold tracking-tight">High-Tech Facility Project {p}</h4>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center"
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">Case Study 0{p}</div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(p);
                    }}
                    className="group/btn flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-all duration-300"
                  >
                    <span className="relative">
                      {language === 'KO' ? '상세 보기' : 'View Details'}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-emerald-500 transition-all duration-300 group-hover/btn:w-full" />
                    </span>
                    <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover/btn:border-emerald-500/50 group-hover/btn:bg-emerald-500/10 transition-all duration-300">
                      <ArrowLeft size={12} className="rotate-180 group-hover/btn:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal Placeholder */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-panel max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-12 relative"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden glass-panel">
                  <img 
                    src={`https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800&sig=${selectedProject}`} 
                    alt="Project Detail"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.4em] opacity-40 mb-4">Project Case Study</div>
                  <h2 className="text-3xl font-display font-bold mb-6">High-Tech Facility Project {selectedProject}</h2>
                  <p className="text-white/60 leading-relaxed mb-8">
                    {language === 'KO' ? (
                      '이 프로젝트는 최첨단 반도체 제조 시설을 위한 통합 MEP 엔지니어링 솔루션을 제공했습니다. BIM 기반의 정밀 설계를 통해 시공 간섭을 100% 제거하고, 에너지 효율을 25% 이상 개선했습니다.'
                    ) : (
                      'This project provided an integrated MEP engineering solution for a state-of-the-art semiconductor manufacturing facility. Through BIM-based precision design, construction interference was 100% eliminated, and energy efficiency was improved by more than 25%.'
                    )}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-xs opacity-40 uppercase font-bold">Location</span>
                      <span className="text-xs font-bold">{language === 'KO' ? '대한민국 서울' : 'Seoul, South Korea'}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-xs opacity-40 uppercase font-bold">Area</span>
                      <span className="text-xs font-bold">45,000 m²</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-xs opacity-40 uppercase font-bold">Status</span>
                      <span className="text-xs font-bold text-emerald-500">{language === 'KO' ? '완료' : 'Completed'}</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all">
                    {language === 'KO' ? '기술 리포트 다운로드' : 'Download Technical Report'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
