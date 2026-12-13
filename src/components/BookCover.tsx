import React from 'react';
import { PageRoute } from './PolicyAndGuideViews';

interface BookCoverProps {
  onOpenBook: () => void;
  onNavigate: (route: PageRoute) => void;
}

const COVER_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/guides', label: '명리·성명학 백과' },
  { route: '/about', label: '청연당 소개' },
  { route: '/privacy', label: '개인정보처리방침' },
  { route: '/terms', label: '이용약관' },
];

export const BookCover: React.FC<BookCoverProps> = ({
  onOpenBook,
  onNavigate,
}) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-[#F3EFE7] px-4 py-5">
      <button
        type="button"
        onClick={onOpenBook}
        aria-label="청연당 표지 터치하여 1장 펼치기"
        className="group relative block w-full max-w-[360px] cursor-pointer text-left transition-transform duration-300 hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#1A2847]"
      >
        {/* 상단·우측으로 살짝 비치는 한지 속지 두께감 */}
        <div
          aria-hidden="true"
          className="absolute -top-3 left-2.5 right-2 h-4 rounded-t-sm border border-[#B89F72] bg-gradient-to-b from-[#E5CF9F] to-[#CEB27E]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-2 bottom-1.5 top-0.5 w-2.5 rounded-r-sm border-y border-r border-[#B89F72] bg-gradient-to-r from-[#D9C08F] to-[#C4A672]"
        />

        {/* 쪽빛 선장본(線裝本) 표지 본체 */}
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-r-[5px] rounded-l-[2px] border border-[#0F1930] bg-gradient-to-br from-[#20335A] via-[#192848] to-[#121D36] shadow-[12px_20px_40px_rgba(24,20,14,0.28)]">
          {/* 미세한 직물·종이결 광택 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.065),transparent_60%)]"
          />

          {/* 좌측 흰 실 오침안정법(五針眼訂法) 제본선 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 top-0 w-10"
          >
            {/* 세로 본 실선 */}
            <div className="absolute bottom-0 left-8 top-0 w-[2px] bg-[#F5F1E8]/90 shadow-[1px_0_0_rgba(0,0,0,0.25)]" />
            {/* 상단 모서리 감김 */}
            <div className="absolute left-0 top-0 h-[2px] w-8 bg-[#F5F1E8]/95" />
            {/* 하단 모서리 감김 */}
            <div className="absolute bottom-0 left-0 h-[2px] w-8 bg-[#F5F1E8]/95" />
            {/* 4곳 가로 바느질 매듭 */}
            {['top-[16%]', 'top-[38%]', 'top-[61%]', 'top-[84%]'].map(
              (topClass) => (
                <div
                  key={topClass}
                  className={`absolute left-0 flex w-8 items-center ${topClass}`}
                >
                  <span className="h-[3px] w-full bg-[#F5F1E8] shadow-[0_1px_1px_rgba(0,0,0,0.35)]" />
                  <span className="-ml-1 h-2 w-2 shrink-0 rounded-full bg-[#0C1426]" />
                </div>
              )
            )}
            {/* 책등 접힘 음영 */}
            <div className="absolute bottom-0 left-9 top-0 w-[1px] bg-black/25" />
          </div>

          {/* 우측 상단 한지 세로 제첨(題籤) 라벨 */}
          <div className="absolute right-8 top-9 w-[80px] border border-[#24201B] bg-[#F6F1E4] p-[4px] shadow-[3px_6px_14px_rgba(10,14,26,0.3)] transition-transform duration-300 group-hover:scale-[1.015]">
            <div className="flex flex-col items-center border border-[#24201B]/80 px-2.5 py-6">
              {/* 세로 '청 연 당' 서예 타이틀 */}
              <div className="flex flex-col items-center gap-4 font-display text-[34px] font-black leading-none text-[#1A1713]">
                <span>청</span>
                <span>연</span>
                <span>당</span>
              </div>

              {/* 하단 주홍 낙관 인장 */}
              <div
                aria-hidden="true"
                className="mt-6 grid h-8 w-8 grid-cols-2 place-items-center rounded-[2px] border border-[#A33827] bg-[#A33827] p-[2px] font-display text-[10px] font-bold leading-none text-[#FAF6EC]"
              >
                <span>淸</span>
                <span>淵</span>
                <span>堂</span>
                <span>印</span>
              </div>
            </div>
          </div>
        </div>
      </button>

      <p className="mt-4 font-display text-sm font-medium tracking-wide text-[#3D352B]">
        표지를 터치하면 1장이 펼쳐집니다
      </p>
      <p className="mt-1 text-center text-[11px] text-[#6B6153]">
        사주팔자 · 오늘의 운세 · 출산 예정일 작명 · 이름 수리 진단
      </p>

      <nav
        aria-label="청연당 서재 및 운영 안내"
        className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-[#D7CCB8] pt-3 text-[11px]"
      >
        {COVER_LINKS.map((item) => (
          <a
            key={item.route}
            href={item.route}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.route);
            }}
            className="font-medium text-[#4A4136] transition-colors hover:text-[#A33827] hover:underline underline-offset-4"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
};
