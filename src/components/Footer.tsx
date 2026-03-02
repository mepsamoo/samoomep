import React from 'react';

interface FooterProps {
  language: 'KO' | 'EN';
  onNavigate?: (view: string, section?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  return (
    <footer className="py-20 px-6 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center font-bold text-black">S</div>
              <span className="text-xl font-display font-bold tracking-tighter">SAMOO MEP</span>
            </div>
            <p className="text-white/40 text-sm max-w-sm leading-relaxed">
              {language === 'KO' ? (
                '(주)삼우엠이피엔지니어링은 하이테크 시설 및 일반 건축물의 기계, 전기, 소방, BIM 엔지니어링 분야에서 글로벌 표준을 선도합니다.'
              ) : (
                'SAMOO MEP Engineering & Consulting leads global standards in mechanical, electrical, fire protection, and BIM engineering for high-tech facilities and general buildings.'
              )}
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-30">{language === 'KO' ? '빠른 링크' : 'Quick Links'}</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><button onClick={() => onNavigate?.('COMPANY', 'history')} className="hover:text-white transition-colors">{language === 'KO' ? '회사소개' : 'Company'}</button></li>
              <li><button onClick={() => onNavigate?.('BUSINESS', 'overview')} className="hover:text-white transition-colors">{language === 'KO' ? '사업영역' : 'Business Areas'}</button></li>
              <li><button onClick={() => onNavigate?.('PROJECTS')} className="hover:text-white transition-colors">{language === 'KO' ? '프로젝트' : 'Projects'}</button></li>
              <li><button onClick={() => onNavigate?.('COMPANY', 'location')} className="hover:text-white transition-colors">{language === 'KO' ? '문의하기' : 'Contact Us'}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-30">{language === 'KO' ? '연락처' : 'Contact'}</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>{language === 'KO' ? '서울특별시 송파구 법원로 128' : '128 Beobwon-ro, Songpa-gu, Seoul'}</li>
              <li>T. 02-1234-5678</li>
              <li>F. 02-1234-5679</li>
              <li>E. smcl@smcl.co.kr</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-white/20 uppercase tracking-widest">
            © 2026 SAMOO MEP ENGINEERING & CONSULTING. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-30">
            <a href="#" className="hover:opacity-100">{language === 'KO' ? '개인정보처리방침' : 'Privacy Policy'}</a>
            <a href="#" className="hover:opacity-100">{language === 'KO' ? '이용약관' : 'Terms of Service'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
