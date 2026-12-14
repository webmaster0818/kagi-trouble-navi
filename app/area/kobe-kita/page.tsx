import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/kobe-kita/";
const UPDATED = "2026年12月15日";
const UPDATED_ISO = "2026-12-15";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】神戸市北区の鍵開け・鍵交換業者おすすめ3選｜兵庫県警の統計で見る神戸市北区の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "神戸市北区への対応を公式サイトで2026年12月15日に確認できた鍵業者3社の料金・受付時間を比較。兵庫県警察の市区町別刑法犯認知状況（令和7年中）から、神戸市北区の空き巣・忍込みの件数を西区・神戸市全体・三田市・兵庫県と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/hyogo/kobe/kita/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  seikatsuPrice: "https://kagi-help.com/price",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  police: "https://www.police.pref.hyogo.lg.jp/seikatu/gaitou/statis/index.htm",
  policePdf: "https://www.police.pref.hyogo.lg.jp/seikatu/gaitou/statis/data/R07.pdf",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "神戸市北区の一覧ページに29件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>神戸市北区（谷上・鈴蘭台・岡場など）の鍵屋一覧</Hl>には29件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。交通費や、依頼者の都合によるキャンセル料が別途かかる場合があります。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "別途かかる場合", v: "交通費・依頼者の都合によるキャンセル料" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「神戸市北区の鍵屋一覧」に、29件の店舗を掲載",
    sources: [
      { label: "カギ110番「神戸市北区（谷上・鈴蘭台・岡場など）の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "神戸市北区の一覧ページあり" },
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    name: "鍵の生活救急車",
    catch: "夜間の時間外料金を料金表に明記",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブルの受付サービスです。公式の対応エリア一覧では、<Hl>兵庫県の対応エリアに神戸市北区</Hl>が掲載されています。標準価格の料金表では、玄関・建物の<Hl>鍵開け・解錠が8,800円〜（ハイセキュリティは29,700円〜）</Hl>、鍵交換（シリンダーのみ）が11,000円＋部品代です。<Hl>20:00〜7:59の作業には時間外料金8,800円</Hl>が加わり、最終価格は作業前に提示される見積書の価格とされています。
      </>
    ),
    rows: [
      { k: "鍵開け（玄関・建物）", v: "8,800円〜", note: "標準価格。ハイセキュリティは29,700円〜" },
      { k: "鍵交換（シリンダーのみ）", v: "11,000円＋部品代" },
      { k: "時間外料金", v: "8,800円（20:00〜7:59）" },
      { k: "有料道路の利用が必要な場所", v: "別途3,300円（税込）" },
    ],
    area: "公式の対応エリア一覧に神戸市北区を掲載",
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
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されています。神戸市北区を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（神戸市北区を名指しした案内はなし）",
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
  {"q": "神戸市北区で鍵開けを頼むと、いくらかかりますか？", "a": "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵の生活救急車が8,800円〜（標準価格。20:00〜7:59は時間外料金8,800円が加算）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額で、鍵の種類・時間帯・出張距離で総額が変わるため、作業前の見積もりで総額をご確認ください。", "link": {"href": "/ryokin-index/", "label": "各社の公式料金の一覧はこちら"}},
  {"q": "神戸市北区の空き巣は何件ありましたか？", "a": "兵庫県警察の「市区町別主な刑法犯認知状況（令和7年中）」では、神戸市北区の空き巣は8件、忍込みは3件で、合計11件でした。同じ年の神戸市全体では空き巣69件・忍込み14件です。"},
  {"q": "神戸市北区で多い犯罪は何ですか？", "a": "同じ表の令和7年で、神戸市北区の刑法犯1,238件のうち、特殊詐欺が123件（約9.9%）、器物損壊等が136件、自転車盗が115件でした。特殊詐欺が刑法犯に占める割合は、神戸市全体（13,274件中760件・約5.7%）より高くなっています。"},
  {"q": "夜中に鍵をなくした場合、料金は変わりますか？", "a": "鍵の生活救急車は、20:00〜7:59の作業に時間外料金8,800円がかかると料金表に明記しています。カギ110番と鍵のレスキューは24時間365日の受付としていますが、時間帯による割増の有無は依頼時に総額で確認してください（2026年12月15日確認）。"},
];

const statRows: [string, string, string, string, string, string][] = [
  ["空き巣", "8件", "14件", "69件", "2件", "318件"],
  ["忍込み", "3件", "3件", "14件", "4件", "108件"],
  ["空き巣・忍込みの合計", "11件", "17件", "83件", "6件", "426件"],
  ["事務所荒し・出店荒し", "5件", "3件", "43件", "4件", "289件"],
  ["特殊詐欺", "123件", "85件", "760件", "52件", "1,969件"],
  ["刑法犯総数", "1,238件", "1,518件", "13,274件", "533件", "39,899件"],
  ["人口1,000人あたりの刑法犯", "6.2件", "6.7件", "8.9件", "5.1件", "7.5件"],
];

export default function AreaKobeKitaPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="神戸市北区"
      pref="兵庫県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      tags={["神戸市北区", "兵庫県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>神戸市北区（谷上・鈴蘭台・岡場など）で鍵が開かない、鍵をなくしたといったときに、公式サイトで神戸市北区（または全国）への対応を確かめた鍵業者3社を掲載しています。最低料金だけでなく、出張料と夜間の扱いを含めた総額で比べることが大切です。</>,
        <>本記事では、3社の公式料金と受付時間を2026年12月15日に確認して比較しました。あわせて、兵庫県警察の「市区町別主な刑法犯認知状況（令和7年中）」から、神戸市北区の空き巣・忍込みの件数を、隣の西区・三田市、神戸市全体、兵庫県と比べています。</>,
      ]}
      agents={agents}
      themeId="toukei"
      themeTitle="兵庫県警の統計で見る神戸市北区の空き巣・忍込み（令和7年中）"
      theme={
        <>
          <p className="leading-loose mb-4">
            兵庫県警察は「地域の犯罪情勢（市区町別刑法犯認知状況）」で、市区町ごとの主な刑法犯の認知件数を公表しています。令和7年中の表から、神戸市北区と隣の西区・三田市、神戸市全体、兵庫県の値を並べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分（令和7年中）</th>
                  <th className="border border-border px-3 py-2 text-left">神戸市北区</th>
                  <th className="border border-border px-3 py-2 text-left">神戸市西区</th>
                  <th className="border border-border px-3 py-2 text-left">神戸市</th>
                  <th className="border border-border px-3 py-2 text-left">三田市</th>
                  <th className="border border-border px-3 py-2 text-left">兵庫県</th>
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
            出典：<Ext href={SRC.police}>兵庫県警察「地域の犯罪情勢（市区町別刑法犯認知状況）」</Ext>の「市区町別主な刑法犯認知状況 令和７年中（生活安全企画課調べ）」（<Ext href={SRC.policePdf}>PDF</Ext>、{CHECKED}）。表の空欄は0件として扱い、「空き巣・忍込みの合計」と「事務所荒し・出店荒し」は当サイトが表の値を足して算出しました。この表には居空きの欄はありません。人口1,000人あたりの値は表に記載された値で、人口は兵庫県推計人口（令和8年1月1日現在）とされています。
          </p>
          <p className="leading-loose mb-4">
            神戸市北区の令和7年中の刑法犯は1,238件で、人口1,000人あたり<Hl>6.2件</Hl>と、神戸市全体（8.9件）や兵庫県（7.5件）より少ない値でした。住宅をねらう<Hl>空き巣は8件、忍込みは3件</Hl>で、隣の西区（空き巣14件・忍込み3件）より少なくなっています。一方、<Hl>特殊詐欺は123件</Hl>で刑法犯の約1割を占め、神戸市全体の割合（約5.7%）を上回りました。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            住まいでは、外出時と就寝前に玄関・勝手口・窓の施錠を確かめることが基本です。1枚のドアに錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口と対策は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。マンションにお住まいの場合は<Link href="/mansion-bouhan/" className="text-primary underline">マンションの防犯</Link>もご覧ください。
          </p>
        </>
      }
      faqs={faqs}
      summary={[
        <>神戸市北区への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・神戸市北区の一覧に29件）、鍵の生活救急車（鍵開け8,800円〜・20:00〜7:59は時間外料金8,800円）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円）の3社でした。</>,
        <>兵庫県警察の令和7年中の統計では、神戸市北区の空き巣は8件・忍込みは3件で、人口1,000人あたりの刑法犯は6.2件でした。件数が少ない地域でも、外出時と就寝前の施錠を習慣にし、鍵の紛失や不調があれば交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/kobe/", label: "神戸の鍵交換・鍵開け業者おすすめ5選" },
        { href: "/area/sanda/", label: "三田市の鍵開け・鍵交換業者" },
        { href: "/area/nishinomiya/", label: "西宮市の鍵開け・鍵交換業者" },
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
