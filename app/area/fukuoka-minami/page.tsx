import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";
import facts from "@/data/areaFacts/fukuoka-minami.json";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/fukuoka-minami/";
const UPDATED = "2026年12月31日";
const UPDATED_ISO = "2026-12-31";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】福岡市南区の鍵開け・鍵交換業者おすすめ3選｜福岡県警の統計で見る福岡市南区の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "福岡市南区への対応を公式サイトで2026年12月15日に確認できた鍵業者3社の料金・受付時間を比較。福岡県警察の市区町村別認知件数（令和7年中・確定値）から、福岡市南区の空き巣・忍込み・自転車盗の件数を中央区・城南区・博多区・福岡県全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/fukuoka/fukuoka/minami/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  seikatsuPrice: "https://kagi-help.com/price",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  policePdf: "https://www.police.pref.fukuoka.jp/",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "福岡市南区の一覧ページに25件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>福岡市南区（大橋・井尻・高宮など）の鍵屋一覧</Hl>には25件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。交通費や、依頼者の都合によるキャンセル料が別途かかる場合があります。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "別途かかる場合", v: "交通費・依頼者の都合によるキャンセル料" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「福岡市南区の鍵屋一覧」に、25件の店舗を掲載",
    sources: [
      { label: "カギ110番「福岡市南区（大橋・井尻・高宮など）の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "福岡市南区の一覧ページあり" },
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    name: "鍵の生活救急車",
    catch: "夜間の時間外料金を料金表に明記",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブルの受付サービスです。公式の対応エリア一覧では、<Hl>福岡県の対応エリアに福岡市南区</Hl>が掲載されています。標準価格の料金表では、玄関・建物の<Hl>鍵開け・解錠が8,800円〜（ハイセキュリティは29,700円〜）</Hl>、鍵交換（シリンダーのみ）が11,000円＋部品代です。<Hl>20:00〜7:59の作業には時間外料金8,800円</Hl>が加わり、最終価格は作業前に提示される見積書の価格とされています。
      </>
    ),
    rows: [
      { k: "鍵開け（玄関・建物）", v: "8,800円〜", note: "標準価格。ハイセキュリティは29,700円〜" },
      { k: "鍵交換（シリンダーのみ）", v: "11,000円＋部品代" },
      { k: "時間外料金", v: "8,800円（20:00〜7:59）" },
      { k: "有料道路の利用が必要な場所", v: "別途3,300円（税込）" },
    ],
    area: "公式の対応エリア一覧に福岡市南区を掲載",
    sources: [
      { label: "生活救急車「対応エリア」", href: SRC.seikatsuArea },
      { label: "生活救急車「料金案内」", href: SRC.seikatsuPrice },
    ],
    checked: CHECKED,
    compare: { price: "8,800円〜（標準価格）", reception: "20:00〜7:59は時間外料金", area: "対応エリア一覧に掲載" },
  },
  {
    id: "kagi-rescue",
    slug: "kagi-rescue",
    name: "鍵のレスキュー",
    catch: "簡易料金表と出張料を公式に掲載",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されています。福岡市南区を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（福岡市南区を名指しした案内はなし）",
    sources: [
      { label: "鍵のレスキュー よくある質問「出張できないエリアはありますか？」", href: SRC.rescueFaq },
      { label: "簡易料金表", href: SRC.rescuePrice },
      { label: "特定商取引法上の表記", href: SRC.rescueTokusho },
    ],
    checked: CHECKED,
    compare: { price: "6,600円〜（税込）＋出張料", reception: "24時間365日", area: "全国出張（公式FAQ）" },
  },
];

const faqs: CityFaq[] = [
  {"q": "福岡市南区で鍵開けを頼むと、いくらかかりますか？", "a": "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵の生活救急車が8,800円〜（標準価格。20:00〜7:59は時間外料金8,800円が加算）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額で、鍵の種類・時間帯・出張距離で総額が変わるため、作業前の見積もりで総額をご確認ください。", "link": {"href": "/ryokin-index/", "label": "各社の公式料金の一覧はこちら"}},
  {"q": "福岡市南区の空き巣は何件ありましたか？", "a": "福岡県警察の「福岡県 刑法犯 市区町村別 認知件数（令和7年中）［確定値］」では、福岡市南区の空き巣は20件、忍込みは5件、居空きは0件で、住宅をねらう3つの手口の合計は25件でした。"},
  {"q": "福岡市南区は中央区や博多区と比べて空き巣が多いのですか？", "a": "同じ表の令和7年で、住宅をねらう3手口の合計は、博多区が28件、福岡市南区が25件、中央区と城南区がそれぞれ16件でした。南区の刑法犯（1,628件）は中央区（3,235件）や博多区（3,728件）の半分ほどですが、空き巣の件数は中央区（14件）を上回っています。"},
  {"q": "夜中に鍵をなくした場合、料金は変わりますか？", "a": "鍵の生活救急車は、20:00〜7:59の作業に時間外料金8,800円がかかると料金表に明記しています。カギ110番と鍵のレスキューは24時間365日の受付としていますが、時間帯による割増の有無は依頼時に総額で確認してください（2026年12月15日確認）。"},
];

const statRows: [string, string, string, string, string, string][] = [
  ["空き巣", "20件", "14件", "14件", "25件", "572件"],
  ["忍込み", "5件", "1件", "2件", "1件", "125件"],
  ["居空き", "0件", "1件", "0件", "2件", "38件"],
  ["住宅を狙う3手口の合計", "25件", "16件", "16件", "28件", "735件"],
  ["自転車盗", "627件", "762件", "407件", "1,107件", "10,034件"],
  ["刑法犯総数", "1,628件", "3,235件", "1,102件", "3,728件", "38,577件"],
];

export default function AreaFukuokaMinamiPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="福岡市南区"
      pref="福岡県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      publishedIso="2026-12-15"
      agentsChecked="2026年12月15日"
      tags={["福岡市南区", "福岡県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>福岡市南区（大橋・井尻・高宮など）で鍵が開かない、鍵をなくしたといったときに、公式サイトで福岡市南区（または全国）への対応を確かめた鍵業者3社を掲載しています。最低料金だけでなく、出張料と夜間の扱いを含めた総額で比べることが大切です。</>,
        <>本記事では、3社の公式料金と受付時間を2026年12月15日に確認して比較しました。あわせて、福岡県警察の市区町村別認知件数（令和7年中・確定値）から、福岡市南区の空き巣・忍込みの件数を、福岡市の中央区・城南区・博多区、福岡県全体と比べています。</>,
      ]}
      agents={agents}
      themeId="toukei"
      themeTitle="福岡県警の統計で見る福岡市南区の空き巣・忍込み（令和7年中・確定値）"
      theme={
        <>
          <p className="leading-loose mb-4">
            福岡県警察は「福岡県 刑法犯 市区町村別 認知件数」を公表しており、福岡市は区ごとに空き巣・忍込み・居空きや自転車盗などの件数が載っています。令和7年中の確定値から、福岡市南区と中央区・城南区・博多区、福岡県全体の値を並べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分（令和7年中）</th>
                  <th className="border border-border px-3 py-2 text-left">福岡市南区</th>
                  <th className="border border-border px-3 py-2 text-left">中央区</th>
                  <th className="border border-border px-3 py-2 text-left">城南区</th>
                  <th className="border border-border px-3 py-2 text-left">博多区</th>
                  <th className="border border-border px-3 py-2 text-left">福岡県</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map(([k, v1, v2, v3, v4, v5], i) => (
                  <tr key={k} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <th className="border border-border px-3 py-2 whitespace-nowrap bg-[#EAF1F8] text-left font-bold">{k}</th>
                    <td className="border border-border px-3 py-2">{v1}</td>
                    <td className="border border-border px-3 py-2">{v2}</td>
                    <td className="border border-border px-3 py-2">{v3}</td>
                    <td className="border border-border px-3 py-2">{v4}</td>
                    <td className="border border-border px-3 py-2">{v5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-6 leading-relaxed">
            出典：<Ext href={SRC.policePdf}>福岡県警察「福岡県 刑法犯 市区町村別 認知件数（令和7年中）［確定値］」（PDF）</Ext>（{CHECKED}）。「住宅を狙う3手口の合計」は当サイトが空き巣・忍込み・居空きを足して算出しました。
          </p>
          <p className="leading-loose mb-4">
            福岡市南区の令和7年中の刑法犯は1,628件で、住宅をねらう<Hl>空き巣は20件、忍込みは5件</Hl>（居空きは0件）でした。刑法犯の総数が南区の約2倍ある中央区（3,235件）の空き巣14件を上回り、3手口の合計（25件）は博多区（28件）に次ぐ件数です。窃盗では<Hl>自転車盗が627件</Hl>と多く、刑法犯の約4割を占めています。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            住まいでは、外出時と就寝前に玄関・勝手口・窓の施錠を確かめることが基本です。1枚のドアに錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口と対策は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。マンションにお住まいの場合は<Link href="/mansion-bouhan/" className="text-primary underline">マンションの防犯</Link>もご覧ください。
          </p>
        </>
      }
      local={{ facts, checked: "2026年12月31日" }}
      faqs={faqs}
      summary={[
        <>福岡市南区への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・福岡市南区の一覧に25件）、鍵の生活救急車（鍵開け8,800円〜・20:00〜7:59は時間外料金8,800円）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円）の3社でした。</>,
        <>福岡県警察の令和7年中の確定値では、福岡市南区の住宅をねらう侵入盗は25件、自転車盗は627件でした。住まいの施錠に加えて自転車の鍵かけも見直し、鍵の紛失や不調があれば交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/fukuoka/", label: "福岡の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/fukuoka-chuo/", label: "福岡市中央区の鍵開け・鍵交換業者" },
        { href: "/area/fukuoka-hakata/", label: "福岡市博多区の鍵開け・鍵交換業者" },
      ]}
      related={[
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策" },
        { href: "/hojo-jou/", label: "補助錠の選び方" },
        { href: "/kagi-funshitsu/", label: "鍵をなくしたときの対処" },
        { href: "/kagiya-erabikata/", label: "鍵屋・鍵業者の選び方チェックリスト" },
      ]}
    />
  );
}
