import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Calendar,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  UserCheck,
} from 'lucide-react';
import {
  BabyGenderPreference,
  DueDateNamingResult,
  estimateCharStroke,
  NameResult,
} from '../utils/nameEngine';
import {
  PremiumWaitlistSection,
  WaitlistInterest,
} from './PremiumWaitlistSection';

export type NameSubMode = 'due-naming' | 'check-name';
export type DueChapter = 1 | 2 | 3 | 4 | 5;
export type CheckChapter = 1 | 2 | 3 | 4 | 5;

export interface DueInputState {
  dueDate: string;
  familyName: string;
  genderPreference: BabyGenderPreference;
}

export interface CheckInputState {
  familyName: string;
  givenName: string;
  hanjaInput: string;
  birthDate: string;
  showStrokeEditor: boolean;
  customStrokes: number[];
}

export const DUE_CHAPTERS: {
  num: DueChapter;
  shortLabel: string;
  title: string;
}[] = [
  { num: 1, shortLabel: '1장', title: '예정일 입력' },
  { num: 2, shortLabel: '2장', title: '음양오행 · 4선' },
  { num: 3, shortLabel: '3장', title: '추천 이름 1·2' },
  { num: 4, shortLabel: '4장', title: '추천 이름 3·4' },
  { num: 5, shortLabel: '5장', title: '심화 해설 · 상세 리포트' },
];

export const CHECK_CHAPTERS: {
  num: CheckChapter;
  shortLabel: string;
  title: string;
}[] = [
  { num: 1, shortLabel: '1장', title: '성명 정보 입력' },
  { num: 2, shortLabel: '2장', title: '글자 · 발음 오행' },
  { num: 3, shortLabel: '3장', title: '수리 · 획수 4격' },
  { num: 4, shortLabel: '4장', title: '전체 느낌 · 조화' },
  { num: 5, shortLabel: '5장', title: '심화 해설 · 상세 리포트' },
];

interface NameWorkspaceProps {
  subMode: NameSubMode;
  onChangeSubMode: (mode: NameSubMode) => void;
  dueInput: DueInputState;
  onChangeDueInput: (patch: Partial<DueInputState>) => void;
  dueError: string;
  dueChapter: DueChapter;
  dueResult: DueDateNamingResult | null;
  onDueSubmit: (e: React.FormEvent) => void;
  onGoToDueChapter: (next: DueChapter) => void;
  checkInput: CheckInputState;
  onChangeCheckInput: (patch: Partial<CheckInputState>) => void;
  checkError: string;
  checkChapter: CheckChapter;
  checkResult: NameResult | null;
  onCheckSubmit: (e: React.FormEvent) => void;
  onGoToCheckChapter: (next: CheckChapter) => void;
  selectedInterest: WaitlistInterest;
  onRequestPremiumReport: (interest: WaitlistInterest) => void;
  onOpenGuides?: () => void;
}

export function syncStrokeDefaults(
  fam: string,
  giv: string,
  hanja: string
): number[] {
  const chars = [...fam.trim(), ...giv.trim()];
  const hChars = [...hanja.replace(/\s+/g, '')];
  return chars.map((ch, idx) => estimateCharStroke(ch, hChars[idx]).strokes);
}

export const NameWorkspace: React.FC<NameWorkspaceProps> = ({
  subMode,
  onChangeSubMode,
  dueInput,
  onChangeDueInput,
  dueError,
  dueChapter,
  dueResult,
  onDueSubmit,
  onGoToDueChapter,
  checkInput,
  onChangeCheckInput,
  checkError,
  checkChapter,
  checkResult,
  onCheckSubmit,
  onGoToCheckChapter,
  selectedInterest,
  onRequestPremiumReport,
  onOpenGuides,
}) => {
  const combinedChars = [
    ...checkInput.familyName.trim(),
    ...checkInput.givenName.trim(),
  ];

  const activeStrokes =
    checkInput.customStrokes.length === combinedChars.length
      ? checkInput.customStrokes
      : syncStrokeDefaults(
          checkInput.familyName,
          checkInput.givenName,
          checkInput.hanjaInput
        );

  const handleStrokeChange = (idx: number, value: number) => {
    const base =
      checkInput.customStrokes.length === combinedChars.length
        ? [...checkInput.customStrokes]
        : syncStrokeDefaults(
            checkInput.familyName,
            checkInput.givenName,
            checkInput.hanjaInput
          );
    base[idx] = Math.max(1, Math.min(40, value));
    onChangeCheckInput({ customStrokes: base });
  };

  return (
    <section aria-labelledby="name-section-heading" className="space-y-4">
      {/* 작명소 기능 선택 상단 판 */}
      <div className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-3.5">
        <div className="space-y-2.5">
          <div>
            <h3
              id="name-section-heading"
              className="font-display text-base font-bold text-[#1E1A16]"
            >
              {subMode === 'due-naming'
                ? '출산 예정일 음양오행 작명'
                : '내 이름 발음오행·수리 진단'}
            </h3>
            <p className="mt-0.5 text-xs text-[#5C5346]">
              {subMode === 'due-naming'
                ? '출산 예정일만 넣으면 사주에 부족한 오행을 채우는 이름을 추천합니다.'
                : '한글 또는 한자 이름으로 발음 오행과 81수리 4격을 진단합니다.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="작명소 기능 선택"
            className="grid grid-cols-2 rounded-md border border-[#C8BFA9] bg-[#E8E2D2] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={subMode === 'due-naming'}
              onClick={() => onChangeSubMode('due-naming')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subMode === 'due-naming'
                  ? 'bg-[#1F352E] text-[#FAF6EC]'
                  : 'text-[#5C5346]'
              }`}
            >
              <Baby className="h-3.5 w-3.5" aria-hidden="true" />
              <span>출산 예정일 작명</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={subMode === 'check-name'}
              onClick={() => onChangeSubMode('check-name')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subMode === 'check-name'
                  ? 'bg-[#1F352E] text-[#FAF6EC]'
                  : 'text-[#5C5346]'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>내 이름 진단</span>
            </button>
          </div>
        </div>
      </div>

      {/* 장별 책갈피 목차 바 */}
      {subMode === 'due-naming' && (dueChapter > 1 || dueResult !== null) && (
        <div className="rounded-lg border border-[#C8BFA9] bg-[#E8E2D2] p-2.5">
          <div className="mb-2 flex items-center justify-between px-0.5 text-xs">
            <span className="font-display font-bold text-[#1E1A16]">
              제{dueChapter}장 · {DUE_CHAPTERS[dueChapter - 1].title}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-[#5C5346]">
              {dueChapter} / 5장
            </span>
          </div>
          <div
            role="tablist"
            aria-label="출산 예정일 작명 장별 이동"
            className="grid grid-cols-5 gap-1"
          >
            {DUE_CHAPTERS.map((item) => {
              const isActive = dueChapter === item.num;
              const isDisabled =
                item.num >= 2 && item.num <= 4 && dueResult === null;
              return (
                <button
                  key={item.num}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-label={`${item.shortLabel} ${item.title}`}
                  disabled={isDisabled}
                  onClick={() => onGoToDueChapter(item.num)}
                  className={`min-h-[34px] rounded px-1 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1F352E] text-[#FAF6EC]'
                      : isDisabled
                        ? 'cursor-not-allowed bg-[#DFD8C4]/60 text-[#8F8776]'
                        : 'bg-[#FCF9F2] text-[#1E1A16] hover:text-[#1F352E]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {subMode === 'check-name' && (checkChapter > 1 || checkResult !== null) && (
        <div className="rounded-lg border border-[#C8BFA9] bg-[#E8E2D2] p-2.5">
          <div className="mb-2 flex items-center justify-between px-0.5 text-xs">
            <span className="font-display font-bold text-[#1E1A16]">
              제{checkChapter}장 · {CHECK_CHAPTERS[checkChapter - 1].title}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-[#5C5346]">
              {checkChapter} / 5장
            </span>
          </div>
          <div
            role="tablist"
            aria-label="이름 진단 장별 이동"
            className="grid grid-cols-5 gap-1"
          >
            {CHECK_CHAPTERS.map((item) => {
              const isActive = checkChapter === item.num;
              const isDisabled =
                item.num >= 2 && item.num <= 4 && checkResult === null;
              return (
                <button
                  key={item.num}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  disabled={isDisabled}
                  onClick={() => onGoToCheckChapter(item.num)}
                  className={`min-h-[34px] rounded px-1 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1F352E] text-[#FAF6EC]'
                      : isDisabled
                        ? 'cursor-not-allowed bg-[#DFD8C4]/60 text-[#8F8776]'
                        : 'bg-[#FCF9F2] text-[#1E1A16] hover:text-[#1F352E]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 현재 장 콘텐츠 */}
      <div className="space-y-3">
        {subMode === 'due-naming' ? (
          dueChapter === 1 ? (
            <div className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4">
              <form onSubmit={onDueSubmit} noValidate className="space-y-3.5">
                <p className="text-xs text-[#5C5346]">
                  성씨와 성별은 비워두셔도 바로 추천됩니다.
                </p>

                <div className="space-y-1.5">
                  <label
                    htmlFor="due-date-input"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1A16]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#5C5346]" aria-hidden="true" />
                    출산 예정일 (필수)
                  </label>
                  <input
                    id="due-date-input"
                    type="date"
                    min="2024-01-01"
                    max="2035-12-31"
                    value={dueInput.dueDate}
                    onChange={(e) =>
                      onChangeDueInput({ dueDate: e.target.value })
                    }
                    className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm tabular-nums text-[#1E1A16] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="due-family-name"
                    className="block text-xs font-semibold text-[#1E1A16]"
                  >
                    성씨 (선택)
                  </label>
                  <input
                    id="due-family-name"
                    type="text"
                    maxLength={2}
                    placeholder="예: 이 (미입력 가능)"
                    value={dueInput.familyName}
                    onChange={(e) =>
                      onChangeDueInput({ familyName: e.target.value })
                    }
                    className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm text-[#1E1A16] placeholder:text-[#7D7364] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#1E1A16]">
                    아이 성별 (선택)
                  </span>
                  <div
                    role="group"
                    aria-label="아이 성별 선택"
                    className="grid h-[46px] grid-cols-3 rounded-md border border-[#C8BFA9] bg-[#E8E2D2] p-1"
                  >
                    {[
                      { key: 'any' as const, label: '전체' },
                      { key: 'girl' as const, label: '여아' },
                      { key: 'boy' as const, label: '남아' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          onChangeDueInput({ genderPreference: opt.key })
                        }
                        aria-pressed={dueInput.genderPreference === opt.key}
                        className={`whitespace-nowrap rounded text-xs font-semibold transition-colors ${
                          dueInput.genderPreference === opt.key
                            ? 'bg-[#FCF9F2] text-[#1E1A16]'
                            : 'text-[#5C5346]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {dueError && (
                  <div
                    role="alert"
                    className="rounded-md border border-[#9B3726]/40 bg-[#9B3726]/5 px-3.5 py-2.5 text-xs font-semibold text-[#9B3726]"
                  >
                    {dueError}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#1F352E] px-5 py-3 font-display text-sm font-bold text-[#FAF6EC] transition-colors hover:bg-[#162721] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F352E]"
                >
                  <span>음양오행 맞춤 이름 추천받기 (2장)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          ) : dueChapter === 2 && dueResult ? (
            <div
              id="due-naming-results"
              className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD6C3] pb-3">
                <div>
                  <p className="text-xs text-[#5C5346]">
                    출산 예정일 {dueResult.dueDate} · {dueResult.expectedPillarsLabel}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#1E1A16]">
                    음양오행 분석 및 맞춤 이름 추천 4선
                  </h3>
                </div>
                <span className="font-display text-xs font-bold text-[#9B3726]">
                  보완 오행: {dueResult.neededElements.join(' · ')}
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5 rounded-md border border-[#DFD6C3] bg-[#F4EFE2] p-3.5 text-xs leading-relaxed text-[#3D352B]">
                <div>
                  <p className="font-display font-semibold text-[#1E1A16]">
                    예정일 사주 오행
                  </p>
                  <p className="mt-1">{dueResult.sajuBrief}</p>
                </div>
                <div className="border-t border-[#DFD6C3] pt-2.5">
                  <p className="font-display font-semibold text-[#1E1A16]">
                    음양 균형 기준
                  </p>
                  <p className="mt-1">{dueResult.yinYangBalance.summary}</p>
                </div>
              </div>

              {!dueResult.hasCustomFamilyName && (
                <p className="mt-3 text-xs text-[#5C5346]">
                  * 성씨를 비워 두어 이름 두 글자 중심으로 추천했습니다. 성씨를 넣으면 성씨와의 상생·수리까지 정밀하게 계산됩니다.
                </p>
              )}

              <div className="mt-4 space-y-2">
                <p className="font-display text-xs font-semibold text-[#1E1A16]">
                  맞춤 추천 이름 4선 요약 (3·4장에서 상세 풀이 확인)
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {dueResult.recommendations.map((rec, idx) => {
                    const targetChapter: DueChapter = idx < 2 ? 3 : 4;
                    return (
                      <button
                        key={`${rec.givenName}-${rec.hanja}`}
                        type="button"
                        onClick={() => onGoToDueChapter(targetChapter)}
                        className="flex flex-col rounded-md border border-[#C8BFA9] bg-[#F6F1E6] p-3 text-left transition-colors hover:border-[#1F352E] hover:bg-[#FAF6EC]"
                      >
                        <div className="flex w-full items-center justify-between text-[11px] text-[#5C5346]">
                          <span className="font-mono font-semibold text-[#9B3726]">
                            0{idx + 1}
                          </span>
                          <span>{targetChapter}장 상세</span>
                        </div>
                        <div className="mt-1.5 flex items-baseline gap-1">
                          <span className="font-display text-base font-bold text-[#1E1A16]">
                            {rec.fullName}
                          </span>
                          <span className="font-display text-xs text-[#5C5346]">
                            ({rec.hanja})
                          </span>
                        </div>
                        <span className="mt-1 text-[11px] text-[#5C5346]">
                          {rec.soundElements}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (dueChapter === 3 || dueChapter === 4) && dueResult ? (
            <div
              id={`due-naming-pair-${dueChapter}`}
              className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD6C3] pb-3">
                <div>
                  <p className="text-xs text-[#5C5346]">
                    출산 예정일 {dueResult.dueDate} · 보완 오행{' '}
                    {dueResult.neededElements.join(' · ')}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#1E1A16]">
                    {dueChapter === 3
                      ? '맞춤 추천 이름 (01 · 02)'
                      : '맞춤 추천 이름 (03 · 04)'}
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#1F352E]">
                  {dueChapter === 3 ? '1~2번' : '3~4번'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5">
                {dueResult.recommendations
                  .slice(dueChapter === 3 ? 0 : 2, dueChapter === 3 ? 2 : 4)
                  .map((rec, localIdx) => {
                    const globalIdx = (dueChapter === 3 ? 0 : 2) + localIdx;
                    return (
                      <article
                        key={`${rec.givenName}-${rec.hanja}`}
                        className="flex flex-col justify-between rounded-md border border-[#C8BFA9] bg-[#F6F1E6] p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between border-b border-[#E2D9C5] pb-2 text-xs text-[#5C5346]">
                            <span className="font-mono tabular-nums font-semibold text-[#9B3726]">
                              작명 추천 0{globalIdx + 1}
                            </span>
                            <span>{rec.genderLabel}</span>
                          </div>

                          <div className="mt-2.5 flex items-baseline gap-2">
                            <h4 className="font-display text-xl font-bold text-[#1E1A16]">
                              {rec.fullName}
                            </h4>
                            <span className="font-display text-sm text-[#5C5346]">
                              ({rec.hanja})
                            </span>
                          </div>

                          <p className="mt-1.5 text-sm font-medium text-[#1E1A16]">
                            {rec.meaning}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#5C5346]">
                            {rec.reason}
                          </p>
                        </div>

                        <div className="mt-3.5 space-y-1 border-t border-[#DFD6C3] pt-2.5 text-xs text-[#5C5346]">
                          <div className="flex justify-between">
                            <span>발음 오행 · 음양</span>
                            <span className="font-semibold text-[#1E1A16]">
                              {rec.soundElements} · {rec.yinYangPattern}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>수리 획수</span>
                            <span className="tabular-nums font-semibold text-[#1F352E]">
                              {rec.suriSummary}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>
          ) : (
            <PremiumWaitlistSection
              activeTab="name"
              selectedInterest={selectedInterest}
              onOpenGuides={onOpenGuides}
            />
          )
        ) : checkChapter === 1 ? (
          <div className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4">
            <form onSubmit={onCheckSubmit} noValidate className="space-y-3.5">
              <p className="text-xs text-[#5C5346]">
                한글 이름만으로도 발음 오행과 대표 획수 진단이 가능합니다.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name-family"
                    className="block text-xs font-semibold text-[#1E1A16]"
                  >
                    성 (한글)
                  </label>
                  <input
                    id="name-family"
                    type="text"
                    maxLength={2}
                    placeholder="예: 김"
                    value={checkInput.familyName}
                    onChange={(e) =>
                      onChangeCheckInput({
                        familyName: e.target.value,
                        customStrokes: [],
                      })
                    }
                    className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm text-[#1E1A16] placeholder:text-[#7D7364] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="name-given"
                    className="block text-xs font-semibold text-[#1E1A16]"
                  >
                    이름 (한글)
                  </label>
                  <input
                    id="name-given"
                    type="text"
                    maxLength={4}
                    placeholder="예: 서연"
                    value={checkInput.givenName}
                    onChange={(e) =>
                      onChangeCheckInput({
                        givenName: e.target.value,
                        customStrokes: [],
                      })
                    }
                    className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm text-[#1E1A16] placeholder:text-[#7D7364] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="name-hanja"
                  className="block text-xs font-semibold text-[#1E1A16]"
                >
                  한자 (선택)
                </label>
                <input
                  id="name-hanja"
                  type="text"
                  maxLength={6}
                  placeholder="예: 金瑞姸"
                  value={checkInput.hanjaInput}
                  onChange={(e) =>
                    onChangeCheckInput({
                      hanjaInput: e.target.value,
                      customStrokes: [],
                    })
                  }
                  className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm text-[#1E1A16] placeholder:text-[#7D7364] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="name-birth-date"
                  className="block text-xs font-semibold text-[#1E1A16]"
                >
                  생년월일
                </label>
                <input
                  id="name-birth-date"
                  type="date"
                  min="1900-01-01"
                  max="2045-12-31"
                  value={checkInput.birthDate}
                  onChange={(e) =>
                    onChangeCheckInput({ birthDate: e.target.value })
                  }
                  className="min-h-[46px] w-full rounded-md border border-[#C8BFA9] bg-[#F6F1E6] px-3.5 py-2 text-sm tabular-nums text-[#1E1A16] focus:border-[#1F352E] focus:bg-white focus:outline-none"
                />
              </div>

              {combinedChars.length >= 2 && (
                <div>
                  <button
                    type="button"
                    aria-expanded={checkInput.showStrokeEditor}
                    onClick={() => {
                      const nextOpen = !checkInput.showStrokeEditor;
                      onChangeCheckInput({
                        showStrokeEditor: nextOpen,
                        customStrokes: nextOpen
                          ? syncStrokeDefaults(
                              checkInput.familyName,
                              checkInput.givenName,
                              checkInput.hanjaInput
                            )
                          : checkInput.customStrokes,
                      });
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#5C5346] hover:text-[#1E1A16]"
                  >
                    {checkInput.showStrokeEditor ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                    한자 원획수 직접 맞추기
                  </button>

                  {checkInput.showStrokeEditor && (
                    <div className="mt-2 flex flex-wrap gap-3 rounded-md border border-[#C8BFA9] bg-[#F6F1E6] p-3">
                      {combinedChars.map((ch, idx) => (
                        <div key={`${ch}-${idx}`} className="flex items-center gap-1.5">
                          <label
                            htmlFor={`stroke-input-${idx}`}
                            className="font-display text-sm font-semibold text-[#1E1A16]"
                          >
                            {ch}
                          </label>
                          <input
                            id={`stroke-input-${idx}`}
                            type="number"
                            min={1}
                            max={40}
                            value={activeStrokes[idx] ?? 8}
                            onChange={(e) =>
                              handleStrokeChange(idx, Number(e.target.value) || 1)
                            }
                            className="min-h-[38px] w-14 rounded border border-[#C8BFA9] bg-[#FCF9F2] px-2 text-center text-sm tabular-nums text-[#1E1A16]"
                          />
                          <span className="text-xs text-[#5C5346]">획</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {checkError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#9B3726]/40 bg-[#9B3726]/5 px-3.5 py-2.5 text-xs font-semibold text-[#9B3726]"
                >
                  {checkError}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#1F352E] px-5 py-3 font-display text-sm font-bold text-[#FAF6EC] transition-colors hover:bg-[#162721] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F352E]"
              >
                <span>이름 진단 결과 보기 (2장)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        ) : checkChapter === 2 && checkResult ? (
          <div
            id="name-results"
            className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD6C3] pb-3">
              <div>
                <p className="text-xs text-[#5C5346]">
                  {checkResult.dateLabel} · {checkResult.hanjaLabel}
                </p>
                <h3 className="font-display text-lg font-bold text-[#1E1A16]">
                  {checkResult.fullName} 글자 · 발음 오행
                </h3>
              </div>
              <span className="font-display text-xs font-bold text-[#1F352E]">
                {checkResult.soundHarmony.overallLabel}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {checkResult.syllables.map((syl, idx) => (
                <div
                  key={`${syl.char}-${idx}`}
                  className="rounded-md border border-[#C8BFA9] bg-[#F4EFE2] p-2.5 text-center"
                >
                  <span className="text-[11px] text-[#5C5346]">
                    {idx === 0 ? '성' : `이름 ${idx}`} · {syl.initialConsonant}
                  </span>
                  <div className="font-display mt-1 text-2xl font-bold text-[#1E1A16]">
                    {syl.char}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#1F352E]">
                    {syl.element}({syl.elementHanja}) ·{' '}
                    <span className="tabular-nums">{syl.strokes}획</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 divide-y divide-[#DFD6C3] border-y border-[#DFD6C3]">
              {checkResult.soundHarmony.transitions.map((tr) => (
                <div key={tr.pair} className="py-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1E1A16]">
                      {tr.pair} ({tr.elements})
                    </span>
                    <span
                      className={
                        tr.relation === '상생(相生)'
                          ? 'text-[#1F352E]'
                          : tr.relation === '비화(比和)'
                            ? 'text-[#2B5B84]'
                            : 'text-[#9B3726]'
                      }
                    >
                      {tr.relation}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5346]">
                    {tr.explanation}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#5C5346]">
              {checkResult.soundHarmony.summary}
            </p>
          </div>
        ) : checkChapter === 3 && checkResult ? (
          <article className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4">
            <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-2.5 text-xs text-[#5C5346]">
              <span className="font-display font-bold text-[#1E1A16]">
                수리 · 획수 4격
              </span>
              <span className="tabular-nums">
                총 {checkResult.suriAnalysis.totalStrokes}획
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[#7D7364]">
              {checkResult.suriAnalysis.strokeBasisLabel}
            </p>
            <div className="mt-2.5 divide-y divide-[#DFD6C3] border-y border-[#DFD6C3]">
              {checkResult.suriAnalysis.grids.map((g) => (
                <div key={g.gridName} className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1E1A16]">
                      {g.gridName} · {g.periodLabel}
                    </span>
                    <span className="tabular-nums font-bold text-[#9B3726]">
                      {g.strokes}획 · {g.grade}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5346]">
                    {g.title} — {g.meaning}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#5C5346]">
              {checkResult.suriAnalysis.summary}
            </p>
          </article>
        ) : checkChapter === 4 && checkResult ? (
          <article className="joseon-plate rounded-lg border border-[#C8BFA9] bg-[#FCF9F2] p-4">
            <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-2.5 text-xs text-[#5C5346]">
              <span className="font-display font-bold text-[#1E1A16]">
                전체 느낌 · 조화
              </span>
              <span>보완 기운 {checkResult.impression.lackingElement}</span>
            </div>
            <div className="mt-3 space-y-1.5 border-b border-[#DFD6C3] pb-3">
              {checkResult.impression.moodKeywords.map((kw, idx) => (
                <div key={kw} className="flex gap-2 text-xs font-semibold text-[#1E1A16]">
                  <span className="font-mono tabular-nums text-[#9B3726]">
                    0{idx + 1}
                  </span>
                  <span>{kw}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3D352B]">
              {checkResult.impression.phoneticVibe}
            </p>
            <div className="mt-3 rounded-md border border-[#DFD6C3] bg-[#F4EFE2] p-3 text-xs leading-relaxed text-[#5C5346]">
              <p className="font-display font-semibold text-[#1E1A16]">
                사주 보완 요약 ({checkResult.impression.recommendedElementsText})
              </p>
              <p className="mt-1">{checkResult.impression.sajuHarmonySummary}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestPremiumReport('naming')}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#9B3726] px-4 py-2.5 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#7F2A1C]"
            >
              <span>더 좋은 이름 추천받기 / 개명 작명 리포트</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </article>
        ) : (
          <PremiumWaitlistSection
            activeTab="name"
            selectedInterest={selectedInterest}
            onOpenGuides={onOpenGuides}
          />
        )}

        {/* 하단 장 넘기기 버튼 */}
        {subMode === 'due-naming' && dueChapter > 1 && (
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              aria-label="이전 장으로 이동"
              onClick={() =>
                onGoToDueChapter(
                  dueChapter === 5 && !dueResult
                    ? 1
                    : ((dueChapter - 1) as DueChapter)
                )
              }
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C8BFA9] bg-[#FCF9F2] px-3.5 py-2 text-xs font-semibold text-[#1E1A16] transition-colors hover:border-[#1F352E] hover:text-[#1F352E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {dueChapter === 5 && !dueResult ? '1장' : `${dueChapter - 1}장`}
              </span>
            </button>

            {dueChapter < 5 ? (
              <button
                type="button"
                onClick={() => onGoToDueChapter((dueChapter + 1) as DueChapter)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#1F352E] px-3.5 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#162721]"
              >
                <span>
                  {dueChapter + 1}장 · {DUE_CHAPTERS[dueChapter].title}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onGoToDueChapter(1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1F352E] px-4 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#162721]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>1장 · 처음부터 다시 보기</span>
              </button>
            )}
          </div>
        )}

        {subMode === 'check-name' && checkChapter > 1 && (
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              aria-label="이전 장으로 이동"
              onClick={() =>
                onGoToCheckChapter(
                  checkChapter === 5 && !checkResult
                    ? 1
                    : ((checkChapter - 1) as CheckChapter)
                )
              }
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C8BFA9] bg-[#FCF9F2] px-3.5 py-2 text-xs font-semibold text-[#1E1A16] transition-colors hover:border-[#1F352E] hover:text-[#1F352E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {checkChapter === 5 && !checkResult ? '1장' : `${checkChapter - 1}장`}
              </span>
            </button>

            {checkChapter < 5 ? (
              <button
                type="button"
                onClick={() =>
                  onGoToCheckChapter((checkChapter + 1) as CheckChapter)
                }
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#1F352E] px-3.5 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#162721]"
              >
                <span>
                  {checkChapter + 1}장 · {CHECK_CHAPTERS[checkChapter].title}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onGoToCheckChapter(1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1F352E] px-4 py-2 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#162721]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>1장 · 처음부터 다시 보기</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
