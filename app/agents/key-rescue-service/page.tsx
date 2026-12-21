import Link from "next/link";
import type { Metadata } from "next";
import VerificationNote from "@/components/VerificationNote";
import OfficialCta from "@/components/OfficialCta";

// felmat【10606】キーレスキューサービス（SLS株式会社・kagiyakeyrescue.com）。2026-12-10 tomomi-2 1580452045398351966。
// /agents/kagi-rescue/（鍵のレスキュー＝鍵の110番救急車・別の事業者）と混ぜない。公式の事実のみ（asp-handoff/keyrescue_facts_20261210.md）。
// CTA は data/affiliateCodes.ts の "key-rescue-service"（felmat の原稿のまま）。
const SITE = "https://kagi-trouble-navi.com";
const PATH = "/agents/key-rescue-service/";
const SLUG = "key-rescue-service";
const UPDATED = "2026年12月22日";
const UPDATED_ISO = "2026-12-22T00:00:00+09:00";
const PUBLISHED_ISO = "2026-12-10T00:00:00+09:00";
const NAME = "キーレスキューサービス";
const OFFICIAL_URL = "https://kagiyakeyrescue.com/";

const TITLE = "キーレスキューサービスの料金・対応エリア｜鍵開け8,800円〜（税込）・夜間料金・キャンセルを公式で確認｜鍵トラブルナビ";
const DESC =
  "鍵屋キーレスキューサービス（運営：SLS株式会社）の料金（玄関の鍵開け8,800円〜・鍵交換11,000円〜＋部品代・税込）、夜間早朝料金5,500円、出張費・見積もり0円、受付8:00〜23:00、対応エリア、支払方法、1年保証を公式サイトで確認しました。";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const info: { k: string; v: string }[] = [
  { k: "サービス名", v: "鍵屋キーレスキューサービス（出張の鍵屋）" },
  { k: "運営会社", v: "SLS株式会社（大阪府吹田市豊津町1-18 エクラート江坂ビル8F・代表取締役 明石康弘・平成19年9月設立・資本金20百万円）" },
  { k: "電話受付", v: "0120-201-545／8:00〜23:00・年中無休（「24時間」の表記はありません）" },
  { k: "到着の目安", v: "最短15分（到着時間は電話で案内）。作業はおおむね30分〜1時間" },
  { k: "対応エリア", v: "41都道府県。秋田・福井・鳥取・島根・徳島・宮崎は一覧になく、福井・宮崎のページは「対象エリア外の地域です」と表示" },
  { k: "出張費・見積もり", v: "出張費0円・作業見積もり費0円。現場で確定の料金を見積もり、納得してから作業" },
  { k: "夜間・早朝", v: "21:00〜7:59 は夜間早朝料金 5,500円（税込）が別途（よくある質問）" },
  { k: "支払方法", v: "現金、クレジットカード（JCB・VISA・Mastercard・AMERICAN EXPRESS・Diners Club）、電子マネー（auPay・メルペイ・PayPay・銀聯）。一部地域ではカード・電子マネーが使えない場合あり。トップのよくある質問には「後払い」も挙がっていますが、よくある質問のページ・ご利用の流れには載っておらず、内容の説明もありません" },
  { k: "保証", v: "鍵の交換・取り付けの工事と商品に1年間の無料保証（条件・対象外は記載なし）" },
  { k: "本人確認", v: "鍵を開けるときは身分証明書の提示が必要。問い合わせページは「写真付きの身分証明書（運転免許証・学生証・パスポート・マイナンバーカード等）」、よくある質問は「免許証・保険証・パスポート等」とし、手元にない場合も対応できる場合があるとしています" },
  { k: "作業後アンケート", v: "公式トップに 4.6／5・394件（★5 254件・★4 125件・★3 15件・★2と★1 0件）。業者が集めた作業後のアンケートの集計です" },
];

const faqs = [
  { q: "キーレスキューサービスの料金はいくらですか？", a: "公式サイトのトップでは、玄関の鍵開け8,800円〜（税込）、玄関の鍵交換11,000円〜（税込）＋部品代、室内ドアの鍵取り付け16,500円〜（税込）＋部品代、車の鍵作成16,500円〜（税込）です。21:00〜7:59 の作業は夜間早朝料金5,500円（税込）が別途かかります。公式の新宿区ページには、実際の請求額の中央値（鍵開け19,800円・鍵交換34,100円、税込）も載っています（2026年12月10日確認）。" },
  { q: "キャンセル料はかかりますか？", a: "公式サイトでは、作業スタッフが出張する前なら無料、現場に向かう途中のキャンセルはキャンセル料がかかるとしています。また、見積もりに納得できない場合は無料でキャンセルできる一方、鍵開けの依頼をキャンセルした場合はキャンセル料がかかることがあるとしています。金額はどのページにも書かれていないため、電話で確認してください。" },
  { q: "「鍵のレスキュー」と同じ会社ですか？", a: "いいえ。「鍵のレスキュー（鍵の110番救急車）」は別の事業者です。キーレスキューサービスの運営会社は SLS株式会社（大阪府吹田市）で、公式サイトの運営会社ページに明記されています。" },
  { q: "キーレスキューサービスの口コミ・評判は？", a: "公式トップには、作業後のお客様アンケートの集計として 4.6／5・394件（★5 254件・★4 125件・★3 15件・★2と★1 0件）と、作業内容ごとの評価（鍵開け4.7・78件、鍵交換4.6・179件など）が載っています。業者自身が集めて掲載している評価で、当サイトでは件数や評点のまとまった第三者の口コミ評価を確認できていません。横浜市戸塚区には同じ名前の別の鍵屋があるため、口コミを読むときは電話番号（0120-201-545）を確かめてください（2026年12月22日確認）。" },
  { q: "深夜でも来てもらえますか？", a: "公式サイトの電話受付は8:00〜23:00で、「24時間」とは書かれていません。21:00〜7:59 の作業には夜間早朝料金がかかります。" },
];

const toc: [string, string][] = [
  ["about", "キーレスキューサービスとは"],
  ["info", "基本情報（公式で確認できた内容）"],
  ["price", "料金"],
  ["flow", "依頼の流れ"],
  ["caution", "依頼前の注意点"],
  ["reviews", "口コミ・評判を調べるときは"],
  ["faq", "よくある質問"],
  ["summary", "まとめ"],
];

const sources = [
  { label: "キーレスキューサービス 公式サイト（料金・受付時間・対応エリア・支払方法）", url: OFFICIAL_URL },
  { label: "キーレスキューサービス 料金ページ", url: "https://kagiyakeyrescue.com/price/" },
  { label: "キーレスキューサービス よくある質問", url: "https://kagiyakeyrescue.com/faq/" },
  { label: "キーレスキューサービス ご利用の流れ", url: "https://kagiyakeyrescue.com/flow/" },
  { label: "キーレスキューサービス 運営会社", url: "https://kagiyakeyrescue.com/operating_company/" },
  { label: "SLS株式会社 会社概要", url: "https://sls.co.jp/corporate/brochure/" },
  { label: "国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」（2024年11月19日公表）", url: "https://www.kokusen.go.jp/news/data/n-20241119_1.html" },
];

export default function KeyRescueServicePage() {
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: "キーレスキューサービスの料金・対応エリア", description: DESC, image: `${SITE}/images/kv-top.jpg`, datePublished: PUBLISHED_ISO, dateModified: UPDATED_ISO,
      author: { "@type": "Organization", name: "鍵トラブルナビ編集部", url: SITE }, publisher: { "@type": "Organization", name: "鍵トラブルナビ", url: SITE }, mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "鍵トラブルナビ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "鍵業者の比較一覧", item: `${SITE}/agents/` },
      { "@type": "ListItem", position: 3, name: `${NAME}の料金・対応エリア`, item: `${SITE}${PATH}` } ] },
  ];
  const h2 = "text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5";
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <article className="bg-white text-slate-800">
        <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-slate-500">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">鍵トラブルナビ</Link></li><li>/</li>
            <li><Link href="/agents/" className="hover:underline">鍵業者の比較一覧</Link></li><li>/</li>
            <li className="text-slate-700">{NAME}の料金・対応エリア</li>
          </ol>
        </nav>
        <header className="relative overflow-hidden border-y border-border bg-white text-foreground mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm font-bold tracking-widest text-primary mb-3">鍵業者の比較</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4 text-primary-dark">
              キーレスキューサービスの料金・対応エリアは？
              <br className="hidden md:block" />
              夜間料金・キャンセルの条件も公式で確認
            </h1>
            <p className="mb-5 rounded border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700">【PR】本ページはキーレスキューサービスの紹介を含みます（広告）。</p>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              鍵屋キーレスキューサービスは、SLS株式会社（大阪府吹田市）が運営する出張の鍵屋です。公式サイトでは、玄関の鍵開けを8,800円〜（税込）、玄関の鍵交換を11,000円〜（税込）＋部品代、出張費・見積もり0円、電話受付を8:00〜23:00・年中無休と案内しています（{UPDATED}確認）。名前の似た「鍵のレスキュー（鍵の110番救急車）」とは別の事業者です。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["鍵開け 8,800円〜（税込）", "出張費・見積もり 0円", "受付 8:00〜23:00・年中無休", "交換・取付は1年保証"].map((b) => (
                <span key={b} className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">{b}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-3">
              <OfficialCta slug={SLUG} variant="button" label="キーレスキューサービスの公式サイトを見る" />
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-slate-500 mb-8">最終更新日：{UPDATED}　／　鍵トラブルナビ編集部</p>
          <nav aria-label="目次" className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-bold text-slate-800 mb-4">この記事の目次</p>
            <ol className="space-y-2 text-sm md:text-base">
              {toc.map(([id, label], i) => (
                <li key={id}><a href={`#${id}`} className="text-slate-700 hover:text-amber-700 hover:underline"><span className="text-amber-600 font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>{label}</a></li>
              ))}
            </ol>
          </nav>
          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className={h2}>キーレスキューサービスとは</h2>
            <p className="leading-loose mb-4 text-slate-700">
              キーレスキューサービスは、家・建物の鍵開け・鍵交換・鍵修理・鍵取付のほか、車・バイク・金庫の鍵開けや鍵作成、ドアノブ・ドアクローザーの修理・交換を扱う出張の鍵屋です。公式サイトは、大阪本社が全国からの依頼電話を受け、エリア内を巡回しているスタッフが最短15分で駆けつけると説明しています。電子錠・電気錠の修理はできないとしています（{UPDATED}確認）。
            </p>
            <div className="mt-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5" id="company">
              <p className="font-bold text-slate-800 mb-2">運営会社と「鍵のレスキュー」との違い</p>
              <p className="leading-loose text-slate-700 text-sm mb-2">
                運営会社は SLS株式会社（大阪府吹田市豊津町1-18 エクラート江坂ビル8F、代表取締役 明石康弘、平成19年9月設立、資本金20百万円）で、公式サイトの運営会社ページと同社の会社概要で確認できます。同社は「鍵屋の鍵猿」なども運営しています（料金・受付時間の示し方は<Link href="/agents/kagizaru/" className="text-blue-700 underline">鍵猿のページ</Link>）。名前の似た「鍵のレスキュー（鍵の110番救急車）」は別の事業者で、2022年に消費者庁の注意喚起の対象になっています。実際に作業するのが社員か協力店かは、公式サイトに書かれていません（{UPDATED}確認・所在地は2026年12月10日確認）。
              </p>
              <p className="leading-loose text-slate-700 text-sm mb-2">
                また、神奈川県横浜市戸塚区にも「キーレスキューサービス」という名前の鍵屋（keyrescueservice.com・電話 045-813-7752）があり、自社サイトで戸塚区を拠点に横浜市内などへ出張するとしています。本ページで紹介しているのは SLS株式会社のキーレスキューサービス（kagiyakeyrescue.com・0120-201-545）です（{UPDATED}確認）。
              </p>
              <p className="text-sm"><Link href="/agents/kagi-rescue/" className="text-amber-800 underline font-semibold">鍵のレスキュー（鍵の110番救急車）のページ</Link>／<Link href="/agents/nitamei-kagiya/" className="text-amber-800 underline font-semibold">名前が似た鍵屋の見分け方</Link></p>
            </div>
          </section>
          <section id="info" className="scroll-mt-20 mb-14">
            <h2 className={h2}>基本情報（公式で確認できた内容）</h2>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200"><tbody>
                {info.map((r, i) => (
                  <tr key={r.k} className={i < info.length - 1 ? "border-b border-slate-200" : ""}>
                    <th className="bg-slate-50 text-left align-top whitespace-nowrap text-slate-700">{r.k}</th>
                    <td className="text-sm leading-relaxed text-slate-700">{r.v}</td>
                  </tr>
                ))}
              </tbody></table>
            </div>
            <p className="text-sm text-slate-500 mt-3">※ 出典：キーレスキューサービス 公式サイト・SLS株式会社 会社概要（{UPDATED}確認）。</p>
          </section>
          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className={h2}>料金</h2>
            <p className="leading-loose mb-4 text-slate-700">公式サイトの料金はすべて「〜」付きの最低料金で、現場で確定の料金を見積もってから作業します。公式は「本サイトやお電話では最低料金からのご案内」と書いています。</p>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>作業</th><th>公式の表示（税込）</th></tr></thead>
                <tbody>
                  {[["玄関の鍵開け", "8,800円〜"], ["玄関の鍵交換", "11,000円〜＋部品代"], ["家の鍵の修理", "8,800円〜"], ["室内ドアの鍵取り付け", "16,500円〜＋部品代"], ["金庫の鍵開け", "8,800円〜"], ["車の鍵作成", "16,500円〜"], ["夜間早朝（21:00〜7:59）", "別途 5,500円"], ["高速・有料道路上の作業", "別途 3,300円"]].map(([a, b]) => (
                    <tr key={a} className="border-b border-slate-200"><td className="font-medium">{a}</td><td className="font-bold text-amber-700">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">※ 出典：キーレスキューサービス 公式サイトのトップ・料金ページ・よくある質問（{UPDATED}確認）。料金ページは見出しに「税込料金」と書く形式です。公式の新宿区ページには、実際の請求額の中央値（税込）として、鍵交換34,100円・鍵開け19,800円・鍵修理22,000円が載っており、最低料金とは差があります（新宿区ページは2026年12月10日確認）。電話・LINE・メールで「クーポンを見た」と伝えると1,000円引きとする案内もあります。</p>
          </section>
          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼の流れ</h2>
            <ol className="space-y-3 text-slate-700 leading-relaxed">
              <li className="flex gap-3"><span className="font-bold text-amber-600">1.</span>フリーダイヤルに電話し、コールスタッフが内容を聞く</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">2.</span>近くのスタッフが駆けつける（急がない場合は予約の日時に訪問）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">3.</span>作業内容の説明と見積金額の提示を受け、了承したら作業開始</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">4.</span>作業完了後に支払う</li>
            </ol>
            <p className="text-sm text-slate-500 mt-3">※ 出典：キーレスキューサービス「ご利用の流れ」（{UPDATED}確認）。鍵を壊して開ける必要がある場合は、伝えて了承を得てから作業するとしています。</p>
          </section>
          <section id="caution" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼前の注意点</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
              <li>キャンセル料は、トップのよくある質問では「出張前は無料・向かう途中は有料」、よくある質問のページでは「見積もりに納得できなければ無料・鍵開けはキャンセル料がかかる場合あり」と書かれ、金額はどのページにもありません。依頼の電話で確認してください。</li>
              <li>国民生活センターは、出張解錠サービスで広告の「○○円〜」より高い料金を請求される相談が寄せられているとして、作業前に総額を確認するよう呼びかけています。金額や作業内容が説明と違うときは、消費者ホットライン「188」に相談できます。</li>
              <li>夜間早朝の割増の時間帯は、よくある質問は「21:00〜7:59」、料金ページは「夜9時〜朝8時」と書かれています。</li>
            </ul>
            <p className="text-sm text-slate-500 mt-3">※ 出典：キーレスキューサービス 公式サイト・国民生活センター（2024年11月19日公表・2026年12月10日確認）。</p>
          </section>
          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className={h2}>口コミ・評判を調べるときは</h2>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6">
              <p className="text-slate-700 text-sm leading-relaxed">当サイトでは、件数や評点のまとまった第三者の口コミ評価を確認できていないため、口コミの要約は載せていません。名前の似た「鍵のレスキュー」や、横浜市戸塚区の同じ名前の鍵屋の口コミが混ざっていることがあるため、口コミを読むときは公式サイト（kagiyakeyrescue.com）と電話番号（0120-201-545）が同じかを確かめてください。</p>
            </div>
            <h3 className="font-bold text-lg mt-6 mb-3">公式サイトに載っている作業後アンケートの集計</h3>
            <p className="leading-loose mb-3 text-slate-700 text-sm">公式トップには「作業後のお客様アンケートより」として次の集計が載っています。業者自身が集めて掲載しているもので、第三者の口コミサイトの評価ではありません。</p>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>公式の表示</th></tr></thead>
                <tbody>
                  {[["全体", "4.6／5・394件（★5 254件・★4 125件・★3 15件・★2 0件・★1 0件）"], ["作業内容ごと", "鍵開け4.7（78件）・鍵交換4.6（179件）・鍵作成4.8（17件）・鍵取付4.5（26件）・鍵修理4.6（54件）・ドアノブ4.6（21件）・ドアクローザー4.8（19件）"], ["口コミによく出てくる言葉（公式の集計）", "安心123件・助かった92件・すぐ／早い86件・説明49件・丁寧39件"]].map(([a, b]) => (
                    <tr key={a} className="border-b border-slate-200"><td className="font-medium whitespace-nowrap">{a}</td><td className="text-sm text-slate-700">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">※ 出典：キーレスキューサービス 公式トップ「お客様の評価」（{UPDATED}確認）。公式トップには施工事例（群馬県伊勢崎市の戸建ての玄関の非破壊解錠・車の解錠、静岡県三島市の車の鍵の出張作製など。金額の記載なし）も載っています。</p>
            <p className="text-sm text-slate-700 mt-4">ほかの鍵業者とも比べる場合は、同じ SLS株式会社が運営する<Link href="/agents/kagizaru/" className="text-blue-700 underline">鍵屋の鍵猿</Link>や、電話受付が8:00〜20:00・20都府県対応の<Link href="/agents/machikado-kagi/" className="text-blue-700 underline">街角鍵相談所</Link>のページも参考にしてください。</p>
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
              {sources.map((s) => <li key={s.url}>{s.label}：<a href={s.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline break-all">{s.url}</a></li>)}
            </ul>
          </section>
          <VerificationNote officialUrl={OFFICIAL_URL} officialLabel="キーレスキューサービス 公式サイト" checkedNote={`${UPDATED}確認`} />
          <section id="summary" className="scroll-mt-20">
            <h2 className={h2}>まとめ</h2>
            <p className="leading-loose mb-4 text-slate-700">キーレスキューサービスは、SLS株式会社が運営する出張の鍵屋で、玄関の鍵開け8,800円〜（税込）・出張費と見積もり0円・電話受付8:00〜23:00です。夜間早朝は5,500円（税込）が別途かかり、キャンセル料の金額は公式に書かれていません。作業前に総額の見積もりを確認してから依頼してください。</p>
            <div className="rounded-2xl bg-slate-800 text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">キーレスキューサービスの料金・対応エリアを確認する</p>
              <p className="text-slate-300 text-sm mb-4">【PR】最新の料金・受付状況は公式サイトでご確認ください。</p>
              <OfficialCta slug={SLUG} variant="button" label="キーレスキューサービスの公式サイトを見る" />
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
