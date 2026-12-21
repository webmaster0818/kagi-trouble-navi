import Link from "next/link";
import type { Metadata } from "next";
import VerificationNote from "@/components/VerificationNote";
import OfficialCta from "@/components/OfficialCta";
import { getOfficialCta } from "@/data/officialCta";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/agents/machikado-kagi/";
const SLUG = "machikado-kagi";
const UPDATED = "2026年12月22日";
const UPDATED_ISO = "2026-12-22T00:00:00+09:00";
const PUBLISHED_ISO = "2026-12-10T00:00:00+09:00";
const NAME = "街角鍵相談所";
const OFFICIAL = getOfficialCta(SLUG)!;

const TITLE = "街角鍵相談所の口コミ・評判の確かめ方と料金・対応エリア｜2,980円〜の条件と20都府県を公式で確認｜鍵トラブルナビ";
const DESC =
  "街角鍵相談所の料金（解錠・交換・修理の目安2,980円〜、部品代・出張費用は別途）、対応エリア20都府県、受付時間8:00〜20:00、依頼の流れを公式ページで確認しました。口コミ・評判を調べるときの注意点もまとめています。";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const info: { k: string; v: string }[] = [
  { k: "サービス名", v: "街角鍵相談所（鍵の交換・修理・開錠）" },
  { k: "運営会社・所在地", v: "鍵の公式ページに記載がなく、公式で確認できませんでした。同じドメインの総合サイト（machikado-sodan.com）の運営会社はトラベルブック株式会社（東京都千代田区九段南）ですが、総合サイトの一覧に鍵は載っていません（下記「運営会社について」参照）" },
  { k: "法人番号", v: "運営会社を公式で確認できないため未記載" },
  { k: "受付時間", v: "電話受付 8:00〜20:00（公式ページの表示）。電話の案内には「年中無休で受付OK」とあります" },
  { k: "対応エリア", v: "20都府県：東京都・神奈川県・千葉県・埼玉県・茨城県・栃木県・群馬県／愛知県・三重県・岐阜県／奈良県・兵庫県・大阪府・京都府・和歌山県・滋賀県／香川県・広島県／福岡県・佐賀県" },
  { k: "対応内容", v: "鍵の交換・修理・開錠。公式ページでは「鍵が壊れた」「鍵を無くした」「鍵が開きにくい」「閉じ込められた」「鍵の交換」「金庫の鍵開け」の相談を例示し、特殊な鍵も対応可能としています" },
  { k: "料金の示し方", v: "解錠・交換・修理の目安が2,980円〜。現場の状況や鍵の状態を見て最終確定し、部品代金・出張費用は別途（公式FAQ）。現地調査・見積もりは無料" },
  { k: "到着の目安", v: "「最短5分で手配」（公式FAQ）。対応エリアの欄では「最短10分以内に専門スタッフが駆けつけ」と表示" },
  { k: "作業後の対応", v: "作業不良での故障・破損は無料で対応（内容によって対応できない場合あり・公式ページ）。保証の期間は公式ページに書かれていません" },
  { k: "支払方法", v: "公式ページに記載がなく、確認できませんでした" },
  { k: "問い合わせ方法", v: "電話（公式ページにフリーダイヤルを掲載）。Web フォームは公式ページに見当たりません" },
];

const faqs = [
  {
    q: "街角鍵相談所の料金はいくらですか？",
    a: "公式ページのよくある質問では、解錠・交換・修理の目安が2,980円〜で、現場の状況や鍵の状態を見て最終確定し、部品代金と出張費用は別途かかると説明しています。公式の施工事例には、玄関の開錠15,000円・クレセント錠を使った開錠33,000円・開錠と鍵交換40,000円が載っています（税込・税別の記載なし）。総額は見積もりで確認してください（2026年12月22日確認）。",
  },
  {
    q: "街角鍵相談所はどこまで来てくれますか？",
    a: "公式ページの対応エリアには、関東7都県（東京・神奈川・千葉・埼玉・茨城・栃木・群馬）、中部3県（愛知・三重・岐阜）、関西6府県（奈良・兵庫・大阪・京都・和歌山・滋賀）、香川・広島、福岡・佐賀の20都府県が載っています。北海道・東北などは掲載がありません（2026年12月22日確認）。",
  },
  {
    q: "街角鍵相談所の口コミ・評判は？",
    a: "公式ページには「お客様の声」が3件（部品が壊れたドアをその場で修理、職場の鍵で30分以内に到着、防犯性の高い鍵への交換）載っていますが、業者自身が掲載しているもので、日付や地域は書かれていません。当サイトでは、件数や評点のまとまった第三者の口コミ評価を確認できていません。比較記事には別の電話番号や終了したキャンペーンが載っていることもあるため、料金・受付時間は公式ページと電話で確かめてください。",
  },
  {
    q: "深夜や早朝でも頼めますか？",
    a: "公式ページの受付時間は8:00〜20:00と表示されている一方、よくある質問では深夜・早朝も「対応させていただきます」と回答しています。夜間に依頼する場合は、受付できるかと割増の有無を電話で確認してください。",
  },
];

const toc: [string, string][] = [
  ["about", "街角鍵相談所とは"],
  ["info", "基本情報（公式で確認できた内容）"],
  ["price", "料金の示し方"],
  ["flow", "依頼の流れ"],
  ["fit", "向いている人・ほかの選択肢との違い"],
  ["caution", "向いていない人・依頼前の注意点"],
  ["reviews", "口コミ・評判を調べるときは"],
  ["faq", "よくある質問"],
  ["summary", "まとめ"],
];

const sources = [
  { label: "街角鍵相談所 公式ページ（受付時間・料金の目安・施工事例・依頼の流れ・対応エリア・よくある質問）", url: OFFICIAL.url },
  { label: "街角相談所 総合サイト（サービス一覧・運営会社の表示）", url: "https://machikado-sodan.com/" },
  { label: "国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」（2024年11月19日公表）", url: "https://www.kokusen.go.jp/news/data/n-20241119_1.html" },
];

export default function MachikadoKagiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "街角鍵相談所の料金・対応エリアと口コミの確かめ方",
    description: DESC,
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: PUBLISHED_ISO,
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: "鍵トラブルナビ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "鍵トラブルナビ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "鍵トラブルナビ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "鍵業者の比較一覧", item: `${SITE}/agents/` },
      { "@type": "ListItem", position: 3, name: `${NAME}の料金・対応エリア`, item: `${SITE}${PATH}` },
    ],
  };

  const h2 = "text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5";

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
            <li className="text-slate-700">{NAME}の料金・対応エリア</li>
          </ol>
        </nav>

        <header className="relative overflow-hidden border-y border-border bg-white text-foreground mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm font-bold tracking-widest text-primary mb-3">鍵業者の比較</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4 text-primary-dark">
              街角鍵相談所の料金・対応エリアは？
              <br className="hidden md:block" />
              口コミ・評判の確かめ方も公式で確認
            </h1>
            <p className="mb-5 rounded border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700">
              【PR】本ページは街角鍵相談所の紹介を含みます（広告・提携申請中）。
            </p>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              街角鍵相談所は、鍵の交換・修理・開錠を電話で受け付けるサービスです。公式ページでは、解錠・交換・修理の目安を2,980円〜（部品代・出張費用は別途）、電話受付を8:00〜20:00、対応エリアを関東・中部・関西・中国四国・九州の20都府県と案内しています（公式ページ・{UPDATED}確認）。運営会社の表示は鍵の公式ページに見当たらないため、依頼の前に電話で確かめてください。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["目安 2,980円〜（部品代・出張費用は別途）", "電話受付 8:00〜20:00", "対応 20都府県", "現地調査・見積もり無料"].map((b) => (
                <span key={b} className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">{b}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-3">
              <OfficialCta slug={SLUG} variant="button" label="街角鍵相談所の公式サイトを見る" />
              <p className="text-sm">
                テキストリンク：<OfficialCta slug={SLUG} variant="inline" label="街角鍵相談所（公式）" />
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-slate-500 mb-8">最終更新日：{UPDATED}　／　鍵トラブルナビ編集部</p>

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
            <h2 className={h2}>街角鍵相談所とは</h2>
            <p className="leading-loose mb-4 text-slate-700">
              街角鍵相談所は「鍵交換・修理・開錠　最短5分で即日対応」を掲げる鍵のサービスです。公式ページでは、受付担当チームと工事担当チームが連携し、受付から修理・設置まで電話一本で対応すると説明しています。土日の対応、解錠できなかった場合は料金不要とする点も公式ページに書かれています（{UPDATED}確認）。
            </p>
            <div className="mt-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5" id="company">
              <p className="font-bold text-slate-800 mb-2">運営会社について</p>
              <p className="leading-loose text-slate-700 text-sm mb-2">
                鍵の公式ページ（lp.machikado-sodan.com）には、運営会社名・所在地・特定商取引法に基づく表記が見当たりませんでした。同じドメインの「街角相談所」総合サイト（machikado-sodan.com）はサービス一覧に害獣・水道・給湯器などを並べていますが、鍵は一覧に載っていません。総合サイトは自らを「あなたにピッタリの業者を紹介できるサービス」と説明し、運営会社をトラベルブック株式会社（東京都千代田区九段南2-4-11）と表示しています。ただし鍵の公式ページには社名がなく、総合サイトの一覧にも鍵がないため、当サイトでは街角鍵相談所の運営会社を確認できていません。比較記事には同社の所在地を別の住所で書いたものもあります。依頼の前に、電話で運営会社名と作業する事業者名を確かめてください（{UPDATED}確認）。
              </p>
              <p className="text-sm">
                <Link href="/agents/nitamei-kagiya/" className="text-amber-800 underline font-semibold">名前が似た鍵屋の見分け方（運営会社の一覧）</Link>
              </p>
            </div>
          </section>

          <section id="info" className="scroll-mt-20 mb-14">
            <h2 className={h2}>基本情報（公式で確認できた内容）</h2>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <tbody>
                  {info.map((r, i) => (
                    <tr key={r.k} className={i < info.length - 1 ? "border-b border-slate-200" : ""}>
                      <th className="bg-slate-50 text-left align-top whitespace-nowrap text-slate-700">{r.k}</th>
                      <td className="text-sm leading-relaxed text-slate-700">{r.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">※ 出典：街角鍵相談所 公式ページ（{UPDATED}確認）。公式ページに記載のない項目は「確認できませんでした」としています。</p>
          </section>

          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className={h2}>料金の示し方</h2>
            <p className="leading-loose mb-4 text-slate-700">
              公式ページの「2,980円〜」は解錠・交換・修理の目安で、部品代金と出張費用は別途です。料金は現場の状況や鍵の状態を見て最終確定するとされ、現地調査と見積もりは無料です。公式の比較表には「見積後の追加費用なし」と書かれています。
            </p>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>公式の施工事例</th><th>表示額</th><th>内容</th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-200"><td className="font-medium">玄関の開錠</td><td className="font-bold text-amber-700">15,000円</td><td className="text-sm text-slate-600">鍵の紛失で扉が開かないケース。ピッキング＋鍵クリーニング</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">自宅玄関開錠</td><td className="font-bold text-amber-700">33,000円</td><td className="text-sm text-slate-600">クレセント錠を使った開錠作業</td></tr>
                  <tr><td className="font-medium">玄関の開錠＆鍵交換</td><td className="font-bold text-amber-700">40,000円</td><td className="text-sm text-slate-600">鍵が刺さるが回らないケース。開錠作業＋鍵交換</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">※ 出典：街角鍵相談所 公式ページの施工事例（{UPDATED}確認）。税込・税別の記載はありません。個別の事例の金額で、同じ作業でも現場により変わります。ほかの業者の公式料金は<Link href="/ryokin-index/" className="text-blue-700 underline">鍵業者の公式料金一覧</Link>にまとめています。</p>
          </section>

          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼の流れ</h2>
            <ol className="space-y-3 text-slate-700 leading-relaxed">
              <li className="flex gap-3"><span className="font-bold text-amber-600">1.</span>電話で問い合わせる（公式ページは「年中無休で受付OK」と案内）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">2.</span>日程を調整して現地調査を受け、無料の見積もりを受け取る</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">3.</span>見積金額に了承して契約すると、その場で作業を始める</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">4.</span>交換・開錠の完了後に作業内容を確認する</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">5.</span>作業不良での故障や破損は無料で対応（内容によっては対応できない場合あり）</li>
            </ol>
            <p className="text-sm text-slate-500 mt-3">※ 出典：街角鍵相談所 公式ページ「交換・開錠作業の主な流れ」（{UPDATED}確認）。</p>
          </section>

          <section id="fit" className="scroll-mt-20 mb-14">
            <h2 className={h2}>向いている人・ほかの選択肢との違い</h2>
            <p className="leading-loose mb-4 text-slate-700">
              公式ページの内容から言えるのは、次のような点です。料金は「目安＋部品代・出張費用は別途」の示し方で、作業前に現地で見積もりを出す流れのため、総額を見てから決めたい方に合います。一方、受付時間の表示は8:00〜20:00で、対応エリアは20都府県に限られます。
            </p>
            <ul className="space-y-2 text-slate-700 mb-4">
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>対応エリアの20都府県に住んでいて、日中に鍵の交換・修理・開錠を相談したい方</li>
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>作業前に現地で見積もりを受け、金額に納得してから依頼したい方</li>
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>金庫の鍵開けなど、玄関以外の鍵もあわせて相談したい方</li>
            </ul>
            <p className="leading-loose text-slate-700">
              24時間受付や対応都道府県の広さを重視する場合は、ほかの業者も比べてください。下の表は、当サイトが各社の公式サイトで確かめた内容です。
            </p>
            <div className="overflow-x-auto my-4">
              <table className="table w-full border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>街角鍵相談所</th><th><Link href="/agents/kagizaru/" className="text-blue-700 underline">鍵屋の鍵猿</Link></th><th><Link href="/agents/key-rescue-service/" className="text-blue-700 underline">キーレスキューサービス</Link></th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-200"><td className="font-medium">運営会社</td><td>鍵の公式ページに記載なし</td><td>SLS株式会社</td><td>SLS株式会社</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">電話受付</td><td>8:00〜20:00</td><td>8:00〜23:00</td><td>8:00〜23:00</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">対応エリア</td><td>20都府県</td><td>41都道府県（秋田・福井・鳥取・島根・徳島・宮崎を除く）</td><td>41都道府県（同じ6県を除く）</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">料金の示し方</td><td>目安2,980円〜（部品代・出張費用は別途）</td><td>鍵開け8,800円〜（税込）</td><td>鍵開け8,800円〜（税込）・出張費0円</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">作業後の対応</td><td>作業不良の故障・破損は無料対応（期間の記載なし）</td><td>1年間の無料保証</td><td>交換・取付に1年間の無料保証</td></tr>
                  <tr><td className="font-medium">支払方法</td><td>公式ページに記載なし</td><td>現金・クレジットカード・電子マネーほか</td><td>現金・クレジットカード・電子マネーほか</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mb-4">※ 確認日：街角鍵相談所・キーレスキューサービスは{UPDATED}、鍵猿は2026年12月5日〜16日（各社の公式サイト）。料金はいずれも最低額の目安で、総額は現地の見積もりで決まります。</p>
            <p className="leading-loose text-slate-700">運営会社・料金・受付時間を公式で確認した一覧は<Link href="/agents/" className="text-blue-700 underline">鍵業者の比較一覧</Link>に、業者の選び方は<Link href="/kagiya-erabikata/" className="text-blue-700 underline">鍵屋の選び方</Link>にまとめています。
            </p>
          </section>

          <section id="caution" className="scroll-mt-20 mb-14">
            <h2 className={h2}>向いていない人・依頼前の注意点</h2>
            <p className="leading-loose mb-3 text-slate-700">公式ページの内容から、次に当てはまる方はほかの業者もあわせて比べてください。</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed mb-5">
              <li>20都府県（関東7都県・愛知・三重・岐阜・関西6府県・香川・広島・福岡・佐賀）以外に住んでいる方</li>
              <li>20:00〜8:00 に電話で相談したい方（受付時間の表示は8:00〜20:00。よくある質問では深夜・早朝も「対応させていただきます」と回答）</li>
              <li>依頼前に運営会社や支払方法を確かめておきたい方（鍵の公式ページにどちらも記載がありません）</li>
            </ul>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
              <li>国民生活センターは、出張解錠サービスで広告の「○○円〜」より高い料金を請求される相談が寄せられているとして、作業前に出張料・キャンセル料を含む総額を確認するよう呼びかけています。</li>
              <li>金額や作業内容が説明と違うときは、その場での支払いを断り、消費者ホットライン「188」に相談できます。</li>
              <li>街角鍵相談所の公式ページは到着の目安を「最短5分」と「最短10分以内」の2通りで表示しています。急ぐ場合は、電話で到着予定時刻を確認してください。</li>
            </ul>
            <p className="text-sm text-slate-500 mt-3">※ 出典：街角鍵相談所 公式ページ（{UPDATED}確認）・国民生活センター（2024年11月19日公表・2026年12月10日確認）。高額請求にあったときの対処は<Link href="/kagiya-kougaku-seikyuu/" className="text-blue-700 underline">鍵屋の高額請求の対処</Link>で解説しています。</p>
          </section>

          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className={h2}>口コミ・評判を調べるときは</h2>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 mb-4">
              <p className="text-slate-700 text-sm leading-relaxed">
                公式ページには「お客様の声」が3件掲載されていますが、業者自身が掲載しているもので、日付・地域は書かれていません。当サイトでは、件数や評点のまとまった第三者の口コミ評価を確認できていないため、第三者の口コミの要約は載せていません。
              </p>
              <p className="text-slate-700 text-sm leading-relaxed mt-3 font-bold">公式ページの「お客様の声」3件の内容（要約）</p>
              <ul className="list-disc pl-5 text-slate-700 text-sm leading-relaxed mt-1 space-y-1">
                <li>ドアが開かなくなり、中の部品の故障をその場で修理してもらえた</li>
                <li>職場の玄関の鍵が回らなくなり、30分以内に来てもらえて開店に間に合った</li>
                <li>近所の空き巣被害をきっかけに、防犯性の高い鍵へ交換してもらえた</li>
              </ul>
              <p className="text-xs text-slate-500 mt-2">※ 出典：街角鍵相談所 公式ページ「お客様の声」（{UPDATED}確認）。</p>
            </div>
            <ol className="list-decimal pl-5 text-sm leading-relaxed text-slate-700 space-y-1">
              <li>口コミを読むときは、投稿の日付と地域を確認する（対応エリアは20都府県）</li>
              <li>比較記事の電話番号・キャンペーン・受付時間は古い場合があるため、公式ページの表示と照らし合わせる</li>
              <li>「料金」「到着時間」「追加費用」について書かれた投稿を中心に読み、見積もりの確認に生かす</li>
            </ol>
          </section>

          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div key={i} className="collapse collapse-arrow border border-slate-200 rounded-xl bg-white">
                  <input type="checkbox" defaultChecked={i === 0} aria-label={f.q} />
                  <div className="collapse-title font-bold">{f.q}</div>
                  <div className="collapse-content"><p className="text-sm leading-relaxed text-slate-700">{f.a}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="my-10">
            <h2 className="text-xl font-bold mb-3 text-slate-900">出典（{UPDATED}確認）</h2>
            <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
              {sources.map((s) => (
                <li key={s.url}>
                  {s.label}：<a href={s.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline break-all">{s.url}</a>
                </li>
              ))}
            </ul>
          </section>
          <VerificationNote officialUrl={OFFICIAL.url} officialLabel="街角鍵相談所 公式ページ" checkedNote={`${UPDATED}確認`} />

          <section id="summary" className="scroll-mt-20">
            <h2 className={h2}>まとめ</h2>
            <p className="leading-loose mb-4 text-slate-700">
              街角鍵相談所は、鍵の交換・修理・開錠を電話で受け付け、現地調査・見積もりを無料で行うサービスです。料金は目安2,980円〜に部品代・出張費用が加わる示し方で、対応エリアは20都府県、電話受付は8:00〜20:00と表示されています。運営会社は鍵の公式ページで確認できないため、電話で確かめ、総額の見積もりを見てから依頼してください。
            </p>
            <div className="rounded-2xl bg-slate-800 text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">街角鍵相談所の受付時間・対応エリアを確認する</p>
              <p className="text-slate-300 text-sm mb-4">料金の目安・施工事例・対応エリアは公式サイトに掲載されています。</p>
              <OfficialCta slug={SLUG} variant="button" label="街角鍵相談所の公式サイトを見る" />
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
