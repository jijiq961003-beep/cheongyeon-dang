import React from 'react';

export type ActiveTab = 'saju' | 'name';

interface HeaderProps {
  activeTab: ActiveTab;
  onOpenCover: () => void;
  onOpenReports: () => void;
  onOpenGuides?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onOpenCover,
  onOpenReports,
  onOpenGuides,
}) => {
  const isSaju = activeTab === 'saju';

  return (
    <header
      className={`sticky top-0 z-30 h-14 border-b backdrop-blur-md transition-colors duration-200 ${
        isSaju
          ? 'border-[#D7CCB8] bg-[#FBF8F1]/95'
          : 'border-[#CFC7B4] bg-[#F7F3E9]/95'
      }`}
    >
      <div className="mx-auto flex h-full w-full items-center justify-between gap-2 px-4">
        <button
          type="button"
          onClick={onOpenCover}
          className="font-display text-lg font-bold tracking-tight text-[#1E1A16] whitespace-nowrap shrink-0 hover:text-[#A33827] transition-colors"
        >
          청연당
        </button>

        <div className="flex items-center gap-2">
          {onOpenGuides && (
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onOpenGuides();
              }}
              className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-md border border-[#CFC3AE] bg-[#FCF9F2] px-2.5 py-1.5 text-xs font-semibold text-[#3D352B] transition-colors hover:border-[#A33827] hover:text-[#A33827]"
            >
              명리 백과
            </a>
          )}

          <button
            type="button"
            onClick={onOpenReports}
            className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold text-[#FAF6EC] transition-colors ${
              isSaju
                ? 'border-[#1B1917] bg-[#1B1917] hover:bg-[#2F2A25]'
                : 'border-[#1F352E] bg-[#1F352E] hover:bg-[#162721]'
            }`}
          >
            상세 리포트
          </button>
        </div>
      </div>
    </header>
  );
};
