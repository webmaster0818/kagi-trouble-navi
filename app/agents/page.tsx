import Link from "next/link";
import AgentShot from "@/components/AgentShot";
import type { Metadata } from "next";
import { agents } from "./agentsData";
import { AffText, hasAff } from "@/components/AffLink";

const SITE = "https://kagi-trouble-navi.com";

export const metadata: Metadata = {
  title: {
    absolute: "鍵業者の比較一覧｜運営会社・料金・受付時間を公式サイトで確認｜鍵トラブルナビ",
  },
  description:
    "主要な鍵業者8社の運営会社・料金・受付時間を、各社の公式サイトで確認した一覧です。カギ110番・鍵の生活救急車・鍵のレスキュー・鍵猿・カギの救急車・鍵の24時間救急車・カギのトラブル救急車などの業者別ページへのリンクと、名前が似た鍵屋の見分け方を掲載しています。",
  alternates: { canonical: `${SITE}/agents/` },
};

const taglines: Record<string, string> = {
  kagi110ban: "全国47都道府県・24時間365日・最短5分手配",
  jbr: "会員制の駆けつけサービス・一般向けの鍵開け受付なし（2024年上場廃止）",
  "seikatsu-kyukyusha": "株式会社生活救急車（2022年11月にJBRから承継）・鍵開け8,800円〜",
  "kagi-rescue": "鍵の110番救急車（kagi110qq.co.jp）・営業中・鍵開け6,600円〜＋出張料",
  kagizaru: "鍵屋の鍵猿（SLS株式会社）・全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）・最短15分・1年保証",
  "kagi-kyukyusha": "加盟店ネットワーク型・「鍵の救急車」等の表記は別業者と公式が告知",
  "kagi-24h-kyukyusha": "株式会社24時間救急車・鍵開け6,600円〜＋出張料・カギの救急車とは別会社",
  "kagi-trouble-kyukyusha": "株式会社アスティ24（川越）・対応地域44都道府県・夜間割増を公式に明示",
};

export default function AgentsIndexPage() {
  return (
    <article className="bg-white text-slate-800">
      <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-slate-500">
        <ol className="flex flex-wrap gap-1">
          <li><Link href="/" className="hover:underline">鍵トラブルナビ</Link></li>
          <li>/</li>
          <li className="text-slate-700">鍵業者の比較一覧</li>
        </ol>
      </nav>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-3">鍵業者の比較一覧</h1>
        <p className="text-slate-600 mb-8 leading-relaxed">
          主要な鍵業者の運営会社・料金・受付時間・サービス内容を、各社の公式サイトで確認して掲載しています。口コミの調査結果は各業者のページに記載しています。依頼前の比較にお役立てください。
        </p>
        <Link href="/agents/nitamei-kagiya/" className="kt-card kt-card-link block mb-8 p-5" style={{ borderLeft: "4px solid var(--primary)" }}>
          <p className="font-bold text-slate-800 mb-1">「救急車」「110番」「レスキュー」など名前が似た鍵屋の見分け方</p>
          <p className="text-xs text-slate-600 leading-relaxed">屋号がよく似た鍵屋10件の運営会社を公式サイトで確認した一覧です。口コミや料金を調べる前にご確認ください。</p>
        </Link>
        <p className="mb-6 text-sm text-slate-700">ほかに：<Link href="/agents/machikado-kagi/" className="text-blue-700 underline">街角鍵相談所の料金・対応エリア（20都府県・電話受付8:00〜20:00）</Link>／<Link href="/agents/key-rescue-service/" className="text-blue-700 underline">キーレスキューサービスの料金・対応エリア（鍵開け8,800円〜・受付8:00〜23:00）</Link>／<Link href="/agents/kagi-shuriya/" className="text-blue-700 underline">鍵修理屋の料金・運営会社（8,800円〜・24時間365日受付）</Link></p>
        <ul className="grid sm:grid-cols-2 gap-5">
          {agents.map((a) => (
            <li key={a.slug} className="kt-card flex flex-col p-4">
              <AgentShot slug={a.slug} name={a.name} sizes="(min-width: 640px) 420px, 100vw" />
              <Link href={`/agents/${a.slug}/`} className="group mt-3 flex flex-1 flex-col px-1">
                <span className="font-bold text-foreground group-hover:text-primary mb-1">{a.name}</span>
                <span className="text-xs text-text-muted leading-relaxed">{taglines[a.slug] ?? "運営会社・料金を見る"}</span>
                <span className="mt-3 text-xs font-bold text-primary">運営会社・料金を見る →</span>
              </Link>
              {hasAff(a.slug) && (
                <p className="mt-2 px-1 text-right">
                  <AffText slug={a.slug} variant="small" label={`${a.name}の公式サイト`} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
