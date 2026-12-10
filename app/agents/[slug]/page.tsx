import Link from "next/link";
import AgentShot from "@/components/AgentShot";
import AgentCompareTable from "@/components/AgentCompareTable";
import VerificationNote from "@/components/VerificationNote";
import { AffBanner, AffText, hasAff } from "@/components/AffLink";
import Image from "next/image";
import type { Metadata } from "next";
import { agents, getAgent } from "../agentsData";

const SITE = "https://kagi-trouble-navi.com";
const UPDATED = "2026年6月10日";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return agents.filter((a) => !a.hasStaticPage).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) return {};
  const url = `${SITE}/agents/${slug}/`;
  const title = a.discontinued
    ? `${a.name}の評判・口コミは？${a.discontinued.endedOn}でサービス終了・現在の依頼先｜鍵トラブルナビ`
    : a.metaTitle;
  const desc = a.discontinued
    ? `「${a.name}」の評判・口コミを調べている方へ。${a.name}は${a.discontinued.endedOn}に公式サイトが閉鎖され、サービスを終了しています（現在は新規の依頼を受け付けていません）。${a.discontinued.successor ? `公式サイトでは、鍵のトラブルを${a.discontinued.successor}へ引き継いだと告知されていました。` : ""}終了の経緯と、現在依頼できる鍵業者の選び方を解説します。`
    : a.metaDesc;
  return {
    title: { absolute: title },
    description: desc,
    alternates: { canonical: url },
    openGraph: { title: a.metaTitle, description: a.metaDesc, url, type: "article", images: [a.image] },
  };
}

export default async function AgentPage({ params }: Props) {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center">業者が見つかりません。</div>;
  }

  const notice = a.discontinued;
  // 口コミ（goodReviews/badReviews）を掲載していない業者は、title・h1・パンくずで「口コミ・評判」を約束しない
  const hasReviews = a.goodReviews.length > 0 || a.badReviews.length > 0;
  const pageLabel = hasReviews ? `${a.name}の口コミ・評判` : `${a.name}の運営会社・料金`;

  const toc: [string, string][] = [
    ["about", `${a.name}とはどんなサービスか`],
    ["service", "対応している鍵トラブルの種類"],
    ["price", `${a.name}の料金体系と相場`],
    ["reviews", a.goodReviews.length > 0 ? "利用者の口コミ・評判" : "口コミ・評判の調査結果"],
    ["merit", "メリットと注意点"],
    ...(a.recommend.length > 0 ? [["recommend", `${a.name}をおすすめする方`] as [string, string]] : []),
    ["compare", "他社と比較するときのチェックポイント"],
    ["faq", "よくある質問"],
    ["summary", "まとめ"],
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: hasReviews ? `${a.name}の口コミ・評判・料金を調査` : `${a.name}の運営会社・料金・対応を調査`,
    description: a.metaDesc,
    image: `${SITE}${a.image}`,
    datePublished: "2026-06-10T00:00:00+09:00",
    dateModified: a.updated?.iso ?? "2026-06-10T00:00:00+09:00",
    author: { "@type": "Organization", name: "鍵トラブルナビ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "鍵トラブルナビ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/agents/${slug}/` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "鍵トラブルナビ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "鍵業者の比較一覧", item: `${SITE}/agents/` },
      { "@type": "ListItem", position: 3, name: pageLabel, item: `${SITE}/agents/${slug}/` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-white text-slate-800">
        <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-slate-500">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">鍵トラブルナビ</Link></li>
            <li>/</li>
            <li><Link href="/agents/" className="hover:underline">鍵業者の比較一覧</Link></li>
            <li>/</li>
            <li className="text-slate-700">{pageLabel}</li>
          </ol>
        </nav>

        <header className="relative overflow-hidden border-y border-border bg-white text-foreground mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm font-bold tracking-widest text-primary mb-3">{hasReviews ? "鍵業者の口コミ・評判" : "鍵業者の比較"}</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4 text-primary-dark">
              {notice ? (
                <>
                  {a.name}は{notice.endedOn}でサービス終了
                  <br className="hidden md:block" />
                  経緯と現在の依頼先について
                </>
              ) : (
                <>
                  {hasReviews ? `${a.name}の口コミ・評判は？` : `${a.name}の運営会社・料金は？`}
                  <br className="hidden md:block" />
                  {hasReviews ? "料金・対応・メリットを調査" : "対応・注意点を公式サイトで確認"}
                </>
              )}
            </h1>
            <p className="text-text-secondary leading-relaxed max-w-2xl">{notice ? `${a.name}は公式サイトで閉鎖が告知され、現在は新規の受付を行っていません。以下は終了前の調査記録です。依頼先をお探しの方は、まず下記の案内をご確認ください。` : a.heroLead}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {a.badges.map((b) => (
                <span key={b} className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">{b}</span>
              ))}
            </div>
            <AgentShot slug={a.slug} name={a.name} priority className="mt-8 md:max-w-[640px]" sizes="(min-width: 768px) 640px, 100vw" />
            {/* 2026-12-10 提携済みの業者（data/affiliateCodes.ts にコードがある業者）だけ、ASP 原稿のままの CTA と PR 表記を出す */}
            {!notice && hasAff(a.slug) && (
              <div className="mt-8 flex flex-col items-center sm:items-start gap-4">
                <AffBanner slug={a.slug} />
                <AffText slug={a.slug} variant="button" label={`${a.name}の公式サイトを見る`} />
                <p className="text-xs text-text-muted">※本ページはプロモーションを含みます</p>
              </div>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          {notice && (
            <div className="mb-8 rounded-2xl border-2 border-amber-400 bg-amber-50 p-6">
              <p className="font-bold text-amber-900 mb-3 text-lg">このサービスは終了しています</p>
              <p className="text-sm text-slate-800 leading-relaxed mb-3">
                {a.name}の公式サイトには「本サイトは{notice.endedOn}を持ちまして閉鎖となりました」と掲載されています。
                {notice.successor && (
                  <>
                    　鍵のトラブル駆けつけサービスについては
                    <strong>{notice.successor}</strong>
                    にて引き続き対応する旨が、あわせて告知されています。
                  </>
                )}
              </p>
              <p className="text-sm text-slate-800 leading-relaxed mb-3">
                このページに記載している料金・受付時間・到着時間は、<strong>終了前に確認した内容</strong>です。現在の申し込み先としてはご利用いただけません。
                現在の依頼先をお探しの場合は、
                <Link href="/" className="text-amber-800 underline font-semibold">当サイトの業者比較</Link>
                から、受付時間と料金の算出方法を確認したうえでお選びください。
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                出典：{a.name}公式サイトの告知（
                <a href={notice.sourceUrl} rel="nofollow noopener noreferrer" target="_blank" className="underline">{notice.sourceUrl}</a>
                ／2026年9月17日確認）
              </p>
            </div>
          )}
          <p className="text-sm text-slate-500 mb-8">最終更新日：{notice ? "2026年9月17日" : a.updated?.label ?? UPDATED}　／　鍵トラブルナビ編集部</p>

          <nav aria-label="目次" className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-bold text-slate-800 mb-4">この記事の目次</p>
            <ol className="space-y-2 text-sm md:text-base">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-slate-700 hover:text-amber-700 hover:underline">
                    <span className="text-amber-600 font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>{label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">{a.name}とはどんなサービスか</h2>
            {a.about.map((p, i) => (
              <p key={i} className="leading-loose mb-4 text-slate-700">{p}</p>
            ))}
            {a.nameNote && (
              <div className="mt-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
                <p className="font-bold text-slate-800 mb-2">{a.nameNote.heading}</p>
                {a.nameNote.paragraphs.map((p, i) => (
                  <p key={i} className="leading-loose text-slate-700 text-sm mb-2">{p}</p>
                ))}
                <p className="text-sm mt-2">
                  <Link href="/agents/nitamei-kagiya/" className="text-amber-800 underline font-semibold">名前が似た鍵屋の見分け方（運営会社の一覧）</Link>
                </p>
              </div>
            )}
            {a.featureImage && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <Image src={a.featureImage} alt={`${a.name}の特徴`} width={1200} height={500} className="w-full h-auto" />
              </div>
            )}
          </section>

          <section id="service" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">対応している鍵トラブルの種類</h2>
            <p className="leading-loose mb-5 text-slate-700">玄関まわりの鍵だけでなく、幅広い鍵トラブルに対応しています。相談先の判断が難しい場合も、まとめて相談できる点が利点です。</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {a.serviceTags.map((s) => (
                <div key={s} className="rounded-xl border border-slate-200 p-4 text-center font-medium text-slate-700">{s}</div>
              ))}
            </div>
          </section>

          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">{a.name}の料金体系と相場</h2>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>料金の目安</th><th>備考</th></tr></thead>
                <tbody>
                  {a.priceRows.map((r, i) => (
                    <tr key={i} className={i < a.priceRows.length - 1 ? "border-b border-slate-200" : ""}>
                      <td className="font-medium">{r.item}</td>
                      <td className="font-bold text-amber-700">{r.price}</td>
                      <td className="text-sm text-slate-600">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">{a.priceNote ?? "※ 料金は変動する場合があります。正確な金額は無料の見積もりでご確認ください。"}</p>
          </section>

          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">{a.goodReviews.length > 0 ? "利用者の口コミ・評判" : "口コミ・評判の調査結果"}</h2>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 mb-6">
              <p className="text-slate-700 text-sm leading-relaxed">{a.reviewsSummary}</p>
              {a.reviewSources && a.reviewSources.length > 0 && (
                <ul className="mt-3 text-xs text-slate-600 space-y-1 list-disc pl-5">
                  {a.reviewSources.map((src) => (
                    <li key={src.url}>口コミの掲載元：{src.label}（{src.checked}確認）：<a href={src.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline break-all">{src.url}</a></li>
                  ))}
                </ul>
              )}
            </div>
            {a.goodReviews.length > 0 && (<>
            <h3 className="font-bold text-lg mb-3">良い口コミの傾向</h3>
            <div className="space-y-4 mb-8">
              {a.goodReviews.map((r, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-5">
                  <p className="font-bold mb-1">{r.title}</p>
                  <p className="text-sm leading-relaxed mb-2 text-slate-700">{r.body}</p>
                  <p className="text-xs text-slate-400">{r.meta}{r.sourceUrl && (<>（<a href={r.sourceUrl} target="_blank" rel="noopener nofollow" className="underline break-all">掲載元</a>）</>)}</p>
                </div>
              ))}
            </div>
            <h3 className="font-bold text-lg mb-3">気になる口コミ・注意点</h3>
            <div className="space-y-4">
              {a.badReviews.map((r, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="font-bold mb-1">{r.title}</p>
                  <p className="text-sm leading-relaxed mb-2 text-slate-700">{r.body}</p>
                  <p className="text-xs text-slate-400">{r.meta}{r.sourceUrl && (<>（<a href={r.sourceUrl} target="_blank" rel="noopener nofollow" className="underline break-all">掲載元</a>）</>)}</p>
                </div>
              ))}
            </div>
            </>)}
            {a.goodReviews.length === 0 && a.badReviews.length === 0 ? (
              <div className="rounded-xl border border-slate-200 p-5">
                <p className="font-bold mb-2">口コミを確認する際の手順</p>
                <ol className="list-decimal pl-5 text-sm leading-relaxed text-slate-700 space-y-1">
                  <li>Googleマップや口コミサイトで、屋号だけでなく<strong>運営会社名</strong>も入れて検索する</li>
                  <li>名前の似た別業者の口コミが混ざっていないか、投稿内の社名・地域を確認する</li>
                  <li>「料金」「キャンセル」「到着時間」について書かれた投稿を中心に読み、上記の料金表・規定と照らし合わせる</li>
                </ol>
              </div>
            ) : (
            <p className="text-xs text-slate-500 mt-4">※ 口コミは各種口コミサイト・Googleのクチコミ等で見られる利用者の声をもとに、編集部が傾向を要約したものです。感じ方には個人差があります。</p>
            )}
          </section>

          <section id="merit" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">メリットと注意点</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6">
                <h3 className="font-bold text-emerald-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-sm text-slate-700">{a.merits.map((m, i) => <li key={i}>{m}</li>)}</ul>
              </div>
              <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-6">
                <h3 className="font-bold text-rose-800 mb-3">注意点</h3>
                <ul className="space-y-2 text-sm text-slate-700">{a.demerits.map((m, i) => <li key={i}>{m}</li>)}</ul>
              </div>
            </div>
          </section>

{a.recommend.length > 0 && (
          <section id="recommend" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">{a.name}をおすすめする方</h2>
            <ul className="space-y-3 text-slate-700">
              {a.recommend.map((r, i) => (
                <li key={i} className="flex gap-3"><span className="text-amber-600 font-bold">●</span>{r}</li>
              ))}
            </ul>
          </section>
          )}

          <section id="compare" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">他社と比較するときのチェックポイント</h2>
            <p className="leading-loose mb-4 text-slate-700">鍵業者は、料金の安さだけでなく、対応スピードや見積もりの明確さを含めて比較することが重要です。{a.name}を他社と比較する際は、次の点をご確認ください。</p>
            <ol className="space-y-3 text-slate-700">
              {a.comparePoints.map((c, i) => (
                <li key={i} className="flex gap-3"><span className="font-bold text-amber-600">{i + 1}.</span>{c}</li>
              ))}
            </ol>
            <p className="leading-loose mt-4 text-slate-700">料金や対応は地域・状況で変わるため、{a.name}を含めて<Link href="/agents/" className="text-amber-700 underline">複数の鍵業者を比較</Link>し、見積もりを取ったうえで選ぶことをおすすめします。</p>
          </section>

          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {a.faqs.map((f, i) => (
                <div key={i} className="collapse collapse-arrow border border-slate-200 rounded-xl bg-white">
                  <input type="checkbox" defaultChecked={i === 0} />
                  <div className="collapse-title font-bold">{f.q}</div>
                  <div className="collapse-content"><p className="text-sm leading-relaxed text-slate-700">{f.a}</p></div>
                </div>
              ))}
            </div>
          </section>

          <AgentCompareTable current={slug} />
          {a.sources && a.sources.length > 0 && (
            <section className="my-10">
              <h2 className="text-xl font-bold mb-3 text-slate-900">出典（{a.updated?.label ?? UPDATED}確認）</h2>
              <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
                {a.sources.map((src) => (
                  <li key={src.url}>
                    {src.label}：<a href={src.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline break-all">{src.url}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <VerificationNote officialUrl={a.officialUrl} officialLabel={a.officialLabel} checkedNote={a.updated ? `${a.updated.label}確認` : undefined} />

          <section id="summary" className="scroll-mt-20">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">まとめ</h2>
            {a.summary.map((p, i) => (
              <p key={i} className="leading-loose mb-4 text-slate-700">{p}</p>
            ))}
            <div className="rounded-2xl bg-slate-800 text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">鍵のトラブルでお困りの方へ</p>
              <p className="text-slate-300 text-sm mb-4">地域・状況に合った鍵業者を比較し、無料見積もりをご活用ください。</p>
              <Link href="/agents/" className="btn bg-amber-500 hover:bg-amber-600 border-0 text-white">鍵業者を比較して探す</Link>
              {!notice && hasAff(a.slug) && (
                <p className="text-sm mt-4">{a.name}の受付・料金は公式サイトで確認できます：<AffText slug={a.slug} label={`${a.name}の公式サイト`} /></p>
              )}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
