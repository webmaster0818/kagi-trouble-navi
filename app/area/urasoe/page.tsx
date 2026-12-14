import type { Metadata } from "next";
import Link from "next/link";
import CityAreaArticle, { Ext, Hl, type CityAgent, type CityFaq } from "@/components/CityAreaArticle";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/urasoe/";
const UPDATED = "2026年12月15日";
const UPDATED_ISO = "2026-12-15";
const CHECKED = "2026年12月15日確認";

const H1 = "【2026年最新】浦添市の鍵開け・鍵交換業者おすすめ2選｜沖縄県警の統計で見る浦添市の侵入盗の件数も解説する鍵屋比較";
const DESC =
  "沖縄県浦添市への対応を公式サイトで2026年12月15日に確認できた鍵業者2社の料金・受付時間を比較。沖縄県警察の「令和6年犯罪統計書」の市町村別認知件数から、浦添市の侵入盗・乗り物盗・刑法犯の件数を、那覇市・宜野湾市・沖縄県全体と比べています。";

export const metadata: Metadata = {
  title: { absolute: `${H1}｜鍵トラブルナビ` },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: H1, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const SRC = {
  k110City: "https://www.kagi110ban.jp/okinawa/urasoe/",
  k110Price: "https://www.kagi110ban.jp/price/",
  seikatsuArea: "https://kagi-help.com/area",
  rescueFaq: "https://www.kagi110qq.co.jp/faq/q022.html",
  rescuePrice: "https://www.kagi110qq.co.jp/price/price.html",
  rescueTokusho: "https://www.kagi110qq.co.jp/about/transaction.html",
  police: "https://www.police.pref.okinawa.jp/docs/2025103000014/",
  policePdf: "https://www.police.pref.okinawa.jp/docs/2025103000014/file_contents/R7_01_10_.pdf",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
};

const agents: CityAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    name: "カギ110番",
    catch: "浦添市の一覧ページに19件を掲載",
    intro: (
      <>
        カギ110番は、シェアリングテクノロジー株式会社が運営する、加盟店を紹介する形の鍵トラブル受付サービスです。公式サイトの<Hl>浦添市の鍵屋一覧</Hl>には19件の店舗が掲載されています。公式料金表に記載された自宅の料金は、<Hl>鍵開けが11,000円〜、鍵交換（部材費込）が14,300円〜（いずれも税込）</Hl>です。掲載店舗ごとに営業時間や対応エリアが異なるため、一覧ページで店舗ごとの表示をご確認ください。
      </>
    ),
    rows: [
      { k: "鍵開け（自宅）", v: "11,000円〜（税込）", note: "公式料金表。加盟店・エリアにより異なる場合あり" },
      { k: "鍵交換（自宅）", v: "14,300円〜（税込・部材費込）" },
      { k: "鍵修理（自宅）", v: "6,600円〜（税込）" },
      { k: "受付", v: "24時間365日受付（公式サイトの表示）" },
    ],
    area: "公式の「浦添市の鍵屋一覧」に、19件の店舗を掲載",
    sources: [
      { label: "カギ110番「浦添市の鍵屋一覧」", href: SRC.k110City },
      { label: "カギ110番「料金のご案内」", href: SRC.k110Price },
    ],
    checked: CHECKED,
    compare: { price: "11,000円〜（税込）", reception: "24時間365日受付", area: "浦添市の一覧ページあり" },
  },
  {
    id: "kagi-rescue",
    slug: "kagi-rescue",
    name: "鍵のレスキュー",
    catch: "簡易料金表と出張料を公式に掲載",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。公式の簡易料金表には<Hl>鍵開け6,600円〜（税込）</Hl>、特定商取引法上の表記には<Hl>出張料4,400〜8,800円（税込）</Hl>が記載されており、出張料は出張先の地域により異なります。浦添市を名指しした案内ページはありませんが、公式のよくある質問で「日本全国どこでも出張可能」と回答し、地方や離島へも出張するとしています。
      </>
    ),
    rows: [
      { k: "鍵開け", v: "6,600円〜（税込）", note: "簡易料金表。正式な金額は現地の見積もり" },
      { k: "鍵交換", v: "6,600円〜（税込・部材費別）" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "特定商取引法上の表記。地域により異なる" },
      { k: "受付", v: "24時間365日体制（公式のよくある質問）" },
    ],
    area: "公式のよくある質問で「日本全国どこでも出張可能」（浦添市を名指しした案内はなし）",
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
    q: "浦添市で鍵開けを頼むと、いくらかかりますか？",
    a: "2026年12月15日に各社の公式で確認した最低額は、カギ110番が11,000円〜（税込）、鍵のレスキューが6,600円〜（税込。別に出張料4,400〜8,800円）です。いずれも最低額のため、作業前の見積もりで総額をご確認ください。",
    link: { href: "/ryokin-index/", label: "各社の公式料金の一覧はこちら" },
  },
  {
    q: "浦添市の侵入盗は何件ありましたか？",
    a: "沖縄県警察の「令和6年犯罪統計書」では、浦添市の令和6年の侵入盗は29件で、刑法犯の総数は719件でした。侵入盗には空き巣・忍込み・居空きのほか、事務所荒し・出店荒しなども含まれ、市町村別の手口の内訳は公表されていません。",
  },
  {
    q: "那覇市・宜野湾市と比べるとどうですか？",
    a: "同じ表の令和6年で、侵入盗は那覇市が132件、宜野湾市が15件、沖縄県全体が398件でした。浦添市は窃盗犯445件のうち侵入盗が6.5%で、県全体の6.8%とほぼ同じ割合です。人口や住宅・事業所の数が異なるため、件数だけで地域の安全性を比べることはできません。",
  },
  {
    q: "鍵の生活救急車は浦添市に対応していますか？",
    a: "2026年12月15日に鍵の生活救急車の公式の対応エリア一覧を確認した時点では、沖縄県が掲載されていませんでした。依頼を検討する場合は、公式窓口に対応可否をご確認ください。",
  },
];

const statRows: [string, string, string, string, string][] = [
  ["刑法犯総数", "719件", "2,713件", "546件", "9,578件"],
  ["窃盗犯", "445件", "1,831件", "323件", "5,896件"],
  ["侵入盗", "29件", "132件", "15件", "398件"],
  ["乗り物盗", "150件", "593件", "79件", "1,694件"],
  ["窃盗犯に占める侵入盗の割合", "6.5%", "7.2%", "4.6%", "6.8%"],
];

export default function AreaUrasoePage() {
  return (
    <CityAreaArticle
      path={PATH}
      city="浦添市"
      pref="沖縄県"
      h1={H1}
      description={DESC}
      updated={UPDATED}
      updatedIso={UPDATED_ISO}
      tags={["浦添市", "沖縄県", "鍵開け", "鍵交換", "侵入盗", "業者比較"]}
      lead={[
        <>浦添市で家の鍵をなくした、玄関の鍵が回らなくなったといったときに、公式サイトで浦添市（または全国）への対応を確認できた鍵業者は2社でした。料金表の最低額と、受付時間・出張料を比べています。</>,
        <>2社の料金・受付時間は2026年12月15日に公式ページで確認しました。後半では、沖縄県警察の「令和6年犯罪統計書」にある市町村別の刑法犯認知件数から、浦添市の侵入盗・乗り物盗の件数を、那覇市・宜野湾市、沖縄県全体と比べています。</>,
      ]}
      agents={agents}
      excludedNote={
        <>※鍵の生活救急車は、2026年12月15日に<Ext href={SRC.seikatsuArea}>公式の対応エリア一覧</Ext>を確認した時点で沖縄県が掲載されていなかったため掲載していません。</>
      }
      themeId="toukei"
      themeTitle="沖縄県警の統計で見る浦添市の侵入盗・乗り物盗（令和6年）"
      theme={
        <>
          <p className="leading-loose mb-4">
            沖縄県警察は、県内の犯罪の件数を「犯罪統計書」として年ごとに公表しています。2026年12月15日時点で公式サイトに掲載されている最新版は令和6年分で、この中の「刑法犯 罪種別 市町村別 認知件数」から、浦添市と那覇市・宜野湾市、沖縄県全体の値を抜き出しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 text-left">区分（令和6年）</th>
                  <th className="border border-border px-3 py-2 text-left">浦添市</th>
                  <th className="border border-border px-3 py-2 text-left">那覇市</th>
                  <th className="border border-border px-3 py-2 text-left">宜野湾市</th>
                  <th className="border border-border px-3 py-2 text-left">沖縄県</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map(([k, a, b, c, d], i) => (
                  <tr key={k} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <th className="border border-border px-3 py-2 whitespace-nowrap bg-[#EAF1F8] text-left font-bold">{k}</th>
                    <td className="border border-border px-3 py-2">{a}</td>
                    <td className="border border-border px-3 py-2">{b}</td>
                    <td className="border border-border px-3 py-2">{c}</td>
                    <td className="border border-border px-3 py-2">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-6 leading-relaxed">
            出典：沖縄県警察<Ext href={SRC.police}>「令和６年犯罪統計書」</Ext>（<Ext href={SRC.policePdf}>PDF</Ext>の「刑法犯 罪種別 市町村別 認知件数」、{CHECKED}）。侵入盗には、住宅をねらう空き巣・忍込み・居空きのほか、事務所荒し・出店荒しなども含まれます。この表では市町村別の手口の内訳は公表されていません。「窃盗犯に占める侵入盗の割合」は当サイトが算出しました。
          </p>
          <p className="leading-loose mb-4">
            浦添市の令和6年の刑法犯は719件で、このうち窃盗犯が445件、<Hl>侵入盗は29件</Hl>でした。窃盗犯に占める侵入盗の割合は<Hl>6.5%</Hl>で、沖縄県全体（6.8%）とほぼ同じです。一方で<Hl>乗り物盗は150件</Hl>と窃盗犯の約3分の1を占め、隣の宜野湾市（79件）の約2倍でした。全国では、警察庁によると住宅を対象とした侵入窃盗は令和7年に1万7,152件（前年比7.2%増）でした（<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、{CHECKED}）。
          </p>
          <p className="leading-loose mb-4">
            件数の多い少ないにかかわらず、無締りの家や窓は短時間でねらわれます。外出時と就寝前に玄関・勝手口・窓の施錠を確かめ、玄関の錠を2つにする方法は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>に、侵入の手口は<Link href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口</Link>にまとめています。車の中に鍵を閉じ込めた場合は<Link href="/car-inlock/" className="text-primary underline">車のインロックの対処</Link>をご覧ください。
          </p>
        </>
      }
      faqs={faqs}
      summary={[
        <>浦添市への対応を公式に確認できた鍵業者は、カギ110番（鍵開け11,000円〜・浦添市の一覧に19件を掲載）と、鍵のレスキュー（鍵開け6,600円〜＋出張料4,400〜8,800円・全国出張）の2社でした。</>,
        <>沖縄県警察の令和6年犯罪統計書では、浦添市の侵入盗は29件、乗り物盗は150件でした。住まいの施錠に加えて、自転車・バイクの鍵かけも見直し、鍵の紛失や不調があれば早めに交換をご検討ください。</>,
      ]}
      nearby={[
        { href: "/area/naha/", label: "那覇の鍵開け・鍵交換業者おすすめ4選" },
        { href: "/area/okinawa-shi/", label: "沖縄市の鍵開け・鍵交換業者おすすめ2選" },
        { href: "/area/fukuoka/", label: "福岡の鍵開け・鍵交換業者おすすめ4選" },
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
