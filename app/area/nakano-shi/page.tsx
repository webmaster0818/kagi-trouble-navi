import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/nakano-shi/";
const UPDATED = "2026年12月14日";
const UPDATED_ISO = "2026-12-14";
const CHECKED = "2026年12月14日確認";

const H1 = "【2026年最新】中野市（長野県）の鍵開け・鍵交換業者おすすめ3選｜長野県警の統計で見る中野市の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "長野県中野市への対応を公式サイトで2026年12月14日に確認できた鍵業者3社の料金・受付時間を比較。長野県警察の市町村別刑法犯認知件数一覧表（令和7年確定値）から、中野市の空き巣・忍込み・自転車盗などの件数を、山ノ内町・須坂市・長野県全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/nagano/nakano/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  kqNakano: "https://www.kagi1109948.com/shop/99nagano-nakanoshi/",
  police: "https://www.pref.nagano.lg.jp/police/toukei/documents/r7toukei-chichouson.pdf",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "中野市の一覧ページに13件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>中野市の鍵屋一覧</Hl>には13件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。掲載店舗ごとに営業時間や対応エリアが異なるため、一覧ページで店舗ごとの表示をご確認ください。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "鍵修理（自宅）", v: "6,600円〜（税込）" },
      { k: "受付", v: "24時間365日受付（中野市ページの表示）" },
    ],
    area: "公式の「中野市の鍵屋一覧」に、13件の店舗を掲載",
    sources: [
      { label: "カギ110番「中野市の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "中野市の一覧ページあり" },
  },
  {
    id: "kagi-rescue",
    slug: "kagi-rescue",
    name: "鍵のレスキュー",
    catch: "簡易料金表と出張料を公式に掲載",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されており、出張料は出張先の地域により異なります。中野市を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記。地域により異なる" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（中野市を名指しした案内はなし）",
    sources: [
      { label: "鍵のレスキュー よくある質問「出張できないエリアはありますか？」", href: SRC.rescueFaq },
      { label: "簡易料金表", href: SRC.rescuePrice },
      { label: "特定商取引法上の表記", href: SRC.rescueTokusho },
    ],
    checked: CHECKED,
    compare: { price: "6,600円〜（税込）＋出張料", reception: "24時間365日", area: "全国出張（公式FAQ）" },
  },
  {
    id: "kagi-kyukyusha",
    slug: "kagi-kyukyusha",
    name: "カギの救急車 中野市受付センター",
    catch: "中野市専用の受付・長野稲里店が運営",
    intro: (
      <>
        カギの救急車は、全国の鍵屋が加盟する「カギの110番・カギの救急車」のネットワークです。公式の店舗案内には<Hl>「カギの救急車 中野市受付センター」</Hl>があり、中野市内全域（中野・吉田・江部・一本木・岩船・豊津などの地名を掲載）と、近隣の山ノ内町・飯綱町・信濃町に対応するとしています。受付センターは出張専門で店舗はなく、運営責任店は<Hl>長野市稲里の「カギの救急車 長野稲里店」</Hl>です。合鍵の作製は長野稲里店で受け付けています。料金はページに一律の掲載がなく、電話で見積もりと到着時間を案内するとしています。
      </>
    ),
    rows: [
      { k: "料金", v: "ページに一律の掲載なし", note: "状況・場所・時間で変動するため電話で見積もり（公式）" },
      { k: "電話受付", v: "7:00〜22:00", note: "季節休業：年末年始・盆・GW" },
      { k: "到着の目安", v: "おおむね30分〜60分（公式のよくある質問）", note: "エリア・工事の混雑状況で変わる" },
      { k: "支払い", v: "現金・クレジットカード" },
    ],
    area: "中野市内全域と近隣（山ノ内町・飯綱町・信濃町）に対応（受付センターのページ）",
    sources: [{ label: "カギの救急車「中野市受付センター」", href: SRC.kqNakano }],
    checked: CHECKED,
    compare: { price: "電話で見積もり", reception: "7:00〜22:00", area: "中野市受付センターあり" },
  },
];

const faqs: CityFaq[] = [
  {
    q: "中野市で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月14日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。カギの救急車 中野市受付センターは一律の料金を掲載しておらず、電話で見積もりを案内しています。いずれも作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "中野市では空き巣がどのくらい起きていますか？",
    a: "長野県警察の市町村別刑法犯認知件数一覧表（令和7年確定値）では、中野市の空き巣は1件、忍込みは2件でした。刑法犯の総数は令和6年の119件から135件に増えています。",
  },
  {
    q: "東京都中野区のページとは別ですか？",
    a: "このページは長野県中野市を対象にしています。東京都中野区の鍵業者と区の補助金は、中野区のページで説明しています。",
    link: { href: "/area/nakano-ku/", label: "中野区の鍵交換・鍵開け業者" },
  },
  {
    q: "鍵の生活救急車は中野市に対応していますか？",
    a: "2026年12月14日に鍵の生活救急車の公式の対応エリア一覧を確認した時点では、長野県の掲載市町村は松本市・岡谷市・諏訪市・塩尻市・安曇野市などで、中野市は含まれていませんでした。",
  },
];

const statRows: [string, string, string, string, string][] = [
  ["空き巣", "1件", "2件", "3件", "147件"],
  ["忍込み", "2件", "0件", "1件", "58件"],
  ["自動車盗", "1件", "0件", "1件", "93件"],
  ["自転車盗", "15件", "0件", "45件", "1,353件"],
  ["刑法犯総数（令和7年）", "135件", "60件", "214件", "8,085件"],
  ["刑法犯総数（令和6年）", "119件", "52件", "129件", "7,673件"],
];

export default function AreaNakanoShiPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="中野市"
      pref="長野県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      tags={["中野市", "長野県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>長野県中野市で家の鍵をなくした、玄関の鍵を交換したいといったときに、公式サイトで中野市（または全国）への対応を確認できた鍵業者は3社でした。料金表の最低額と、受付時間・出張料を比べています。</>,
        <>3社の料金・受付時間は2026年12月14日に公式ページで確認しました。後半では、長野県警察の市町村別刑法犯認知件数一覧表（令和7年確定値）から、中野市の空き巣・忍込みなどの件数を、隣接する山ノ内町・須坂市、長野県全体と比べています。</>,
      ]}
      agents={agents}
      excludedNote={
        <>※鍵の生活救急車は、2026年12月14日に<Ext href={SRC.seikatsuArea}>公式の対応エリア一覧</Ext>を確認した時点で、長野県の掲載市町村に中野市が含まれていなかったため掲載していません。</>
      }
      themeId="toukei"
      themeTitle="長野県警の統計で見る中野市の空き巣・忍込み（令和7年確定値）"
      theme={
        <>
          <p className="leading-loose mb-4">
            長野県警察は、市町村別の刑法犯認知件数を、全刑法犯の令和6年・令和7年の値と、令和7年の主な犯罪手口の件数に分けて公開しています。この表から、住宅などへの侵入窃盗の手口（空き巣・忍込み）と自動車盗・自転車盗、刑法犯の総数を、中野市と隣接する山ノ内町・須坂市、長野県全体について抜き出しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分（令和7年）</th>
                  <th className="border border-border px-3 py-2 text-left">中野市</th>
                  <th className="border border-border px-3 py-2 text-left">山ノ内町</th>
                  <th className="border border-border px-3 py-2 text-left">須坂市</th>
                  <th className="border border-border px-3 py-2 text-left">長野県</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map(([k, v1, v2, v3, v4], i) => (
                  <tr key={k} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <th className="border border-border px-3 py-2 whitespace-nowrap bg-[#EAF1F8] text-left font-bold">{k}</th>
                    <td className="border border-border px-3 py-2">{v1}</td>
                    <td className="border border-border px-3 py-2">{v2}</td>
                    <td className="border border-border px-3 py-2">{v3}</td>
                    <td className="border border-border px-3 py-2">{v4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-6 leading-relaxed">
            出典：<Ext href={SRC.police}>長野県警察「市町村別刑法犯認知件数一覧表（令和7年確定値）」</Ext>（{CHECKED}）。表の「-」は0件として扱いました。長野県の数値は同じ表の「総数」行です。手口別の件数は令和7年の値のみ掲載されています。
          </p>
          <p className="leading-loose mb-4">
            中野市の刑法犯の総数は119件から<Hl>135件</Hl>と16件（13.4%）の増加でした。令和7年の手口別では、<Hl>空き巣1件・忍込み2件</Hl>で、在宅中の就寝時などをねらう忍込みが空き巣を上回っています。乗り物の盗難では<Hl>自転車盗が15件</Hl>（自動車盗は1件）あり、自転車の鍵かけも見直したい点です。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            就寝前と外出時に玄関・勝手口・窓の施錠を確かめることが基本です。玄関の錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、自転車の鍵をなくしたときは<Link href="/jitensha-kagi/" className="text-primary underline">自転車の鍵の対処法</Link>に、冬の朝に鍵が回りにくい場合は<Link href="/kagiana-touketsu/" className="text-primary underline">鍵穴の凍結への対処</Link>にまとめています。
          </p>
        </>
      }
      faqs={faqs}
      summary={[
        <>長野県中野市への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・中野市の一覧に13件を掲載）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円・全国出張）、カギの救急車 中野市受付センター（電話で見積もり・受付7:00〜22:00）の3社でした。</>,
        <>長野県警察の令和7年確定値では、中野市の空き巣は1件・忍込みは2件、刑法犯の総数は135件（前年119件）でした。施錠の習慣を見直し、鍵の紛失や不調があれば早めに交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/nagano/", label: "長野市の鍵開け・鍵交換業者" },
        { href: "/area/ueda/", label: "上田市の鍵開け・鍵交換業者" },
        { href: "/area/matsumoto/", label: "松本市の鍵開け・鍵交換業者" },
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
