import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";
import facts from "@/data/areaFacts/yokohama-naka.json";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/yokohama-naka/";
const UPDATED = "2026年12月30日";
const UPDATED_ISO = "2026-12-30";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】横浜市中区の鍵開け・鍵交換業者おすすめ3選｜神奈川県警の統計で見る横浜市中区の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "横浜市中区への対応を公式サイトで2026年12月15日に確認できた鍵業者3社の料金・受付時間を比較。神奈川県警察の市区町村別認知件数（令和7年12月末確定値）から、横浜市中区の空き巣・忍込み・居空きの件数を前年・西区・南区・横浜市全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/kanagawa/yokohama/naka/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  seikatsuPrice: "https://kagi-help.com/price",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  police: "https://www.police.pref.kanagawa.jp/tokei/hanzai_tokei/mesc0030.html",
  policePdf: "https://www.police.pref.kanagawa.jp/assets/entry/c0030_67.pdf",
  policePdfPrev: "https://www.police.pref.kanagawa.jp/assets/entry/c0030_62.pdf",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "横浜市中区の一覧ページに60件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>横浜市中区（桜木町・関内・石川町など）の鍵屋一覧</Hl>には60件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。交通費や、依頼者の都合によるキャンセル料が別途かかる場合があります。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "別途かかる場合", v: "交通費・依頼者の都合によるキャンセル料" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「横浜市中区の鍵屋一覧」に、60件の店舗を掲載",
    sources: [
      { label: "カギ110番「横浜市中区（桜木町・関内・石川町など）の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "横浜市中区の一覧ページあり" },
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    name: "鍵の生活救急車",
    catch: "夜間の時間外料金を料金表に明記",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブルの受付サービスです。公式の対応エリア一覧では、<Hl>神奈川県の対応エリアに横浜市中区</Hl>が掲載されています。標準価格の料金表では、玄関・建物の<Hl>鍵開け・解錠が8,800円〜（ハイセキュリティは29,700円〜）</Hl>、鍵交換（シリンダーのみ）が11,000円＋部品代です。<Hl>20:00〜7:59の作業には時間外料金8,800円</Hl>が加わり、最終価格は作業前に提示される見積書の価格とされています。
      </>
    ),
    rows: [
      { k: "鍵開け（玄関・建物）", v: "8,800円〜", note: "標準価格。ハイセキュリティは29,700円〜" },
      { k: "鍵交換（シリンダーのみ）", v: "11,000円＋部品代" },
      { k: "時間外料金", v: "8,800円（20:00〜7:59）" },
      { k: "有料道路の利用が必要な場所", v: "別途3,300円（税込）" },
    ],
    area: "公式の対応エリア一覧に横浜市中区を掲載",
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
    catch: "全国統一の簡易料金表と出張料を公式に掲載",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されています。横浜市中区を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（横浜市中区を名指しした案内はなし）",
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
    q: "横浜市中区で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵の生活救急車が8,800円〜（標準価格。20:00〜7:59は時間外料金8,800円が加算）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額で、鍵の種類・時間帯・出張距離で総額が変わるため、作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "横浜市中区の空き巣は何件ありましたか？",
    a: "神奈川県警察の「窃盗犯 手口別 市区町村別 認知件数」（令和7年12月末確定値）では、横浜市中区の空き巣は11件、忍込みは1件、居空きは1件で、住宅をねらう3つの手口の合計は13件（令和6年は14件）でした。",
  },
  {
    q: "横浜市中区の侵入盗は住宅以外が多いのですか？",
    a: "同じ表の令和7年で、横浜市中区の侵入盗43件のうち、出店荒しが15件、事務所荒しが3件、その他が12件で、住宅をねらう空き巣・忍込み・居空きの13件を上回っています。店舗や事務所を営む方は、閉店後の施錠と鍵の管理もあわせて見直してください。",
  },
  {
    q: "夜中に鍵をなくした場合、料金は変わりますか？",
    a: "鍵の生活救急車は、20:00〜7:59の作業に時間外料金8,800円がかかると料金表に明記しています。カギ110番と鍵のレスキューは24時間365日の受付としていますが、時間帯による割増の有無は依頼時に総額で確認してください（2026年12月15日確認）。",
  },
];

const statRows: [string, string, string, string, string, string][] = [
  ["空き巣", "11件", "10件", "6件", "6件", "198件"],
  ["忍込み", "1件", "4件", "1件", "3件", "38件"],
  ["居空き", "1件", "0件", "0件", "0件", "14件"],
  ["住宅を狙う3手口の合計", "13件", "14件", "7件", "9件", "250件"],
  ["出店荒し", "15件", "20件", "11件", "0件", "92件"],
  ["侵入盗の総数（事務所荒し等を含む）", "43件", "41件", "31件", "21件", "802件"],
  ["刑法犯総数", "1,711件", "1,774件", "1,539件", "786件", "18,925件"],
];

export default function AreaYokohamaNakaPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="横浜市中区"
      pref="神奈川県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      publishedIso="2026-12-15"
      agentsChecked="2026年12月15日"
      tags={["横浜市中区", "神奈川県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>横浜市中区（関内・桜木町・石川町など）で鍵が開かない、鍵をなくしたといったときに、公式サイトで横浜市中区（または全国）への対応を確かめた鍵業者3社を掲載しています。最低料金だけでなく、出張料と夜間の扱いを含めた総額で比べることが大切です。</>,
        <>本記事では、3社の公式料金と受付時間を2026年12月15日に確認して比較しました。あわせて、神奈川県警察の市区町村別の窃盗の手口別件数（令和7年12月末確定値）から、横浜市中区の空き巣・忍込みの件数を、前年と隣の西区・南区、横浜市全体と比べています。</>,
      ]}
      agents={agents}
      themeId="toukei"
      themeTitle="神奈川県警の統計で見る横浜市中区の空き巣・忍込み（令和7年確定値）"
      theme={
        <>
          <p className="leading-loose mb-4">
            神奈川県警察は「刑法犯 罪名別 市区町村別 認知件数」を公表しており、年ごとの確定値には横浜市の区ごとの「窃盗犯 手口別」の件数が含まれています。令和7年12月末確定値と令和6年確定値から、横浜市中区と隣の西区・南区、横浜市全体の値を並べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分</th>
                  <th className="border border-border px-3 py-2 text-left">中区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">中区 令和6年</th>
                  <th className="border border-border px-3 py-2 text-left">西区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">南区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">横浜市 令和7年</th>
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
            出典：<Ext href={SRC.police}>神奈川県警察「過去の犯罪統計資料」</Ext>の「刑法犯 罪名別市区町村別 認知件数」（<Ext href={SRC.policePdf}>令和7年12月末確定値</Ext>・<Ext href={SRC.policePdfPrev}>令和6年確定値</Ext>、{CHECKED}）。表の「-」は0件として扱い、「住宅を狙う3手口の合計」は当サイトが空き巣・忍込み・居空きを足して算出しました。県警は、この表は市区町村別に発生件数をとらえているため、各警察署で把握している数値とは異なるとしています。
          </p>
          <p className="leading-loose mb-4">
            横浜市中区の刑法犯は令和7年に1,711件で、令和6年の1,774件から63件減りました。住宅をねらう空き巣・忍込み・居空きの合計は<Hl>14件から13件</Hl>とほぼ横ばいで、内訳は空き巣が10件から11件に、忍込みが4件から1件になっています。特徴は、<Hl>侵入盗43件のうち出店荒しが15件</Hl>と、住宅をねらう3手口の合計（13件）を上回っていることです。横浜市全体では出店荒し（92件）は空き巣（198件）の半分以下でした。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            住まいでは、外出時と就寝前に玄関・勝手口・窓の施錠を確かめることが基本です。1枚のドアに錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口と対策は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。マンションにお住まいの場合は<Link href="/mansion-bouhan/" className="text-primary underline">マンションの防犯</Link>もご覧ください。
          </p>
        </>
      }
      local={{ facts, checked: "2026年12月30日" }}
      faqs={faqs}
      summary={[
        <>横浜市中区への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・横浜市中区の一覧に60件）、鍵の生活救急車（鍵開け8,800円〜・20:00〜7:59は時間外料金8,800円）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円）の3社でした。</>,
        <>神奈川県警察の令和7年12月末確定値では、横浜市中区の住宅をねらう侵入盗は13件（前年14件）で、出店荒しは15件でした。自宅だけでなく店舗・事務所の鍵の管理も見直し、鍵の紛失や不調があれば交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/yokohama/", label: "横浜の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/yokohama-tsurumi/", label: "横浜市鶴見区の鍵開け・鍵交換業者" },
        { href: "/area/kawasaki-kawasaki/", label: "川崎市川崎区の鍵開け・鍵交換業者" },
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
