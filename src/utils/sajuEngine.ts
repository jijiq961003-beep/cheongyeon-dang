export type FiveElement = '목' | '화' | '토' | '금' | '수';
export type Polarity = '양' | '음';
export type Gender = 'female' | 'male';
export type CalendarType = 'solar' | 'lunar';

export type BirthTimeKey =
  | 'unknown'
  | 'ja'
  | 'chuk'
  | 'in'
  | 'myo'
  | 'jin'
  | 'sa'
  | 'o'
  | 'mi'
  | 'sin'
  | 'yu'
  | 'sul'
  | 'hae';

export interface BirthTimeOption {
  key: BirthTimeKey;
  label: string;
  range: string;
  branchIndex: number | null;
}

export const BIRTH_TIME_OPTIONS: BirthTimeOption[] = [
  { key: 'unknown', label: '태어난 시간 모름', range: '시간 제외 6글자 풀이', branchIndex: null },
  { key: 'ja', label: '자시 (子時)', range: '23:30 ~ 01:29', branchIndex: 0 },
  { key: 'chuk', label: '축시 (丑時)', range: '01:30 ~ 03:29', branchIndex: 1 },
  { key: 'in', label: '인시 (寅時)', range: '03:30 ~ 05:29', branchIndex: 2 },
  { key: 'myo', label: '묘시 (卯時)', range: '05:30 ~ 07:29', branchIndex: 3 },
  { key: 'jin', label: '진시 (辰時)', range: '07:30 ~ 09:29', branchIndex: 4 },
  { key: 'sa', label: '사시 (巳時)', range: '09:30 ~ 11:29', branchIndex: 5 },
  { key: 'o', label: '오시 (午時)', range: '11:30 ~ 13:29', branchIndex: 6 },
  { key: 'mi', label: '미시 (未時)', range: '13:30 ~ 15:29', branchIndex: 7 },
  { key: 'sin', label: '신시 (申時)', range: '15:30 ~ 17:29', branchIndex: 8 },
  { key: 'yu', label: '유시 (酉時)', range: '17:30 ~ 19:29', branchIndex: 9 },
  { key: 'sul', label: '술시 (戌時)', range: '19:30 ~ 21:29', branchIndex: 10 },
  { key: 'hae', label: '해시 (亥時)', range: '21:30 ~ 23:29', branchIndex: 11 },
];

export interface StemInfo {
  index: number;
  ko: string;
  hanja: string;
  element: FiveElement;
  polarity: Polarity;
}

export interface BranchInfo {
  index: number;
  ko: string;
  hanja: string;
  element: FiveElement;
  polarity: Polarity;
  animal: string;
}

export interface Pillar {
  label: string;
  stem: StemInfo;
  branch: BranchInfo;
}

export interface ElementDistribution {
  element: FiveElement;
  hanja: string;
  count: number;
  percentage: number;
  colorClass: string;
  barClass: string;
  meaning: string;
}

export interface SajuInput {
  name?: string;
  birthDate: string; // YYYY-MM-DD
  calendarType: CalendarType;
  birthTime: BirthTimeKey;
  gender: Gender;
  referenceDate?: string; // YYYY-MM-DD
}

export interface NameSajuSynergy {
  name: string;
  syllables: {
    char: string;
    element: FiveElement;
    elementHanja: string;
    polarity: Polarity;
    strokes: number;
  }[];
  yinYangPattern: string;
  sajuYinYangLabel: string;
  harmonyGrade: '상생 조화' | '안정 균형' | '보완 포인트';
  complementedElements: FiveElement[];
  summary: string;
  advice: string;
}

export interface SajuResult {
  userName: string | null;
  solarDate: string;
  inputDateLabel: string;
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar | null;
  };
  dayMaster: {
    stem: StemInfo;
    title: string;
    symbolMetaphor: string;
    summary: string;
    strengths: string[];
    caution: string;
  };
  elements: ElementDistribution[];
  dominantElement: FiveElement;
  lackingElement: FiveElement;
  elementSummary: string;
  nameSynergy: NameSajuSynergy | null;
  todayFortune: {
    dateLabel: string;
    todayPillarLabel: string;
    relationName: string;
    moodLabel: string;
    headline: string;
    detail: string;
    luckyDirection: string;
    luckyColor: string;
    luckyAction: string;
  };
  yearlyKeywords: {
    yearLabel: string;
    relationName: string;
    keywords: [string, string, string];
    themeTitle: string;
    summary: string;
    advice: string;
  };
}

export const STEMS: StemInfo[] = [
  { index: 0, ko: '갑', hanja: '甲', element: '목', polarity: '양' },
  { index: 1, ko: '을', hanja: '乙', element: '목', polarity: '음' },
  { index: 2, ko: '병', hanja: '丙', element: '화', polarity: '양' },
  { index: 3, ko: '정', hanja: '丁', element: '화', polarity: '음' },
  { index: 4, ko: '무', hanja: '戊', element: '토', polarity: '양' },
  { index: 5, ko: '기', hanja: '己', element: '토', polarity: '음' },
  { index: 6, ko: '경', hanja: '庚', element: '금', polarity: '양' },
  { index: 7, ko: '신', hanja: '辛', element: '금', polarity: '음' },
  { index: 8, ko: '임', hanja: '壬', element: '수', polarity: '양' },
  { index: 9, ko: '계', hanja: '癸', element: '수', polarity: '음' },
];

export const BRANCHES: BranchInfo[] = [
  { index: 0, ko: '자', hanja: '子', element: '수', polarity: '양', animal: '쥐' },
  { index: 1, ko: '축', hanja: '丑', element: '토', polarity: '음', animal: '소' },
  { index: 2, ko: '인', hanja: '寅', element: '목', polarity: '양', animal: '호랑이' },
  { index: 3, ko: '묘', hanja: '卯', element: '목', polarity: '음', animal: '토끼' },
  { index: 4, ko: '진', hanja: '辰', element: '토', polarity: '양', animal: '용' },
  { index: 5, ko: '사', hanja: '巳', element: '화', polarity: '음', animal: '뱀' },
  { index: 6, ko: '오', hanja: '午', element: '화', polarity: '양', animal: '말' },
  { index: 7, ko: '미', hanja: '未', element: '토', polarity: '음', animal: '양' },
  { index: 8, ko: '신', hanja: '申', element: '금', polarity: '양', animal: '원숭이' },
  { index: 9, ko: '유', hanja: '酉', element: '금', polarity: '음', animal: '닭' },
  { index: 10, ko: '술', hanja: '戌', element: '토', polarity: '양', animal: '개' },
  { index: 11, ko: '해', hanja: '亥', element: '수', polarity: '음', animal: '돼지' },
];

export const ELEMENT_META: Record<
  FiveElement,
  { hanja: string; colorClass: string; barClass: string; meaning: string; colorName: string; direction: string }
> = {
  목: {
    hanja: '木',
    colorClass: 'text-[#2D6A4F]',
    barClass: 'bg-[#2D6A4F]',
    meaning: '성장·기획·추진',
    colorName: '청록빛',
    direction: '동쪽',
  },
  화: {
    hanja: '火',
    colorClass: 'text-[#C85A32]',
    barClass: 'bg-[#C85A32]',
    meaning: '열정·표현·확장',
    colorName: '코랄·주홍',
    direction: '남쪽',
  },
  토: {
    hanja: '土',
    colorClass: 'text-[#A67C2E]',
    barClass: 'bg-[#A67C2E]',
    meaning: '신뢰·포용·안정',
    colorName: '샌드·베이지',
    direction: '중앙·근거리',
  },
  금: {
    hanja: '金',
    colorClass: 'text-[#4B5563]',
    barClass: 'bg-[#4B5563]',
    meaning: '결단·기준·성취',
    colorName: '화이트·실버',
    direction: '서쪽',
  },
  수: {
    hanja: '水',
    colorClass: 'text-[#1E3A5F]',
    barClass: 'bg-[#1E3A5F]',
    meaning: '지혜·유연·통찰',
    colorName: '네이비·블루',
    direction: '북쪽',
  },
};

const ELEMENT_ORDER: FiveElement[] = ['목', '화', '토', '금', '수'];

const DAY_MASTER_PROFILES: Record<
  number,
  { title: string; metaphor: string; summary: string; strengths: string[]; caution: string }
> = {
  0: {
    title: '갑목 (甲木)',
    metaphor: '곧게 뻗는 거목 타입',
    summary: '주체성이 뚜렷하고 새로운 판을 여는 개척자 성향입니다. 방향이 정해지면 묵직하게 밀고 나갑니다.',
    strengths: ['선도적인 기획력', '흔들리지 않는 소신', '책임감 있는 리더십'],
    caution: '자존심이 강해 타협이 어려울 때가 있어 주변 의견을 함께 들으면 균형이 잡힙니다.',
  },
  1: {
    title: '을목 (乙木)',
    metaphor: '유연하게 뻗는 화초 타입',
    summary: '부드러운 적응력과 현실 감각이 뛰어납니다. 겉은 온화하지만 내면에는 강한 끈기가 있습니다.',
    strengths: ['세밀한 공감 능력', '뛰어난 환경 적응력', '꾸준한 생활력'],
    caution: '분위기에 맞추다 내 기준이 흐려지지 않도록 선을 분명히 두는 편이 좋습니다.',
  },
  2: {
    title: '병화 (丙火)',
    metaphor: '환하게 비추는 태양 타입',
    summary: '밝고 솔직하며 존재감이 분명합니다. 핵심을 시원하게 드러내며 주변에 에너지를 전합니다.',
    strengths: ['긍정적인 추진력', '존재감과 표현력', '뒤끝 없는 솔직함'],
    caution: '초반에 에너지를 쏟고 쉽게 지칠 수 있어 속도 조절과 휴식 루틴이 중요합니다.',
  },
  3: {
    title: '정화 (丁火)',
    metaphor: '은은히 빛나는 촛불 타입',
    summary: '섬세한 감수성과 깊은 집중력을 지녔습니다. 한 번 마음 준 일에는 오랫동안 정성을 쏟습니다.',
    strengths: ['예리한 직관과 안목', '따뜻한 배려심', '깊이 파고드는 몰입력'],
    caution: '속마음을 혼자 삭이며 예민해지기 쉬우니 믿는 사람과 생각을 나누세요.',
  },
  4: {
    title: '무토 (戊土)',
    metaphor: '묵직한 큰 산 타입',
    summary: '듬직한 포용력과 중재 능력이 돋보입니다. 흔들리는 상황에서도 중심을 잡아 신뢰를 얻습니다.',
    strengths: ['안정감과 신뢰감', '넓은 시야와 포용력', '위기 앞 침착함'],
    caution: '신중함이 지나쳐 타이밍을 놓칠 수 있으니 가벼운 실행부터 시작해 보세요.',
  },
  5: {
    title: '기토 (己土)',
    metaphor: '비옥한 대지 타입',
    summary: '실속 있고 다정하며 자원을 차곡차곡 쌓아 단단한 결실로 바꾸는 실무 감각이 탁월합니다.',
    strengths: ['세심한 실무 감각', '다정한 소통력', '꾸준한 축적의 힘'],
    caution: '걱정이 앞서 결정을 미루기 쉬우니 우선순위를 정해 바로 움직여 보세요.',
  },
  6: {
    title: '경금 (庚金)',
    metaphor: '단단한 원석·강철 타입',
    summary: '원칙과 의리가 분명하며 결단력이 빠릅니다. 옳고 그름을 명쾌하게 가려 일을 추진합니다.',
    strengths: ['명확한 판단력', '강한 실행과 돌파력', '약속을 지키는 의리'],
    caution: '직설적인 말투가 차갑게 들릴 수 있어 한 박자 부드러운 표현이 유리합니다.',
  },
  7: {
    title: '신금 (辛金)',
    metaphor: '정교한 보석 타입',
    summary: '감각이 예민하고 완성도를 중시합니다. 남들이 놓치는 디테일을 포착하는 안목이 뛰어납니다.',
    strengths: ['정교한 분석력', '세련된 미감과 취향', '높은 완성도 추구'],
    caution: '스스로에게 엄격해 피로가 쌓이기 쉬우니 작은 실수에는 너그러워지세요.',
  },
  8: {
    title: '임수 (壬水)',
    metaphor: '넓게 흐르는 바다 타입',
    summary: '생각의 폭이 넓고 융통성이 뛰어납니다. 흐름을 읽으며 큰 그림을 그리는 지혜가 있습니다.',
    strengths: ['거시적 통찰력', '막힘없는 응용력', '유연한 상황 대응'],
    caution: '관심사가 넓어 에너지가 분산되기 쉬우니 핵심 목표 두세 개에 집중하세요.',
  },
  9: {
    title: '계수 (癸水)',
    metaphor: '맑은 빗물·샘물 타입',
    summary: '고요하지만 영민한 직관과 기획력을 지녔습니다. 조용히 스며들어 상황을 바꾸는 힘이 있습니다.',
    strengths: ['깊은 사유와 아이디어', '섬세한 눈치와 감각', '조용한 끈기'],
    caution: '생각이 길어져 지치지 않도록 몸을 움직이는 가벼운 루틴을 함께 두세요.',
  },
};

// Hangul decomposition helpers for Saju + Name Yin-Yang & Five Elements synergy
const CHOSEONG_LIST = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];
const CONSONANT_TO_ELEMENT: Record<string, FiveElement> = {
  ㄱ: '목', ㄲ: '목', ㅋ: '목',
  ㄴ: '화', ㄷ: '화', ㄸ: '화', ㄹ: '화', ㅌ: '화',
  ㅇ: '토', ㅎ: '토',
  ㅅ: '금', ㅆ: '금', ㅈ: '금', ㅉ: '금', ㅊ: '금',
  ㅁ: '수', ㅂ: '수', ㅃ: '수', ㅍ: '수',
};
const CHOSEONG_STROKES = [1, 2, 1, 2, 4, 3, 3, 4, 8, 2, 4, 1, 3, 6, 4, 2, 3, 4, 3];
const JUNGSEONG_STROKES = [2, 3, 3, 4, 2, 3, 3, 4, 2, 4, 5, 3, 3, 2, 4, 5, 3, 3, 1, 2, 1];
const JONGSEONG_STROKES = [
  0, 1, 2, 3, 1, 4, 4, 2, 3, 4, 5, 6, 4, 7, 7, 7, 3, 4, 6, 2, 4, 1, 3, 4, 2, 3, 4, 3,
];
const COMMON_STROKES: Record<string, number> = {
  김: 8, 이: 7, 박: 6, 최: 12, 정: 19, 강: 11, 조: 14, 윤: 4, 장: 11, 임: 6,
  한: 17, 오: 7, 서: 10, 신: 13, 권: 22, 황: 12, 안: 6, 송: 7, 류: 15, 유: 15,
  연: 11, 은: 10, 지: 6, 도: 13, 시: 10, 예: 19, 준: 15, 원: 10, 우: 6, 민: 5,
  현: 12, 수: 4, 빈: 11, 아: 8, 진: 10, 영: 14, 호: 11, 재: 6, 하: 9, 태: 10,
};

function analyzeNameWithSaju(
  rawName: string,
  counts: Record<FiveElement, number>,
  sajuYangCount: number,
  sajuYinCount: number,
  lackingElement: FiveElement
): NameSajuSynergy | null {
  const cleaned = rawName.replace(/\s+/g, '');
  if (!cleaned) return null;

  const chars = [...cleaned];
  const validHangul = chars.every((ch) => {
    const code = ch.charCodeAt(0);
    return code >= 0xac00 && code <= 0xd7a3;
  });

  if (!validHangul || chars.length < 2 || chars.length > 5) {
    throw new Error('이름은 한글 2~5글자로 입력해 주세요.');
  }

  const syllables = chars.map((ch) => {
    const offset = ch.charCodeAt(0) - 0xac00;
    const choIdx = Math.floor(offset / 588);
    const jungIdx = Math.floor((offset % 588) / 28);
    const jongIdx = offset % 28;
    const initial = CHOSEONG_LIST[choIdx];
    const element = CONSONANT_TO_ELEMENT[initial] ?? '토';
    const strokes =
      COMMON_STROKES[ch] ??
      Math.max(3, CHOSEONG_STROKES[choIdx] + JUNGSEONG_STROKES[jungIdx] + JONGSEONG_STROKES[jongIdx]);
    const polarity: Polarity = strokes % 2 === 1 ? '양' : '음';
    return {
      char: ch,
      element,
      elementHanja: ELEMENT_META[element].hanja,
      polarity,
      strokes,
    };
  });

  const yinYangPattern = syllables.map((s) => s.polarity).join('·');
  const nameElements = syllables.map((s) => s.element);
  const complementedElements = ELEMENT_ORDER.filter(
    (el) => counts[el] <= 1 && nameElements.includes(el)
  );

  const hasLacking = nameElements.includes(lackingElement);
  const nameHasBothPolarities =
    syllables.some((s) => s.polarity === '양') && syllables.some((s) => s.polarity === '음');

  const sajuYinYangLabel =
    sajuYangCount > sajuYinCount
      ? `사주 양(${sajuYangCount})·음(${sajuYinCount})`
      : sajuYinCount > sajuYangCount
        ? `사주 양(${sajuYangCount})·음(${sajuYinCount})`
        : `사주 양(${sajuYangCount})·음(${sajuYinCount}) 균형`;

  let harmonyGrade: NameSajuSynergy['harmonyGrade'] = '안정 균형';
  if (hasLacking && nameHasBothPolarities) {
    harmonyGrade = '상생 조화';
  } else if (!hasLacking && complementedElements.length === 0) {
    harmonyGrade = '보완 포인트';
  }

  const elementFlowText = syllables.map((s) => `${s.char}(${s.element})`).join(' · ');
  const summary =
    harmonyGrade === '상생 조화'
      ? `${cleaned}님의 이름(${elementFlowText})이 사주에서 부족했던 ${lackingElement}(${ELEMENT_META[lackingElement].hanja}) 기운을 채워주고 음양(${yinYangPattern})도 고르게 받쳐 줍니다.`
      : harmonyGrade === '안정 균형'
        ? `${cleaned}님의 이름(${elementFlowText})은 타고난 사주 흐름과 무난하게 어우러지며 ${nameHasBothPolarities ? '음양 리듬도 안정적입니다.' : '부드러운 일관성을 더해 줍니다.'}`
        : `${cleaned}님의 이름(${elementFlowText})은 중심 오행을 강화하는 편이며, 사주상 비어 있는 ${lackingElement}(${ELEMENT_META[lackingElement].hanja}) 기운은 색감·습관으로 채우면 좋습니다.`;

  const advice =
    harmonyGrade === '보완 포인트'
      ? `이름의 발음 오행 외에 평소 ${ELEMENT_META[lackingElement].colorName} 소품이나 ${ELEMENT_META[lackingElement].direction} 방향을 가까이 두면 음양오행 밸런스가 살아납니다.`
      : `본인의 이름 기운이 사주 원국의 흐름을 잘 받쳐 주므로 자신감을 갖고 대인관계와 커리어에 이름을 적극 드러내 보세요.`;

  return {
    name: cleaned,
    syllables,
    yinYangPattern,
    sajuYinYangLabel,
    harmonyGrade,
    complementedElements,
    summary,
    advice,
  };
}

function parseDateParts(dateStr: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2050 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== month - 1 ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function resolveSolarDate(dateStr: string, calendarType: CalendarType): string {
  const parts = parseDateParts(dateStr);
  if (!parts) {
    throw new Error('올바른 생년월일(YYYY-MM-DD)을 입력해 주세요.');
  }
  if (calendarType === 'solar') {
    return dateStr;
  }
  const metonicOffsets = [30, 48, 37, 26, 44, 33, 22, 41, 30, 49, 38, 27, 45, 34, 24, 42, 31, 49, 39];
  const offsetDays = metonicOffsets[((parts.year - 1900) % 19 + 19) % 19] + Math.floor((parts.month - 1) * 0.5);
  const utc = Date.UTC(parts.year, parts.month - 1, parts.day) + offsetDays * 86400000;
  const resolved = new Date(utc);
  const y = resolved.getUTCFullYear();
  const m = String(resolved.getUTCMonth() + 1).padStart(2, '0');
  const d = String(resolved.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const JEOLGI_START_DAY: Record<number, { day: number; sajuMonthIdx: number }> = {
  1: { day: 6, sajuMonthIdx: 11 },
  2: { day: 4, sajuMonthIdx: 0 },
  3: { day: 6, sajuMonthIdx: 1 },
  4: { day: 5, sajuMonthIdx: 2 },
  5: { day: 6, sajuMonthIdx: 3 },
  6: { day: 6, sajuMonthIdx: 4 },
  7: { day: 7, sajuMonthIdx: 5 },
  8: { day: 8, sajuMonthIdx: 6 },
  9: { day: 8, sajuMonthIdx: 7 },
  10: { day: 8, sajuMonthIdx: 8 },
  11: { day: 7, sajuMonthIdx: 9 },
  12: { day: 7, sajuMonthIdx: 10 },
};

function computeYearAndMonthIndices(year: number, month: number, day: number) {
  const isBeforeIpchun = month === 1 || (month === 2 && day < 4);
  const sajuYear = isBeforeIpchun ? year - 1 : year;
  const yearCycle = (((sajuYear - 1984) % 60) + 60) % 60;
  const yearStemIdx = yearCycle % 10;
  const yearBranchIdx = yearCycle % 12;

  const term = JEOLGI_START_DAY[month];
  let sajuMonthIdx: number;
  if (day >= term.day) {
    sajuMonthIdx = term.sajuMonthIdx;
  } else {
    const prevMonth = month === 1 ? 12 : month - 1;
    sajuMonthIdx = JEOLGI_START_DAY[prevMonth].sajuMonthIdx;
  }

  const monthStemIdx = ((yearStemIdx % 5) * 2 + 2 + sajuMonthIdx) % 10;
  const monthBranchIdx = (sajuMonthIdx + 2) % 12;

  return {
    sajuYear,
    yearStemIdx,
    yearBranchIdx,
    monthStemIdx,
    monthBranchIdx,
  };
}

export function computeDayCycleIndex(year: number, month: number, day: number): number {
  const baseUtc = Date.UTC(1900, 0, 1);
  const targetUtc = Date.UTC(year, month - 1, day);
  const diffDays = Math.round((targetUtc - baseUtc) / 86400000);
  return (((10 + diffDays) % 60) + 60) % 60;
}

export function getTenGodRelation(dayStem: StemInfo, targetStem: StemInfo): string {
  const dayIdx = ELEMENT_ORDER.indexOf(dayStem.element);
  const targetIdx = ELEMENT_ORDER.indexOf(targetStem.element);
  const diff = (targetIdx - dayIdx + 5) % 5;
  const samePolarity = dayStem.polarity === targetStem.polarity;

  switch (diff) {
    case 0:
      return samePolarity ? '비견(比肩)' : '겁재(劫財)';
    case 1:
      return samePolarity ? '식신(食神)' : '상관(傷官)';
    case 2:
      return samePolarity ? '편재(偏財)' : '정재(正財)';
    case 3:
      return samePolarity ? '편관(偏官)' : '정관(正官)';
    default:
      return samePolarity ? '편인(偏印)' : '정인(正印)';
  }
}

function buildTodayFortune(
  dayStem: StemInfo,
  todayStem: StemInfo,
  todayBranch: BranchInfo,
  lackingElement: FiveElement,
  gender: Gender,
  referenceDate: string
) {
  const relation = getTenGodRelation(dayStem, todayStem);
  const relationKey = relation.slice(0, 2);

  const templates: Record<
    string,
    { moodLabel: string; headline: string; detail: string; action: string }
  > = {
    비견: {
      moodLabel: '중심을 지키는 흐름',
      headline: '내 페이스대로 차분히 밀고 나가기 좋은 날',
      detail: '주변 분위기에 흔들리지 않고 계획했던 일을 정리하기에 알맞습니다. 가까운 사람과 의견이 겹칠 때는 한 걸음 양보하면 더 매끄럽습니다.',
      action: '미뤄둔 개인 일정이나 문서 한 가지를 끝까지 마무리해 보세요.',
    },
    겁재: {
      moodLabel: '활동과 교류의 흐름',
      headline: '협력 속에서 새로운 자극을 얻는 하루',
      detail: '혼자 고민하던 문제에 타인의 시선이 더해져 해결의 실마리가 보입니다. 충동 지출만 줄이면 활기차고 생산적인 하루가 됩니다.',
      action: '지출 내역을 점검하고 동료·지인과 짧은 안부를 나눠 보세요.',
    },
    식신: {
      moodLabel: '여유와 풍요의 흐름',
      headline: '아이디어와 일상의 작은 즐거움이 살아나는 날',
      detail: '긴장이 풀리며 표현력이 자연스럽게 올라옵니다. 맛있는 식사나 좋아하는 취미 시간이 좋은 기운을 더 키워 줍니다.',
      action: '떠오른 생각을 메모로 남기고 스스로에게 맛있는 식사를 대접하세요.',
    },
    상관: {
      moodLabel: '변화와 표현의 흐름',
      headline: '기존 틀을 깨고 신선한 감각을 발휘하는 날',
      detail: '관찰력과 말솜씨가 돋보여 기획이나 소통에서 주목받기 쉽습니다. 직설적인 표현만 조금 다듬으면 원하는 결과를 얻기 좋습니다.',
      action: '새로운 관점으로 개선할 점을 하나 찾아 부드럽게 제안해 보세요.',
    },
    편재: {
      moodLabel: '확장과 기회의 흐름',
      headline: '움직일수록 좋은 소식과 실리가 따라오는 날',
      detail: '새로운 정보나 만남에서 의외의 힌트를 얻기 쉽습니다. 큰 욕심보다 가벼운 탐색과 빠른 실행이 유리합니다.',
      action: '관심 분야 소식을 찾아보거나 가벼운 산책으로 시야를 넓혀 보세요.',
    },
    정재: {
      moodLabel: '안정과 결실의 흐름',
      headline: '성실하게 쌓아 온 노력이 분명히 드러나는 하루',
      detail: '현실 감각이 또렷해져 금전·일정 관리가 깔끔하게 정리됩니다. 약속과 기본을 지키는 태도가 오늘 가장 큰 신뢰로 돌아옵니다.',
      action: '예산과 주간 일정을 정돈해 안정감을 높여 보세요.',
    },
    편관: {
      moodLabel: '돌파와 집중의 흐름',
      headline: '어려운 과제를 단숨에 정리할 추진력이 생기는 날',
      detail: '책임감이 높아지고 결단이 빨라져 묵은 일을 해결하기 좋습니다. 스스로를 너무 몰아붙이지 않도록 중간에 숨을 고르세요.',
      action: '가장 부담되던 일 한 가지를 오전 중에 먼저 처리해 보세요.',
    },
    정관: {
      moodLabel: '신뢰와 질서의 흐름',
      headline: '단정한 태도가 좋은 평가와 기회로 이어지는 날',
      detail: '공적인 자리나 약속에서 차분한 신뢰감을 주기 좋습니다. 무리한 변칙보다 정석적인 접근이 가장 빠르고 안전한 길을 엽니다.',
      action: '단정한 차림과 정시 도착으로 하루의 리듬을 깔끔하게 열어 보세요.',
    },
    편인: {
      moodLabel: '통찰과 영감의 흐름',
      headline: '남다른 직관과 깊은 생각이 빛을 발하는 하루',
      detail: '혼자만의 집중 시간 속에서 평소 보이지 않던 맥락이 또렷해집니다. 갑작스러운 변경보다 내면의 확신이 섰을 때 움직이세요.',
      action: '조용한 공간에서 20분간 독서나 기록으로 생각을 정리해 보세요.',
    },
    정인: {
      moodLabel: '도움과 회복의 흐름',
      headline: '든든한 조언과 따뜻한 응원이 곁에 머무는 날',
      detail: '배움과 문서, 계약 관련 일에 순풍이 붑니다. 경험자의 한마디가 뜻밖의 방향을 열어 줄 수 있습니다.',
      action: '고마웠던 분께 짧은 안부를 건네거나 배울 거리를 살펴보세요.',
    },
  };

  const picked = templates[relationKey] ?? templates['비견'];
  const luckyMeta = ELEMENT_META[lackingElement];
  const genderNote =
    gender === 'female'
      ? '감정의 결을 섬세하게 살피면 균형이 더 부드러워집니다.'
      : '정한 우선순위를 차분히 지킬 때 체감 성과가 커집니다.';

  return {
    dateLabel: referenceDate,
    todayPillarLabel: `${todayStem.ko}${todayBranch.ko}(${todayStem.hanja}${todayBranch.hanja})일`,
    relationName: relation,
    moodLabel: picked.moodLabel,
    headline: picked.headline,
    detail: `${picked.detail} ${genderNote}`,
    luckyDirection: luckyMeta.direction,
    luckyColor: luckyMeta.colorName,
    luckyAction: picked.action,
  };
}

function buildYearlyKeywords(dayStem: StemInfo, lackingElement: FiveElement, targetYear: number) {
  const yearCycle = (((targetYear - 1984) % 60) + 60) % 60;
  const yearStem = STEMS[yearCycle % 10];
  const yearBranch = BRANCHES[yearCycle % 12];
  const relation = getTenGodRelation(dayStem, yearStem);
  const relationKey = relation.slice(0, 2);

  const yearlyMap: Record<
    string,
    { keywords: [string, string, string]; themeTitle: string; summary: string; advice: string }
  > = {
    비견: {
      keywords: ['자기 주도', '독립 기반', '동반 성장'],
      themeTitle: '나만의 기준을 세우고 중심을 다지는 해',
      summary: `${targetYear}년은 외부 속도보다 나의 기준을 선명히 세울수록 힘이 실립니다. 뜻이 맞는 동료와의 연대가 큰 보탬이 됩니다.`,
      advice: '비교하기보다 내가 가장 오래 끌고 갈 수 있는 주제를 하나 정해 깊이를 더하세요.',
    },
    겁재: {
      keywords: ['도전 전환', '관계 확장', '자원 배분'],
      themeTitle: '새로운 판에 뛰어들며 시야를 넓히는 해',
      summary: `${targetYear}년은 자극과 경쟁이 늘어나지만 스스로를 한 단계 끌어올릴 기회도 함께 옵니다. 협업과 역할 분담이 열쇠입니다.`,
      advice: '시간과 금전의 분배 기준을 미리 정해 두면 활발한 활동이 온전한 성과로 남습니다.',
    },
    식신: {
      keywords: ['창의 몰입', '표현·건강', '일상 풍요'],
      themeTitle: '내 안의 재능이 자연스럽게 결과로 피어나는 해',
      summary: `${targetYear}년은 품어 온 전문성이 콘텐츠나 실무 성과로 드러나기 좋습니다. 몸의 리듬을 지킬수록 운이 길게 이어집니다.`,
      advice: '잘하는 일을 꾸준히 기록하고 밖으로 보여 주세요. 작은 기록이 큰 기회로 이어집니다.',
    },
    상관: {
      keywords: ['쇄신 돌파', '언어의 힘', '커리어 전환'],
      themeTitle: '묵은 방식을 바꾸고 새 흐름을 여는 해',
      summary: `${targetYear}년은 변화 욕구가 강해지고 새로운 방식에 눈이 뜨이는 시기입니다. 말과 글, 기획에서 존재감을 드러낼 수 있습니다.`,
      advice: '변화를 실행할 때는 감정의 속도보다 현실적 준비를 반 박자 먼저 챙기세요.',
    },
    편재: {
      keywords: ['기회 포착', '반경 확대', '재물 순환'],
      themeTitle: '더 넓은 무대에서 새 가능성을 시험하는 해',
      summary: `${targetYear}년은 이동과 만남이 잦아지고 새 프로젝트나 수익 제안이 들어오기 쉽습니다. 유연한 실행력이 빛을 발합니다.`,
      advice: '여러 갈래 중 지속성이 분명한 두 가지에 에너지를 집중해 보세요.',
    },
    정재: {
      keywords: ['착실 축적', '재정 안정', '신뢰 구축'],
      themeTitle: '성실한 루틴이 단단한 자산으로 쌓이는 해',
      summary: `${targetYear}년은 요행보다 꾸준함이 확실한 보상을 가져다줍니다. 일과 생활의 질서가 잡히며 안정된 결실을 거둡니다.`,
      advice: '작은 소비 습관과 업무 시스템을 정돈하면 하반기 안정도가 크게 높아집니다.',
    },
    편관: {
      keywords: ['책임 도약', '역할 승격', '체력 안배'],
      themeTitle: '중책을 맡아 한 단계 성장하는 도약의 해',
      summary: `${targetYear}년은 어깨가 무거워질 수 있지만 실력을 인정받는 전환점이 됩니다. 문제를 구조화하는 힘이 커집니다.`,
      advice: '모든 책임을 혼자 짊어지지 말고 위임과 휴식 루틴을 일정표에 먼저 넣으세요.',
    },
    정관: {
      keywords: ['명예 평가', '질서 정립', '안정 승진'],
      themeTitle: '그간의 공력이 공식적인 신뢰로 인정받는 해',
      summary: `${targetYear}년은 합격, 승진, 계약 등 공적인 매듭이 깔끔하게 지어지기 좋은 흐름입니다. 원칙을 지킨 태도가 방패가 됩니다.`,
      advice: '장기 커리어·생활 목표를 글로 정리해 두고 차근차근 밟아 나가세요.',
    },
    편인: {
      keywords: ['전문 심화', '직관 연구', '내면 정리'],
      themeTitle: '깊이 있는 배움과 전환의 통찰을 얻는 해',
      summary: `${targetYear}년은 내면의 실력과 안목이 빠르게 깊어지는 해입니다. 자격, 연구, 기획 분야에서 두각을 나타냅니다.`,
      advice: '생각만 길어지지 않도록 작은 실험이나 결과물로 외부와 접점을 유지하세요.',
    },
    정인: {
      keywords: ['귀인 도움', '배움 문서', '회복 충전'],
      themeTitle: '든든한 지원 속에서 다음 도약을 준비하는 해',
      summary: `${targetYear}년은 학습, 문서, 좋은 인연이 자연스럽게 이어지는 편안한 해입니다. 조급함을 내려놓을수록 복이 들어옵니다.`,
      advice: `부족한 ${lackingElement}(${ELEMENT_META[lackingElement].hanja}) 기운을 일상 취미로 채워 주면 한 해가 한층 단단해집니다.`,
    },
  };

  const picked = yearlyMap[relationKey] ?? yearlyMap['비견'];

  return {
    yearLabel: `${targetYear}년 ${yearStem.ko}${yearBranch.ko}(${yearStem.hanja}${yearBranch.hanja})년`,
    relationName: relation,
    keywords: picked.keywords,
    themeTitle: picked.themeTitle,
    summary: picked.summary,
    advice: picked.advice,
  };
}

export function analyzeSaju(input: SajuInput): SajuResult {
  const solarDate = resolveSolarDate(input.birthDate, input.calendarType);
  const solarParts = parseDateParts(solarDate);
  if (!solarParts) {
    throw new Error('올바른 날짜 형식이 아닙니다.');
  }

  const { yearStemIdx, yearBranchIdx, monthStemIdx, monthBranchIdx } = computeYearAndMonthIndices(
    solarParts.year,
    solarParts.month,
    solarParts.day
  );

  const dayCycle = computeDayCycleIndex(solarParts.year, solarParts.month, solarParts.day);
  const dayStemIdx = dayCycle % 10;
  const dayBranchIdx = dayCycle % 12;

  const timeOption =
    BIRTH_TIME_OPTIONS.find((opt) => opt.key === input.birthTime) ?? BIRTH_TIME_OPTIONS[0];

  let hourPillar: Pillar | null = null;
  if (timeOption.branchIndex !== null) {
    const hourBranchIdx = timeOption.branchIndex;
    const hourStemIdx = ((dayStemIdx % 5) * 2 + hourBranchIdx) % 10;
    hourPillar = {
      label: '시주',
      stem: STEMS[hourStemIdx],
      branch: BRANCHES[hourBranchIdx],
    };
  }

  const yearPillar: Pillar = {
    label: '연주',
    stem: STEMS[yearStemIdx],
    branch: BRANCHES[yearBranchIdx],
  };
  const monthPillar: Pillar = {
    label: '월주',
    stem: STEMS[monthStemIdx],
    branch: BRANCHES[monthBranchIdx],
  };
  const dayPillar: Pillar = {
    label: '일주',
    stem: STEMS[dayStemIdx],
    branch: BRANCHES[dayBranchIdx],
  };

  const counts: Record<FiveElement, number> = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
  let sajuYangCount = 0;
  let sajuYinCount = 0;

  for (const p of activePillars) {
    counts[p.stem.element] += 1;
    counts[p.branch.element] += 1;
    if (p.stem.polarity === '양') sajuYangCount += 1;
    else sajuYinCount += 1;
    if (p.branch.polarity === '양') sajuYangCount += 1;
    else sajuYinCount += 1;
  }

  const totalChars = activePillars.length * 2;
  const elements: ElementDistribution[] = ELEMENT_ORDER.map((el) => ({
    element: el,
    hanja: ELEMENT_META[el].hanja,
    count: counts[el],
    percentage: Math.round((counts[el] / totalChars) * 100),
    colorClass: ELEMENT_META[el].colorClass,
    barClass: ELEMENT_META[el].barClass,
    meaning: ELEMENT_META[el].meaning,
  }));

  let dominantElement: FiveElement = '목';
  let lackingElement: FiveElement = '목';
  for (const el of ELEMENT_ORDER) {
    if (counts[el] > counts[dominantElement]) dominantElement = el;
    if (counts[el] < counts[lackingElement]) lackingElement = el;
  }

  const dayStem = dayPillar.stem;
  const profile = DAY_MASTER_PROFILES[dayStem.index];

  const nameSynergy = input.name
    ? analyzeNameWithSaju(input.name, counts, sajuYangCount, sajuYinCount, lackingElement)
    : null;

  const elementSummary =
    counts[lackingElement] === 0
      ? `${dominantElement}(${ELEMENT_META[dominantElement].hanja}) 기운이 중심이며, ${lackingElement}(${ELEMENT_META[lackingElement].hanja}) 기운은 원국에 없어 이름·일상 습관으로 보완하면 균형이 좋아집니다.`
      : `${dominantElement}(${ELEMENT_META[dominantElement].hanja}) 기운이 가장 활발하고 ${lackingElement}(${ELEMENT_META[lackingElement].hanja}) 기운이 상대적으로 잔잔합니다.`;

  const refDate =
    input.referenceDate && parseDateParts(input.referenceDate)
      ? input.referenceDate
      : getTodayDateString();
  const refParts = parseDateParts(refDate)!;
  const todayCycle = computeDayCycleIndex(refParts.year, refParts.month, refParts.day);
  const todayStem = STEMS[todayCycle % 10];
  const todayBranch = BRANCHES[todayCycle % 12];

  const todayFortune = buildTodayFortune(
    dayStem,
    todayStem,
    todayBranch,
    lackingElement,
    input.gender,
    refDate
  );

  const yearlyKeywords = buildYearlyKeywords(dayStem, lackingElement, refParts.year);

  const calLabel = input.calendarType === 'solar' ? '양력' : '음력';
  const timeLabel = timeOption.key === 'unknown' ? '시간 미상' : timeOption.label;

  return {
    userName: nameSynergy ? nameSynergy.name : null,
    solarDate,
    inputDateLabel: `${calLabel} ${input.birthDate} · ${timeLabel}`,
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    dayMaster: {
      stem: dayStem,
      title: profile.title,
      symbolMetaphor: profile.metaphor,
      summary: profile.summary,
      strengths: profile.strengths,
      caution: profile.caution,
    },
    elements,
    dominantElement,
    lackingElement,
    elementSummary,
    nameSynergy,
    todayFortune,
    yearlyKeywords,
  };
}
