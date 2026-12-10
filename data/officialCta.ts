// 提携申請中（ASP 未提携）の業者の CTA。公式サイトの URL をここ1か所だけに置く。
// 提携後は data/affiliateCodes.ts に同じキーで ASP 提供の HTML を追加すると、
// components/OfficialCta.tsx が自動で AffText（計測リンク）に切り替わる（このファイルは消してよい）。
export interface OfficialCta { name: string; url: string; asp: string; programId: string; checked: string }
export const officialCtas: Record<string, OfficialCta> = {
  "machikado-kagi": {
    name: "街角鍵相談所",
    // 公式の鍵ページ（2026-12-10 確認）。felmat【9940】提携申請中
    url: "https://lp.machikado-sodan.com/ab/qUNOaSgsGGyfuyLcA",
    asp: "felmat",
    programId: "9940",
    checked: "2026年12月10日",
  },
};
export const getOfficialCta = (slug: string): OfficialCta | undefined => officialCtas[slug];
