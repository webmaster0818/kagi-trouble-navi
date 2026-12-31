import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";
import facts from "@/data/areaFacts/saitama-midori.json";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/saitama-midori/";
const UPDATED = "2026年12月31日";
const UPDATED_ISO = "2026-12-31";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】さいたま市緑区の鍵開け・鍵交換業者おすすめ3選｜埼玉県警の統計で見るさいたま市緑区の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "さいたま市緑区への対応を公式サイトで2026年12月15日に確認できた鍵業者3社の料金・受付時間を比較。埼玉県警察の市町村別統計（令和7年・確定値）から、さいたま市緑区の空き巣が10件から17件に増えたことを、浦和区・見沼区・岩槻区・埼玉県全体と並べてまとめています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/saitama/saitama/midori/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  seikatsuPrice: "https://kagi-help.com/price",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  police: "https://www.police.pref.saitama.lg.jp/documents/27624/r7keihoukansityouson.pdf",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "さいたま市緑区の一覧ページに77件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>さいたま市緑区の鍵屋一覧</Hl>には77件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。交通費や、依頼者の都合によるキャンセル料が別途かかる場合があります。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "別途かかる場合", v: "交通費・依頼者の都合によるキャンセル料" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「さいたま市緑区の鍵屋一覧」に、77件の店舗を掲載",
    sources: [
      { label: "カギ110番「さいたま市緑区の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "さいたま市緑区の一覧ページあり" },
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    name: "鍵の生活救急車",
    catch: "夜間の時間外料金を料金表に明記",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブルの受付サービスです。公式の対応エリア一覧では、<Hl>埼玉県の対応エリアにさいたま市緑区</Hl>が掲載されています。標準価格の料金表では、玄関・建物の<Hl>鍵開け・解錠が8,800円〜（ハイセキュリティは29,700円〜）</Hl>、鍵交換（シリンダーのみ）が11,000円＋部品代です。<Hl>20:00〜7:59の作業には時間外料金8,800円</Hl>が加わり、最終価格は作業前に提示される見積書の価格とされています。
      </>
    ),
    rows: [
      { k: "鍵開け（玄関・建物）", v: "8,800円〜", note: "標準価格。ハイセキュリティは29,700円〜" },
      { k: "鍵交換（シリンダーのみ）", v: "11,000円＋部品代" },
      { k: "時間外料金", v: "8,800円（20:00〜7:59）" },
      { k: "有料道路の利用が必要な場所", v: "別途3,300円（税込）" },
    ],
    area: "公式の対応エリア一覧にさいたま市緑区を掲載",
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
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されています。さいたま市緑区を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（さいたま市緑区を名指しした案内はなし）",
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
    q: "さいたま市緑区で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵の生活救急車が8,800円〜（標準価格。20:00〜7:59は時間外料金8,800円が加算）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額で、鍵の種類・時間帯・出張距離で総額が変わるため、作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "さいたま市緑区の空き巣は増えていますか？",
    a: "埼玉県警察の市町村別の刑法犯認知件数（令和7年・確定値）では、さいたま市緑区の空き巣は令和6年の10件から令和7年は17件に増えました。忍込みは3件から2件、居空きは両年とも1件で、3つの合計は14件から20件です。",
  },
  {
    q: "浦和区・見沼区・岩槻区と比べるとどうですか？",
    a: "同じ表の令和7年で、3つの手口の合計は浦和区が15件、見沼区が37件、岩槻区が28件でした。さいたま市緑区（20件）は、空き巣が17件と大半を占めている点が、忍込みの多い見沼区（12件）・岩槻区（17件）と異なります。人口や世帯数が異なるため、件数だけで地域の安全性を比べることはできません。",
  },
  {
    q: "夜中に鍵をなくした場合、料金は変わりますか？",
    a: "鍵の生活救急車は、20:00〜7:59の作業に時間外料金8,800円がかかると料金表に明記しています。カギ110番と鍵のレスキューは24時間365日の受付としていますが、時間帯による割増の有無は依頼時に総額で確認してください（2026年12月15日確認）。",
  },
];

const statRows: [string, string, string, string, string, string, string][] = [
  ["空き巣", "17件", "10件", "13件", "25件", "11件", "1,063件"],
  ["忍込み", "2件", "3件", "2件", "12件", "17件", "652件"],
  ["居空き", "1件", "1件", "0件", "0件", "0件", "35件"],
  ["3つの合計", "20件", "14件", "15件", "37件", "28件", "1,750件"],
  ["刑法犯（総数）", "862件", "779件", "924件", "1,113件", "911件", "53,471件"],
];

export default function AreaSaitamaMidoriPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="さいたま市緑区"
      pref="埼玉県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      publishedIso="2026-12-15"
      agentsChecked="2026年12月15日"
      tags={["さいたま市緑区", "埼玉県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>さいたま市緑区で鍵が開かない、鍵をなくしたといったときに、公式サイトでさいたま市緑区（または全国）への対応を確かめた鍵業者3社を掲載しています。最低料金だけでなく、出張料と夜間の扱いを含めた総額で比べることが大切です。</>,
        <>本記事では、3社の公式料金と受付時間を2026年12月15日に確認して比較しました。あわせて、埼玉県警察の市町村別の刑法犯認知件数（令和7年・確定値）から、さいたま市緑区の空き巣・忍込み・居空きの件数を前年と比べ、隣接する浦和区・見沼区・岩槻区、埼玉県全体とも比較しています。</>,
      ]}
      agents={agents}
      themeId="toukei"
      themeTitle="埼玉県警の統計で見るさいたま市緑区の空き巣・忍込み（令和7年・確定値）"
      theme={
        <>
          <p className="leading-loose mb-4">
            埼玉県警察は、刑法犯の認知件数を市町村別・罪種別に公表しており、さいたま市は区ごとに掲載されています。この表から空き巣・忍込み・居空き（住宅対象侵入窃盗）を抜き出し、さいたま市緑区の令和7年・令和6年に、隣接する浦和区・見沼区・岩槻区と埼玉県全体の令和7年を加えました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分</th>
                  <th className="border border-border px-3 py-2 text-left">緑区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">緑区 令和6年</th>
                  <th className="border border-border px-3 py-2 text-left">浦和区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">見沼区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">岩槻区 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">埼玉県 令和7年</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map(([k, v1, v2, v3, v4, v5, v6], i) => (
                  <tr key={k} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <th className="border border-border px-3 py-2 whitespace-nowrap bg-[#EAF1F8] text-left font-bold">{k}</th>
                    <td className="border border-border px-3 py-2">{v1}</td>
                    <td className="border border-border px-3 py-2">{v2}</td>
                    <td className="border border-border px-3 py-2">{v3}</td>
                    <td className="border border-border px-3 py-2">{v4}</td>
                    <td className="border border-border px-3 py-2">{v5}</td>
                    <td className="border border-border px-3 py-2">{v6}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-6 leading-relaxed">
            出典：<Ext href={SRC.police}>埼玉県警察「刑法犯認知件数（令和7年・確定値）市町村別」</Ext>（{CHECKED}）。表の空欄は0件として扱い、「3つの合計」は当サイトが3項目を足して算出しました。埼玉県の数値は同じ表の「合計」行です。
          </p>
          <p className="leading-loose mb-4">
            さいたま市緑区の空き巣・忍込み・居空きの合計は<Hl>令和6年の14件から令和7年は20件</Hl>に増えました。増えたのは空き巣で、<Hl>10件から17件</Hl>になっています。忍込みは3件から2件、居空きは両年とも1件でした。刑法犯の総数も779件から862件に増えています。埼玉県全体では忍込みが360件から652件へとほぼ倍増しましたが、緑区の増加は空き巣によるものです。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            空き巣は留守の家をねらうため、短時間の外出でも玄関・勝手口・窓を施錠することが基本です。1枚のドアに錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口と対策は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>に、一戸建ての対策は<Link href="/kodate-bouhan/" className="text-primary underline">戸建ての防犯</Link>にまとめています。
          </p>
        </>
      }
      local={{ facts, checked: "2026年12月31日" }}
      faqs={faqs}
      summary={[
        <>さいたま市緑区への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・さいたま市緑区の一覧に77件）、鍵の生活救急車（鍵開け8,800円〜・20:00〜7:59は時間外料金8,800円）、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円）の3社でした。</>,
        <>埼玉県警察の確定値では、さいたま市緑区の空き巣・忍込み・居空きの合計は令和7年に20件で、前年の14件から増えました（空き巣10件→17件）。外出時の施錠を確かめ、鍵の紛失や不調があれば早めに交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/saitama/", label: "さいたま・埼玉の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/saitama-omiya/", label: "さいたま市大宮区の鍵開け・鍵交換業者" },
        { href: "/area/kawaguchi/", label: "川口市の鍵開け・鍵交換業者" },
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
