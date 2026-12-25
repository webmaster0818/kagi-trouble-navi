import Link from "next/link";
import AgentShot from "@/components/AgentShot";
import AgentCompareTable from "@/components/AgentCompareTable";
import VerificationNote from "@/components/VerificationNote";
import type { Metadata } from "next";
import { AffBanner, AffText } from "@/components/AffLink";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/agents/kagi110ban/";
const UPDATED = "2026年12月25日";

export const metadata: Metadata = {
  title: {
    absolute:
      "鍵110番（カギ110番）の評判・口コミと料金｜運営会社・公式施工事例の請求額・名前が似た「鍵の110番」系サイトとの違い｜鍵トラブルナビ",
  },
  description:
    "カギ110番（鍵110番）は東証上場のシェアリングテクノロジー株式会社が運営する24時間365日受付の鍵トラブル手配サービスです。公式料金表の鍵開け11,000円〜（税込）、口コミ、消費者庁が注意喚起した「鍵の110番24時間」「カギの110番」等の別事業者との見分け方を解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "鍵110番（カギ110番）とは？運営会社・鍵開け11,000円〜の料金・口コミと「鍵の110番」系サイトとの違い",
    description:
      "カギ110番の料金・対応スピード・加盟店ネットワーク・利用者の口コミを中立的な立場で調査し、利用前に確認すべきメリットと注意点を解説します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const toc = [
  ["about", "カギ110番とはどんなサービスか"],
  ["service", "対応している鍵トラブルの種類"],
  ["price", "カギ110番の料金体系と相場"],
  ["flow", "依頼の流れと支払い方法"],
  ["reviews", "利用者の口コミ・評判"],
  ["gyosei", "「鍵の110番は悪質？」消費者庁の注意喚起との関係"],
  ["merit", "メリットと注意点"],
  ["recommend", "カギ110番をおすすめする方"],
  ["compare", "他社と比較するときのチェックポイント"],
  ["faq", "よくある質問"],
  ["summary", "まとめ"],
];

const ratings = [
  { site: "カギ110番 公式（自社アンケート）", value: "総合4.6／費用3.9・対応品質4.7・スピード4.6・コールセンター4.6", count: "2,239件（2025年1月1日〜9月20日）", url: "https://www.kagi110ban.jp/kagi110-reviews/", note: "運営会社の自社調査。第三者の検証ではない" },
  { site: "EPARKくらしのレスキュー（掲載ページ）", value: "4.79", count: "お客さまの声80件", url: "https://rescue.epark.jp/detail/941", note: "掲載ページに投稿された利用者の声の平均（2026年11月20日確認）" },
  { site: "みん評", value: "リンク先で確認", count: "51件表示（検索結果）", url: "https://minhyo.jp/kagi110-sharing", note: "2026年10月14日・11月20日ともページ本文を取得できず、平均点は未確認" },
  { site: "セーフリー", value: "3.3", count: "6件", url: "https://safely.co.jp/ky/vendor/sharing-tech/", note: "2026年7月確認" },
];

// 公式「口コミ・評判」ページのアンケート（2,239件）の点数別の割合。2026-12-25 確認
const scoreDist: [string, string, string[]][] = [
  ["総合", "4.6", ["80.4%", "9.2%", "5.2%", "2.1%", "3.0%"]],
  ["費用", "3.9", ["54.7%", "11.7%", "15.4%", "7.5%", "10.7%"]],
  ["対応品質", "4.7", ["82.9%", "8.3%", "4.5%", "1.9%", "2.4%"]],
  ["対応スピード", "4.6", ["79.8%", "8.9%", "6.6%", "2.2%", "2.5%"]],
  ["コールセンター", "4.6", ["72.4%", "15.9%", "7.8%", "2.1%", "1.8%"]],
];

const officialDemerits = ["想像以上に金額が高くなることがある", "現地スタッフによって施工品質がまちまち", "事前の説明が不十分なときがある"];

const faqs = [
  { q: "「鍵110番」「鍵の110番」で検索すると似た名前のサイトが出てきます。カギ110番はどれですか", a: "カギ110番の公式サイトは kagi110ban.jp で、運営は東証上場のシェアリングテクノロジー株式会社（証券コード3989）です（公式サイト・2026年10月23日確認）。消費者庁が2022年2月25日に注意喚起した「鍵の110番24時間」（株式会社鍵の110番・水道110番名義）、「カギの110番」（株式会社110番名義）、「鍵の110番救急車」（株式会社110番救急車名義）は、いずれも別の事業者が開設したサイトです。依頼する前に、サイトに記載された運営会社名を確認してください。" },
  { q: "カギ110番の料金はいくらからですか", a: "公式料金表では鍵開け11,000円(税込)〜です(2026年10月14日確認)。公式トップの「6,600円〜」は鍵修理を含む「ご自宅に関する鍵のトラブル」全体の最低額で、鍵修理6,600円〜・鍵交換(部材費込)14,300円〜です。ただし公式にも「対応エリア・加盟店により記載価格や条件では対応できない場合がある」と明記されており、実際の金額は現地見積もりで確定します。相談・見積もりは無料ですが、交通費やお客様都合のキャンセル料は別途発生する場合がある旨も公式に記載されているため、依頼時にご確認ください。" },
  { q: "見積もりや出張は無料ですか", a: "相談・見積もりは無料です。ただし公式料金表には「交通費、お客様都合でのキャンセル料は別途発生する場合があります」「対応エリア・加盟店・現場状況により、事前に確認したうえで調査・見積りに費用をいただく場合がございます」と注記があります。依頼時に、交通費とキャンセル料の有無を確認してください。" },
  { q: "見積もりを聞いてから断ることはできますか", a: "できます。公式料金表のページには「お見積り後のキャンセルも可能で、お見積り確定後の追加料金は発生しません」「他社と比較検討するための相見積りもお気軽にご相談ください」と記載されています（2026年11月20日確認）。ただし、交通費やお客様都合のキャンセル料が別途発生する場合がある旨も併記されているため、電話の段階で条件をご確認ください。" },
  { q: "支払い方法は何がありますか", a: "公式サイトには「各種クレジットカードご利用OK」とあり、あわせて「一部加盟店・エリアによりカードが使えない場合がございます」と記載されています。支払いは作業完了後に見積もりの金額を支払う流れですが、加盟店によっては作業前の支払いを求める場合があると公式に記載されています（2026年11月20日確認）。カードを使う予定の方は、電話の際に利用できるかをご確認ください。" },
  { q: "どのくらいの時間で来てくれますか", a: "24時間365日の受付で、全国415社の加盟店（2026年10月確認）から近くの業者を手配する仕組みです。公式アンケートの対応スピードは5点満点中4.6点ですが、低い評価には「50キロ以上離れた場所から来て1時間半かかった」という趣旨の声もあり、公式も地域や加盟店の状況によって時間がかかる場合があると説明しています（2026年12月25日確認）。到着時間は、電話の際に目安をご確認ください。" },
  { q: "鍵が開かなかった場合も料金はかかりますか", a: "かかった例があります。公式の口コミ・評判ページには、作業しても開けられず、11,000円を支払ったという利用者の声が載っています（2026年12月25日確認）。作業の前に、開かなかった場合の費用と、出張料・調査費用の有無を確認してください。" },
  { q: "カギ110番は悪質ですか？消費者庁の注意喚起の対象ですか", a: "2022年2月に消費者庁が注意喚起した「カギの110番」は、株式会社110番の名義で開設されたサイトで、シェアリングテクノロジー株式会社が運営する「カギ110番」とは別の事業者です。シェアリングテクノロジーに対する行政処分は、当編集部が消費者庁サイト等で確認した範囲（2026年10月14日）では見当たりませんでした。" },
  { q: "どんな鍵トラブルに対応していますか", a: "玄関などの鍵開け・鍵交換・鍵修理に加え、金庫、車の鍵、バイクの鍵まで幅広く対応しています。対応可否が不明な場合は、問い合わせ時にご確認ください。" },
];

export default function Kagi110banPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "カギ110番の口コミ・評判は？料金・対応スピード・メリットを調査",
    description: "カギ110番の公式料金表・公式集計と第三者サイトの評価・加盟店の仕組み・消費者庁の注意喚起との関係を、出典を明記して整理した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-06-10T00:00:00+09:00",
    dateModified: "2026-12-25T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "カギ110番の口コミ・評判", item: `${SITE}${PATH}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-white text-slate-800">
        {/* パンくず */}
        <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-slate-500">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">鍵トラブルナビ</Link></li>
            <li>/</li>
            <li className="text-slate-700">カギ110番の口コミ・評判</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="relative overflow-hidden border-y border-border bg-white text-foreground mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm font-bold tracking-widest text-primary mb-3">鍵業者の口コミ・評判</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4 text-primary-dark">
              カギ110番の口コミ・評判は？
              <br className="hidden md:block" />
              料金・対応スピード・メリットを調査
            </h1>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              「鍵110番」で探されるカギ110番は、東証上場のシェアリングテクノロジー株式会社が運営し、全国415社以上の加盟店から近くの業者を手配する24時間365日受付のサービスです（公式サイト kagi110ban.jp・2026年10月28日確認）。名前が似た「鍵の110番」「カギの110番」などは別の事業者です。公式の料金表・自社アンケートと、第三者サイトの口コミを編集部が比較・確認しました。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">鍵開け 11,000円〜（税込・公式料金表）</span>
              <span className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">24時間365日</span>
              <span className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">加盟店415社</span>
              <span className="inline-flex items-center rounded border border-border bg-white px-3 py-1.5 text-sm font-bold text-foreground">公式集計 総合4.6（2,239件）</span>
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-4">
              <AffBanner slug="kagi110ban" />
              <AffText slug="kagi110ban" variant="button" label="カギ110番の公式サイトで無料相談" />
              <p className="text-xs text-text-muted">※本ページはプロモーションを含みます</p>
            </div>
            <AgentShot slug="kagi110ban" name="カギ110番" priority className="mt-8 md:max-w-[640px]" sizes="(min-width: 768px) 640px, 100vw" />
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-slate-500 mb-8">最終更新日：{UPDATED}　／　鍵トラブルナビ編集部</p>

          <section aria-label="鍵110番（カギ110番）の要約" className="mb-10 rounded-2xl border-2 border-primary/30 bg-white p-6">
            <p className="font-bold text-primary mb-3">「鍵110番」で探されるカギ110番は、シェアリングテクノロジー株式会社が運営する鍵トラブルの受付・手配サービスです</p>
            <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-700">
              <li><strong>運営会社：</strong>東証上場のシェアリングテクノロジー株式会社（証券コード3989）。公式サイトは kagi110ban.jp です。</li>
              <li><strong>受付：</strong>電話は24時間365日受付です。電話で状況を伝えるとおおよその見積もりが示され、現地に着いた加盟店のスタッフが状況を確認して改めて金額を提示します。支払いは作業後が基本ですが、加盟店によっては作業前の支払いを求める場合があると公式に記載されています。相談・見積もりは無料ですが、対応エリア・加盟店・現場の状況により、事前に了承を得たうえで調査費用がかかる場合があると公式に記載されています。</li>
              <li><strong>料金：</strong>公式料金表では、自宅の鍵開け11,000円〜、鍵修理6,600円〜、鍵交換（部材費込）14,300円〜、車の鍵開け13,200円〜（いずれも税込）です。交通費やお客様都合のキャンセル料は別途発生する場合があります。</li>
              <li><strong>実際の請求額の例：</strong>公式サイトの「最新の施工事例」には、車の鍵開け27,000円・玄関の鍵修理26,400円（税込・2026年12月23日掲載）などが掲載されています。11月28日掲載分には、玄関の鍵開け27,500円・玄関の鍵交換40,700円の例がありました。料金表の金額は最低額のため、総額は作業前の見積もりで確認してください（<a href="#price-cases" className="underline">詳しくはこちら</a>）。</li>
              <li><strong>名前が似た別のサイト：</strong>消費者庁が2022年2月に注意喚起した「鍵の110番24時間」「カギの110番」「鍵の110番救急車」は、いずれも別の事業者の名義で開設されたサイトです（<a href="#gyosei" className="underline">詳しくはこちら</a>）。</li>
            </ul>
            <p className="text-xs text-slate-500 mt-3">出典：<a href="https://www.kagi110ban.jp/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番 公式サイト</a>・<a href="https://www.kagi110ban.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">公式料金表</a>（2026年10月23日確認）、<a href="https://www.caa.go.jp/notice/entry/027673/" target="_blank" rel="noopener nofollow" className="underline">消費者庁 注意喚起（2022年2月25日）</a></p>
          </section>

          {/* 目次 */}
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

          {/* about */}
          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">カギ110番とはどんなサービスか</h2>
            <p className="leading-loose mb-4 text-slate-700">
              カギ110番は、東証グロース上場のシェアリングテクノロジー株式会社（証券コード3989・本社：名古屋市、法人番号2180001061708。「生活110番」と同じ運営会社）が運営する全国対応の鍵トラブル解決サービスです。自社で職人を抱えるのではなく、全国に415社ある加盟店（提携業者。主な加盟店として鍵ラボ・株式会社SUN・株式会社AKWow・ようこそようこそ株式会社を公式が掲載）を通じて、依頼者の近くにいる鍵業者を手配する仕組みです。公式の運営企業ページによると、鍵の相談は年間17万件以上、作業は年間12万件以上（2025年）です。同ページでは、加盟店に日本ロックセキュリティ協同組合の加盟店や美和ロックのサービス代行店などが在籍し、作業員には防犯設備士・錠前師・鍵師の資格保有者が「多数」いると説明しています（運営会社の説明で、どの加盟店が来るかは依頼ごとに異なります）。運営会社のグループ会社であるアズサポート株式会社も、鍵の交換・修理などの作業を行っています。。
            </p>
            <p className="leading-loose text-slate-700">
              受付は24時間365日です。見積もりは無料ですが、公式料金表には「対応エリア・加盟店により記載価格や条件では対応できない場合がございます」「交通費、お客様都合でのキャンセル料は別途発生する場合があります」と注記があります。実際に作業するのは加盟店のため、到着時間・品質・総額は加盟店によって異なることを前提にご利用ください。
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 mt-6">
              <p className="font-bold text-slate-800 mb-2">「鍵110番」「鍵の110番」で探している方へ</p>
              <p className="leading-loose text-slate-700 text-sm">公式の表記は「<strong>カギ110番</strong>」（サイトは kagi110ban.jp、運営はシェアリングテクノロジー株式会社）です。検索では「鍵110番」「鍵の110番」と書かれることもありますが、<strong>名称のよく似た別会社が複数あります</strong>。とくに「鍵の110番救急車（kagi110qq.co.jp／株式会社鍵）」や「一般社団法人 カギの110番・カギの救急車」は運営会社が異なる別のサービスです。口コミを読む際は、どの会社に関する内容かを運営会社名とサイトのドメインでご確認ください。</p>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="table w-full border border-slate-200 text-sm">
                <tbody>
                  <tr className="border-b border-slate-200"><th className="bg-slate-50 w-40">運営会社</th><td>シェアリングテクノロジー株式会社（名古屋市中村区名駅・資本金7億1,641万円〈2026年9月末〉・代表取締役CEO 片山善隆）</td></tr>
                  <tr className="border-b border-slate-200"><th className="bg-slate-50">仕組み</th><td>コールセンターで受付 → 加盟店が現地で見積もり → 作業（作業するのは加盟店）</td></tr>
                  <tr className="border-b border-slate-200"><th className="bg-slate-50">加盟店</th><td>全国415社（2026年10月14日確認）</td></tr>
                  <tr><th className="bg-slate-50">実績（公式）</th><td>鍵の相談 年間17万件以上・作業 年間12万件以上（2025年）</td></tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-500 mt-2">出典：<a href="https://www.sharing-tech.co.jp/kagi/company/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 運営企業ページ</a></p>
            </div>
          </section>

          {/* service */}
          <section id="service" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">対応している鍵トラブルの種類</h2>
            <p className="leading-loose mb-5 text-slate-700">玄関まわりの鍵だけでなく、金庫や乗り物の鍵まで幅広く対応しています。相談先の判断が難しい鍵トラブルも、まとめて相談できる点が利点です。</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["鍵開け", "鍵交換", "鍵修理", "金庫の鍵", "車の鍵", "バイクの鍵"].map((s) => (
                <div key={s} className="rounded-xl border border-slate-200 p-4 text-center font-medium text-slate-700">{s}</div>
              ))}
            </div>
          </section>

          {/* price */}
          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">カギ110番の料金体系と相場</h2>
            <p className="leading-loose mb-5 text-slate-700">公式トップに出ている「6,600円〜」は、鍵修理を含む「ご自宅に関する鍵のトラブル」全体の最低額です。<strong>鍵開けは11,000円〜（税込）</strong>のため、締め出しで依頼する場合はこの金額が目安の下限となります。公式料金表（2026年12月25日確認・すべて税込）は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>対象</th><th>作業</th><th>料金（税込）</th></tr></thead>
                <tbody>
                  {[
                    ["自宅", "鍵開け", "11,000円〜"], ["自宅", "鍵修理", "6,600円〜"], ["自宅", "鍵交換（部材費込）", "14,300円〜"], ["自宅", "鍵作成・取り付け", "別途見積もり"],
                    ["車", "鍵開け", "13,200円〜"], ["車", "鍵作成", "18,000円〜"], ["バイク・原付", "鍵開け", "13,200円〜"], ["バイク・原付", "鍵作成", "16,500円〜"],
                    ["金庫", "鍵開け", "14,300円〜"], ["金庫", "鍵修理", "11,000円〜"], ["スーツケース", "鍵開け／鍵作成", "8,800円〜"],
                    ["ロッカー", "鍵開け／鍵交換", "8,800円〜"], ["ロッカー", "鍵作成", "9,800円〜"],
                    ["ドアノブ", "鍵開け", "10,780円〜"], ["ドアノブ", "鍵作成", "8,800円〜"], ["ドアノブ", "鍵交換（部材費込）", "11,000円〜"],
                  ].map(([a, b, c], i) => (
                    <tr key={i} className="border-b border-slate-200"><td>{a}</td><td className="font-medium">{b}</td><td className="font-bold text-amber-700">{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="text-sm text-slate-600 mt-3 space-y-1 list-disc pl-5">
              <li>公式の注記：「対応エリア・加盟店により記載価格や条件では対応できない場合がございます」</li>
              <li>公式の注記：「お見積りご提示後、追加のご要望等があった場合は、事前にお客様にご確認いただいたうえで追加料金をいただく場合がございます」</li>
              <li>公式の注記：「交通費、お客様都合でのキャンセル料は別途発生する場合があります」「一部加盟店・エリアによりカードが使えない場合がございます」</li>
            </ul>
            <p className="text-xs text-slate-500 mt-2">出典：<a href="https://www.kagi110ban.jp/price/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 料金のご案内</a></p>

            <h3 id="price-cases" className="scroll-mt-20 font-bold text-lg mt-8 mb-3">公式の施工事例に載っている実際の金額</h3>
            <p className="leading-loose mb-4 text-slate-700">料金表の「〜」は最低額です。公式トップの「最新の施工事例」には、実際に作業した加盟店・作業内容・金額が掲載されており、料金表の下限の2〜4倍程度になっている例があります（2026年12月25日確認）。表の下3件は、12月5日の確認時点で掲載されていた例です。2026年11月20日の確認時点では、玄関の鍵開け44,000円・車の鍵開け30,800円・金庫の鍵開け28,600円の例が掲載されていました。</p>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>掲載日</th><th>作業・場所</th><th>状況（公式の記載）</th><th>金額（税込）</th><th>料金表の下限</th></tr></thead>
                <tbody>
                  {[
                    ["2026年12月24日", "物置の鍵開け（福岡市博多区）", "鍵を忘れた。コンテナの南京錠を30分程度で開錠", "16,500円", "—"],
                    ["2026年12月23日", "車の鍵開け（北九州市門司区・トヨタ FJクルーザー）", "車内に鍵を閉じ込めた", "27,000円", "13,200円〜"],
                    ["2026年12月23日", "玄関の鍵修理（名古屋市緑区・一軒家）", "鍵が固くなって抜けない。戸車の調整で修理（2時間程度）", "26,400円", "6,600円〜"],
                    ["2026年11月28日", "玄関の鍵開け（東京都三鷹市・一軒家）", "深夜0時ごろ・締め出し。ドアガードの開錠", "27,500円", "11,000円〜"],
                    ["2026年11月28日", "車の鍵開け（長崎県大村市・ホンダ フィット）", "深夜3時ごろ・鍵を紛失", "42,900円", "13,200円〜"],
                    ["2026年11月28日", "玄関の鍵交換（大阪府枚方市・集合住宅）", "朝7時ごろ・鍵を紛失。MIWAのディスクシリンダー錠を交換", "40,700円", "14,300円〜"],
                  ].map(([d, w, c, a, m]) => (
                    <tr key={d + w} className="border-b border-slate-200"><td className="whitespace-nowrap">{d}</td><td>{w}</td><td className="text-xs text-slate-600">{c}</td><td className="font-bold text-amber-700 whitespace-nowrap">{a}</td><td className="whitespace-nowrap">{m}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">施工会社は、12月の3件が運営会社のグループ会社であるアズサポート株式会社、11月の3件が加盟店の株式会社AKWowです。電話で概算を伝えてから現場に向かったと書かれている例が多く、依頼の電話でも概算を聞けます。公式の口コミ・評判ページでも、施工事例をもとにした鍵開けの費用相場を「約3万円」、破壊開錠で鍵交換が必要になる場合は「3万円より大幅に高額になるおそれ」と説明しています。</p>
            <p className="text-xs text-slate-500 mt-2">出典：<a href="https://www.kagi110ban.jp/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 公式トップ「最新の施工事例」</a>・<a href="https://www.kagi110ban.jp/kagi110-reviews/" target="_blank" rel="noopener nofollow" className="underline">公式「口コミ・評判」ページ</a>（2026年12月25日確認）。施工事例は随時入れ替わります。ほかの鍵業者の公式料金は<Link href="/ryokin-index/" className="underline">鍵業者の公式料金一覧</Link>で比較できます。</p>
            <p className="text-sm text-slate-700 mt-4">最新の料金・受付状況は公式サイトでご確認ください：<AffText slug="kagi110ban" label="カギ110番の公式サイト" /></p>
          </section>

          {/* flow */}
          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">依頼の流れと支払い方法</h2>
            <p className="leading-loose mb-5 text-slate-700">公式サイトに掲載されている「ご利用の流れ」は次の4段階です（2026年11月20日確認）。作業するのは手配された加盟店のため、金額と支払い条件は加盟店が現地で示す見積もりで確定します。</p>
            <ol className="space-y-3 text-slate-700 mb-6">
              <li className="flex gap-3"><span className="font-bold text-amber-600">1.</span><span><strong>無料相談（24時間365日受付）</strong>：電話で状況を伝えると、おおよその見積もりが示されます。</span></li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">2.</span><span><strong>加盟店による現地見積もり</strong>：スタッフが現場を確認して、改めて金額を提示します。対応エリア・加盟店・現場の状況により、事前に了承を得たうえで調査費用がかかる場合があります。</span></li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">3.</span><span><strong>作業日の確定・作業</strong>：作業日は依頼者の都合に合わせて決めます。</span></li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">4.</span><span><strong>完了・支払い</strong>：見積もりの金額を支払います。加盟店によっては作業前の支払いを求める場合があります。</span></li>
            </ol>
            <div className="overflow-x-auto mb-4">
              <table className="table w-full border border-slate-200 text-sm">
                <tbody>
                  <tr className="border-b border-slate-200"><th className="bg-slate-50 w-40">見積もり後の取りやめ</th><td>可能。「お見積り確定後の追加料金は発生しません」と公式に記載。他社と比べるための相見積もりも受け付けています</td></tr>
                  <tr className="border-b border-slate-200"><th className="bg-slate-50">別途かかる場合がある費用</th><td>交通費、出張料（加盟店による）、お客様都合のキャンセル料、見積もり後に追加の要望を出した場合の追加料金（事前に確認あり）</td></tr>
                  <tr><th className="bg-slate-50">支払い方法</th><td>各種クレジットカード可。ただし一部の加盟店・エリアではカードが使えない場合があります</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mb-5">出典：<a href="https://www.kagi110ban.jp/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 公式トップ「ご利用の流れ」</a>・<a href="https://www.kagi110ban.jp/price/" target="_blank" rel="noopener nofollow" className="underline">料金のご案内</a>・<a href="https://www.kagi110ban.jp/kagi110-reviews/" target="_blank" rel="noopener nofollow" className="underline">「口コミ・評判」ページの利用の流れ</a>（2026年12月25日確認）</p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-bold text-slate-800 mb-2">電話の段階で確認しておくこと</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>鍵の種類（ディンプルキーか、電子錠か）と、鍵開けで済むか交換が必要か</li>
                <li>概算の総額と、交通費・夜間の作業・キャンセル料がかかるか</li>
                <li>クレジットカードが使えるか、作業前の支払いが必要か</li>
              </ul>
              <p className="text-sm text-slate-700 mt-3">状況別の手順は、<Link href="/shimedashi/" className="text-amber-700 underline">締め出されたとき</Link>・<Link href="/car-inlock/" className="text-amber-700 underline">車のインロック</Link>・<Link href="/kinko-kaijo/" className="text-amber-700 underline">金庫が開かないとき</Link>のページで解説しています。</p>
            </div>
          </section>

          {/* reviews */}
          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">カギ110番の口コミ・評判（出典明記）</h2>
            <p className="leading-loose mb-5 text-slate-700">カギ110番の評判は、<strong>公式の自社アンケートでは高く、第三者の口コミサイトではやや低い</strong>傾向にあります。公式集計でも「費用」のみが3.9と低く、ほかの項目（4.6〜4.7）との差が見られます。評価が分かれる主な理由は、<strong>料金</strong>と<strong>加盟店ごとの差</strong>です。</p>
            <div className="overflow-x-auto mb-6">
              <table className="table w-full border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>出典</th><th>評価</th><th>件数</th><th>注意</th></tr></thead>
                <tbody>
                  {ratings.map((r) => (
                    <tr key={r.site} className="border-b border-slate-200">
                      <td><a href={r.url} target="_blank" rel="noopener nofollow" className="text-blue-700 underline">{r.site}</a></td>
                      <td className="font-bold">{r.value}</td><td>{r.count}</td><td className="text-xs text-slate-600">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 id="reviews-score" className="scroll-mt-20 font-bold text-lg mb-3">点数の内訳：費用に「1点」を付けた方は10.7%</h3>
            <p className="leading-loose mb-4 text-slate-700">公式アンケート（2,239件）は、点数ごとの割合も公表されています。総合では5点が80.4%を占める一方、費用は5点が54.7%にとどまり、1点が10.7%あります。対応の速さや丁寧さより、<strong>請求額への納得感で評価が分かれている</strong>ことが読み取れます。</p>
            <div className="overflow-x-auto mb-4">
              <table className="table w-full border border-slate-200 text-sm">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>平均</th><th>5点</th><th>4点</th><th>3点</th><th>2点</th><th>1点</th></tr></thead>
                <tbody>
                  {scoreDist.map(([k, avg, ds]) => (
                    <tr key={k} className="border-b border-slate-200"><td className="font-medium whitespace-nowrap">{k}</td><td className="font-bold">{avg}</td>{ds.map((d, i) => (<td key={i}>{d}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-loose mb-4 text-slate-700">同じページの口コミには請求額が付いているものがあります。建物の鍵開けでは、費用に満足した方の例が20,900円と42,000円、不満だった方の例が65,000円と84,700円です。不満の理由は、請求の内訳が分かりにくいこと、想定より高かったことでした。電話で概算を聞くときは、<strong>壊さずに開けた場合と、壊して鍵交換まで行う場合の両方の総額</strong>を確認しておくと、請求時の差を減らせます。</p>
            <p className="text-xs text-slate-500 mb-6">出典：<a href="https://www.kagi110ban.jp/kagi110-reviews/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 公式「口コミ・評判」ページ</a>（調査期間 2025年1月1日〜9月20日・2026年12月25日確認）。運営会社の自社調査です。</p>
            <h3 className="font-bold text-lg mb-3">公式が挙げているデメリット</h3>
            <ul className="space-y-2 mb-6 text-slate-700">
              {officialDemerits.map((d) => (<li key={d} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">「{d}」</li>))}
            </ul>
            <p className="text-xs text-slate-500 mb-6">出典：<a href="https://www.kagi110ban.jp/kagi110-reviews/" target="_blank" rel="noopener nofollow" className="underline">カギ110番 公式「口コミ・評判」ページ</a>（2026年10月14日確認）</p>
            <h3 className="font-bold text-lg mb-3">第三者の口コミに多い声（傾向の要約）</h3>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6">
              <p className="text-slate-700 text-sm leading-relaxed"><strong>好意的な傾向</strong>は「到着・作業が早い」「コールセンター・現場の対応が丁寧」、<strong>否定的な傾向</strong>は「電話で聞いた目安より請求が高くなった」「加盟店によって対応・品質に差がある」です。カギ110番は加盟店紹介型のため、低評価の多くは実際に作業した個別の加盟店に関するものです。</p>
              <p className="text-slate-500 text-xs leading-relaxed mt-3">※ みん評・セーフリーの公開口コミを編集部が要約したもので、個別の口コミの引用ではありません。<strong>名前が似た別会社「鍵の110番救急車（kagi110qq.co.jp）」や「カギの110番」の口コミと混同しないよう</strong>、運営会社名で確認してください。</p>
            </div>
          </section>

          {/* gyosei */}
          <section id="gyosei" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">「鍵の110番は悪質？」消費者庁の注意喚起との関係</h2>
            <p className="leading-loose mb-4 text-slate-700">「カギ110番 評判」で検索すると、「悪質」という語が併せて表示されることがあります。これは、名前のよく似た別の業者に関する公的な注意喚起があるためです。</p>
            <div className="rounded-2xl border border-slate-200 p-5 mb-4">
              <p className="font-bold text-slate-800 mb-2">消費者庁（2022年2月）</p>
              <p className="text-sm leading-relaxed text-slate-700">消費者庁は2022年2月24日、特定商取引法に基づき Rセキュリティ株式会社・株式会社鍵 に業務停止命令等を行い、翌25日に「鍵のレンジャー」「鍵のレスキュー」「鍵の出張24時間センター」「鍵の110番24時間」「鍵のラッキーセブン」「カギの24時間救急車」「<strong>カギの110番</strong>」「鍵の110番救急車」と称するサイトでの取引について注意喚起しました。このうち「カギの110番」は<strong>株式会社110番の名義</strong>で開設されたサイトで、シェアリングテクノロジー株式会社の「カギ110番」とは別の事業者です。シェアリングテクノロジーに対する行政処分は、当編集部が確認した範囲（消費者庁サイト・2026年10月14日）では見当たりませんでした。</p>
              <p className="text-xs text-slate-500 mt-2">出典：<a href="https://www.caa.go.jp/notice/entry/027673/" target="_blank" rel="noopener nofollow" className="underline">消費者庁 注意喚起（2022年2月25日）</a></p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <p className="font-bold text-slate-800 mb-2">国民生活センター（2024年11月）「広告より高額！？出張解錠サービスの料金トラブルに注意」</p>
              <p className="text-sm leading-relaxed text-slate-700">「解錠で2,000円〜」という広告を見て依頼したところ、作業後に約10万円を請求された、などの相談事例が公表されています。アドバイスは「『○○円〜』などのインターネット上の広告をうのみにしない」「納得できなければその場で支払わない」「困ったら消費者ホットライン188に相談する」などです。カギ110番に限らず、<strong>電話の段階で総額の目安と追加料金の条件を確認し、作業前に見積もりを書面で受け取る</strong>ことが基本です。</p>
              <p className="text-xs text-slate-500 mt-2">出典：<a href="https://www.kokusen.go.jp/news/data/n-20241119_1.html" target="_blank" rel="noopener nofollow" className="underline">国民生活センター（2024年11月19日）</a></p>
            </div>
          </section>

          {/* merit */}
          <section id="merit" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">メリットと注意点</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6">
                <h3 className="font-bold text-emerald-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>全国415社の加盟店から近くの業者を手配できる</li>
                  <li>24時間365日受付で緊急時も相談しやすい</li>
                  <li>公式料金表で鍵の種類ごとの下限額を公開している</li>
                  <li>相談・見積もりは無料</li>
                  <li>鍵開けから金庫・車の鍵まで幅広く対応</li>
                </ul>
              </div>
              <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-6">
                <h3 className="font-bold text-rose-800 mb-3">注意点</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>加盟店によって技術・対応に差が出ることがある</li>
                  <li>繁忙期は到着まで時間がかかる場合がある</li>
                  <li>交通費・お客様都合のキャンセル料が別途かかる場合がある（公式注記）</li>
                  <li>公式集計でも費用の満足度は3.9とやや低い</li>
                  <li>作業前に内容と金額を十分に確認する必要がある</li>
                </ul>
              </div>
            </div>
          </section>

          {/* recommend */}
          <section id="recommend" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">カギ110番をおすすめする方</h2>
            <ul className="space-y-3 text-slate-700">
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>深夜や早朝など、緊急で鍵トラブルを解決したい方</li>
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>地方を含め全国での対応を希望する方</li>
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>作業前に料金を確認してから依頼したい方</li>
              <li className="flex gap-3"><span className="text-amber-600 font-bold">●</span>鍵開けだけでなく金庫や車の鍵もまとめて相談したい方</li>
            </ul>
          </section>

          {/* compare */}
          <section id="compare" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">他社と比較するときのチェックポイント</h2>
            <p className="leading-loose mb-4 text-slate-700">鍵業者は、料金の安さだけでなく、対応スピードや見積もりの明確さを含めて比較することが重要です。カギ110番を他社と比較する際は、次の点をご確認ください。</p>
            <ol className="space-y-3 text-slate-700">
              <li className="flex gap-3"><span className="font-bold text-amber-600">1.</span>見積もりに出張料・部材費まで含まれているか（総額で比較）</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">2.</span>到着までの目安時間と対応エリア</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">3.</span>依頼したい鍵の種類に対応しているか</li>
              <li className="flex gap-3"><span className="font-bold text-amber-600">4.</span>作業後の保証やアフター対応の有無</li>
            </ol>
            <p className="leading-loose mt-4 text-slate-700">料金や対応は地域・状況で変わるため、カギ110番を含めて<Link href="/" className="text-amber-700 underline">複数の鍵業者を比較</Link>し、見積もりを取ったうえで選ぶことをおすすめします。生活救急車との違いは<Link href="/agents/kagi110ban-vs-seikatsu9/" className="text-amber-700 underline">カギ110番と生活救急車の比較</Link>、名前が似た鍵屋の運営会社は<Link href="/agents/nitamei-kagiya/" className="text-amber-700 underline">名前が似た鍵屋の一覧</Link>で確認できます。</p>
          </section>

          {/* faq */}
          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div key={i} className="collapse collapse-arrow border border-slate-200 rounded-xl bg-white">
                  <input type="checkbox" defaultChecked={i === 0} />
                  <div className="collapse-title font-bold">{f.q}</div>
                  <div className="collapse-content"><p className="text-sm leading-relaxed text-slate-700">{f.a}</p></div>
                </div>
              ))}
            </div>
          </section>

                    <AgentCompareTable current="kagi110ban" />
          <VerificationNote officialUrl="https://kagi110ban.jp/" officialLabel="カギ110番 公式サイト" checkedNote="公式サイトは2026年12月25日確認" />

          {/* summary */}
          <section id="summary" className="scroll-mt-20">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-5">まとめ</h2>
            <p className="leading-loose mb-4 text-slate-700">カギ110番は、シェアリングテクノロジー株式会社が運営し、全国415社の加盟店から近くの業者を手配する24時間365日受付のサービスです。公式料金表では鍵開け11,000円〜（税込）で、公式集計の総合評価は4.6（2,239件）です。</p>
            <p className="leading-loose mb-6 text-slate-700">一方で、第三者の口コミサイトでは評価がやや低く、主な理由は料金と加盟店ごとの差です。依頼前に作業内容と総額を確認し、複数社の見積もりを比較することをおすすめします。</p>
            <div className="rounded-2xl bg-slate-800 text-white p-6 text-center">
              <p className="font-bold text-lg mb-2">鍵のトラブルでお困りの方へ</p>
              <p className="text-slate-300 text-sm mb-4">地域・状況に合った鍵業者を比較し、無料見積もりをご活用ください。</p>
              <div className="flex flex-col items-center gap-3">
                <AffBanner slug="kagi110ban" />
                <AffText slug="kagi110ban" variant="button" label="カギ110番の公式サイトで無料相談" />
                <Link href="/" className="text-slate-300 text-sm underline">他の鍵業者とも比較する</Link>
                <p className="text-xs text-slate-400">※本ページはプロモーションを含みます</p>
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
