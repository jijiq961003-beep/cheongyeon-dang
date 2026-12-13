import React from 'react';
import { Lock } from 'lucide-react';
import { ActiveTab } from './Header';

export type WaitlistInterest = 'saju10' | 'naming' | 'all';

interface PremiumWaitlistSectionProps {
  activeTab: ActiveTab;
  selectedInterest?: WaitlistInterest;
}

const LOCKED_REPORTS = [
  {
    id: 'saju10' as const,
    title: '더 깊은 10년 대운·재물운 상세 리포트',
    description:
      '10년 주기 대운 흐름, 재물·직업 전환기, 주의 시기를 정리한 심층 리포트입니다.',
  },
  {
    id: 'all' as const,
    title: '평생 사주 · 궁합 · 택일 리포트',
    description:
      '두 사람의 오행 상보 궁합과 결혼·개업·출산 길일 택일을 한 번에 확인합니다.',
  },
  {
    id: 'naming' as const,
    title: '맞춤 작명 추천받기 · 개명 작명 리포트',
    description:
      '음양오행·81수리·한자 자원오행과 불용문자까지 검증한 맞춤 이름 10선을 제공합니다.',
  },
];

export const PremiumWaitlistSection: React.FC<PremiumWaitlistSectionProps> = ({
  activeTab,
  selectedInterest,
}) => {
  const isSaju = activeTab === 'saju';
  const accentText = isSaju ? 'text-[#A33827]' : 'text-[#1F352E]';
  const accentBorder = isSaju ? 'border-[#A33827]' : 'border-[#1F352E]';
  const visibleReports = isSaju
    ? LOCKED_REPORTS.filter(
        (card) => card.id === 'saju10' || card.id === 'all'
      )
    : LOCKED_REPORTS.filter((card) => card.id === 'naming');

  return (
    <section
      id="premium-waitlist"
      aria-labelledby="waitlist-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <p className={`font-display text-xs font-semibold ${accentText}`}>
          오픈 예정 상세 리포트
        </p>
        <h2
          id="waitlist-heading"
          className="font-display text-lg font-bold text-[#1E1A16]"
        >
          {isSaju
            ? '더 깊은 사주 · 궁합 · 택일 리포트가 곧 열립니다'
            : '더 정밀한 맞춤 작명 · 개명 리포트가 곧 열립니다'}
        </h2>
        <p className="text-xs text-[#5C5346]">
          {isSaju
            ? '10년 대운·재물운과 평생 사주·궁합·택일 리포트가 순차적으로 공개될 예정입니다.'
            : '출산 시간·한자 자원오행·불용문자까지 검증한 맞춤 작명 리포트가 공개될 예정입니다.'}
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
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  준비 중
                </span>
                <span className="font-display">상세 리포트</span>
              </div>
              <h3 className="font-display mt-3 text-base font-bold text-[#1E1A16]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5346]">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
