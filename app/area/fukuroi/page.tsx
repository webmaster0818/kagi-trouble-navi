import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";
import facts from "@/data/areaFacts/fukuroi.json";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/fukuroi/";
const UPDATED = "2026年12月30日";
const UPDATED_ISO = "2026-12-30";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】袋井市の鍵開け・鍵交換業者おすすめ3選｜静岡県警の統計で見る袋井市の空き巣・自動車盗の件数も解説する鍵屋比較";
const DESC =
  "静岡県袋井市への対応を公式サイトで2026年12月15日に確認できた鍵業者3社の料金・受付時間を比較。静岡県警察「市区町別にみた令和7年の犯罪」から、袋井市の空き巣・忍込み・自動車盗の件数を、前年と隣の磐田市・掛川市、静岡県全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/shizuoka/fukuroi/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  seikatsuPrice: "https://kagi-help.com/price",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  police7: "https://www.pref.shizuoka.jp/police/_res/projects/project_police/_page_/002/001/146/reiwa7.pdf",
  police6: "https://www.pref.shizuoka.jp/police/_res/projects/project_police/_page_/002/001/146/reiwa6.pdf",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "袋井市の一覧ページに19件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>袋井市の鍵屋一覧</Hl>には19件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。交通費や、依頼者の都合によるキャンセル料が別途かかる場合があります。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "別途かかる場合", v: "交通費・依頼者の都合によるキャンセル料" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「袋井市の鍵屋一覧」に、19件の店舗を掲載",
    sources: [
      { label: "カギ110番「袋井市の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "袋井市の一覧ページあり" },
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    name: "鍵の生活救急車",
    catch: "夜間の時間外料金を料金表に明記",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブルの受付サービスです。公式の対応エリア一覧では、<Hl>静岡県の対応エリアに袋井市</Hl>が掲載されています。標準価格の料金表では、玄関・建物の<Hl>鍵開け・解錠が8,800円〜（ハイセキュリティは29,700円〜）</Hl>、鍵交換（シリンダーのみ）が11,000円＋部品代です。<Hl>20:00〜7:59の作業には時間外料金8,800円</Hl>が加わり、最終価格は作業前に提示される見積書の価格とされています。
      </>
    ),
    rows: [
      { k: "鍵開け（玄関・建物）", v: "8,800円〜", note: "標準価格。ハイセキュリティは29,700円〜" },
      { k: "鍵交換（シリンダーのみ）", v: "11,000円＋部品代" },
      { k: "時間外料金", v: "8,800円（20:00〜7:59）" },
      { k: "有料道路の利用が必要な場所", v: "別途3,300円（税込）" },
    ],
    area: "公式の対応エリア一覧に袋井市を掲載",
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
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されています。袋井市を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（袋井市を名指しした案内はなし）",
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
  {
    q: "袋井市で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵の生活救急車が8,800円〜（標準価格。20:00〜7:59は時間外料金8,800円が加算）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額のため、作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "袋井市の空き巣は何件ありましたか？",
    a: "静岡県警察「市区町別にみた令和7年の犯罪」では、袋井市の空き巣は6件、忍込みは1件、居空きは0件で、住宅をねらう3つの手口の合計は7件（令和6年は4件）でした。",
  },
  {
    q: "磐田市・掛川市と比べるとどうですか？",
    a: "同じ資料の令和7年で、空き巣・忍込み・居空きの合計は、磐田市が33件、掛川市が16件でした。人口や住宅の数が異なるため、件数だけで地域の安全性を比べることはできません。",
  },
  {
    q: "袋井市で車の鍵をなくした場合も依頼できますか？",
    a: "カギ110番の公式料金表には、車の鍵開け13,200円〜、鍵作成18,000円〜（いずれも税込）が掲載されています。車種や鍵の種類によって対応と金額が変わるため、依頼時に車種・年式・鍵の種類を伝えて総額をご確認ください（2026年12月15日確認）。",
    link: { href: "/kuruma-kagi-funshitsu-spare-nashi/", label: "車の鍵をなくしてスペアもない場合の対処" },
  },
];

const statRows: [string, string, string, string, string, string][] = [
  ["空き巣", "6件", "3件", "16件", "15件", "281件"],
  ["忍込み", "1件", "1件", "16件", "1件", "160件"],
  ["居空き", "0件", "0件", "1件", "0件", "8件"],
  ["住宅を狙う3手口の合計", "7件", "4件", "33件", "16件", "449件"],
  ["自動車盗", "12件", "0件", "24件", "13件", "221件"],
  ["自転車盗", "69件", "41件", "83件", "70件", "2,938件"],
  ["車上ねらい", "52件", "74件", "15件", "21件", "616件"],
  ["刑法犯総数", "446件", "440件", "659件", "412件", "17,856件"],
];

export default function AreaFukuroiPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="袋井市"
      pref="静岡県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      publishedIso="2026-12-15"
      agentsChecked="2026年12月15日"
      tags={["袋井市", "静岡県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>袋井市で家の鍵をなくした、玄関の鍵が回らなくなったといったときに、公式サイトで袋井市（または全国）への対応を確認できた鍵業者は3社でした。料金表の最低額と、受付時間・出張料・夜間の扱いを比べています。</>,
        <>3社の料金・受付時間は2026年12月15日に公式ページで確認しました。後半では、静岡県警察の「市区町別にみた令和7年の犯罪」から、袋井市の空き巣・忍込みと自動車盗などの件数を、前年と隣の磐田市・掛川市、静岡県全体と比べています。</>,
      ]}
      agents={agents}
      themeId="toukei"
      themeTitle="静岡県警の統計で見る袋井市の空き巣・自動車盗（令和7年）"
      theme={
        <>
          <p className="leading-loose mb-4">
            静岡県警察は、市区町ごとの犯罪の認知件数を手口別にまとめた資料を毎年公開しています。令和7年版（令和8年3月19日発行）と令和6年版（令和7年6月5日発行）から、住宅をねらう侵入窃盗（空き巣・忍込み・居空き）と乗り物盗などの件数を抜き出しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分</th>
                  <th className="border border-border px-3 py-2 text-left">袋井市 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">袋井市 令和6年</th>
                  <th className="border border-border px-3 py-2 text-left">磐田市 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">掛川市 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">静岡県 令和7年</th>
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
            出典：静岡県警察<Ext href={SRC.police7}>「市区町別にみた令和7年の犯罪」</Ext>・<Ext href={SRC.police6}>「市区町別にみた令和6年の犯罪」</Ext>の第1表「罪種別（手口別）認知検挙件数」（{CHECKED}）。表の空欄は0件として扱い、「住宅を狙う3手口の合計」は当サイトが空き巣・忍込み・居空きを足して算出しました。
          </p>
          <p className="leading-loose mb-4">
            袋井市の刑法犯の総数は440件から446件とほぼ横ばいですが、内訳は変わっています。住宅をねらう3つの手口の合計は<Hl>4件から7件</Hl>、前年に0件だった<Hl>自動車盗は12件</Hl>、自転車盗は41件から69件に増えました。一方、車上ねらいは74件から52件に減りましたが、刑法犯の総数が多い磐田市（15件）を上回っています。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            住まいでは、外出時と就寝前に玄関・勝手口・窓の施錠を確かめることが基本です。玄関の錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。車や自転車の鍵をなくした場合は<Link href="/kuruma-kagi-shurui/" className="text-primary underline">車の鍵の種類</Link>と<Link href="/jitensha-kagi/" className="text-primary underline">自転車の鍵をなくしたときの対処</Link>をご覧ください。
          </p>
        </>
      }
      local={{ facts, checked: "2026年12月29日" }}
      faqs={faqs}
      summary={[
        <>袋井市への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・袋井市の一覧に19件）、鍵の生活救急車（鍵開け8,800円〜・20:00〜7:59は時間外料金8,800円）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円）の3社でした。</>,
        <>静岡県警察の令和7年の値では、袋井市の住宅をねらう侵入窃盗は7件（前年4件）、自動車盗は12件（前年0件）でした。外出時と就寝前の施錠を見直し、鍵の紛失や不調があれば早めに交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/hamamatsu/", label: "浜松の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/shizuoka/", label: "静岡の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/toyokawa/", label: "豊川市の鍵開け・鍵交換業者おすすめ4選" },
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
