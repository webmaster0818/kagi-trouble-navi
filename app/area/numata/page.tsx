import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/numata/";
const UPDATED = "2026年12月14日";
const UPDATED_ISO = "2026-12-14";
const CHECKED = "2026年12月14日確認";

const H1 = "【2026年最新】沼田市の鍵開け・鍵交換業者おすすめ2選｜群馬県警の統計で見る沼田市の空き巣・忍込みの件数も解説する鍵屋比較";
const DESC =
  "群馬県沼田市への対応を公式サイトで2026年12月14日に確認できた鍵業者2社の料金・受付時間を比較。群馬県警察の市町村別刑法犯認知件数（令和7年12月末）から、沼田市の空き巣・忍込み・居空きの件数を、渋川市・みなかみ町・群馬県全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/gumma/numata/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  policeCity: "https://www.pref.gunma.jp/uploaded/attachment/690383.pdf",
  policePref: "https://www.pref.gunma.jp/uploaded/attachment/690382.pdf",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "沼田市の一覧ページに24件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>沼田市の鍵屋一覧</Hl>には24件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。掲載店舗ごとに営業時間や対応エリアが異なるため、一覧ページで店舗ごとの表示をご確認ください。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "鍵修理（自宅）", v: "6,600円〜（税込）" },
      { k: "受付", v: "24時間365日受付（沼田市ページの表示）" },
    ],
    area: "公式の「沼田市の鍵屋一覧」に、24件の店舗を掲載",
    sources: [
      { label: "カギ110番「沼田市の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "沼田市の一覧ページあり" },
  },
  {
    id: "kagi-rescue",
    slug: "kagi-rescue",
    name: "鍵のレスキュー",
    catch: "簡易料金表と出張料を公式に掲載",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されており、出張料は出張先の地域により異なります。沼田市を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、24時間365日体制としています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記。地域により異なる" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（沼田市を名指しした案内はなし）",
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
    q: "沼田市で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月14日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額のため、作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "沼田市では空き巣が増えていますか？",
    a: "群馬県警察の市町村別刑法犯認知件数（令和7年12月末現在）では、沼田市の空き巣は令和6年・令和7年とも3件、忍込みは4件から3件、居空きは両年とも0件でした。住宅を対象とした3つの手口の合計は7件から6件です。",
  },
  {
    q: "渋川市・みなかみ町と比べるとどうですか？",
    a: "同じ表の令和7年で、空き巣・忍込み・居空きの合計は、渋川市が36件、みなかみ町が2件でした。人口や住宅の数が異なるため、件数だけで地域の安全性を比べることはできません。",
  },
  {
    q: "鍵の生活救急車は沼田市に対応していますか？",
    a: "2026年12月14日に鍵の生活救急車の公式の対応エリア一覧を確認した時点では、群馬県の掲載市町村に沼田市は含まれていませんでした。依頼を検討する場合は、公式窓口に対応可否をご確認ください。",
  },
];

const statRows: [string, string, string, string, string, string][] = [
  ["空き巣", "3件", "3件", "26件", "0件", "660件"],
  ["忍込み", "3件", "4件", "9件", "2件", "313件"],
  ["居空き", "0件", "0件", "1件", "0件", "27件"],
  ["住宅を狙う3手口の合計", "6件", "7件", "36件", "2件", "1,000件"],
  ["自動車盗", "2件", "1件", "2件", "1件", "323件"],
  ["刑法犯総数", "197件", "184件", "481件", "70件", "15,283件"],
];

export default function AreaNumataPage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="沼田市"
      pref="群馬県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      tags={["沼田市", "群馬県", "鍵開け", "鍵交換", "空き巣", "業者比較"]}
      lead={[
        <>沼田市で家の鍵をなくした、玄関の鍵が回らなくなったといったときに、公式サイトで沼田市（または全国）への対応を確認できた鍵業者は2社でした。料金表の最低額と、受付時間・出張料を比べています。</>,
        <>2社の料金・受付時間は2026年12月14日に公式ページで確認しました。後半では、群馬県警察の市町村別刑法犯認知件数（令和7年12月末現在）から、沼田市の空き巣・忍込み・居空きの件数を、隣接する渋川市・みなかみ町、群馬県全体と比べています。</>,
      ]}
      agents={agents}
      excludedNote={
        <>※鍵の生活救急車は、2026年12月14日に<Ext href={SRC.seikatsuArea}>公式の対応エリア一覧</Ext>を確認した時点で、群馬県の掲載市町村に沼田市が含まれていなかったため掲載していません。</>
      }
      themeId="toukei"
      themeTitle="群馬県警の統計で見る沼田市の空き巣・忍込み（令和7年12月末現在）"
      theme={
        <>
          <p className="leading-loose mb-4">
            群馬県警察は、市町村別の刑法犯認知件数を手口別に、令和7年と令和6年の値を並べて公開しています（群馬県ホームページ掲載のPDF）。この表から、住宅を対象とした侵入窃盗（空き巣・忍込み・居空き）と自動車盗、刑法犯の総数を、沼田市と隣接する渋川市・みなかみ町、群馬県全体について抜き出しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分</th>
                  <th className="border border-border px-3 py-2 text-left">沼田市 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">沼田市 令和6年</th>
                  <th className="border border-border px-3 py-2 text-left">渋川市 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">みなかみ町 令和7年</th>
                  <th className="border border-border px-3 py-2 text-left">群馬県 令和7年</th>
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
            出典：群馬県警察<Ext href={SRC.policeCity}>「市町村別刑法犯認知件数（令和7年12月末現在）」</Ext>、群馬県の数値は<Ext href={SRC.policePref}>「刑法犯の主な手口等の認知・検挙状況（累計）」</Ext>（いずれも群馬県ホームページ掲載のPDF、{CHECKED}）。表の空欄は0件として扱い、「住宅を狙う3手口の合計」は当サイトが空き巣・忍込み・居空きを足して算出しました（群馬県の1,000件は資料の「住宅対象侵入窃盗」と一致）。
          </p>
          <p className="leading-loose mb-4">
            沼田市の刑法犯の総数は184件から197件と13件の増加でしたが、住宅を対象とした3つの手口は<Hl>7件から6件</Hl>とほぼ横ばいでした。内訳は<Hl>空き巣3件・忍込み3件</Hl>で、在宅中の就寝時などをねらう忍込みが空き巣と同じ件数です。群馬県全体では住宅対象侵入窃盗が700件から1,000件（42.9%増）に増えており、県内では増加が続いています。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            件数が少ない地域でも、無締りの家は短時間でねらわれます。外出時と就寝前に玄関・勝手口・窓の施錠を確かめ、玄関の錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。冬の朝に鍵が回りにくい場合は<Link href="/kagiana-touketsu/" className="text-primary underline">鍵穴の凍結への対処</Link>もご覧ください。
          </p>
        </>
      }
      faqs={faqs}
      summary={[
        <>沼田市への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・沼田市の一覧に24件を掲載）と、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円・全国出張）の2社でした。</>,
        <>群馬県警察の令和7年12月末の値では、沼田市の空き巣・忍込み・居空きの合計は6件（前年7件）で、空き巣と忍込みが3件ずつでした。外出時と就寝前の施錠を見直し、鍵の紛失や不調があれば早めに交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/maebashi/", label: "前橋市の鍵開け・鍵交換業者" },
        { href: "/area/takasaki/", label: "高崎市の鍵開け・鍵交換業者" },
        { href: "/area/gunma/", label: "群馬県の鍵開け・鍵交換業者" },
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
