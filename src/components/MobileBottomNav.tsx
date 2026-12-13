import React from 'react';
import { BookMarked, Compass, Stamp } from 'lucide-react';
import { ActiveTab } from './Header';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  isOnReportsChapter: boolean;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenReports: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  isOnReportsChapter,
  onSelectTab,
  onOpenReports,
}) => {
  const isSaju = activeTab === 'saju';

  return (
    <nav
      aria-label="하단 빠른 이동"
      className={`fixed bottom-0 left-1/2 z-40 w-full max-w-[440px] -translate-x-1/2 border-t backdrop-blur-md sm:border-x ${
        isSaju
          ? 'border-[#D7CCB8] bg-[#FBF8F1]/95'
          : 'border-[#CFC7B4] bg-[#F7F3E9]/95'
      }`}
    >
      <div className="grid h-14 grid-cols-3 items-center">
        <button
          type="button"
          onClick={() => onSelectTab('saju')}
          aria-current={isSaju && !isOnReportsChapter ? 'page' : undefined}
          className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
            isSaju && !isOnReportsChapter ? 'text-[#A33827]' : 'text-[#5C5346]'
          }`}
        >
          <Compass className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">사주풀이</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('name')}
          aria-current={!isSaju && !isOnReportsChapter ? 'page' : undefined}
          className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
            !isSaju && !isOnReportsChapter ? 'text-[#1F352E]' : 'text-[#5C5346]'
          }`}
        >
          <Stamp className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">작명·이름진단</span>
        </button>

        <button
          type="button"
          onClick={onOpenReports}
          aria-current={isOnReportsChapter ? 'page' : undefined}
          className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
            isOnReportsChapter
              ? isSaju
                ? 'text-[#A33827]'
                : 'text-[#1F352E]'
              : 'text-[#5C5346] hover:text-[#1E1A16]'
          }`}
        >
          <BookMarked className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">상세 리포트</span>
        </button>
      </div>
    </nav>
  );
};
