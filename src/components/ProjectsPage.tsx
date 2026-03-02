import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, Filter, ExternalLink, MapPin, X, FileText, Calendar, Globe } from 'lucide-react';
import { GlassCard } from './GlassCard';
import * as Icons from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  location: string;
  locationEn: string;
  image: string;
  tags: string[];
  description?: string;
  descriptionEn?: string;
  area?: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Global Semiconductor Fab P3",
    category: "High-Tech",
    year: "2025",
    location: "대한민국 평택",
    locationEn: "Pyeongtaek, Korea",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    tags: ["UPW", "Cleanroom", "BIM 4D"],
    description: "최첨단 반도체 제조 시설을 위한 통합 MEP 엔지니어링 솔루션. BIM 기반 정밀 설계로 시공 효율을 극대화했습니다.",
    descriptionEn: "Integrated MEP engineering solution for state-of-the-art semiconductor manufacturing facilities. Maximized construction efficiency through BIM-based precision design.",
    area: "120,000 m²"
  },
  {
    id: 2,
    title: "EV Battery Gigafactory",
    category: "Industrial",
    year: "2024",
    location: "미국 조지아",
    locationEn: "Georgia, USA",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    tags: ["Dry Room", "HVAC", "Power System"],
    description: "대규모 배터리 생산 라인을 위한 초정밀 건조룸(Dry Room) 및 전력 계통 설계 프로젝트입니다.",
    descriptionEn: "Ultra-precision dry room and power system design project for large-scale battery production lines.",
    area: "85,000 m²"
  },
  {
    id: 3,
    title: "Data Center Prime Seoul",
    category: "ICT",
    year: "2024",
    location: "대한민국 서울",
    locationEn: "Seoul, Korea",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    tags: ["Cooling", "UPS", "Fire Protection"],
    description: "24/7 무중단 운영을 위한 고효율 냉각 시스템 및 이중화 전력 인프라 구축 설계.",
    descriptionEn: "High-efficiency cooling system and redundant power infrastructure design for 24/7 non-stop operation.",
    area: "32,000 m²"
  },
  {
    id: 4,
    title: "Bio-Pharma R&D Center",
    category: "High-Tech",
    year: "2023",
    location: "대한민국 인천",
    locationEn: "Incheon, Korea",
    image: "https://images.unsplash.com/photo-1532187863486-abf51ad9909e?auto=format&fit=crop&q=80&w=800",
    tags: ["GMP", "Lab Gas", "Validation"],
    description: "글로벌 GMP 기준을 충족하는 바이오 의약품 연구 시설의 특수 설비 엔지니어링.",
    descriptionEn: "Special equipment engineering for biopharmaceutical research facilities meeting global GMP standards.",
    area: "15,000 m²"
  },
  {
    id: 5,
    title: "Smart Logistics Hub",
    category: "Industrial",
    year: "2023",
    location: "대한민국 부산",
    locationEn: "Busan, Korea",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    tags: ["Automation", "Solar", "MEP"],
    description: "자동화 물류 시스템과 친환경 에너지 솔루션이 결합된 스마트 물류 거점 설계.",
    descriptionEn: "Smart logistics hub design combining automated logistics systems and eco-friendly energy solutions.",
    area: "58,000 m²"
  },
  {
    id: 6,
    title: "Corporate HQ Tower",
    category: "Commercial",
    year: "2022",
    location: "대한민국 서울",
    locationEn: "Seoul, Korea",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    tags: ["LEED Gold", "Smart Building", "HVAC"],
    description: "친환경 건축물 인증(LEED Gold)을 획득한 지능형 오피스 빌딩의 통합 설비 설계.",
    descriptionEn: "Integrated facility design for an intelligent office building that obtained eco-friendly building certification (LEED Gold).",
    area: "42,000 m²"
  }
];

const CATEGORIES = ["All", "High-Tech", "Industrial", "ICT", "Commercial"];

export const ProjectsPage: React.FC<{ onBack: () => void; language: 'KO' | 'EN' }> = ({ onBack, language }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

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
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Projects Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/40 to-[#050505]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              {language === 'KO' ? '홈으로 돌아가기' : 'Back to Home'}
            </button>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">{language === 'KO' ? '프로젝트' : 'Projects'}</h1>
            <p className="text-white/50 text-lg max-w-xl">
              {language === 'KO' ? (
                'SMCL이 수행한 국내외 주요 엔지니어링 프로젝트 실적입니다. 우리는 기술적 난이도가 높은 하이테크 시설부터 대규모 산업 플랜트까지 최상의 품질을 제공합니다.'
              ) : (
                'Major domestic and international engineering project achievements performed by SMCL. We provide the highest quality from high-tech facilities with high technical difficulty to large-scale industrial plants.'
              )}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? "bg-white text-black" 
                    : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <GlassCard className="p-0 overflow-hidden group h-full flex flex-col relative">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {project.year}
                    </div>
                    
                    {/* Hover Overlay with Button */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedProject(project)}
                        className="px-6 py-3 bg-emerald-500 text-white font-bold rounded-full text-xs flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-lg"
                      >
                        {language === 'KO' ? '상세 보기' : 'View Project Details'} <ExternalLink size={14} />
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-500 mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-emerald-400 transition-all">
                      {project.title}
                    </h3>
                    <div className="text-xs text-white/40 mb-6 flex items-center gap-2">
                      <Icons.MapPin size={12} /> {language === 'KO' ? project.location : project.locationEn}
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold uppercase tracking-wider text-white/40">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-panel max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-8 md:p-12 relative"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="grid lg:grid-cols-2 gap-12">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-panel">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="text-xs font-bold uppercase tracking-[0.4em] text-emerald-500 mb-4">
                    {selectedProject.category} Case Study
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 leading-tight">
                    {selectedProject.title}
                  </h2>
                  <p className="text-white/60 leading-relaxed mb-8 text-lg font-light">
                    {language === 'KO' ? selectedProject.description : selectedProject.descriptionEn} {language === 'KO' ? 'SMCL의 고도화된 기술력을 바탕으로 프로젝트의 모든 요구사항을 완벽하게 충족시켰습니다.' : 'SMCL perfectly met all project requirements based on advanced technology.'}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                        <Calendar size={12} /> {language === 'KO' ? '연도' : 'Year'}
                      </div>
                      <div className="text-sm font-bold">{selectedProject.year}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                        <Globe size={12} /> {language === 'KO' ? '위치' : 'Location'}
                      </div>
                      <div className="text-sm font-bold">{language === 'KO' ? selectedProject.location : selectedProject.locationEn}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                        <FileText size={12} /> {language === 'KO' ? '면적' : 'Area'}
                      </div>
                      <div className="text-sm font-bold">{selectedProject.area || "N/A"}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                        <Icons.Shield size={12} /> {language === 'KO' ? '상태' : 'Status'}
                      </div>
                      <div className="text-sm font-bold text-emerald-500">{language === 'KO' ? '완료' : 'Completed'}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="mt-auto w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-emerald-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
                    {language === 'KO' ? '기술 리포트 다운로드' : 'Download Technical Report'} <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
