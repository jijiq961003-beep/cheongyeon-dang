import { analyzeSaju, ELEMENT_META, FiveElement } from './sajuEngine';

export type DateKind = 'birth' | 'due';
export type LuckGrade = '길(吉)' | '평(平)' | '신중(愼重)';
export type BabyGenderPreference = 'any' | 'girl' | 'boy';

export interface NameInput {
  familyName: string;
  givenName: string;
  hanjaInput?: string;
  customStrokes?: number[];
  targetDate: string;
  dateKind: DateKind;
}

export interface SyllableAnalysis {
  char: string;
  initialConsonant: string;
  element: FiveElement;
  elementHanja: string;
  strokes: number;
  strokeSource: 'custom' | 'hanja-dict' | 'hangul-base';
  vowelTone: '양성(밝음)' | '음성(차분함)' | '중성(단정함)';
  hasBatchim: boolean;
}

export interface SoundTransition {
  pair: string;
  elements: string;
  relation: '상생(相生)' | '비화(比和)' | '상극(相剋)';
  explanation: string;
}

export interface SuriItem {
  gridName: string;
  periodLabel: string;
  strokes: number;
  normalizedNumber: number;
  title: string;
  grade: LuckGrade;
  meaning: string;
}

export interface NameResult {
  fullName: string;
  hanjaLabel: string;
  dateLabel: string;
  syllables: SyllableAnalysis[];
  soundHarmony: {
    overallLabel: '조화로움' | '안정적임' | '보완 권장';
    transitions: SoundTransition[];
    summary: string;
  };
  suriAnalysis: {
    strokeBasisLabel: string;
    totalStrokes: number;
    grids: SuriItem[];
    summary: string;
  };
  impression: {
    moodKeywords: string[];
    phoneticVibe: string;
    sajuHarmonySummary: string;
    lackingElement: FiveElement;
    recommendedElementsText: string;
  };
}

export interface DueDateNamingInput {
  dueDate: string;
  familyName?: string;
  genderPreference?: BabyGenderPreference;
}

export interface RecommendedBabyName {
  fullName: string;
  givenName: string;
  hanja: string;
  genderLabel: '여아 추천' | '남아 추천' | '남녀 공용';
  meaning: string;
  yinYangPattern: string;
  soundElements: string;
  complementElements: FiveElement[];
  suriSummary: string;
  reason: string;
}

export interface DueDateNamingResult {
  dueDate: string;
  familyNameUsed: string;
  hasCustomFamilyName: boolean;
  expectedPillarsLabel: string;
  yinYangBalance: {
    yangCount: number;
    yinCount: number;
    summary: string;
  };
  neededElements: [FiveElement, FiveElement];
  dominantElement: FiveElement;
  sajuBrief: string;
  recommendations: RecommendedBabyName[];
}

const CHOSEONG_LIST = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const JUNGSEONG_LIST = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ',
  'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
];

const BRIGHT_VOWELS = new Set(['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅛ']);
const SOFT_VOWELS = new Set(['ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅠ']);

const CONSONANT_TO_ELEMENT: Record<string, FiveElement> = {
  ㄱ: '목', ㄲ: '목', ㅋ: '목',
  ㄴ: '화', ㄷ: '화', ㄸ: '화', ㄹ: '화', ㅌ: '화',
  ㅇ: '토', ㅎ: '토',
  ㅅ: '금', ㅆ: '금', ㅈ: '금', ㅉ: '금', ㅊ: '금',
  ㅁ: '수', ㅂ: '수', ㅃ: '수', ㅍ: '수',
};

const COMMON_CHAR_STROKES: Record<string, number> = {
  김: 8, 이: 7, 박: 6, 최: 12, 정: 19, 강: 11, 조: 14, 윤: 4, 장: 11, 임: 6,
  한: 17, 오: 7, 서: 10, 신: 13, 권: 22, 황: 12, 안: 6, 송: 7, 류: 15, 유: 15,
  전: 6, 홍: 10, 고: 10, 문: 4, 양: 13, 손: 10, 배: 14, 백: 5, 허: 11, 노: 16,
  남: 9, 심: 8, 하: 9, 주: 8, 구: 11, 곽: 15, 성: 7, 차: 7, 우: 6, 민: 5,
  연: 11, 은: 10, 지: 6, 도: 13, 시: 10, 예: 19, 준: 15, 원: 10,
  현: 12, 수: 4, 빈: 11, 아: 8, 진: 10, 영: 14, 호: 11, 재: 6,
  율: 9, 채: 11, 태: 10, 건: 9, 소: 4, 가: 5, 나: 11, 다: 6, 라: 19, 마: 10,
  보: 12, 사: 5, 자: 6, 카: 5, 파: 8, 타: 5, 경: 15, 규: 9, 기: 10, 승: 8,
  선: 12, 희: 12, 혜: 15, 동: 8, 상: 11, 석: 5, 인: 4, 철: 21, 훈: 16, 명: 8,
  빛: 11, 별: 9, 봄: 9, 솔: 8, 결: 12, 루: 15, 온: 13, 로: 13, 린: 16,
};

const HANJA_STROKE_MAP: Record<string, number> = {
  金: 8, 李: 7, 朴: 6, 崔: 11, 鄭: 19, 姜: 9, 趙: 14, 尹: 4, 張: 11, 林: 8,
  韓: 17, 吳: 7, 徐: 10, 申: 5, 權: 22, 黃: 12, 安: 6, 宋: 7, 柳: 9, 劉: 15,
  瑞: 14, 姸: 7, 智: 12, 宇: 6, 敏: 11, 河: 9, 恩: 10, 道: 16, 潤: 16, 時: 10,
  禮: 18, 俊: 9, 賢: 15, 秀: 7, 彬: 11, 雅: 12, 珍: 10, 榮: 14, 浩: 11, 在: 6,
  光: 6, 明: 8, 善: 12, 美: 9, 惠: 12, 東: 8, 慶: 15, 圭: 6, 承: 8, 勳: 16,
  元: 4, 祐: 10, 炫: 9, 泳: 9, 泰: 9, 建: 9, 素: 10, 律: 9, 彩: 11, 溫: 14,
};

const CHOSEONG_STROKES = [1, 2, 1, 2, 4, 3, 3, 4, 8, 2, 4, 1, 3, 6, 4, 2, 3, 4, 3];
const JUNGSEONG_STROKES = [2, 3, 3, 4, 2, 3, 3, 4, 2, 4, 5, 3, 3, 2, 4, 5, 3, 3, 1, 2, 1];
const JONGSEONG_STROKES = [
  0, 1, 2, 3, 1, 4, 4, 2, 3, 4, 5, 6, 4, 7, 7, 7, 3, 4, 6, 2, 4, 1, 3, 4, 2, 3, 4, 3,
];

const GENERATING_NEXT: Record<FiveElement, FiveElement> = {
  목: '화',
  화: '토',
  토: '금',
  금: '수',
  수: '목',
};

const CONTROLLING_NEXT: Record<FiveElement, FiveElement> = {
  목: '토',
  토: '수',
  수: '화',
  화: '금',
  금: '목',
};

const SURI_MEANINGS: Record<number, { title: string; grade: LuckGrade; meaning: string }> = {
  1: { title: '태초격(太初格)', grade: '길(吉)', meaning: '새롭게 시작하는 으뜸의 수로 자립심과 성취 기반이 단단합니다.' },
  2: { title: '분리격(分離格)', grade: '신중(愼重)', meaning: '뜻이 흩어지기 쉬워 꾸준한 실행 습관과 주변 조화가 중요합니다.' },
  3: { title: '명랑격(明朗格)', grade: '길(吉)', meaning: '지혜와 덕망이 어우러져 신뢰와 호감을 얻는 길수입니다.' },
  4: { title: '부정격(不定格)', grade: '신중(愼重)', meaning: '변동이 잦을 수 있으나 한 분야에 집중하면 내실이 단단해집니다.' },
  5: { title: '복덕격(福德格)', grade: '길(吉)', meaning: '온화한 품성과 건강·재복이 고르게 따르는 대길수입니다.' },
  6: { title: '안정격(安定格)', grade: '길(吉)', meaning: '주변의 도움이 깃들어 평온하고 탄탄한 발전을 이룹니다.' },
  7: { title: '정진격(精進格)', grade: '길(吉)', meaning: '강한 의지와 추진력으로 독자적인 성취를 이룹니다.' },
  8: { title: '근면격(勤勉格)', grade: '길(吉)', meaning: '성실함으로 신뢰를 쌓아 큰 결실을 맺는 수입니다.' },
  9: { title: '궁박격(窮迫格)', grade: '신중(愼重)', meaning: '재능은 뛰어나나 기복이 있어 안정적인 루틴이 도움이 됩니다.' },
  10: { title: '공허격(空虛格)', grade: '신중(愼重)', meaning: '마음이 급해지기 쉬우니 작은 성과를 차분히 쌓아야 합니다.' },
  11: { title: '신흥격(新興格)', grade: '길(吉)', meaning: '만물이 자라나듯 점진적이고 확실한 번영을 이끄는 길수입니다.' },
  12: { title: '박약격(薄弱格)', grade: '신중(愼重)', meaning: '감수성이 풍부하나 현실적 추진력을 함께 길러 주면 좋습니다.' },
  13: { title: '지략격(智略格)', grade: '길(吉)', meaning: '총명하고 순발력이 뛰어나 학업·기획·창작에서 빛나는 길수입니다.' },
  14: { title: '파란격(波瀾格)', grade: '신중(愼重)', meaning: '이른 독립이나 이동이 많으나 경험이 쌓일수록 깊이 있는 힘을 냅니다.' },
  15: { title: '통솔격(統率格)', grade: '길(吉)', meaning: '부드러운 덕망으로 사람을 모으고 복을 부르는 대표 길수입니다.' },
  16: { title: '귀인격(貴人格)', grade: '길(吉)', meaning: '귀인의 도움이 닿아 명예와 실리를 함께 얻는 길수입니다.' },
  17: { title: '건창격(健暢格)', grade: '길(吉)', meaning: '굽히지 않는 기상으로 목표를 향해 밀고 나가는 수입니다.' },
  18: { title: '발전격(發展格)', grade: '길(吉)', meaning: '결단력과 실무 능력이 돋보여 확실한 성장을 이룹니다.' },
  19: { title: '고난격(苦難格)', grade: '신중(愼重)', meaning: '총명하나 부딪히기 쉬워 유연한 소통이 큰 복이 됩니다.' },
  20: { title: '허망격(虛妄格)', grade: '신중(愼重)', meaning: '목표를 작게 나누어 진행하면 변동성을 잘 다스릴 수 있습니다.' },
  21: { title: '두령격(頭領格)', grade: '길(吉)', meaning: '리더십과 자립심이 뛰어나 조직의 중심에 서는 대길수입니다.' },
  22: { title: '중절격(中絶格)', grade: '신중(愼重)', meaning: '재능을 끝까지 잇기 위해 지속성과 마감 습관이 중요합니다.' },
  23: { title: '융창격(隆昌格)', grade: '길(吉)', meaning: '떠오르는 태양처럼 기세가 왕성해 큰 명성을 얻는 수입니다.' },
  24: { title: '축재격(蓄財格)', grade: '길(吉)', meaning: '지혜와 성실이 만나 자수성가하고 여유가 넘치는 길수입니다.' },
  25: { title: '영민격(英敏格)', grade: '길(吉)', meaning: '두뇌 회전이 빠르고 현실 감각이 뛰어난 수입니다.' },
  26: { title: '영웅격(英雄格)', grade: '평(平)', meaning: '큰 뜻을 품어 변화가 많으나 초심을 지키면 비범한 성취를 이룹니다.' },
  27: { title: '중단격(中斷格)', grade: '평(平)', meaning: '주관이 뚜렷하므로 타인의 입장을 함께 살피면 갈등이 줄어듭니다.' },
  28: { title: '조난격(遭難格)', grade: '신중(愼重)', meaning: '변화가 잦은 편이나 내면을 다지면 위기를 기회로 바꿉니다.' },
  29: { title: '성공격(成功格)', grade: '길(吉)', meaning: '기획력과 추진력이 어우러져 재물과 지위를 쌓는 길수입니다.' },
  30: { title: '부침격(浮沈格)', grade: '평(平)', meaning: '이상과 현실의 균형을 맞출수록 차분한 성취로 이어집니다.' },
  31: { title: '흥가격(興家格)', grade: '길(吉)', meaning: '지혜·인덕·용기가 어우러져 집안과 일터를 번성하게 하는 길수입니다.' },
  32: { title: '요행격(僥倖格)', grade: '길(吉)', meaning: '좋은 인연과 기회가 찾아와 막혔던 길이 풀리는 길수입니다.' },
  33: { title: '승천격(昇天格)', grade: '길(吉)', meaning: '재능과 명성이 크게 떨쳐지며 영향력을 얻는 수입니다.' },
  35: { title: '평화격(平和格)', grade: '길(吉)', meaning: '온화하고 품위 있는 기품으로 안정된 복을 누립니다.' },
  37: { title: '인덕격(仁德格)', grade: '길(吉)', meaning: '어질고 성실한 성품으로 신뢰와 복록을 쌓습니다.' },
  38: { title: '문예격(文藝格)', grade: '평(平)', meaning: '학문·예술·전문 기술 분야에서 조용하지만 깊은 성취를 이룹니다.' },
  39: { title: '장수격(長壽格)', grade: '길(吉)', meaning: '품격과 재복이 따르며 후반부로 갈수록 안정감이 깊어집니다.' },
  41: { title: '덕망격(德望格)', grade: '길(吉)', meaning: '넓은 식견과 덕망으로 존경을 받는 대길수입니다.' },
  45: { title: '순풍격(順風格)', grade: '길(吉)', meaning: '어려움이 자연스레 풀리며 큰 뜻을 이루는 길수입니다.' },
  47: { title: '개화격(開花格)', grade: '길(吉)', meaning: '노력이 꽃을 피워 귀인의 도움과 풍성한 결실로 이어집니다.' },
  48: { title: '지모격(智謀格)', grade: '길(吉)', meaning: '현명한 전략과 덕을 겸비해 중추 역할을 맡는 수입니다.' },
  52: { title: '선견격(先見格)', grade: '길(吉)', meaning: '통찰력으로 헛된 수고 없이 핵심 성과를 거두는 길수입니다.' },
  63: { title: '만사격(萬事格)', grade: '길(吉)', meaning: '하는 일마다 조화가 깃들어 두루 평안한 대길수입니다.' },
  65: { title: '거부격(巨富格)', grade: '길(吉)', meaning: '신뢰가 모이고 재물과 명예가 오래 유지되는 길수입니다.' },
  67: { title: '통달격(通達格)', grade: '길(吉)', meaning: '도움과 노력이 합쳐져 탄탄대로를 걷는 길수입니다.' },
  81: { title: '환원격(還元格)', grade: '길(吉)', meaning: '다시 태초의 1수로 돌아가 새 번영을 여는 완성의 길수입니다.' },
};

function getSuriMeaning(num: number): { title: string; grade: LuckGrade; meaning: string; normalized: number } {
  const normalized = ((num - 1) % 81) + 1;
  const direct = SURI_MEANINGS[normalized];
  if (direct) {
    return { ...direct, normalized };
  }
  const goodSet = new Set([1, 3, 5, 6, 7, 8, 11, 13, 15, 16, 17, 18, 21, 23, 24, 25, 29, 31, 32, 33, 35, 37, 39, 41, 45, 47, 48, 52, 57, 58, 61, 63, 65, 67, 68, 73, 75, 81]);
  const neutralSet = new Set([26, 27, 30, 38, 40, 42, 43, 49, 50, 51, 53, 55, 71, 72, 77, 78]);
  if (goodSet.has(normalized)) {
    return {
      normalized,
      title: `${normalized}수 길운격`,
      grade: '길(吉)',
      meaning: '안정적인 균형감과 성실한 추진력이 조화를 이루어 발전을 돕는 수입니다.',
    };
  }
  if (neutralSet.has(normalized)) {
    return {
      normalized,
      title: `${normalized}수 조화격`,
      grade: '평(平)',
      meaning: '중심을 잃지 않는 꾸준함이 좋은 결과로 이어지는 수입니다.',
    };
  }
  return {
    normalized,
    title: `${normalized}수 신중격`,
    grade: '신중(愼重)',
    meaning: '변화가 따르기 쉬워 충분한 숙고와 주변과의 조율이 도움이 됩니다.',
  };
}

function decomposeHangul(char: string) {
  const code = char.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) {
    return null;
  }
  const offset = code - 0xac00;
  const choIdx = Math.floor(offset / 588);
  const jungIdx = Math.floor((offset % 588) / 28);
  const jongIdx = offset % 28;
  return {
    choIdx,
    jungIdx,
    jongIdx,
    initialConsonant: CHOSEONG_LIST[choIdx],
    medialVowel: JUNGSEONG_LIST[jungIdx],
    hasBatchim: jongIdx > 0,
  };
}

export function estimateCharStroke(char: string, hanjaChar?: string): { strokes: number; source: 'hanja-dict' | 'hangul-base' } {
  if (hanjaChar && HANJA_STROKE_MAP[hanjaChar]) {
    return { strokes: HANJA_STROKE_MAP[hanjaChar], source: 'hanja-dict' };
  }
  if (COMMON_CHAR_STROKES[char]) {
    return { strokes: COMMON_CHAR_STROKES[char], source: 'hanja-dict' };
  }
  const parts = decomposeHangul(char);
  if (!parts) {
    return { strokes: 6, source: 'hangul-base' };
  }
  const raw =
    CHOSEONG_STROKES[parts.choIdx] +
    JUNGSEONG_STROKES[parts.jungIdx] +
    JONGSEONG_STROKES[parts.jongIdx];
  return { strokes: Math.max(3, raw), source: 'hangul-base' };
}

function getElementRelation(a: FiveElement, b: FiveElement): '상생(相生)' | '비화(比和)' | '상극(相剋)' {
  if (a === b) return '비화(比和)';
  if (GENERATING_NEXT[a] === b || GENERATING_NEXT[b] === a) return '상생(相生)';
  if (CONTROLLING_NEXT[a] === b || CONTROLLING_NEXT[b] === a) return '상극(相剋)';
  return '상생(相生)';
}

export function analyzeName(input: NameInput): NameResult {
  const fam = input.familyName.trim();
  const giv = input.givenName.trim();
  if (!fam || !giv) {
    throw new Error('성과 이름을 모두 입력해 주세요.');
  }
  const fullChars = [...fam, ...giv];
  for (const ch of fullChars) {
    if (!decomposeHangul(ch)) {
      throw new Error('이름은 한글 음절로 입력해 주세요.');
    }
  }
  if (fullChars.length < 2 || fullChars.length > 5) {
    throw new Error('이름은 성을 포함해 2~5글자로 입력해 주세요.');
  }

  const hanjaClean = (input.hanjaInput ?? '').replace(/\s+/g, '');
  const hanjaChars = [...hanjaClean];

  const syllables: SyllableAnalysis[] = fullChars.map((ch, idx) => {
    const parts = decomposeHangul(ch)!;
    const element = CONSONANT_TO_ELEMENT[parts.initialConsonant] ?? '토';
    const customStroke = input.customStrokes?.[idx];
    let strokes: number;
    let strokeSource: SyllableAnalysis['strokeSource'];

    if (typeof customStroke === 'number' && customStroke > 0 && customStroke <= 40) {
      strokes = Math.round(customStroke);
      strokeSource = 'custom';
    } else {
      const est = estimateCharStroke(ch, hanjaChars[idx]);
      strokes = est.strokes;
      strokeSource = est.source;
    }

    let vowelTone: SyllableAnalysis['vowelTone'] = '중성(단정함)';
    if (BRIGHT_VOWELS.has(parts.medialVowel)) vowelTone = '양성(밝음)';
    else if (SOFT_VOWELS.has(parts.medialVowel)) vowelTone = '음성(차분함)';

    return {
      char: ch,
      initialConsonant: parts.initialConsonant,
      element,
      elementHanja: ELEMENT_META[element].hanja,
      strokes,
      strokeSource,
      vowelTone,
      hasBatchim: parts.hasBatchim,
    };
  });

  const transitions: SoundTransition[] = [];
  let sangsaengCount = 0;
  let sanggeukCount = 0;

  for (let i = 0; i < syllables.length - 1; i++) {
    const left = syllables[i];
    const right = syllables[i + 1];
    const relation = getElementRelation(left.element, right.element);
    if (relation === '상생(相生)') sangsaengCount += 1;
    if (relation === '상극(相剋)') sanggeukCount += 1;

    const explanation =
      relation === '상생(相生)'
        ? `${left.element}(${left.elementHanja})과 ${right.element}(${right.elementHanja})이 서로 기운을 북돋아 발음 연결이 매끄럽습니다.`
        : relation === '비화(比和)'
          ? `같은 ${left.element}(${left.elementHanja}) 기운이 이어져 소리가 단단하고 일관된 인상을 줍니다.`
          : `${left.element}(${left.elementHanja})과 ${right.element}(${right.elementHanja})이 맞부딪히는 구조라 한자 자원오행 보완을 함께 보면 좋습니다.`;

    transitions.push({
      pair: `${left.char} → ${right.char}`,
      elements: `${left.element}(${left.elementHanja}) → ${right.element}(${right.elementHanja})`,
      relation,
      explanation,
    });
  }

  let overallLabel: NameResult['soundHarmony']['overallLabel'] = '안정적임';
  if (sanggeukCount === 0 && sangsaengCount >= 1) overallLabel = '조화로움';
  else if (sanggeukCount >= 1 && sangsaengCount === 0) overallLabel = '보완 권장';

  const soundSummary =
    overallLabel === '조화로움'
      ? `소리 흐름(${syllables.map((s) => s.element).join('·')})이 서로를 살려 주어 부르기 편하고 맑습니다.`
      : overallLabel === '안정적임'
        ? `소리의 결이 무난하게 이어지며 기운이 과하게 쏠리지 않는 균형 잡힌 발음입니다.`
        : `초성 발음 오행 사이에 부딪히는 구간이 있어 사주의 부족한 오행과 함께 살피면 좋습니다.`;

  const famLen = [...fam].length;
  const famStrokes = syllables.slice(0, famLen).reduce((sum, s) => sum + s.strokes, 0);
  const givenSlice = syllables.slice(famLen);
  const givenStrokes = givenSlice.reduce((sum, s) => sum + s.strokes, 0);
  const totalStrokes = famStrokes + givenStrokes;

  const wonStrokes = givenStrokes;
  const hyeongStrokes = famStrokes + givenSlice[0].strokes;
  const iStrokes =
    givenSlice.length >= 2
      ? famStrokes + givenSlice[givenSlice.length - 1].strokes
      : givenStrokes + 1;
  const jeongStrokes = totalStrokes;

  const gridDefs = [
    { gridName: '원격(元格)', periodLabel: '초년운', strokes: wonStrokes },
    { gridName: '형격(亨格)', periodLabel: '청년운', strokes: hyeongStrokes },
    { gridName: '이격(利格)', periodLabel: '장년운', strokes: iStrokes },
    { gridName: '정격(貞格)', periodLabel: '총운', strokes: jeongStrokes },
  ];

  const grids: SuriItem[] = gridDefs.map((g) => {
    const suri = getSuriMeaning(g.strokes);
    return {
      gridName: g.gridName,
      periodLabel: g.periodLabel,
      strokes: g.strokes,
      normalizedNumber: suri.normalized,
      title: suri.title,
      grade: suri.grade,
      meaning: suri.meaning,
    };
  });

  const goodGridCount = grids.filter((g) => g.grade === '길(吉)').length;
  const hasCustomOrHanja = syllables.some((s) => s.strokeSource === 'custom' || hanjaChars.length > 0);
  const strokeBasisLabel = hasCustomOrHanja
    ? '입력한 한자·사용자 획수 기준'
    : '대표 한자·한글 기본 획수 추정 기준';

  const suriSummary =
    goodGridCount >= 3
      ? `원·형·이·정 4격 중 ${goodGridCount}개 격이 길수(吉數)에 해당해 전반적인 수리 흐름이 탄탄합니다.`
      : goodGridCount === 2
        ? `4격 중 2개 격이 길수로 중심을 잡아주며 무난한 수리 구성을 이룹니다.`
        : `수리 획수상 신중하게 다듬을 구간이 있어 실제 사용 한자의 원획을 맞춰 보는 것이 좋습니다.`;

  const saju = analyzeSaju({
    birthDate: input.targetDate,
    calendarType: 'solar',
    birthTime: 'unknown',
    gender: 'female',
  });

  const lacking = saju.lackingElement;
  const nameElements = new Set(syllables.map((s) => s.element));
  const coversLacking = nameElements.has(lacking);

  const brightCount = syllables.filter((s) => s.vowelTone === '양성(밝음)').length;
  const softCount = syllables.filter((s) => s.vowelTone === '음성(차분함)').length;
  const batchimCount = syllables.filter((s) => s.hasBatchim).length;

  const moodKeywords: string[] = [];
  if (brightCount >= softCount) moodKeywords.push('명랑하고 또렷한 어감');
  else moodKeywords.push('부드럽고 차분한 여운');

  if (batchimCount >= 2) moodKeywords.push('단단한 무게감');
  else moodKeywords.push('유려하고 맑은 호흡');

  moodKeywords.push(`${syllables[syllables.length - 1].element}(${syllables[syllables.length - 1].elementHanja}) 기운 마무리`);

  const phoneticVibe =
    batchimCount <= 1
      ? `${fam}${giv}은(는) 받침이 적어 부를 때 호흡이 맑게 트이며 현대적이고 친근한 인상을 줍니다.`
      : `${fam}${giv}은(는) 받침이 적당히 무게감을 잡아주어 신뢰감 있고 안정적인 어감을 전합니다.`;

  const dateTypeText = input.dateKind === 'birth' ? '생년월일' : '출산 예정일';
  const sajuHarmonySummary = coversLacking
    ? `${dateTypeText}(${input.targetDate}) 기준 부족한 ${lacking}(${ELEMENT_META[lacking].hanja}) 기운을 이름의 발음 오행이 직접 채워 주고 있습니다.`
    : `${dateTypeText}(${input.targetDate}) 기준 보완이 필요한 ${lacking}(${ELEMENT_META[lacking].hanja}) 기운은 한자 자원오행으로 채우면 더욱 완성도가 높아집니다.`;

  return {
    fullName: `${fam}${giv}`,
    hanjaLabel: hanjaChars.length > 0 ? hanjaChars.join('') : '한글 기준',
    dateLabel: `${dateTypeText} ${input.targetDate}`,
    syllables,
    soundHarmony: {
      overallLabel,
      transitions,
      summary: soundSummary,
    },
    suriAnalysis: {
      strokeBasisLabel,
      totalStrokes,
      grids,
      summary: suriSummary,
    },
    impression: {
      moodKeywords,
      phoneticVibe,
      sajuHarmonySummary,
      lackingElement: lacking,
      recommendedElementsText: `${lacking}(${ELEMENT_META[lacking].hanja}) · ${ELEMENT_META[lacking].meaning}`,
    },
  };
}

// --- 출산 예정일 기반 음양오행 아이 이름 추천 ---

interface BabyNameCandidate {
  givenName: string;
  hanja: string;
  gender: 'girl' | 'boy' | 'unisex';
  elements: [FiveElement, FiveElement];
  strokes: [number, number];
  meaning: string;
}

const CURATED_BABY_NAMES: BabyNameCandidate[] = [
  // 목(木) + 화/수/토 조합
  { givenName: '건우', hanja: '建宇', gender: 'boy', elements: ['목', '토'], strokes: [9, 6], meaning: '큰 뜻을 세우고 넓은 품으로 세상을 감싸는 이름' },
  { givenName: '규빈', hanja: '圭彬', gender: 'unisex', elements: ['목', '수'], strokes: [6, 11], meaning: '맑은 옥처럼 단정하고 문채가 빛나는 이름' },
  { givenName: '가온', hanja: '佳溫', gender: 'unisex', elements: ['목', '토'], strokes: [8, 14], meaning: '세상의 중심에서 따뜻하고 바르게 자라는 이름' },
  { givenName: '기현', hanja: '起賢', gender: 'boy', elements: ['목', '토'], strokes: [10, 15], meaning: '일어나 어질고 현명한 기상을 펼치는 이름' },
  { givenName: '나윤', hanja: '娜潤', gender: 'girl', elements: ['화', '토'], strokes: [10, 16], meaning: '곱고 윤택하며 부드러운 복을 품은 이름' },
  { givenName: '다온', hanja: '多溫', gender: 'girl', elements: ['화', '토'], strokes: [6, 14], meaning: '좋은 일과 따뜻한 인연이 모두 모여드는 이름' },
  { givenName: '도현', hanja: '道賢', gender: 'boy', elements: ['화', '토'], strokes: [16, 15], meaning: '바른 길을 걸으며 어진 지혜를 쌓는 이름' },
  { givenName: '도윤', hanja: '道潤', gender: 'boy', elements: ['화', '토'], strokes: [16, 16], meaning: '큰 도량을 갖추고 삶을 윤택하게 가꾸는 이름' },
  { givenName: '라온', hanja: '羅溫', gender: 'unisex', elements: ['화', '토'], strokes: [19, 14], meaning: '즐겁고 포근한 기운이 늘 함께하는 이름' },
  { givenName: '태오', hanja: '泰吳', gender: 'boy', elements: ['화', '토'], strokes: [9, 7], meaning: '태평하고 너그러운 기상으로 크게 성장하는 이름' },
  { givenName: '태린', hanja: '泰琳', gender: 'girl', elements: ['화', '화'], strokes: [9, 13], meaning: '맑은 옥처럼 밝고 고귀하게 빛나는 이름' },
  // 토(土) + 금/화 조합
  { givenName: '아린', hanja: '雅琳', gender: 'girl', elements: ['토', '화'], strokes: [12, 13], meaning: '단아한 품격과 맑은 보석 같은 총명함을 담은 이름' },
  { givenName: '연우', hanja: '姸宇', gender: 'unisex', elements: ['토', '토'], strokes: [7, 6], meaning: '고운 성품과 넓은 도량을 함께 갖춘 이름' },
  { givenName: '유준', hanja: '裕俊', gender: 'boy', elements: ['토', '금'], strokes: [13, 9], meaning: '마음이 넉넉하고 재주가 뛰어난 인재의 이름' },
  { givenName: '하윤', hanja: '河潤', gender: 'girl', elements: ['토', '토'], strokes: [9, 16], meaning: '강물처럼 끊이지 않는 윤택함과 복이 깃든 이름' },
  { givenName: '하준', hanja: '夏俊', gender: 'boy', elements: ['토', '금'], strokes: [10, 9], meaning: '여름 태양처럼 힘차고 준수하게 성장하는 이름' },
  { givenName: '현서', hanja: '賢瑞', gender: 'unisex', elements: ['토', '금'], strokes: [15, 14], meaning: '지혜롭고 상서로운 기운이 늘 따르는 이름' },
  { givenName: '우진', hanja: '宇珍', gender: 'boy', elements: ['토', '금'], strokes: [6, 10], meaning: '넓은 품 안에 귀한 보물을 지닌 듬직한 이름' },
  // 금(金) + 수/목/토 조합
  { givenName: '서연', hanja: '瑞姸', gender: 'girl', elements: ['금', '토'], strokes: [14, 7], meaning: '상서롭고 맑은 아름다움이 조화를 이루는 이름' },
  { givenName: '서준', hanja: '瑞俊', gender: 'boy', elements: ['금', '금'], strokes: [14, 9], meaning: '상서로운 복과 뛰어난 재능을 겸비한 이름' },
  { givenName: '서우', hanja: '瑞宇', gender: 'unisex', elements: ['금', '토'], strokes: [14, 6], meaning: '좋은 기운이 넓게 퍼져 주변을 밝히는 이름' },
  { givenName: '시우', hanja: '時宇', gender: 'boy', elements: ['금', '토'], strokes: [10, 6], meaning: '때를 읽는 지혜와 넓은 포용력을 지닌 이름' },
  { givenName: '지안', hanja: '智安', gender: 'girl', elements: ['금', '토'], strokes: [12, 6], meaning: '지혜로운 판단으로 평안한 삶을 누리는 이름' },
  { givenName: '지우', hanja: '智宇', gender: 'unisex', elements: ['금', '토'], strokes: [12, 6], meaning: '맑은 지혜로 넓은 세상을 품는 이름' },
  { givenName: '지호', hanja: '智浩', gender: 'boy', elements: ['금', '토'], strokes: [12, 11], meaning: '넓고 깊은 지혜로 큰 뜻을 이루는 이름' },
  { givenName: '채원', hanja: '彩元', gender: 'girl', elements: ['금', '토'], strokes: [11, 4], meaning: '다채로운 재능으로 으뜸의 결실을 맺는 이름' },
  { givenName: '수아', hanja: '秀雅', gender: 'girl', elements: ['금', '토'], strokes: [7, 12], meaning: '빼어나고 우아한 기품을 지닌 이름' },
  { givenName: '소율', hanja: '素律', gender: 'girl', elements: ['금', '화'], strokes: [10, 9], meaning: '꾸밈없이 맑고 조화로운 리듬을 지닌 이름' },
  // 수(水) + 목/금 조합
  { givenName: '민준', hanja: '敏俊', gender: 'boy', elements: ['수', '금'], strokes: [11, 9], meaning: '총명하고 민첩하며 품격이 뛰어난 이름' },
  { givenName: '민서', hanja: '敏瑞', gender: 'girl', elements: ['수', '금'], strokes: [11, 14], meaning: '영민한 감각과 상서로운 기운이 어우러진 이름' },
  { givenName: '보민', hanja: '寶敏', gender: 'girl', elements: ['수', '수'], strokes: [20, 11], meaning: '보배처럼 귀하고 슬기롭게 자라는 이름' },
  { givenName: '범준', hanja: '範俊', gender: 'boy', elements: ['수', '금'], strokes: [15, 9], meaning: '바른 본보기가 되며 출중한 역량을 펼치는 이름' },
  { givenName: '문결', hanja: '文潔', gender: 'unisex', elements: ['수', '목'], strokes: [4, 16], meaning: '글과 학문이 깊고 성품이 맑고 깨끗한 이름' },
  { givenName: '미소', hanja: '美素', gender: 'girl', elements: ['수', '금'], strokes: [9, 10], meaning: '아름답고 순수한 마음으로 행복을 나누는 이름' },
];

export function recommendBabyNamesByDueDate(input: DueDateNamingInput): DueDateNamingResult {
  if (!input.dueDate) {
    throw new Error('출산 예정일을 입력해 주세요.');
  }

  const saju = analyzeSaju({
    birthDate: input.dueDate,
    calendarType: 'solar',
    birthTime: 'unknown',
    gender: input.genderPreference === 'boy' ? 'male' : 'female',
  });

  const activePillars = [saju.pillars.year, saju.pillars.month, saju.pillars.day];
  let yangCount = 0;
  let yinCount = 0;
  for (const p of activePillars) {
    if (p.stem.polarity === '양') yangCount += 1;
    else yinCount += 1;
    if (p.branch.polarity === '양') yangCount += 1;
    else yinCount += 1;
  }

  // Sort elements ascending by count to find top 2 needed elements
  const sortedElements = [...saju.elements].sort((a, b) => a.count - b.count);
  const primaryNeed = sortedElements[0].element;
  const secondaryNeed = sortedElements[1].element;
  const neededElements: [FiveElement, FiveElement] = [primaryNeed, secondaryNeed];

  const famClean = (input.familyName ?? '').trim();
  const hasCustomFamilyName = famClean.length > 0 && [...famClean].every((c) => Boolean(decomposeHangul(c)));
  const familyNameUsed = hasCustomFamilyName ? famClean : '김';
  const famChars = [...familyNameUsed];
  const famFirstDecomposed = decomposeHangul(famChars[0])!;
  const famElement = CONSONANT_TO_ELEMENT[famFirstDecomposed.initialConsonant] ?? '목';
  const famStrokes = famChars.reduce((acc, ch) => acc + estimateCharStroke(ch).strokes, 0);
  const famPolarity = famStrokes % 2 === 1 ? '양' : '음';

  const genderPref = input.genderPreference ?? 'any';

  const scored = CURATED_BABY_NAMES.filter((cand) => {
    if (genderPref === 'girl') return cand.gender === 'girl' || cand.gender === 'unisex';
    if (genderPref === 'boy') return cand.gender === 'boy' || cand.gender === 'unisex';
    return true;
  }).map((cand) => {
    let score = 0;
    const matchedNeeds: FiveElement[] = [];

    if (cand.elements.includes(primaryNeed)) {
      score += 45;
      matchedNeeds.push(primaryNeed);
    }
    if (cand.elements.includes(secondaryNeed) && secondaryNeed !== primaryNeed) {
      score += 25;
      matchedNeeds.push(secondaryNeed);
    }

    // Check sound harmony (성 -> 이름1 -> 이름2)
    const rel1 = getElementRelation(famElement, cand.elements[0]);
    const rel2 = getElementRelation(cand.elements[0], cand.elements[1]);
    if (rel1 === '상생(相生)') score += 16;
    else if (rel1 === '비화(比和)') score += 8;
    else score -= 6;

    if (rel2 === '상생(相生)') score += 16;
    else if (rel2 === '비화(比和)') score += 8;
    else score -= 6;

    // Yin-Yang stroke parity balance (avoid all-odd or all-even strokes)
    const p1 = cand.strokes[0] % 2 === 1 ? '양' : '음';
    const p2 = cand.strokes[1] % 2 === 1 ? '양' : '음';
    const allSameParity = famPolarity === p1 && p1 === p2;
    if (!allSameParity) {
      score += 14;
    }

    // Bonus if candidate balances Saju Yin/Yang skew
    const sajuNeedsYin = yangCount > yinCount;
    const candHasYin = p1 === '음' || p2 === '음';
    if (sajuNeedsYin && candHasYin) score += 8;
    if (!sajuNeedsYin && (p1 === '양' || p2 === '양')) score += 8;

    // 81-Suri check (원격, 형격, 이격, 정격)
    const won = cand.strokes[0] + cand.strokes[1];
    const hyeong = famStrokes + cand.strokes[0];
    const i = famStrokes + cand.strokes[1];
    const jeong = famStrokes + won;
    const suriGrades = [won, hyeong, i, jeong].map((n) => getSuriMeaning(n));
    const goodCount = suriGrades.filter((s) => s.grade === '길(吉)').length;
    score += goodCount * 8;

    return {
      cand,
      score,
      matchedNeeds,
      rel1,
      rel2,
      yinYangPattern: `${famPolarity}·${p1}·${p2}`,
      won,
      jeong,
      wonGrade: suriGrades[0].grade,
      jeongGrade: suriGrades[3].grade,
      goodCount,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const topFour = scored.slice(0, 4);

  const recommendations: RecommendedBabyName[] = topFour.map((item) => {
    const { cand, matchedNeeds, rel1, rel2, yinYangPattern, won, jeong, wonGrade, jeongGrade, goodCount } = item;
    const genderLabel: RecommendedBabyName['genderLabel'] =
      cand.gender === 'girl' ? '여아 추천' : cand.gender === 'boy' ? '남아 추천' : '남녀 공용';

    const complementText =
      matchedNeeds.length > 0
        ? `부족한 ${matchedNeeds.map((m) => `${m}(${ELEMENT_META[m].hanja})`).join('·')} 기운 보완`
        : `사주와 무난히 어우러지는 기운`;

    const flowText =
      rel1 === '상생(相生)' && rel2 === '상생(相生)'
        ? '초성 발음 오행이 모두 상생으로 이어져'
        : '발음 오행과 음양 획수 균형이 고르게 잡혀';

    return {
      fullName: hasCustomFamilyName ? `${familyNameUsed}${cand.givenName}` : cand.givenName,
      givenName: cand.givenName,
      hanja: cand.hanja,
      genderLabel,
      meaning: cand.meaning,
      yinYangPattern,
      soundElements: `${cand.elements[0]}(${ELEMENT_META[cand.elements[0]].hanja}) · ${cand.elements[1]}(${ELEMENT_META[cand.elements[1]].hanja})`,
      complementElements: matchedNeeds.length > 0 ? matchedNeeds : [cand.elements[0]],
      suriSummary: `원격 ${won}획(${wonGrade}) · 정격 ${jeong}획(${jeongGrade}) · 4격 중 ${goodCount}격 길수`,
      reason: `${complementText}에 유리하며, ${flowText} 태어날 아이의 명식과 조화롭습니다.`,
    };
  });

  const yinYangSummary =
    yangCount > yinCount
      ? `양(陽) ${yangCount} · 음(陰) ${yinCount} — 밝고 활동적인 기운이 강해 차분한 음(陰) 균형을 더했습니다.`
      : yinCount > yangCount
        ? `양(陽) ${yangCount} · 음(陰) ${yinCount} — 차분한 기운이 많아 생기를 불어넣는 양(陽) 균형을 맞췄습니다.`
        : `양(陽) ${yangCount} · 음(陰) ${yinCount} — 음양이 고르게 균형을 이루어 조화로운 이름을 우선했습니다.`;

  const sajuBrief = `출산 예정일(${input.dueDate}) 기준 ${saju.dominantElement}(${ELEMENT_META[saju.dominantElement].hanja}) 기운이 중심이며, 부족한 ${primaryNeed}(${ELEMENT_META[primaryNeed].hanja})·${secondaryNeed}(${ELEMENT_META[secondaryNeed].hanja}) 기운을 채워 주는 이름을 선별했습니다.`;

  return {
    dueDate: input.dueDate,
    familyNameUsed,
    hasCustomFamilyName,
    expectedPillarsLabel: `${saju.pillars.year.stem.ko}${saju.pillars.year.branch.ko}년 · ${saju.pillars.month.stem.ko}${saju.pillars.month.branch.ko}월 · ${saju.pillars.day.stem.ko}${saju.pillars.day.branch.ko}일`,
    yinYangBalance: {
      yangCount,
      yinCount,
      summary: yinYangSummary,
    },
    neededElements,
    dominantElement: saju.dominantElement,
    sajuBrief,
    recommendations,
  };
}
