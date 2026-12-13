import React, { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronRight, FileText, ShieldCheck } from 'lucide-react';
import { EDITORIAL_ARTICLES } from '../data/editorialArticles';

export type PageRoute =
  | '/'
  | '/guides'
  | '/about'
  | '/privacy'
  | '/terms';

interface GuidesViewProps {
  initialSlug?: string | null;
  onGoHome: () => void;
  onStartSaju: () => void;
  onStartNaming: () => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  initialSlug,
  onGoHome,
  onStartSaju,
  onStartNaming,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialSlug && EDITORIAL_ARTICLES.some((a) => a.slug === initialSlug)
      ? initialSlug
      : EDITORIAL_ARTICLES[0].slug
  );

  const activeArticle =
    EDITORIAL_ARTICLES.find((a) => a.slug === selectedSlug) ??
    EDITORIAL_ARTICLES[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#D7CCB8] pb-3">
        <div>
          <p className="font-display text-xs font-semibold text-[#A33827]">
            청연당 서재 · 명리·성명학 백과
          </p>
          <h1 className="font-display mt-0.5 text-xl font-bold text-[#1E1A16]">
            사주명리와 성명학 깊이 읽기
          </h1>
        </div>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-md border border-[#CFC3AE] bg-[#FCF9F2] px-3 py-1.5 text-xs font-semibold text-[#1E1A16] hover:border-[#A33827] hover:text-[#A33827]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>풀이로 돌아가기</span>
        </button>
      </div>

      {/* 글 목록 선택 */}
      <nav aria-label="명리 성명학 해설 목록" className="grid grid-cols-1 gap-2">
        {EDITORIAL_ARTICLES.map((article) => {
          const isActive = article.slug === activeArticle.slug;
          return (
            <button
              key={article.slug}
              type="button"
              onClick={() => setSelectedSlug(article.slug)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center justify-between gap-3 rounded-lg border p-3 text-left transition-colors ${
                isActive
                  ? 'border-[#1B1917] bg-[#1B1917] text-[#FAF6EC]'
                  : 'border-[#CFC3AE] bg-[#FCF9F2] text-[#1E1A16] hover:border-[#A33827]'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[11px] font-medium ${
                    isActive ? 'text-[#E2AC8B]' : 'text-[#A33827]'
                  }`}
                >
                  {article.category} · {article.readTime}
                </div>
                <div className="font-display mt-0.5 truncate text-sm font-bold">
                  {article.title}
                </div>
              </div>
              <ChevronRight
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-[#FAF6EC]' : 'text-[#5C5346]'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </nav>

      {/* 선택된 본문 */}
      <article className="joseon-plate space-y-4 rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4">
        <header className="border-b border-[#DFD4C0] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A33827]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {activeArticle.category} · 읽기 {activeArticle.readTime}
            </span>
          </div>
          <h2 className="font-display mt-1.5 text-lg font-bold leading-snug text-[#1E1A16]">
            {activeArticle.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#5C5346]">
            {activeArticle.subtitle}
          </p>
        </header>

        <p className="text-sm leading-relaxed text-[#2F2922]">
          {activeArticle.lead}
        </p>

        <div className="space-y-4">
          {activeArticle.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#1E1A16]">
                {sec.heading}
              </h3>
              <p className="text-xs leading-relaxed text-[#3D352B]">
                {sec.body}
              </p>
              {sec.points && (
                <ul className="space-y-1.5 rounded-md border border-[#DFD4C0] bg-[#F4ECE0] p-3 text-xs leading-relaxed text-[#1E1A16]">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="font-mono text-[#A33827]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="rounded-md border border-[#CFC3AE] bg-[#EAE1CF]/70 p-3 text-xs leading-relaxed text-[#1E1A16]">
          <span className="font-display font-bold text-[#A33827]">
            핵심 정리:{' '}
          </span>
          {activeArticle.takeaway}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onStartSaju}
            className="min-h-[42px] rounded-md bg-[#1B1917] px-3 py-2 text-xs font-semibold text-[#FAF6EC] hover:bg-[#2F2A25]"
          >
            내 사주 바로 풀어보기
          </button>
          <button
            type="button"
            onClick={onStartNaming}
            className="min-h-[42px] rounded-md bg-[#1F352E] px-3 py-2 text-xs font-semibold text-[#FAF6EC] hover:bg-[#162721]"
          >
            작명 · 이름 진단하기
          </button>
        </div>
      </article>
    </div>
  );
};

interface StaticDocViewProps {
  route: '/about' | '/privacy' | '/terms';
  onGoHome: () => void;
  onOpenGuides: () => void;
}

export const StaticDocView: React.FC<StaticDocViewProps> = ({
  route,
  onGoHome,
  onOpenGuides,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#D7CCB8] pb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A33827]">
          {route === '/privacy' ? (
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FileText className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {route === '/about'
              ? '청연당 소개'
              : route === '/privacy'
                ? '개인정보처리방침'
                : '이용약관 및 면책고지'}
          </span>
        </div>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-[#CFC3AE] bg-[#FCF9F2] px-3 py-1.5 text-xs font-semibold text-[#1E1A16] hover:border-[#A33827] hover:text-[#A33827]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>홈으로</span>
        </button>
      </div>

      {route === '/about' && (
        <article className="joseon-plate space-y-3.5 rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4 text-xs leading-relaxed text-[#3D352B]">
          <h1 className="font-display text-lg font-bold text-[#1E1A16]">
            청연당(淸淵堂) 소개 및 풀이 기준
          </h1>
          <p>
            청연당은 전통 명리학의 사주팔자(연·월·일·시 4주)와 훈민정음 음령오행·81수리 4격 성명학을 현대적인 모바일 서책 형태로 알기 쉽게 풀어내는 생활 명리·작명 안내 서비스입니다.
          </p>
          <section className="space-y-1.5">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              1. 제공하는 핵심 기능
            </h2>
            <ul className="list-disc space-y-1 pl-4">
              <li>
                <strong>사주풀이:</strong> 생년월일(양력/음력)·태어난 시간·이름 음양오행을 함께 반영해 사주 원국, 오행 균형, 오늘의 운세, 기본 성향, 올해의 핵심 키워드를 제공합니다.
              </li>
              <li>
                <strong>출산 예정일 작명:</strong> 출산 예정일의 계절과 사주 기운을 계산해 부족한 오행을 보완하는 이름 4선과 음양·발음·수리 풀이를 제공합니다.
              </li>
              <li>
                <strong>내 이름 진단:</strong> 한글 및 한자 이름의 초성 발음 오행 상생 흐름과 81수리 4격(원·형·이·정)을 즉시 계산해 드립니다.
              </li>
            </ul>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              2. 데이터 계산 및 정확성 안내
            </h2>
            <p>
              입력하신 생년월일과 이름 계산은 외부 서버로 전송되지 않고 사용자의 브라우저 안에서 즉시 계산됩니다. 단, 전통 명리학 및 성명학의 다양한 유파(옥편 원획수 기준 등)에 따라 세부 해석은 달라질 수 있으므로 참고 자료로 활용해 주세요.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              3. 운영 및 문의
            </h2>
            <p>
              서비스 개선 의견이나 오류 제보는 운영자 이메일(jijiq961003@gmail.com)로 보내 주시면 확인 후 반영하겠습니다.
            </p>
          </section>
          <button
            type="button"
            onClick={onOpenGuides}
            className="inline-flex min-h-[42px] w-full items-center justify-center rounded-md bg-[#1B1917] px-4 py-2 font-semibold text-[#FAF6EC] hover:bg-[#2F2A25]"
          >
            명리·성명학 해설 서재 읽어보기
          </button>
        </article>
      )}

      {route === '/privacy' && (
        <article className="joseon-plate space-y-3.5 rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4 text-xs leading-relaxed text-[#3D352B]">
          <h1 className="font-display text-lg font-bold text-[#1E1A16]">
            청연당 개인정보처리방침
          </h1>
          <p>
            청연당(이하 &quot;서비스&quot;)은 이용자의 개인정보를 소중히 다루며, 개인정보 보호법 등 관련 법령을 준수합니다.
          </p>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              1. 입력 정보의 처리 및 보관 방식
            </h2>
            <p>
              사주풀이 및 이름 진단 과정에서 입력하시는 이름, 생년월일, 출산 예정일, 성별, 태어난 시간 정보는 결과 산출을 위해 이용자의 웹 브라우저 내에서만 일시적으로 연산되며, 별도 회원 가입이나 데이터베이스 저장 없이 페이지를 닫으면 즉시 사라집니다.
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              2. 쿠키(Cookie) 및 Google AdSense 맞춤형 광고 안내
            </h2>
            <p>
              본 서비스는 무료 운영을 위해 Google AdSense 광고를 게재합니다. Google을 비롯한 제3자 광고 제공업체는 이용자의 본 사이트 및 다른 웹사이트 방문 기록을 바탕으로 관심사 기반 광고를 표시하기 위해 쿠키를 사용할 수 있습니다.
            </p>
            <p>
              이용자는 언제든지{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#A33827] underline"
              >
                Google 광고 설정(adssettings.google.com)
              </a>
              에서 맞춤형 광고를 비활성화하거나, 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다.
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              3. 개인정보 보호 문의
            </h2>
            <p>
              개인정보 처리와 관련한 문의 사항은 운영자(jijiq961003@gmail.com) 앞으로 연락해 주시기 바랍니다. (시행일: 2026년 12월 13일)
            </p>
          </section>
        </article>
      )}

      {route === '/terms' && (
        <article className="joseon-plate space-y-3.5 rounded-lg border border-[#CFC3AE] bg-[#FCF9F2] p-4 text-xs leading-relaxed text-[#3D352B]">
          <h1 className="font-display text-lg font-bold text-[#1E1A16]">
            이용약관 및 면책고지
          </h1>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              1. 서비스의 목적 및 성격
            </h2>
            <p>
              청연당에서 제공하는 사주풀이, 오늘의 운세, 성명 진단 및 작명 추천 콘텐츠는 전통 명리학·성명학 이론을 바탕으로 제작된 교양·참고용 정보입니다.
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              2. 면책 고지
            </h2>
            <p>
              본 서비스의 해석 결과는 의학적·법률적·재무적 조언을 대체하지 않으며, 인생의 중요한 의사 결정은 이용자 본인의 판단과 책임 아래 이루어져야 합니다. 서비스 이용 결과에 대해 운영자는 법적 책임을 지지 않습니다.
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-display text-sm font-bold text-[#1E1A16]">
              3. 콘텐츠 저작권
            </h2>
            <p>
              사이트에 게시된 명리·성명학 해설 글 및 인터페이스 디자인의 저작권은 청연당에 있으며, 무단 복제 및 상업적 재배포를 금합니다.
            </p>
          </section>
        </article>
      )}
    </div>
  );
};
