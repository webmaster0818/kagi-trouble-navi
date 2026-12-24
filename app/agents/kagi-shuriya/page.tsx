import Link from "next/link";
import type { Metadata } from "next";
import VerificationNote from "@/components/VerificationNote";
import { AffText } from "@/components/AffLink";

// 2026-12-23 新設（A8 s00000014894018・tomomi-2 1585255000416985094）。
// 事実は公式ページ・運営会社サイト・gBizINFO を開いて確認した記載だけ（公式・会社概要・特商法は 2026-12-24、gBizINFO は 2026-12-23）
const SITE = "https://kagi-trouble-navi.com";
const PATH = "/agents/kagi-shuriya/";
const SLUG = "kagi-shuriya";
const UPDATED = "2026年12月24日";
const UPDATED_ISO = "2026-12-24T00:00:00+09:00";
const PUBLISHED_ISO = "2026-12-23T00:00:00+09:00";
const NAME = "鍵修理屋";
const OFFICIAL_URL = "https://ads.keycar-syuriya.jp/";
const COMPANY_URL = "https://assist-corp.net/company.html";
const TOKUSHO_URL = "https://assist-corp.net/terms.html";
const GBIZ_CHECKED = "2026年12月23日";
const GBIZ_URL = "https://info.gbiz.go.jp/hojin/ichiran?hojinBango=1011001149072";

const TITLE = "鍵修理屋（株式会社アシスト）の料金と口コミの確かめ方｜8,800円〜・24時間365日受付を公式で確認｜鍵トラブルナビ";
const DESC =
  "鍵修理屋の料金（8,800円〜・税込、出張費と現地見積もりは0円）、受付時間、対応エリア、支払方法、運営会社の株式会社アシストを公式ページで確認しました。作業に来るのは加盟店のスタッフです。口コミの調べ方と依頼前の注意点も掲載しています。";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const info: { k: string; v: string }[] = [
  { k: "サービス名", v: "鍵修理屋" },
  { k: "運営会社", v: "株式会社アシスト（代表取締役 渋谷 雄史）。事業内容はハウスメンテナンス関連仲介とコールセンター運営（会社概要）" },
  { k: "所在地", v: "東京都中央区銀座4-14-15 サントル銀座4丁目803号室" },
  { k: "会社の規模", v: "創業2013年2月、資本金1,000万円、従業員50名（会社概要）" },
  { k: "運営会社の連絡先", v: "info@assist-corp.net（特定商取引法に基づく表示）" },
  { k: "法人番号", v: "1011001149072（gBizINFO。所在地と代表者名が会社概要と一致）" },
  { k: "受付時間", v: "24時間365日" },
  { k: "対応エリア", v: "日本全国。各地の加盟店のスタッフが訪問" },
  { k: "対応内容", v: "建物の鍵（紛失・破損による開錠、鍵穴の詰まり、中折れ、交換）、車・バイクの鍵（紛失、インロック、メットイン）、金庫の鍵（紛失、ダイヤル番号忘れなど）" },
  { k: "料金の示し方", v: "基本料金と作業料金を合わせて8,800円（税込）〜。出張費用と現地見積もりは0円" },
  { k: "到着の目安", v: "最短5分" },
  { k: "キャンセル", v: "施工を依頼する前のキャンセルは無料。公式の比較表でも、見積もり後のキャンセルは0円" },
  { k: "支払方法", v: "現金、クレジットカード（JCB・VISA・American Express・Mastercard・DC）。加盟店によってはカードを使えない場合あり。法人の後日請求払いは一定の基準に従って対応" },
  { k: "作業後の対応", v: "防犯に関する無料相談。保証の内容や期間は、公式ページに記載が見当たりませんでした" },
];

// 公式「お客様の声」6件を編集部で分類（1件が複数に触れる場合はそれぞれに数える）
const voices: [string, string, string][] = [
  ["すぐに来てくれた・対応が早い", "4件", "大阪府・東京都・広島県・群馬県"],
  ["見積もりが安かった", "1件", "大阪府"],
  ["対応が丁寧だった", "1件", "東京都"],
  ["実物を見たうえで交換を提案された", "1件", "神奈川県（浴室の窓）"],
];

const faqs = [
  { q: "鍵修理屋の口コミ・評判は？", a: "2026年12月24日に検索した範囲では、件数や評点のまとまった第三者の口コミは見つかりませんでした。公式ページの「お客様の声」は6件で、到着の早さに触れた内容が4件です。事業者自身が掲載したもので、投稿日や支払った金額は書かれていません。" },
  { q: "鍵修理屋の料金はいくらですか？", a: "公式ページは、基本料金と作業料金を合わせて8,800円（税込）〜、出張費用と現地見積もりは0円と表示しています（2026年12月24日確認）。鍵の種類ごとの料金表は公式ページに見当たらないため、総額は現地の見積もりで確認してください。" },
  { q: "鍵修理屋の運営会社はどこですか？", a: "株式会社アシスト（東京都中央区銀座4-14-15、代表取締役 渋谷 雄史）です。同じ社名の会社がほかにもあるため、調べるときは所在地か法人番号（1011001149072）で区別してください。" },
  { q: "作業に来るのは誰ですか？", a: "公式ページは「当社に登録頂いている加盟店のスタッフがお伺いします」と案内しています。作業前に、訪問する加盟店の名前と連絡先を確認してください。" },
  { q: "見積もりだけで断れますか？", a: "公式ページは、問い合わせから現地での見積もりまでを無料とし、施工を依頼する前のキャンセル料金も不要としています（2026年12月24日確認）。" },
  { q: "深夜でも依頼できますか？", a: "公式ページは24時間365日の受付と案内しています。夜間の割増料金の有無は公式ページに記載が見当たらないため、電話で確認してください。" },
  { q: "車やバイク、金庫の鍵も依頼できますか？", a: "公式ページは、車・バイクの鍵の紛失、インロック、メットイン、鍵の中折れと、金庫の鍵の紛失、ダイヤル番号忘れなどを対応内容に挙げています。車種や金庫の型番によって作業が変わるため、受付時に伝えて、対応の可否と総額の目安を確認してください。" },
];

const toc: [string, string][] = [
  ["about", "鍵修理屋とは"],
  ["info", "基本情報（公式で確認できた内容）"],
  ["reviews", "鍵修理屋の口コミ・評判"],
  ["price", "料金の示し方"],
  ["flow", "依頼の流れ"],
  ["compare", "ほかの鍵業者との違い"],
  ["caution", "依頼前の注意点"],
  ["faq", "よくある質問"],
];

const sources = [
  { label: "鍵修理屋 公式ページ（料金・受付時間・対応内容・申し込みの流れ・よくある質問）", url: OFFICIAL_URL },
  { label: "株式会社アシスト「会社概要」", url: COMPANY_URL },
  { label: "株式会社アシスト「特定商取引法に基づく表示」", url: TOKUSHO_URL },
  { label: "経済産業省 gBizINFO「株式会社アシスト」（法人番号・所在地・代表者名。2026年12月23日確認）", url: GBIZ_URL },
  { label: "国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」（2024年11月19日公表。2026年12月23日確認）", url: "https://www.kokusen.go.jp/news/data/n-20241119_1.html" },
];

export default function KagiShuriyaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "鍵修理屋の料金・運営会社と口コミの確かめ方",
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
      { "@type": "ListItem", position: 3, name: `${NAME}の料金・運営会社`, item: `${SITE}${PATH}` },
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
            <li className="text-slate-700">{NAME}の料金・運営会社</li>
          </ol>
        </nav>

        <header className="relative overflow-hidden border-y border-border bg-white text-foreground mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm font-bold tracking-widest text-primary mb-3">鍵業者の比較</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4 text-primary-dark">
              鍵修理屋の料金と運営会社
              <br />
              口コミの確かめ方と依頼前の注意点
            </h1>
            <p className="mb-5 rounded border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700">
              【PR】本ページは鍵修理屋の広告リンクを含みます。
            </p>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              鍵修理屋は、株式会社アシスト（東京都中央区銀座）が運営する、鍵の開錠・交換・作成の受付サービスです。料金は8,800円（税込）〜で、出張費用と現地見積もりは0円、受付は24時間365日と案内しています。作業には各地の加盟店のスタッフが訪問します（公式ページ・{UPDATED}確認）。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["8,800円（税込）〜", "出張費・現地見積もり 0円", "24時間365日受付", "全国の加盟店が訪問"].map((b) => (
                <span key={b} className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">{b}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-3">
              <AffText slug={SLUG} variant="button" label="鍵修理屋の公式サイトを見る" />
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
            <h2 className={h2}>鍵修理屋とは</h2>
            <p className="leading-loose mb-4 text-slate-700">
              鍵修理屋は、建物・車・バイク・金庫の鍵のトラブルを受け付けるサービスです。運営会社の株式会社アシストは、会社概要で事業内容を「ハウスメンテナンス関連仲介」「コールセンター運営」としています。公式ページにも「当社に登録頂いている加盟店のスタッフがお伺いします」と記載があり、受付は運営会社、作業は加盟店が担当します。年間の出動実績は1,000件以上と案内しています。
            </p>
            <div className="mt-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5" id="company">
              <p className="font-bold text-slate-800 mb-2">同じ社名の会社に注意</p>
              <p className="leading-loose text-slate-700 text-sm">
                「株式会社アシスト」という社名の会社は、ほかにも複数あります。評判を調べるときは、所在地（東京都中央区銀座4-14-15）か法人番号（1011001149072）が一致するかを確認してください。名前が似た鍵屋については<Link href="/agents/nitamei-kagiya/" className="text-amber-800 underline font-semibold">名前が似た鍵屋の見分け方</Link>に掲載しています。
              </p>
            </div>
          </section>

          <section id="info" className="scroll-mt-20 mb-14">
            <h2 className={h2}>基本情報（公式で確認できた内容）</h2>
            <div className="overflow-x-auto">
              <table className="table w-full [&_td]:p-3 [&_th]:p-3 border border-slate-200">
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
            <p className="text-sm text-slate-500 mt-3">※ 出典：鍵修理屋 公式ページ、株式会社アシスト「会社概要」「特定商取引法に基づく表示」（いずれも{UPDATED}確認）、gBizINFO（{GBIZ_CHECKED}確認）。</p>
          </section>

          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className={h2}>鍵修理屋の口コミ・評判</h2>
            <h3 className="text-lg font-bold mb-3 text-slate-900">第三者の口コミサイトの評価は確認できない</h3>
            <p className="leading-loose mb-6 text-slate-700">
              {UPDATED}に「鍵修理屋」「株式会社アシスト」の口コミを検索した範囲では、件数や評点のまとまった第三者の口コミは見つかりませんでした。検索結果に出てくる口コミは、「鍵のレスキュー」や「カギ110番」など、名前の似た別の業者に対するものです。鍵修理屋の評判として読まないようご注意ください。
            </p>
            <h3 className="text-lg font-bold mb-3 text-slate-900">公式ページの「お客様の声」6件の傾向</h3>
            <p className="leading-loose mb-4 text-slate-700">
              公式ページには6件の声が掲載されています。最も多いのは、電話してから到着までの早さに触れた内容です。事業者自身が掲載しているもので、投稿日、支払った金額、鍵の種類は書かれていません。
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="table w-full [&_td]:p-3 [&_th]:p-3 border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>触れている内容</th><th>件数</th><th>投稿者の地域</th></tr></thead>
                <tbody>
                  {voices.map((v) => (
                    <tr key={v[0]} className="border-b border-slate-200"><td className="font-medium">{v[0]}</td><td className="whitespace-nowrap">{v[1]}</td><td>{v[2]}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mb-6">※ 出典：鍵修理屋 公式ページ「お客様の声」（{UPDATED}確認・編集部による要約）。1件が複数の内容に触れている場合は、それぞれに数えています。</p>
            <p className="leading-loose mb-6 text-slate-700">
              公式ページの「お客様満足度99％に挑戦中」は目標の表示で、同社の消費者アンケートによるものと注記されています。調査の時期や回答者数は記載が見当たりませんでした。
            </p>
            <h3 className="text-lg font-bold mb-3 text-slate-900">口コミを調べるときの確認点</h3>
            <ol className="list-decimal pl-5 text-sm leading-relaxed text-slate-700 space-y-1">
              <li>「鍵修理屋」は一般的な言葉でもあるため、運営会社が株式会社アシスト（東京都中央区銀座）かを確認する</li>
              <li>作業は加盟店が担当するため、投稿の地域と日付を確認する</li>
              <li>見積額と請求額、到着までの時間について書かれた投稿を参考にする</li>
            </ol>
          </section>

          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className={h2}>料金の示し方</h2>
            <p className="leading-loose mb-4 text-slate-700">
              公式ページは料金を「基本料金＋作業料金＋出張費用（0円）」とし、合計で8,800円（税込）〜と表示しています。8,800円は最低額です。開錠・交換などの作業別や、鍵の種類別の料金表は見当たりませんでした。現場を確認してから料金を案内し、了承を得て作業すると説明しています。
            </p>
            <p className="leading-loose text-slate-700">
              ほかの業者の公式料金は<Link href="/ryokin-index/" className="text-blue-700 underline">鍵業者の公式料金一覧</Link>で比較できます。
            </p>
          </section>

          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼の流れ</h2>
            <ol className="space-y-3 text-slate-700 leading-relaxed">
              <li className="flex gap-3"><span className="font-bold text-amber-600">1.</span>問い合わせる（24時間365日・相談無料）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">2.</span>加盟店のスタッフが現場を訪問する（最短5分）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">3.</span>現場の確認後、作業内容と料金の説明を受ける（ここまで無料）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">4.</span>了承すると作業が始まり、完了後に現金またはクレジットカードで支払う</li>
            </ol>
            <p className="text-sm text-slate-500 mt-3">※ 出典：鍵修理屋 公式ページ「お申し込みの流れ」（{UPDATED}確認）。</p>
          </section>

          <section id="compare" className="scroll-mt-20 mb-14">
            <h2 className={h2}>ほかの鍵業者との違い</h2>
            <div className="overflow-x-auto my-4">
              <table className="table w-full [&_td]:p-3 [&_th]:p-3 border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>鍵修理屋</th><th><Link href="/agents/key-rescue-service/" className="text-blue-700 underline">キーレスキューサービス</Link></th><th><Link href="/agents/machikado-kagi/" className="text-blue-700 underline">街角鍵相談所</Link></th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-200"><td className="font-medium">運営会社</td><td>株式会社アシスト</td><td>SLS株式会社</td><td>鍵の公式ページに記載なし</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">受付時間</td><td>24時間365日</td><td>8:00〜23:00</td><td>8:00〜20:00</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">対応エリア</td><td>全国</td><td>41都道府県</td><td>20都府県</td></tr>
                  <tr className="border-b border-slate-200"><td className="font-medium">料金の示し方</td><td>8,800円〜（税込）・出張費0円</td><td>鍵開け8,800円〜（税込）・出張費0円</td><td>目安2,980円〜（部品代・出張費用は別途）</td></tr>
                  <tr><td className="font-medium">保証の期間</td><td>公式ページに記載なし</td><td>交換・取付に1年間の無料保証</td><td>公式ページに記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mb-4">※ 確認日：鍵修理屋は{UPDATED}、ほかの2社は2026年12月22日（各社の公式サイト）。料金は最低額の目安です。</p>
            <p className="leading-loose text-slate-700">鍵修理屋は、深夜や早朝に相談したい場合や、ほかの業者の対応エリア外に住んでいる場合の候補になります。交換後の保証期間を重視する場合は、期間を明示している業者も比較してください。ほかの業者は<Link href="/agents/" className="text-blue-700 underline">鍵業者の比較一覧</Link>に掲載しています。</p>
          </section>

          <section id="caution" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼前の注意点</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
              <li>訪問する加盟店の名前と連絡先を、受付時と作業前に確認してください。</li>
              <li>作業前に、部品代と夜間の割増を含む総額を書面で確認してください。割増の有無は公式ページに記載が見当たりませんでした。</li>
              <li>クレジットカードで支払う場合は、訪問する加盟店で使えるかを先に確認してください。</li>
              <li>国民生活センターは、出張解錠サービスで広告より高い料金を請求される相談が寄せられているとして、作業前に出張料・キャンセル料を含む総額を確認するよう呼びかけています。</li>
              <li>金額や作業内容が説明と違うときは、消費者ホットライン「188」に相談できます。</li>
            </ul>
            <p className="text-sm text-slate-500 mt-3">※ 高額な請求を受けたときの対処は<Link href="/kagiya-kougaku-seikyuu/" className="text-blue-700 underline">鍵屋の高額請求の対処</Link>で解説しています。</p>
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
            <h2 className="text-xl font-bold mb-3 text-slate-900">出典（日付の記載がないものは{UPDATED}確認）</h2>
            <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
              {sources.map((s) => (
                <li key={s.url}>
                  {s.label}：<a href={s.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline break-all">{s.url}</a>
                </li>
              ))}
            </ul>
          </section>
          <VerificationNote officialUrl={OFFICIAL_URL} officialLabel="鍵修理屋 公式ページ" checkedNote={`${UPDATED}確認`} />
        </div>
      </article>
    </>
  );
}
