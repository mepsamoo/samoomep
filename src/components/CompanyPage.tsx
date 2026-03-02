import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Phone, Mail, Clock, Users, Award, Target, TrendingUp } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface CompanyPageProps {
  onBack: () => void;
  initialSection?: string;
  language: 'KO' | 'EN';
}

export const CompanyPage: React.FC<CompanyPageProps> = ({ onBack, initialSection = 'history', language }) => {
  const [activeTab, setActiveTab] = useState(initialSection);

  const tabs = [
    { id: 'history', label: '회사연혁', labelEn: 'History' },
    { id: 'ceo', label: 'CEO 인사말', labelEn: 'CEO Message' },
    { id: 'team', label: '임직원소개', labelEn: 'Our Team' },
    { id: 'org', label: '조직도', labelEn: 'Organization' },
    { id: 'location', label: '오시는 길', labelEn: 'Location' },
  ];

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
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Company Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/40 to-[#050505]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            {language === 'KO' ? '홈으로 돌아가기' : 'Back to Home'}
          </button>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">{language === 'KO' ? '회사소개' : 'Company'}</h1>
          <p className="text-white/50 text-lg max-w-xl">
            {language === 'KO' ? (
              'SMCL은 정밀 엔지니어링의 가치를 실현하며, 더 나은 미래 인프라를 위한 기술적 권위를 지향합니다.'
            ) : (
              'SMCL realizes the value of precision engineering and aims for technical authority for better future infrastructure.'
            )}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-white/10 pb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-start gap-1 transition-all group ${
                activeTab === tab.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest">{tab.labelEn}</span>
              <span className="text-lg font-bold">{language === 'KO' ? tab.label : tab.labelEn}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="h-[2px] w-full bg-white mt-2"
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <div className="min-h-[60vh]">
          {activeTab === 'history' && <HistorySection language={language} />}
          {activeTab === 'ceo' && <CeoSection language={language} />}
          {activeTab === 'team' && <TeamSection language={language} />}
          {activeTab === 'org' && <OrgSection language={language} />}
          {activeTab === 'location' && <LocationSection language={language} />}
        </div>
      </div>
    </motion.div>
  );
};

const HistorySection = ({ language }: { language: 'KO' | 'EN' }) => (
  <div className="space-y-20">
    {[
      {
        year: '2021 - 2026',
        title: language === 'KO' ? '글로벌 엔지니어링 도약기' : 'Global Engineering Leap',
        items: language === 'KO' ? [
          '2026: Glassmorphism 2.0 기반 디지털 트윈 시스템 구축',
          '2024: 미국 조지아 배터리 공장 MEP 설계 수주',
          '2022: 하이테크 설비 특화 연구소 설립',
          '2021: 글로벌 강소기업 엔지니어링 부문 선정'
        ] : [
          '2026: Digital Twin system based on Glassmorphism 2.0',
          '2024: MEP design for EV battery plant in Georgia, USA',
          '2022: Established specialized R&D center for high-tech facilities',
          '2021: Selected as Global Small Giant in Engineering'
        ]
      },
      {
        year: '2015 - 2020',
        title: language === 'KO' ? '사업 다각화 및 기술 고도화' : 'Business Diversification',
        items: language === 'KO' ? [
          '2020: BIM 4D 시뮬레이션 공법 특허 등록',
          '2018: 반도체 클린룸 전용 UPW 시스템 독자 개발',
          '2016: 베트남 하노이 지사 설립',
          '2015: ISO 9001/14001 통합 인증 획득'
        ] : [
          '2020: Patent registration for BIM 4D simulation method',
          '2018: Independent development of UPW system for cleanrooms',
          '2016: Established Hanoi branch, Vietnam',
          '2015: Obtained ISO 9001/14001 integrated certification'
        ]
      },
      {
        year: '2000 - 2014',
        title: language === 'KO' ? '창업 및 기반 구축기' : 'Founding & Foundation',
        items: language === 'KO' ? [
          '2014: 삼우엠이피엔지니어링 법인 전환',
          '2010: 국내 주요 데이터센터 MEP 설계 표준 수립',
          '2005: 소방방재 전문 설계 면허 취득',
          '2000: SMCL 엔지니어링 설립'
        ] : [
          '2014: Incorporated as Samoo MEP Engineering',
          '2010: Established MEP design standards for major data centers',
          '2005: Obtained specialized fire protection design license',
          '2000: Founded SMCL Engineering'
        ]
      }
    ].map((period, i) => (
      <motion.div 
        key={i}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="grid md:grid-cols-[200px_1fr] gap-12"
      >
        <div className="text-3xl font-display font-bold text-gradient">{period.year}</div>
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">{period.title}</h3>
          <ul className="space-y-4">
            {period.items.map((item, j) => (
              <li key={j} className="flex items-start gap-4 text-white/60">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    ))}
  </div>
);

const CeoSection = ({ language }: { language: 'KO' | 'EN' }) => (
  <div className="grid lg:grid-cols-2 gap-20 items-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="aspect-[3/4] rounded-[3rem] overflow-hidden glass-panel p-2"
    >
      <img 
        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
        alt="CEO"
        className="w-full h-full object-cover rounded-[2.5rem] opacity-80"
        referrerPolicy="no-referrer"
      />
    </motion.div>
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-[0.4em] opacity-40">CEO Message</div>
        <h2 className="text-4xl font-display font-bold leading-tight">
          {language === 'KO' ? (
            <>
              "기술의 정밀함이 <br /> 인류의 안전을 설계합니다."
            </>
          ) : (
            <>
              "Precision in technology <br /> designs human safety."
            </>
          )}
        </h2>
      </div>
      <div className="space-y-6 text-white/60 leading-relaxed text-lg font-light">
        {language === 'KO' ? (
          <>
            <p>
              안녕하십니까, SMCL 대표이사입니다. 
              우리는 지난 25년간 보이지 않는 곳에서 건축물의 생명을 불어넣는 
              MEP 엔지니어링의 본질에 집중해 왔습니다.
            </p>
            <p>
              급변하는 하이테크 산업 환경 속에서, SMCL은 단순한 설계를 넘어 
              디지털 트윈과 BIM을 통한 생애주기 통합 관리를 지향합니다. 
              우리의 정밀함은 고객의 자산을 보호하고, 지속 가능한 미래를 만드는 
              가장 강력한 도구입니다.
            </p>
            <p>
              앞으로도 SMCL은 글로벌 엔지니어링 파트너로서 
              기술적 권위와 신뢰를 지켜나갈 것을 약속드립니다.
            </p>
          </>
        ) : (
          <>
            <p>
              Greetings, I am the CEO of SMCL. 
              For the past 25 years, we have focused on the essence of MEP engineering, 
              breathing life into buildings from behind the scenes.
            </p>
            <p>
              In a rapidly changing high-tech industrial environment, SMCL aims for 
              integrated life cycle management through digital twins and BIM, going beyond simple design. 
              Our precision is the most powerful tool for protecting customer assets and creating a sustainable future.
            </p>
            <p>
              SMCL promises to maintain technical authority and trust as a global engineering partner.
            </p>
          </>
        )}
      </div>
      <div className="pt-8">
        <div className="text-xl font-bold">{language === 'KO' ? '대표이사 홍길동' : 'CEO Gildong Hong'}</div>
        <div className="text-xs uppercase tracking-widest opacity-40 mt-1">CEO, SAMOO MEP Engineering</div>
      </div>
    </div>
  </div>
);

const TeamSection = ({ language }: { language: 'KO' | 'EN' }) => (
  <div className="space-y-16">
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { 
          role: 'Mechanical Lead', 
          name: language === 'KO' ? '김철수' : 'Chul-soo Kim', 
          desc: language === 'KO' ? '20년 경력의 공조 시스템 전문가' : 'HVAC system expert with 20 years of experience' 
        },
        { 
          role: 'Electrical Lead', 
          name: language === 'KO' ? '이영희' : 'Young-hee Lee', 
          desc: language === 'KO' ? '하이테크 전력 인프라 설계 권위자' : 'Authority in high-tech power infrastructure design' 
        },
        { 
          role: 'BIM Director', 
          name: language === 'KO' ? '박지민' : 'Ji-min Park', 
          desc: language === 'KO' ? '디지털 트윈 통합 공정 관리 전문가' : 'Digital twin integrated process management expert' 
        }
      ].map((member, i) => (
        <GlassCard key={i} delay={i * 0.1} className="text-center p-12">
          <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 mx-auto mb-6 flex items-center justify-center">
            <Users size={32} className="opacity-40" />
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2">{member.role}</div>
          <div className="text-xl font-bold mb-4">{member.name}</div>
          <p className="text-sm text-white/40 leading-relaxed">{member.desc}</p>
        </GlassCard>
      ))}
    </div>
    <div className="glass-panel p-12 rounded-[2.5rem] text-center">
      <h3 className="text-2xl font-bold mb-6">{language === 'KO' ? '전문가 그룹 구성' : 'Expert Group Composition'}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: language === 'KO' ? '기술사' : 'PE', count: '15' },
          { label: language === 'KO' ? '박사/석사' : 'PhD/MS', count: '42' },
          { label: language === 'KO' ? 'BIM 전문가' : 'BIM Experts', count: '85' },
          { label: language === 'KO' ? '현장 감리단' : 'Supervisors', count: '120' }
        ].map((stat, i) => (
          <div key={i}>
            <div className="text-3xl font-display font-bold mb-1">{stat.count}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const OrgSection = ({ language }: { language: 'KO' | 'EN' }) => (
  <div className="max-w-4xl mx-auto">
    <div className="space-y-12">
      <div className="flex justify-center">
        <GlassCard className="px-12 py-6 text-center border-emerald-500/30">
          <div className="text-sm font-bold uppercase tracking-widest opacity-40 mb-1">Board of Directors</div>
          <div className="text-xl font-bold">{language === 'KO' ? '이사회 / 대표이사' : 'Board / CEO'}</div>
        </GlassCard>
      </div>
      
      <div className="w-px h-12 bg-white/10 mx-auto" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            title: language === 'KO' ? '경영지원본부' : 'Management Support', 
            subs: language === 'KO' ? ['인사/총무', '재무회계', '전략기획'] : ['HR/Admin', 'Finance', 'Strategy'] 
          },
          { 
            title: language === 'KO' ? '엔지니어링본부' : 'Engineering Division', 
            subs: language === 'KO' ? ['기계설비실', '전기통신실', '소방방재실'] : ['Mechanical', 'Electrical', 'Fire Protection'] 
          },
          { 
            title: language === 'KO' ? '기술혁신본부' : 'Tech Innovation', 
            subs: language === 'KO' ? ['BIM센터', '하이테크연구소', 'T.A.B팀'] : ['BIM Center', 'High-Tech R&D', 'T.A.B Team'] 
          }
        ].map((dept, i) => (
          <div key={i} className="space-y-6">
            <GlassCard className="p-6 text-center bg-white/5">
              <div className="font-bold">{dept.title}</div>
            </GlassCard>
            <div className="space-y-3">
              {dept.subs.map((sub, j) => (
                <div key={j} className="text-center py-3 px-4 rounded-xl border border-white/5 text-xs text-white/40 hover:bg-white/5 transition-colors">
                  {sub}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const LocationSection = ({ language }: { language: 'KO' | 'EN' }) => (
  <div className="grid lg:grid-cols-[1fr_400px] gap-12">
    <div className="aspect-video rounded-3xl overflow-hidden glass-panel relative group">
      {/* Placeholder for Map */}
      <img 
        src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
        alt="Map Placeholder"
        className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
            <MapPin size={24} />
          </div>
          <div>
            <div className="font-bold">SMCL Headquarters</div>
            <div className="text-xs opacity-60">{language === 'KO' ? '송파구 법원로 128, SK V1 GL메트로시티' : '128 Beobwon-ro, Songpa-gu, SK V1 GL Metro City'}</div>
          </div>
        </div>
      </div>
    </div>
    
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">{language === 'KO' ? '연락처' : 'Contact Info'}</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
              <MapPin size={18} className="opacity-40" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">{language === 'KO' ? '주소' : 'Address'}</div>
              <div className="text-sm leading-relaxed text-white/80">
                {language === 'KO' ? (
                  <>서울특별시 송파구 법원로 128, <br /> SK V1 GL메트로시티 A동 1201호</>
                ) : (
                  <>#1201, Building A, SK V1 GL Metro City, <br /> 128 Beobwon-ro, Songpa-gu, Seoul</>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
              <Phone size={18} className="opacity-40" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">{language === 'KO' ? '전화' : 'Phone'}</div>
              <div className="text-sm text-white/80">02-1234-5678</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
              <Mail size={18} className="opacity-40" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">{language === 'KO' ? '이메일' : 'Email'}</div>
              <div className="text-sm text-white/80">contact@smcl.co.kr</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-8 glass-panel rounded-2xl space-y-4">
        <div className="flex items-center gap-2 text-emerald-500">
          <Clock size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">{language === 'KO' ? '업무 시간' : 'Business Hours'}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="opacity-40">{language === 'KO' ? '월 - 금' : 'Mon - Fri'}</div>
          <div className="text-right">09:00 - 18:00</div>
          <div className="opacity-40">{language === 'KO' ? '주말' : 'Weekend'}</div>
          <div className="text-right text-white/20">{language === 'KO' ? '휴무' : 'Closed'}</div>
        </div>
      </div>
    </div>
  </div>
);
