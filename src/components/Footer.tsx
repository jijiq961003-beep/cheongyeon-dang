import React from 'react';
import { PageRoute } from './PolicyAndGuideViews';

interface FooterProps {
  activeRoute?: PageRoute;
  hasBottomNav?: boolean;
  onNavigate?: (route: PageRoute) => void;
}

const FOOTER_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/guides', label: '명리·성명학 백과' },
  { route: '/about', label: '청연당 소개' },
  { route: '/privacy', label: '개인정보처리방침' },
  { route: '/terms', label: '이용약관' },
];

export const Footer: React.FC<FooterProps> = ({
  activeRoute = '/',
  hasBottomNav = true,
  onNavigate,
}) => {
  return (
    <footer
      className={`mt-auto border-t border-[#D7CCB8] bg-[#EDE5D4]/75 ${
        hasBottomNav ? 'pb-20' : 'pb-6'
      }`}
    >
      <div className="space-y-3 px-4 py-5 text-xs text-[#5C5346]">
        <nav
          aria-label="청연당 안내 및 정책 메뉴"
          className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5"
        >
          {FOOTER_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(item.route);
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors hover:text-[#A33827] ${
                  isActive
                    ? 'font-bold text-[#A33827] underline underline-offset-4'
                    : 'font-medium text-[#3D352B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-[#D7CCB8]/80 pt-3">
          <p className="font-display">
            청연당 · 본 풀이는 전통 명리학과 성명학 기반의 참고용 해석입니다.
          </p>
          <p className="tabular-nums text-[11px] text-[#6B6153]">
            © 2026 청연당 · 문의 jijiq961003@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
};
