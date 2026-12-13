import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-[#D7CCB8] bg-[#EDE5D4]/65 pb-20">
      <div className="flex flex-col justify-between gap-1 px-4 py-5 text-xs text-[#5C5346]">
        <p className="font-display">
          청연당 · 본 풀이는 전통 명리학과 성명학 기반의 참고용 해석입니다.
        </p>
        <p className="tabular-nums">© 2026 청연당</p>
      </div>
    </footer>
  );
};
