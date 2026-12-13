import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ActiveTab } from './Header';

export type WaitlistInterest = 'saju10' | 'naming' | 'all';

interface PremiumWaitlistSectionProps {
  activeTab: ActiveTab;
  selectedInterest?: WaitlistInterest;
  onOpenGuides?: () => void;
}

const REPORT_GUIDES = [
  {
    id: 'saju10' as const,
    tag: '심화 해석 기준',
    title: '더 깊은 10년 대운·재물운 상세 리포트',
    description:
      '10년 주기 대운 흐름, 재물·직업 전환기, 주의 시기를 살필 때 확인해야 할 핵심 명리 기준입니다.',
    tip: '스스로 살피는 법: 2장 사주 원국에서 내 일간과 월지(계절)의 강약을 먼저 확인한 뒤, 부족한 오행이 들어오는 해를 기회 시기로 삼아 보세요.',
  },
  {
    id: 'all' as const,
    tag: '상보 궁합 · 택일',
    title: '평생 사주 · 궁합 · 택일 리포트',
    description:
      '두 사람의 오행 상보 궁합과 결혼·개업·출산 길일 택일을 한 번에 점검하는 방법입니다.',
    tip: '스스로 살피는 법: 서로의 사주에서 부족한 오행을 상대방이 넉넉히 갖추고 있는지 비교하면 관계의 조화점을 쉽게 찾을 수 있습니다.',
  },
  {
    id: 'naming' as const,
    tag: '성명학 정밀 기준',
    title: '맞춤 작명 추천받기 · 개명 작명 리포트',
    description:
      '음양오행·81수리·한자 자원오행과 불용문자까지 균형 있게 검증해 좋은 이름을 고르는 기준입니다.',
    tip: '스스로 살피는 법: 앞선 장에서 추천된 이름의 한글 초성 발음 상생과 성씨 획수의 음양(홀·짝) 교차 배치를 먼저 확인하고, 출생 시(時柱) 확정 후 최종 한자 원획수를 맞추세요.',
  },
];

export const PremiumWaitlistSection: React.FC<PremiumWaitlistSectionProps> = ({
  activeTab,
  selectedInterest,
  onOpenGuides,
}) => {
  const isSaju = activeTab === 'saju';
  const accentText = isSaju ? 'text-[#A33827]' : 'text-[#1F352E]';
  const accentBorder = isSaju ? 'border-[#A33827]' : 'border-[#1F352E]';
  const visibleReports = isSaju
    ? REPORT_GUIDES.filter(
        (card) => card.id === 'saju10' || card.id === 'all'
      )
    : REPORT_GUIDES.filter((card) => card.id === 'naming');

  return (
    <section
      id="premium-waitlist"
      aria-labelledby="waitlist-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <p className={`font-display text-xs font-semibold ${accentText}`}>
          심화 풀이 · 성명학 안내
        </p>
        <h2
          id="waitlist-heading"
          className="font-display text-lg font-bold text-[#1E1A16]"
        >
          {isSaju
            ? '대운·궁합·택일까지 스스로 읽어 보는 심화 기준'
            : '맞춤 작명과 개명 시 꼭 점검할 3가지 원칙'}
        </h2>
        <p className="text-xs leading-relaxed text-[#5C5346]">
          {isSaju
            ? '기본 사주 원국과 올해 키워드를 확인한 뒤, 아래 명리 원칙을 함께 살피면 장기 흐름까지 입체적으로 이해할 수 있습니다.'
            : '추천 이름의 발음 오행과 81수리 4격 결과를 바탕으로 한자 자원오행과 음양 균형까지 꼼꼼히 점검해 보세요.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {visibleReports.map((card) => {
          const isFocused = selectedInterest === card.id;
          return (
            <div
              key={card.id}
              className={`joseon-plate flex flex-col justify-between rounded-lg border p-4 transition-colors ${
                isFocused
                  ? `${accentBorder} bg-[#FCF9F2]`
                  : 'border-[#CFC3AE] bg-[#FAF6EC]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#E4DAC6] pb-2 text-xs text-[#5C5346]">
                <span className={`inline-flex items-center gap-1 font-semibold ${accentText}`}>
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {card.tag}
                </span>
                <span className="font-display">심화 해설</span>
              </div>
              <h3 className="font-display mt-3 text-base font-bold text-[#1E1A16]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5346]">
                {card.description}
              </p>
              <p className="mt-3 rounded-md border border-[#DFD4C0] bg-[#F4ECE0] p-2.5 text-xs leading-relaxed text-[#2F2922]">
                {card.tip}
              </p>
            </div>
          );
        })}
      </div>

      {onOpenGuides && (
        <a
          href="/guides"
          onClick={(e) => {
            e.preventDefault();
            onOpenGuides();
          }}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md border px-4 py-2.5 text-xs font-semibold transition-colors ${
            isSaju
              ? 'border-[#1B1917] bg-[#FCF9F2] text-[#1E1A16] hover:bg-[#1B1917] hover:text-[#FAF6EC]'
              : 'border-[#1F352E] bg-[#FCF9F2] text-[#1F352E] hover:bg-[#1F352E] hover:text-[#FAF6EC]'
          }`}
        >
          <span>명리·성명학 해설 백과 전문 읽기</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </section>
  );
};
