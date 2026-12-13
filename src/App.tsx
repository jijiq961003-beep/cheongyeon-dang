import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookCover } from './components/BookCover';
import { Footer } from './components/Footer';
import { ActiveTab, Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  CheckChapter,
  CheckInputState,
  DueChapter,
  DueInputState,
  NameSubMode,
  NameWorkspace,
} from './components/NameWorkspace';
import {
  GuidesView,
  PageRoute,
  StaticDocView,
} from './components/PolicyAndGuideViews';
import { WaitlistInterest } from './components/PremiumWaitlistSection';
import {
  SajuChapter,
  SajuInputState,
  SajuWorkspace,
} from './components/SajuWorkspace';
import {
  analyzeName,
  DueDateNamingResult,
  NameResult,
  recommendBabyNamesByDueDate,
} from './utils/nameEngine';
import { analyzeSaju, SajuResult } from './utils/sajuEngine';

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (
    clean === '/guides' ||
    clean === '/about' ||
    clean === '/privacy' ||
    clean === '/terms'
  ) {
    return clean;
  }
  return '/';
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': '청연당 · 사주풀이 & 이름 진단',
  '/guides': '청연당 서재 · 명리·성명학 백과',
  '/about': '청연당 소개 · 풀이 기준 및 안내',
  '/privacy': '개인정보처리방침 · 청연당',
  '/terms': '이용약관 및 면책고지 · 청연당',
};

export type { ActiveTab };

const DEFAULT_SAJU_INPUT: SajuInputState = {
  name: '김지우',
  birthDate: '1997-08-22',
  calendarType: 'solar',
  birthTime: 'myo',
  gender: 'female',
};

const DEFAULT_DUE_INPUT: DueInputState = {
  dueDate: '2027-04-20',
  familyName: '',
  genderPreference: 'any',
};

const DEFAULT_CHECK_INPUT: CheckInputState = {
  familyName: '김',
  givenName: '서연',
  hanjaInput: '金瑞姸',
  birthDate: '1996-08-14',
  showStrokeEditor: false,
  customStrokes: [],
};

const fullPageVariants = {
  enter: (direction: number) => ({
    opacity: direction >= 0 ? 0.55 : 0.35,
    rotateY: direction >= 0 ? 12 : -76,
    x: direction >= 0 ? 18 : -14,
    zIndex: direction >= 0 ? 10 : 20,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    zIndex: 15,
  },
  exit: (direction: number) => ({
    opacity: 0,
    rotateY: direction >= 0 ? -84 : 14,
    x: direction >= 0 ? -16 : 18,
    zIndex: direction >= 0 ? 20 : 10,
  }),
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return parseRoute(window.location.pathname);
  });
  const [guideSlug, setGuideSlug] = useState<string | null>(null);
  const [isCoverOpen, setIsCoverOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('saju');
  const [direction, setDirection] = useState<number>(1);
  const [selectedInterest, setSelectedInterest] =
    useState<WaitlistInterest>('saju10');

  // --- 사주풀이 상태 ---
  const [sajuInput, setSajuInput] =
    useState<SajuInputState>(DEFAULT_SAJU_INPUT);
  const [sajuError, setSajuError] = useState<string>('');
  const [sajuChapter, setSajuChapter] = useState<SajuChapter>(1);
  const [sajuResult, setSajuResult] = useState<SajuResult | null>(null);

  // --- 작명소 상태 ---
  const [nameSubMode, setNameSubMode] = useState<NameSubMode>('due-naming');
  const [dueInput, setDueInput] = useState<DueInputState>(DEFAULT_DUE_INPUT);
  const [dueError, setDueError] = useState<string>('');
  const [dueChapter, setDueChapter] = useState<DueChapter>(1);
  const [dueResult, setDueResult] = useState<DueDateNamingResult | null>(null);

  const [checkInput, setCheckInput] =
    useState<CheckInputState>(DEFAULT_CHECK_INPUT);
  const [checkError, setCheckError] = useState<string>('');
  const [checkChapter, setCheckChapter] = useState<CheckChapter>(1);
  const [checkResult, setCheckResult] = useState<NameResult | null>(null);

  const isSaju = activeTab === 'saju';

  const pageKey =
    activeRoute !== '/'
      ? `route-${activeRoute}`
      : !isCoverOpen
        ? 'cover'
        : isSaju
          ? `saju-ch-${sajuChapter}`
          : nameSubMode === 'due-naming'
            ? `name-due-${dueChapter}`
            : `name-check-${checkChapter}`;

  const isOnReportsChapter =
    activeRoute === '/' &&
    isCoverOpen &&
    ((isSaju && sajuChapter === 7) ||
      (!isSaju &&
        ((nameSubMode === 'due-naming' && dueChapter === 5) ||
          (nameSubMode === 'check-name' && checkChapter === 5))));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pageKey]);

  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute];
  }, [activeRoute]);

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (
    nextRoute: PageRoute,
    opts?: { openBook?: boolean; tab?: ActiveTab; slug?: string }
  ) => {
    if (opts?.slug !== undefined) {
      setGuideSlug(opts.slug);
    }
    if (opts?.tab) {
      setActiveTab(opts.tab);
    }
    if (opts?.openBook !== undefined) {
      setIsCoverOpen(opts.openBook);
    }
    setDirection(nextRoute === '/' ? -1 : 1);
    setActiveRoute(nextRoute);
    if (typeof window !== 'undefined' && window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
  };

  const handleOpenBook = () => {
    setDirection(1);
    setActiveRoute('/');
    setIsCoverOpen(true);
  };

  const handleOpenCover = () => {
    setDirection(-1);
    setIsCoverOpen(false);
    navigateTo('/', { openBook: false });
  };

  const handleSelectTab = (nextTab: ActiveTab) => {
    if (nextTab === activeTab && isCoverOpen) {
      if (nextTab === 'saju' && sajuChapter === 7) {
        setDirection(-1);
        setSajuChapter(sajuResult ? 2 : 1);
      } else if (nextTab === 'name') {
        if (nameSubMode === 'due-naming' && dueChapter === 5) {
          setDirection(-1);
          setDueChapter(dueResult ? 2 : 1);
        } else if (nameSubMode === 'check-name' && checkChapter === 5) {
          setDirection(-1);
          setCheckChapter(checkResult ? 2 : 1);
        }
      }
      return;
    }
    setDirection(nextTab === 'name' ? 1 : -1);
    setIsCoverOpen(true);
    setActiveTab(nextTab);
  };

  const handleOpenReports = (interest?: WaitlistInterest) => {
    if (interest) {
      setSelectedInterest(interest);
    } else {
      setSelectedInterest(isSaju ? 'saju10' : 'naming');
    }
    setDirection(1);
    setActiveRoute('/');
    setIsCoverOpen(true);
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    if (isSaju) {
      setSajuChapter(7);
    } else if (nameSubMode === 'due-naming') {
      setDueChapter(5);
    } else {
      setCheckChapter(5);
    }
  };

  const handleChangeSajuInput = (patch: Partial<SajuInputState>) => {
    setSajuInput((prev) => ({ ...prev, ...patch }));
    if (sajuError) setSajuError('');
  };

  const handleSajuSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sajuInput.birthDate) {
      setSajuError('생년월일을 입력해 주세요.');
      return;
    }
    try {
      const saju = analyzeSaju({
        name: sajuInput.name.trim() || undefined,
        birthDate: sajuInput.birthDate,
        calendarType: sajuInput.calendarType,
        birthTime: sajuInput.birthTime,
        gender: sajuInput.gender,
      });
      setSajuError('');
      setSajuResult(saju);
      setDirection(1);
      setSajuChapter(2);
    } catch (err) {
      setSajuError(
        err instanceof Error
          ? err.message
          : '입력한 이름과 생년월일을 확인해 주세요.'
      );
    }
  };

  const handleGoToSajuChapter = (nextChapter: SajuChapter) => {
    if (nextChapter === sajuChapter) return;
    setDirection(nextChapter > sajuChapter ? 1 : -1);
    setSajuChapter(nextChapter);
  };

  const handleChangeNameSubMode = (nextMode: NameSubMode) => {
    if (nextMode === nameSubMode) return;
    setDirection(nextMode === 'check-name' ? 1 : -1);
    setNameSubMode(nextMode);
  };

  const handleChangeDueInput = (patch: Partial<DueInputState>) => {
    setDueInput((prev) => ({ ...prev, ...patch }));
    if (dueError) setDueError('');
  };

  const handleDueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dueInput.dueDate) {
      setDueError('출산 예정일을 입력해 주세요.');
      return;
    }
    if (
      dueInput.familyName.trim() &&
      !/^[가-힣]{1,2}$/.test(dueInput.familyName.trim())
    ) {
      setDueError('성씨는 한글 1~2글자로 입력하거나 비워 두세요.');
      return;
    }
    try {
      const rec = recommendBabyNamesByDueDate({
        dueDate: dueInput.dueDate,
        familyName: dueInput.familyName,
        genderPreference: dueInput.genderPreference,
      });
      setDueError('');
      setDueResult(rec);
      setDirection(1);
      setDueChapter(2);
    } catch (err) {
      setDueError(
        err instanceof Error ? err.message : '출산 예정일을 확인해 주세요.'
      );
    }
  };

  const handleGoToDueChapter = (next: DueChapter) => {
    if (next === dueChapter) return;
    setDirection(next > dueChapter ? 1 : -1);
    setDueChapter(next);
  };

  const handleChangeCheckInput = (patch: Partial<CheckInputState>) => {
    setCheckInput((prev) => ({ ...prev, ...patch }));
    if (checkError) setCheckError('');
  };

  const handleCheckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkInput.familyName.trim() || !checkInput.givenName.trim()) {
      setCheckError('성과 이름을 모두 입력해 주세요.');
      return;
    }
    if (!checkInput.birthDate) {
      setCheckError('생년월일을 입력해 주세요.');
      return;
    }
    const combinedLength =
      [...checkInput.familyName.trim(), ...checkInput.givenName.trim()].length;
    try {
      const analyzed = analyzeName({
        familyName: checkInput.familyName,
        givenName: checkInput.givenName,
        hanjaInput: checkInput.hanjaInput,
        customStrokes:
          checkInput.showStrokeEditor &&
          checkInput.customStrokes.length === combinedLength
            ? checkInput.customStrokes
            : undefined,
        targetDate: checkInput.birthDate,
        dateKind: 'birth',
      });
      setCheckError('');
      setCheckResult(analyzed);
      setDirection(1);
      setCheckChapter(2);
    } catch (err) {
      setCheckError(
        err instanceof Error
          ? err.message
          : '입력한 이름과 날짜를 확인해 주세요.'
      );
    }
  };

  const handleGoToCheckChapter = (next: CheckChapter) => {
    if (next === checkChapter) return;
    setDirection(next > checkChapter ? 1 : -1);
    setCheckChapter(next);
  };

  return (
    <div className="min-h-screen bg-[#E6DDD0] text-[#1E1A16]">
      <div
        id="top"
        className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col overflow-x-clip bg-[#E6DDD0] [perspective:1800px] sm:border-x sm:border-[#D5C9B4] sm:shadow-sm"
      >
        {activeRoute !== '/' ? (
          <div className="flex min-h-screen w-full flex-1 flex-col border-l border-[#D5C9B4]/80 bg-[#F6F1E6] shadow-[8px_0_24px_rgba(24,20,14,0.1)]">
            <Header
              activeTab={activeTab}
              onOpenCover={handleOpenCover}
              onOpenReports={() => handleOpenReports()}
              onOpenGuides={() => navigateTo('/guides')}
            />
            <main className="flex-1 px-4 py-4">
              {activeRoute === '/guides' ? (
                <GuidesView
                  initialSlug={guideSlug}
                  onGoHome={() => navigateTo('/', { openBook: true })}
                  onStartSaju={() =>
                    navigateTo('/', { openBook: true, tab: 'saju' })
                  }
                  onStartNaming={() =>
                    navigateTo('/', { openBook: true, tab: 'name' })
                  }
                />
              ) : (
                <StaticDocView
                  route={activeRoute}
                  onGoHome={() => navigateTo('/', { openBook: true })}
                  onOpenGuides={() => navigateTo('/guides')}
                />
              )}
            </main>
            <Footer
              activeRoute={activeRoute}
              hasBottomNav={false}
              onNavigate={(r) => navigateTo(r)}
            />
          </div>
        ) : (
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            {!isCoverOpen ? (
              <motion.div
                key="cover"
                custom={direction}
                variants={fullPageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                className="origin-left flex min-h-screen w-full flex-1 flex-col bg-[#F3EFE7] [backface-visibility:hidden] [transform-style:preserve-3d]"
              >
                <BookCover
                  onOpenBook={handleOpenBook}
                  onNavigate={(r) => navigateTo(r)}
                />
              </motion.div>
            ) : (
              <motion.div
                key={pageKey}
                custom={direction}
                variants={fullPageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className={`origin-left flex min-h-screen w-full flex-1 flex-col border-l border-[#D5C9B4]/80 shadow-[8px_0_24px_rgba(24,20,14,0.1)] [backface-visibility:hidden] [transform-style:preserve-3d] ${
                  isSaju ? 'bg-[#F6F1E6]' : 'bg-[#F1ECE0]'
                }`}
              >
                <Header
                  activeTab={activeTab}
                  onOpenCover={handleOpenCover}
                  onOpenReports={() => handleOpenReports()}
                  onOpenGuides={() => navigateTo('/guides')}
                />

                <main className="flex-1 px-4 py-4">
                  {/* 상단 제목 및 서비스 전환 바 */}
                  <section aria-labelledby="hero-title" className="pb-4">
                    <div className="space-y-3 border-b border-[#D7CCB8] pb-4">
                      <div>
                        <h1
                          id="hero-title"
                          className="font-display text-2xl font-bold tracking-tight text-[#1E1A16]"
                        >
                          {isSaju ? '청연당 사주명리서' : '청연 작명소 · 성명전서'}
                        </h1>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C5346]">
                          {isSaju
                            ? '이름 음양오행과 생년월일 사주팔자로 오늘의 운세·성향·올해 키워드를 확인하세요.'
                            : '출산 예정일 음양오행 작명 추천과 한글·한자 이름 풀이를 바로 확인하세요.'}
                        </p>
                      </div>

                      <div
                        role="tablist"
                        aria-label="풀이 서비스 선택"
                        className={`grid grid-cols-2 rounded-lg border p-1 ${
                          isSaju
                            ? 'border-[#CFC3AE] bg-[#EAE1CF]'
                            : 'border-[#C8BFA9] bg-[#E5DEC9]'
                        }`}
                      >
                        <button
                          role="tab"
                          type="button"
                          aria-selected={isSaju}
                          onClick={() => handleSelectTab('saju')}
                          className={`min-h-[42px] whitespace-nowrap rounded-md px-4 py-2 font-display text-sm font-bold transition-colors ${
                            isSaju
                              ? 'bg-[#1B1917] text-[#FAF6EC]'
                              : 'text-[#5C5346] hover:text-[#1E1A16]'
                          }`}
                        >
                          사주풀이
                        </button>
                        <button
                          role="tab"
                          type="button"
                          aria-selected={!isSaju}
                          onClick={() => handleSelectTab('name')}
                          className={`min-h-[42px] whitespace-nowrap rounded-md px-4 py-2 font-display text-sm font-bold transition-colors ${
                            !isSaju
                              ? 'bg-[#1F352E] text-[#FAF6EC]'
                              : 'text-[#5C5346] hover:text-[#1E1A16]'
                          }`}
                        >
                          이름 진단 · 작명
                        </button>
                      </div>
                    </div>
                  </section>

                  <div id="workspace">
                    {isSaju ? (
                      <SajuWorkspace
                        input={sajuInput}
                        onChangeInput={handleChangeSajuInput}
                        errorMsg={sajuError}
                        chapter={sajuChapter}
                        result={sajuResult}
                        selectedInterest={selectedInterest}
                        onSubmit={handleSajuSubmit}
                        onGoToChapter={handleGoToSajuChapter}
                        onOpenGuides={() => navigateTo('/guides')}
                      />
                    ) : (
                      <NameWorkspace
                        subMode={nameSubMode}
                        onChangeSubMode={handleChangeNameSubMode}
                        dueInput={dueInput}
                        onChangeDueInput={handleChangeDueInput}
                        dueError={dueError}
                        dueChapter={dueChapter}
                        dueResult={dueResult}
                        onDueSubmit={handleDueSubmit}
                        onGoToDueChapter={handleGoToDueChapter}
                        checkInput={checkInput}
                        onChangeCheckInput={handleChangeCheckInput}
                        checkError={checkError}
                        checkChapter={checkChapter}
                        checkResult={checkResult}
                        onCheckSubmit={handleCheckSubmit}
                        onGoToCheckChapter={handleGoToCheckChapter}
                        selectedInterest={selectedInterest}
                        onRequestPremiumReport={(interest) =>
                          handleOpenReports(interest)
                        }
                        onOpenGuides={() => navigateTo('/guides')}
                      />
                    )}
                  </div>
                </main>

                <Footer
                  activeRoute={activeRoute}
                  hasBottomNav={true}
                  onNavigate={(r) => navigateTo(r)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {activeRoute === '/' && isCoverOpen && (
        <MobileBottomNav
          activeTab={activeTab}
          isOnReportsChapter={isOnReportsChapter}
          onSelectTab={handleSelectTab}
          onOpenReports={() => handleOpenReports()}
        />
      )}
    </div>
  );
}
