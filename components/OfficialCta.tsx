import { getOfficialCta } from "@/data/officialCta";
import { AffText, hasAff } from "@/components/AffLink";

// 提携申請中の業者の CTA。affiliateCodes に同じキーがあれば計測リンク（AffText）、無ければ data/officialCta.ts の公式URL。
export default function OfficialCta({
  slug,
  label,
  variant = "button",
}: {
  slug: string;
  label: string;
  variant?: "button" | "inline";
}) {
  if (hasAff(slug)) return <AffText slug={slug} label={label} variant={variant} />;
  const c = getOfficialCta(slug);
  if (!c) return null;
  // 見た目は AffText と同じ .aff-* クラス（提携後に切り替えても表示が変わらない）
  return (
    <span className={`aff-text aff-${variant}`}>
      <a href={c.url} target="_blank" rel="nofollow sponsored noopener">{label}</a>
    </span>
  );
}
