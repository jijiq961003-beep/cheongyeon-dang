import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  BIRTH_TIME_OPTIONS,
  BirthTimeKey,
  CalendarType,
  Gender,
  SajuResult,
} from '../utils/sajuEngine';
import {
  PremiumWaitlistSection,
  WaitlistInterest,
} from './PremiumWaitlistSection';

export type SajuChapter = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface SajuInputState {
  name: string;
  birthDate: string;
  calendarType: CalendarType;
  birthTime: BirthTimeKey;
  gender: Gender;
}

export const SAJU_CHAPTERS: {
  num: SajuChapter;
  shortLabel: string;
  title: string;
}[] = [
  { num: 1, shortLabel: '1장', title: '정보 입력' },
  { num: 2, shortLabel: '2장', title: '사주 원국 · 오행' },
  { num: 3, shortLabel: '3장', title: '이름 × 사주 조화' },
  { num: 4, shortLabel: '4장', title: '오늘의 운세' },
  { num: 5, shortLabel: '5장', title: '기본 성향' },
  { num: 6, shortLabel: '6장', title: '올해의 핵심 키워드' },
  { num: 7, shortLabel: '7장', title: '심화 해설 · 상세 리포트' },
];

interface SajuWorkspaceProps {
  input: SajuInputState;
  onChangeInput: (patch: Partial<SajuInputState>) => void;
  errorMsg: string;
  chapter: SajuChapter;
  result: SajuResult | null;
  selectedInterest: WaitlistInterest;
  onSubmit: (e: React.FormEvent) => void;
  onGoToChapter: (nextChapter: SajuChapter) => void;
  onOpenGuides?: () => void;
}

export const SajuWorkspace: React.FC<SajuWorkspaceProps> = ({
  input,
  onChangeInput,
  errorMsg,
  chapter,
  result,
  selectedInterest,
  onSubmit,
  onGoToChapter,
  onOpenGuides,
}) => {
  const currentMeta = SAJU_CHAPTERS[chapter - 1];
  const prevChapter: SajuChapter | null =
    chapter === 1
      ? null
      : chapter === 7 && !result
        ? 1
        : ((chapter - 1) as SajuChapter);
  const nextChapter: SajuChapter | null =
    chapter < 7 && (result || chapter === 6)
      ? ((chapter + 1) as SajuChapter)
      : null;

  return (
    <section aria-labelledby="saju-section-heading" className="space-y-3">
      {/* 2~7장 또는 결과가 있을 때 표시되는 책갈피 목차 바 */}
      {(chapter > 1 || result !== null) && (
        <div className="rounded-lg border border-[#CFC3AE] bg-[#EAE1CF] p-2.5">
          <div className="mb-2 flex items-center justify-between px-0.5 text-xs">
            <span className="font-display font-bold text-[#1E1A16]">
              제{chapter}장 · {currentMeta.title}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-[#5C5346]">
              {chapter} / 7장
            </span>
          </div>
          <div
            role="tablist"
            aria-label="사주풀이 장별 이동"
            className="grid grid-cols-7 gap-1"
          >
            {SAJU_CHAPTERS.map((item) => {
              const isActive = chapter === item.num;
              const isDisabled =
                item.num >= 2 && item.num <= 6 && result === null;
              return (
                <button
                  key={item.num}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-label={`${item.shortLabel} ${item.title}`}
                  disabled={isDisabled}
                  onClick={() => onGoToChapter(item.num)}
                  className={`min-h-[34px] rounded px-1 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1B1917] text-[#FAF6EC]'
                      : isDisabled
                        ? 'cursor-not-allowed bg-[#E2D8C4]/60 text-[#9B907E]'
                        : 'bg-[#FCF9F2] text-[#1E1A16] hover:bg-[#FAF6EC] hover:text-[#A33827]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {chapter === 1 && (
        <div className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4">
          <div className="border-b border-[#DFD4C0] pb-3">
            <h3
              id="saju-section-heading"
              className="font-display text-base font-bold text-[#1E1A16]"
            >
              내 정보 입력 (이름 포함)
            </h3>
          </div>

          <form onSubmit={onSubmit} noValidate className="mt-4 space-y-3.5">
            {/* 이름 */}
            <div className="space-y-1.5">
              <label
                htmlFor="saju-user-name"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1A16]"
              >
                <User className="h-3.5 w-3.5 text-[#5C5346]" aria-hidden="true" />
                이름 (한글)
              </label>
              <input
                id="saju-user-name"
                type="text"
                maxLength={6}
                placeholder="예: 김지우 (선택)"
                value={input.name}
                onChange={(e) => onChangeInput({ name: e.target.value })}
                className="min-h-[46px] w-full rounded-md border border-[#C8BBA4] bg-[#F6F1E6] px-3.5 py-2 text-sm text-[#1E1A16] placeholder:text-[#7D7364] focus:border-[#A33827] focus:bg-white focus:outline-none"
              />
            </div>

            {/* 생년월일 + 양력/음력 */}
            <div className="space-y-1.5">
              <label
                htmlFor="saju-birth-date"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1A16]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#5C5346]" aria-hidden="true" />
                생년월일
              </label>
              <div className="flex gap-2">
                <input
                  id="saju-birth-date"
                  type="date"
                  min="1900-01-01"
                  max="2045-12-31"
                  value={input.birthDate}
                  onChange={(e) => onChangeInput({ birthDate: e.target.value })}
                  className="min-h-[46px] min-w-0 flex-1 rounded-md border border-[#C8BBA4] bg-[#F6F1E6] px-3 py-2 text-sm tabular-nums text-[#1E1A16] focus:border-[#A33827] focus:bg-white focus:outline-none"
                />
                <div
                  role="group"
                  aria-label="달력 기준"
                  className="inline-flex shrink-0 rounded-md border border-[#CFC3AE] bg-[#EAE1CF] p-1"
                >
                  <button
                    type="button"
                    onClick={() => onChangeInput({ calendarType: 'solar' })}
                    aria-pressed={input.calendarType === 'solar'}
                    className={`min-h-[36px] whitespace-nowrap rounded px-2.5 text-xs font-semibold transition-colors ${
                      input.calendarType === 'solar'
                        ? 'bg-[#FCF9F2] text-[#1E1A16]'
                        : 'text-[#5C5346]'
                    }`}
                  >
                    양력
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeInput({ calendarType: 'lunar' })}
                    aria-pressed={input.calendarType === 'lunar'}
                    className={`min-h-[36px] whitespace-nowrap rounded px-2.5 text-xs font-semibold transition-colors ${
                      input.calendarType === 'lunar'
                        ? 'bg-[#FCF9F2] text-[#1E1A16]'
                        : 'text-[#5C5346]'
                    }`}
                  >
                    음력
                  </button>
                </div>
              </div>
            </div>

            {/* 태어난 시간 */}
            <div className="space-y-1.5">
              <label
                htmlFor="saju-birth-time"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1A16]"
              >
                <Clock className="h-3.5 w-3.5 text-[#5C5346]" aria-hidden="true" />
                태어난 시간
              </label>
              <select
                id="saju-birth-time"
                value={input.birthTime}
                onChange={(e) =>
                  onChangeInput({ birthTime: e.target.value as BirthTimeKey })
                }
                className="min-h-[46px] w-full rounded-md border border-[#C8BBA4] bg-[#F6F1E6] px-3 py-2 text-sm text-[#1E1A16] focus:border-[#A33827] focus:bg-white focus:outline-none"
              >
                {BIRTH_TIME_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label} ({opt.range})
                  </option>
                ))}
              </select>
            </div>

            {/* 성별 */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#1E1A16]">
                성별
              </span>
              <div
                role="group"
                aria-label="성별 선택"
                className="grid h-[46px] grid-cols-2 rounded-md border border-[#CFC3AE] bg-[#EAE1CF] p-1"
              >
                <button
                  type="button"
                  onClick={() => onChangeInput({ gender: 'female' })}
                  aria-pressed={input.gender === 'female'}
                  className={`whitespace-nowrap rounded text-xs font-semibold transition-colors ${
                    input.gender === 'female'
                      ? 'bg-[#FCF9F2] text-[#1E1A16]'
                      : 'text-[#5C5346]'
                  }`}
                >
                  여성
                </button>
                <button
                  type="button"
                  onClick={() => onChangeInput({ gender: 'male' })}
                  aria-pressed={input.gender === 'male'}
                  className={`whitespace-nowrap rounded text-xs font-semibold transition-colors ${
                    input.gender === 'male'
                      ? 'bg-[#FCF9F2] text-[#1E1A16]'
                      : 'text-[#5C5346]'
                  }`}
                >
                  남성
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-md border border-[#A33827]/40 bg-[#A33827]/5 px-3.5 py-2.5 text-xs font-semibold text-[#A33827]"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#A33827] px-5 py-3 font-display text-sm font-bold text-[#FAF6EC] transition-colors hover:bg-[#872C1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A33827]"
            >
              <span>책장 넘겨 사주풀이 보기 (2장)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {chapter === 2 && result && (
        <div
          id="saju-results"
          className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD4C0] pb-3">
            <div>
              <p className="text-xs text-[#5C5346]">
                {result.userName ? `${result.userName}님 · ` : ''}
                {result.inputDateLabel}
              </p>
              <h3
                id="saju-section-heading"
                className="font-display text-lg font-bold text-[#1E1A16]"
              >
                사주 원국 및 오행 밸런스
              </h3>
            </div>
            <span className="font-display text-xs font-bold text-[#A33827]">
              일간 {result.dayMaster.title}
            </span>
          </div>

          {/* 4주 원국 목판 */}
          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            {[
              result.pillars.hour,
              result.pillars.day,
              result.pillars.month,
              result.pillars.year,
            ].map((pillar, index) => {
              const labels = ['시주', '일주·나', '월주', '연주'];
              const isDay = index === 1;
              if (!pillar) {
                return (
                  <div
                    key={labels[index]}
                    className="flex flex-col justify-between rounded-md border border-[#CFC3AE] bg-[#F4ECE0] px-1.5 py-3"
                  >
                    <span className="text-[11px] font-medium text-[#5C5346]">
                      {labels[index]}
                    </span>
                    <span className="my-2 font-display text-xs font-medium text-[#7D7364]">
                      미상
                    </span>
                    <span className="text-[11px] text-[#7D7364]">6글자</span>
                  </div>
                );
              }
              return (
                <div
                  key={labels[index]}
                  className={`flex flex-col justify-between rounded-md border px-1.5 py-3 ${
                    isDay
                      ? 'border-[#1B1917] bg-[#1B1917] text-[#FAF6EC]'
                      : 'border-[#CFC3AE] bg-[#F4ECE0] text-[#1E1A16]'
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold ${
                      isDay ? 'text-[#E2AC8B]' : 'text-[#5C5346]'
                    }`}
                  >
                    {labels[index]}
                  </span>
                  <div className="my-1.5 space-y-1">
                    <div className="font-display text-xl font-bold">
                      {pillar.stem.hanja}
                      <span
                        className={`ml-0.5 font-sans text-[11px] font-normal ${
                          isDay ? 'text-[#D8CFC0]' : 'text-[#5C5346]'
                        }`}
                      >
                        {pillar.stem.ko}
                      </span>
                    </div>
                    <div className="font-display text-xl font-bold">
                      {pillar.branch.hanja}
                      <span
                        className={`ml-0.5 font-sans text-[11px] font-normal ${
                          isDay ? 'text-[#D8CFC0]' : 'text-[#5C5346]'
                        }`}
                      >
                        {pillar.branch.ko}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] ${
                      isDay ? 'text-[#D8CFC0]' : 'text-[#5C5346]'
                    }`}
                  >
                    {pillar.stem.element}·{pillar.branch.element}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 오행 분포 바 */}
          <div className="mt-5 space-y-2.5 border-t border-[#DFD4C0] pt-4">
            {result.elements.map((el) => (
              <div key={el.element} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1E1A16]">
                    {el.element}({el.hanja}){' '}
                    <span className="font-normal text-[#5C5346]">
                      · {el.meaning}
                    </span>
                  </span>
                  <span className="tabular-nums font-semibold text-[#1E1A16]">
                    {el.count} ({el.percentage}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-sm bg-[#E7DEC9]">
                  <div
                    className={`h-full rounded-sm ${el.barClass}`}
                    style={{
                      width: `${Math.max(el.percentage, el.count > 0 ? 8 : 0)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
            <p className="pt-1 text-xs leading-relaxed text-[#5C5346]">
              {result.elementSummary}
            </p>
          </div>
        </div>
      )}

      {chapter === 3 && result && (
        <div
          id="saju-name-synergy"
          className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4"
        >
          {result.nameSynergy ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD4C0] pb-3">
                <div>
                  <p className="text-xs text-[#5C5346]">
                    {result.userName ? `${result.userName}님 · ` : ''}이름 음양오행
                  </p>
                  <h3
                    id="saju-section-heading"
                    className="font-display text-lg font-bold text-[#1E1A16]"
                  >
                    이름 × 사주 음양오행 조화 ({result.nameSynergy.name})
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#A33827]">
                  {result.nameSynergy.harmonyGrade} · 음양{' '}
                  {result.nameSynergy.yinYangPattern}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {result.nameSynergy.syllables.map((syl, i) => (
                  <div
                    key={`${syl.char}-${i}`}
                    className="rounded-md border border-[#CFC3AE] bg-[#F4ECE0] px-2.5 py-3 text-center"
                  >
                    <span className="font-display block text-xl font-bold text-[#1E1A16]">
                      {syl.char}
                    </span>
                    <span className="mt-1 block text-[11px] font-medium text-[#5C5346]">
                      {syl.element}({syl.elementHanja}) · {syl.polarity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 rounded-md border border-[#DFD4C0] bg-[#F6F1E6] p-3.5 text-sm leading-relaxed text-[#3D352B]">
                <p className="font-medium text-[#1E1A16]">
                  {result.nameSynergy.summary}
                </p>
                <p className="text-xs leading-relaxed text-[#5C5346]">
                  {result.nameSynergy.advice}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3 py-2">
              <h3
                id="saju-section-heading"
                className="font-display text-lg font-bold text-[#1E1A16]"
              >
                이름 × 사주 음양오행 조화
              </h3>
              <p className="text-sm leading-relaxed text-[#5C5346]">
                1장에서 한글 이름을 입력하시면 이름의 발음 오행과 음양 배치가 사주 원국의 부족한 기운을 어떻게 보완해 주는지 함께 풀이해 드립니다.
              </p>
              <button
                type="button"
                onClick={() => onGoToChapter(1)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#A33827] bg-[#F6F1E6] px-4 py-2 text-xs font-semibold text-[#A33827] transition-colors hover:bg-[#A33827] hover:text-[#FAF6EC]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>1장에서 이름 입력하기</span>
              </button>
            </div>
          )}
        </div>
      )}

      {chapter === 4 && result && (
        <article
          id="saju-today"
          className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4"
        >
          <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-2.5 text-xs text-[#5C5346]">
            <span className="font-display font-bold text-[#1E1A16]">
              오늘의 운세
            </span>
            <span className="tabular-nums">
              {result.todayFortune.todayPillarLabel}
            </span>
          </div>
          <h3
            id="saju-section-heading"
            className="font-display mt-3.5 text-lg font-bold text-[#1E1A16]"
          >
            {result.todayFortune.headline}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#A33827]">
            {result.todayFortune.moodLabel} ({result.todayFortune.relationName})
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#3D352B]">
            {result.todayFortune.detail}
          </p>
          <div className="mt-4 space-y-2 rounded-md border border-[#DFD4C0] bg-[#F4ECE0] p-3.5 text-xs text-[#5C5346]">
            <div className="flex justify-between">
              <span>행운 방향 · 색</span>
              <span className="font-semibold text-[#1E1A16]">
                {result.todayFortune.luckyDirection} ·{' '}
                {result.todayFortune.luckyColor}
              </span>
            </div>
            <p className="leading-relaxed text-[#1E1A16]">
              추천: {result.todayFortune.luckyAction}
            </p>
          </div>
        </article>
      )}

      {chapter === 5 && result && (
        <article
          id="saju-personality"
          className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4"
        >
          <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-2.5 text-xs text-[#5C5346]">
            <span className="font-display font-bold text-[#1E1A16]">
              기본 성향
            </span>
            <span>{result.dayMaster.title}</span>
          </div>
          <h3
            id="saju-section-heading"
            className="font-display mt-3.5 text-lg font-bold text-[#1E1A16]"
          >
            {result.dayMaster.symbolMetaphor}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#3D352B]">
            {result.dayMaster.summary}
          </p>
          <ul className="mt-4 space-y-2 border-t border-[#DFD4C0] pt-3.5 text-xs font-medium text-[#1E1A16]">
            {result.dayMaster.strengths.map((st, idx) => (
              <li key={st} className="flex gap-2">
                <span className="font-mono tabular-nums text-[#A33827]">
                  0{idx + 1}
                </span>
                <span>{st}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-md border border-[#DFD4C0] bg-[#F4ECE0] p-3 text-xs leading-relaxed text-[#5C5346]">
            <span className="font-semibold text-[#1E1A16]">균형 팁: </span>
            {result.dayMaster.caution}
          </p>
        </article>
      )}

      {chapter === 6 && result && (
        <article
          id="saju-yearly"
          className="joseon-plate rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4"
        >
          <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-2.5 text-xs text-[#5C5346]">
            <span className="font-display font-bold text-[#1E1A16]">
              올해의 핵심 키워드
            </span>
            <span>{result.yearlyKeywords.yearLabel}</span>
          </div>
          <h3
            id="saju-section-heading"
            className="font-display mt-3.5 text-lg font-bold text-[#1E1A16]"
          >
            {result.yearlyKeywords.themeTitle}
          </h3>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {result.yearlyKeywords.keywords.map((kw, idx) => (
              <div
                key={kw}
                className="rounded-md border border-[#CFC3AE] bg-[#F4ECE0] px-2 py-2.5 text-center"
              >
                <span className="block font-mono text-[10px] tabular-nums text-[#5C5346]">
                  0{idx + 1}
                </span>
                <span className="font-display mt-0.5 block text-xs font-bold text-[#1E1A16]">
                  {kw}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 text-sm leading-relaxed text-[#3D352B]">
            {result.yearlyKeywords.summary}
          </p>
          <p className="mt-4 rounded-md border border-[#DFD4C0] bg-[#F4ECE0] p-3 text-xs leading-relaxed text-[#5C5346]">
            <span className="font-semibold text-[#1E1A16]">올해 전략: </span>
            {result.yearlyKeywords.advice}
          </p>
        </article>
      )}

      {chapter === 7 && (
        <div>
          <h3 id="saju-section-heading" className="sr-only">
            심화 해설 · 상세 리포트
          </h3>
          <PremiumWaitlistSection
            activeTab="saju"
            selectedInterest={selectedInterest}
            onOpenGuides={onOpenGuides}
          />
        </div>
      )}

      {/* 2~7장 하단 책장 넘기기 이전/다음 버튼 */}
      {chapter > 1 && (
        <div className="flex items-center justify-between gap-2 pt-1">
          {prevChapter ? (
            <button
              type="button"
              aria-label={`${prevChapter}장 ${SAJU_CHAPTERS[prevChapter - 1].title}으로 이동`}
              onClick={() => onGoToChapter(prevChapter)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#CFC3AE] bg-[#FCF9F2] px-3.5 py-2 text-xs font-semibold text-[#1E1A16] transition-colors hover:border-[#A33827] hover:text-[#A33827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{prevChapter}장</span>
            </button>
          ) : (
            <span />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onGoToChapter(nextChapter)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#A33827] px-3.5 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#872C1E]"
            >
              <span>
                {nextChapter}장 · {SAJU_CHAPTERS[nextChapter - 1].title}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onGoToChapter(1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1B1917] px-4 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#2F2A25]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>1장 · 처음부터 다시 보기</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
};
