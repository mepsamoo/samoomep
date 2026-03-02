import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface BusinessArea {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn?: string;
  icon: string;
  image: string;
}

export const BUSINESS_AREAS: BusinessArea[] = [
  {
    id: 'overview',
    title: '사업개요',
    titleEn: 'Business Overview',
    description: '통합 MEP 엔지니어링 솔루션의 비전과 전략을 제시합니다.',
    descriptionEn: 'Presenting the vision and strategy for integrated MEP engineering solutions.',
    icon: 'LayoutDashboard',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'mechanical',
    title: '기계 설비설계',
    titleEn: 'Mechanical Engineering',
    description: '고효율 공조 및 열원 시스템을 통한 에너지 최적화 설계를 수행합니다.',
    descriptionEn: 'Perform energy-optimized design through high-efficiency HVAC and heat source systems.',
    icon: 'Settings',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'electrical',
    title: '전기통신 설비설계',
    titleEn: 'Electrical & ICT',
    description: '안정적인 전력 공급과 지능형 정보통신 인프라를 구축합니다.',
    descriptionEn: 'Establish stable power supply and intelligent ICT infrastructure.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fire',
    title: '소방 설비설계',
    titleEn: 'Fire Protection',
    description: '최첨단 시뮬레이션을 기반으로 인명과 자산을 보호하는 안전 설계를 제공합니다.',
    descriptionEn: 'Provide safety design that protects lives and assets based on state-of-the-art simulations.',
    icon: 'ShieldAlert',
    image: 'https://images.unsplash.com/photo-1516546453174-5e1098a4b4af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hightech',
    title: '하이테크 설비설계',
    titleEn: 'High-Tech Facilities',
    description: '반도체, 배터리 플랜트를 위한 초정밀 클린룸 및 UPW 시스템 엔지니어링.',
    descriptionEn: 'Ultra-precision cleanroom and UPW system engineering for semiconductor and battery plants.',
    icon: 'Cpu',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tab',
    title: 'TAB & 커미셔닝',
    titleEn: 'T.A.B & Commissioning',
    description: '정밀 측정을 통한 시스템 성능 검증 및 최적 운전 상태를 확보합니다.',
    descriptionEn: 'Secure optimal operating conditions and system performance verification through precision measurement.',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'supervision',
    title: '감리',
    titleEn: 'Supervision',
    description: '철저한 품질 관리와 공정 감독으로 설계 의도를 완벽히 구현합니다.',
    descriptionEn: 'Perfectly implement design intent through thorough quality control and process supervision.',
    icon: 'Eye',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bim',
    title: 'BIM',
    titleEn: 'BIM Engineering',
    description: '디지털 트윈 기반의 3D 모델링으로 생애주기 통합 관리를 실현합니다.',
    descriptionEn: 'Realize integrated life cycle management through 3D modeling based on digital twins.',
    icon: 'Box',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'rnd',
    title: '연구소',
    titleEn: 'R&D Center',
    description: '지속 가능한 미래를 위한 친환경 기술 및 특허 공법을 연구합니다.',
    descriptionEn: 'Researching eco-friendly technologies and patented methods for a sustainable future.',
    icon: 'FlaskConical',
    image: 'https://images.unsplash.com/photo-1532187863486-abf51ad9909e?auto=format&fit=crop&q=80&w=800'
  }
];
