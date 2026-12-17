import AgentIntro from "@/components/AgentIntro";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { AffBanner, AffText, hasAff } from "@/components/AffLink";
import AreaLocalFacts from "@/components/AreaLocalFacts";
import facts from "@/data/areaFacts/kawanishi.json";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/kawanishi/";
const UPDATED = "2026年12月17日";
const UPDATED_ISO = "2026-12-17";

export const metadata: Metadata = {
  title: {
    absolute:
      "【2026年最新】川西市の鍵開け・鍵交換業者おすすめ4選｜交換する錠を同じ型にするか別の型にするかの決め方も解説する鍵屋比較｜鍵トラブルナビ",
  },
  description:
    "川西市で鍵交換を頼める業者の料金（カギ110番 部材費込14,300円〜・鍵の生活救急車 11,000円＋部品代・鍵のレスキュー 6,600円〜＋部材費・出張料）を公式表示で比較。兵庫県警察が案内する防犯性能の高い錠（CP部品）、錠を同じ型にするか別の型にするかの決め方、鍵開けの料金と受付時間もまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】川西市の鍵開け・鍵交換業者おすすめ4選｜交換する錠を同じ型にするか別の型にするかの決め方も解説する鍵屋比較",
    description:
      "川西市で鍵開け・鍵交換を依頼できる鍵業者4社を、料金・受付時間の一次確認値で比較。錠の取り付け寸法による制約、同じ型と別の型の選び方、シリンダーのみを交換する選択肢も解説します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

// ---- 掲載データ（各レビューページ・agentsData.ts の一次確認値のみ） ----

interface AreaAgent {
  id: string;
  slug: string;
  num: string;
  catch: string;
  name: string;
  intro: React.ReactNode;
  recommend: string[];
  table: { k: string; v: string; note?: string }[];
  memo: string;
  memoDate: string;
}

interface AreaFaq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

const agents: AreaAgent[] = [
  {
    id: "kagi110ban",
    slug: "kagi110ban",
    num: "1-1",
    catch: "最短5分手配・全国対応",
    name: "カギ110番",
    intro: (
      <>
        カギ110番は、東証グロース上場の
        <Hl>シェアリングテクノロジー株式会社が運営する加盟店紹介型の鍵トラブル解決サービス</Hl>
        です。<Hl>鍵開け11,000円〜（税込・公式料金表）</Hl>
        で、24時間365日受付・電話一本で最短5分の手配を掲げています。全国47都道府県の加盟店ネットワークが対象のため、川西市内の依頼でも近隣の加盟店が手配される仕組みです。見積もりは無料で、出張料・作業費・部材費を含めた金額を事前に提示する明朗会計を掲げています。
      </>
    ),
    recommend: [
      "深夜・早朝など緊急で鍵トラブルを解決したい方",
      "上場企業運営のサービスに依頼したい方",
      "無料見積もりで総額を確認してから決めたい方",
      "金庫や車の鍵もまとめて相談したい方",
    ],
    table: [
      { k: "鍵開け料金", v: "11,000円〜（税込）", note: "公式料金表・2026年10月14日確認。加盟店・エリアにより異なる場合あり" },
      { k: "受付時間", v: "24時間365日" },
      { k: "対応エリア", v: "全国47都道府県（兵庫県対応）", note: "兵庫県対応の一次確認値。川西市での詳細な対応可否・条件は依頼時に各社へ確認" },
      { k: "見積もり", v: "無料", note: "交通費・キャンセル料は別途発生する場合ありと公式記載" },
      { k: "運営会社", v: "シェアリングテクノロジー株式会社" },
    ],
    memo:
      "公式料金表で鍵開け11,000円〜（税込）を確認（トップの「6,600円〜」は鍵修理を含む自宅の鍵トラブル全体の最低額）。公式にも「対応エリア・加盟店により記載価格や条件では対応できない場合がある」と明記されており、実際の金額は現地の無料見積もりで確定します。加盟店紹介型のため、対応品質は店舗により差が出ることがあります。",
    memoDate: "2026年7月4日確認",
  },
  {
    id: "seikatsu-kyukyusha",
    slug: "seikatsu-kyukyusha",
    num: "1-2",
    catch: "24時間受付・料金表を公開",
    name: "鍵の生活救急車",
    intro: (
      <>
        鍵の生活救急車は、株式会社生活救急車が運営する鍵トラブル解決サービスです。
        <Hl>24時間・年中無休の受付</Hl>と<Hl>作業ごとの料金表の公開</Hl>
        が特徴で、鍵開けは8,800円〜（ハイセキュリティの鍵は29,700円〜）です。
        <Hl>出張・見積もり・キャンセルが無料</Hl>
        のため、金額を確認したうえで依頼するかどうかを判断できます。作業前に料金を説明し、同意のうえで作業する方式です。
      </>
    ),
    recommend: [
      "夜間・休日も電話で受け付けてほしい方",
      "見積もりを見てから依頼を決めたい方",
      "鍵の種類・作業ごとの料金表を見てから依頼したい方",
      "作業前の料金説明と同意を重視する方",
    ],
    table: [
      { k: "鍵開け料金", v: "8,800円〜", note: "ハイセキュリティの鍵は29,700円〜（公式料金ページ）" },
      { k: "受付", v: "24時間・年中無休", note: "対応できる業者がいない地域は断る場合あり（公式の対応エリア）" },
      { k: "見積もり", v: "出張・見積もり・キャンセル無料" },
      { k: "運営会社", v: "株式会社生活救急車" },
    ],
    memo:
      "公式サイト（kagi-help.com）の料金ページで鍵開け8,800円〜、公式サイトで出張見積り無料・キャンセル料無料の記載を確認。運営の株式会社生活救急車は2022年11月にJBR（ジャパンベストレスキューシステム）から事業を承継し、現在はJBRと資本関係がないと公式に表明しています。",
    memoDate: "2026年11月30日確認",
  },
  {
    id: "kagi-rescue",
    slug: "kagi-rescue",
    num: "1-3",
    catch: "料金表を公式公開・出張料は別",
    name: "鍵のレスキュー",
    intro: (
      <>
        鍵のレスキュー（鍵の110番救急車）は、株式会社レスキューが運営する出張専門の鍵業者です。
        <Hl>鍵開け6,600円〜（税込）</Hl>に、
        <Hl>出張料4,400〜8,800円（税込・地域により異なる）</Hl>
        が加わる料金体系を公式サイトで公開しています。電話は24時間受付で、公式のよくある質問では全国どこでも出張可能と案内しています。正式な金額は現地での見積もりで決まり、作業開始から30分を超えたキャンセルには全額の料金がかかる点にご注意ください。
      </>
    ),
    recommend: [
      "料金表を見てから依頼したい方",
      "深夜・早朝に電話で相談したい方",
      "車・バイク・金庫の鍵もまとめて相談したい方",
    ],
    table: [
      { k: "鍵開け料金", v: "6,600円〜（税込）", note: "公式簡易料金表・2026年10月15日確認。正式な金額は現地見積もり" },
      { k: "出張料", v: "4,400〜8,800円（税込）", note: "地域により異なる。悪天候・渋滞などで最大8,000円の増減あり（公式）" },
      { k: "キャンセル", v: "作業開始30分超は全額", note: "30分未満は経過時間に応じた按分（公式・特定商取引法上の表記）" },
      { k: "受付", v: "24時間・全国出張（公式FAQ）" },
      { k: "運営会社", v: "株式会社レスキュー" },
    ],
    memo:
      "公式の簡易料金表で鍵開け6,600円〜（税込）、特定商取引法上の表記で出張料4,400〜8,800円（税込・地域により異なる）とキャンセル規定、会社案内で運営会社（株式会社レスキュー）を確認。名称の似た「カギ110番（シェアリングテクノロジー株式会社）」とは別会社です。",
    memoDate: "2026年10月15日確認",
  },
  {
    id: "kagi-kyukyusha",
    slug: "kagi-kyukyusha",
    num: "1-4",
    catch: "全国の加盟店ネットワーク",
    name: "カギの救急車",
    intro: (
      <>
        カギの救急車は、株式会社ジェイクライプ（一般社団法人 カギの110番・カギの救急車）による
        <Hl>全国の街の鍵屋の加盟店ネットワーク</Hl>
        です。公式の料金目安では鍵開け（住宅一般）が11,000〜44,000円（税込）とされ、
        <Hl>実際の料金・営業時間は加盟店ごとに異なります</Hl>
        。公式は「作業前に総額を見積り、承諾のない追加料金は発生しない」と明記しています。
      </>
    ),
    recommend: [
      "近隣の加盟店（街の鍵屋）への依頼を希望する方",
      "作業前に総額見積もりを取って納得してから依頼したい方",
      "複数社を自分で比較したうえで選びたい方",
    ],
    table: [
      { k: "鍵開け料金", v: "11,000〜44,000円（税込・公式目安）", note: "住宅一般の目安。実額は加盟店ごとに異なる" },
      { k: "受付時間", v: "店舗により異なる" },
      { k: "見積もり", v: "作業前に総額を見積もり・承諾のない追加料金なし（公式明記）" },
      { k: "運営", v: "株式会社ジェイクライプ（加盟店ネットワーク）" },
    ],
    memo:
      "公式グループの料金目安ページで鍵開け（住宅一般）11,000〜44,000円（税込）を確認（2026年11月4日）。料金・営業時間・支払い方法は加盟店ごとに異なるため、依頼時に担当加盟店へ総額と条件の確認が必要です。名前のよく似た別業者が複数あるため、運営会社名での確認をおすすめします。",
    memoDate: "2026年11月4日確認",
  },
];

const compareRows = agents.map((a) => ({
  slug: a.slug,
  name: a.name,
  price:
    a.id === "kagi110ban"
      ? "11,000円〜（税込）"
      : a.id === "kagi-rescue"
        ? "6,600円〜（税込）＋出張料"
        : a.id === "kagi-kyukyusha"
          ? "11,000〜44,000円（税込・目安）"
          : a.id === "seikatsu-kyukyusha"
            ? "8,800円〜"
            : "8,800円〜（税込）",
  time:
    a.id === "seikatsu-kyukyusha"
      ? "24時間受付"
      : a.id === "kagi-kyukyusha"
        ? "店舗により異なる"
        : "24時間365日",
  point:
    a.id === "kagi110ban"
      ? "最短5分手配・全国47都道府県"
      : a.id === "seikatsu-kyukyusha"
        ? "料金表を公開・見積キャンセル無料"
          : a.id === "kagi-rescue"
            ? "料金表を公式公開・出張料4,400〜8,800円"
            : "作業前に総額見積もり（公式明記）",
}));

const steps = [
  {
    t: "① 扉の側面の金属板と、鍵穴までの距離を確認してから電話する",
    b: "扉を開けたときに見える側面の金属板に、メーカー名や型番が刻まれていることがあります。あわせて、扉の端から鍵穴の中心までのおおよその距離と、扉の厚みを測っておいてください。正確でなくても構いません。この情報があれば、取り付け可能な錠の候補を事前に絞り込めます。刻印が読み取れない場合は写真を撮っておいてください。",
  },
  {
    t: "② 「同型」「後継型」「別型」「鍵穴だけ」で見積もりを分けてもらう",
    b: "広告に記載の「◯◯円〜」は最低価格であり、実際の金額は錠の種類・作業内容・出張距離・時間帯によって変わります。錠全体を交換するのか、鍵を差す部分だけを交換するのかによって、金額は大きく変わります。可能な組み合わせごとに見積もりを分けてもらうことで、比較して判断できます。扉の加工が必要な場合は、その費用も別途ご確認ください。",
  },
  {
    t: "③ 運営会社を確認する",
    b: "鍵業界には「カギ110番」「鍵の110番救急車」「カギの救急車」「カギの生活救急車」など名前のよく似たサービスが複数あり、運営会社はそれぞれ別です。依頼前にサービス名だけでなく運営会社名も確認することで、取り違えを防ぐことができます。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "まだ動いている錠の交換であれば、日程に余裕を持てます。2〜3社から見積もりを取り、総額と提案の内容を比較することをおすすめします。今回の4社はいずれも全国対応型で、川西市からも依頼できます（対応エリアは「兵庫県」としての一次確認値のため、詳細条件は各社へご確認ください）。寸法と現在の症状を同じ条件で伝えることで、取り扱いの可否と金額の差を比較しやすくなります。関西エリアでは鍵猿も候補となります。",
  },
];

const faqs: AreaFaq[] = [
  {
    q: "川西市の鍵開け料金の相場はいくらですか？",
    a: "当サイトが一次確認した各社の公式表示では、鍵開けの基本料金はカギ110番11,000円〜、鍵のレスキュー6,600円〜（別途出張料4,400〜8,800円）（いずれも税込）、鍵の生活救急車8,800円〜、カギの救急車は公式目安11,000〜44,000円です。ただし、これらは最低価格または目安であり、鍵の種類（ディンプルキー等）・時間帯・出張距離で総額は変わります。交換まで進める場合は選ぶ錠で部材費が変わるため、寸法と型番を伝えたうえで、総額の見積もりを取ることをおすすめします。",
    link: { href: "/ryokin/", label: "料金相場の詳細はこちら" },
  },
  {
    q: "川西市で鍵交換を業者に頼むといくらかかりますか？",
    a: "各社の公式表示（税込の最低額、2026年10月30日確認）では、鍵交換はカギ110番が部材費込14,300円〜、鍵の生活救急車が開きドアのシリンダーで11,000円＋部品代、鍵のレスキューが6,600円〜（部材費と出張料4,400〜8,800円は別）です。カギの救急車は公式サイトに一律の鍵交換料金の掲載がなく、加盟店の見積もりで決まります。部品代を含むかどうかが業者によって違うため、シリンダー代・作業料・出張料を含めた総額の見積もりで比べることをおすすめします。錠全体を交換する場合は、今の錠の取り付け寸法に収まるかどうかでも金額が変わります。",
    link: { href: "/kagiya-erabikata/", label: "鍵屋・鍵業者の選び方はこちら" },
  },
  {
    q: "好きな錠に自由に替えられますか？",
    a: "扉には錠を収める彫り込みと、ノブや鍵を通す穴がすでに開いています。新しい錠がそこに収まらない場合は、扉を削るか穴を開け直すことになります。まずは現在の錠の寸法を測り、その範囲で取り付け可能な候補を提示してもらってください。",
    link: { href: "/joumae-type-zukan/", label: "錠前の種類図鑑はこちら" },
  },
  {
    q: "測っておくとよい寸法はどこですか？",
    a: "扉の端から鍵穴の中心までの距離、扉の側面に見える金属板の縦横の寸法、扉の厚みの3つです。正確でなくても構いません。あわせて、その金属板にメーカー名や型番が刻まれていないかもご確認ください。読み取れない場合は写真を撮っておくと、現地での判断が早くなります。",
  },
  {
    q: "錠全体ではなく鍵穴だけ替えることはできますか？",
    a: "動きの悪さの原因が鍵穴の側にある場合は、その部分だけを交換して改善することがあります。防犯性の向上が目的であれば、鍵穴の部分をより複雑な構造のものに交換するだけで目的を達成できる場合もあります。錠の本体やノブに問題がなければ、費用も工期も抑えられます。",
    link: { href: "/cylinder-koukan-diy/", label: "シリンダー交換のDIYはこちら" },
  },
  {
    q: "扉を削る加工はどこまでできますか？",
    a: "扉の材質と厚みによります。金属の扉では難しいこともあります。賃貸や集合住宅では、加工の前に管理側の確認が必要です。加工が難しい場合は、寸法の合う錠を探すか、部品を追加して補う方法を検討することになります。",
    link: { href: "/hojo-jou/", label: "補助錠の選び方はこちら" },
  },
  {
    q: "川西市は「鍵猿」にも依頼できますか？",
    a: "鍵猿は大阪に本社を置くSLS株式会社が運営し、全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）に対応するサービスです。下請けを使わない自社施工で、鍵開けは8,800円〜（税込）、基本料・見積料・出張料は0円、1年間の無料工事保証・無償商品保証があります。電話受付は8:00〜23:00のため、深夜に新規で連絡する場合は受付時間に注意してください。対応可否・料金・到着目安は依頼時に必ずご確認ください。",
    link: { href: "/agents/kagizaru/", label: "鍵猿の詳細ページはこちら" },
  },
  {
    q: "深夜や早朝でも川西市に来てくれますか？",
    a: "カギ110番・鍵のレスキューは24時間365日受付を掲げています。深夜帯は割増料金や到着時間の変動が生じる場合があるため、電話の際に深夜料金の有無と到着目安を確認してから依頼することをおすすめします。なお各社の対応エリアは「兵庫県」としての一次確認値のため、川西市での詳細は依頼時に各社へご確認ください。",
  },
];

// 強調ハイライト（BEST-FIT型の下線マーカーを現サイト配色で）
function Hl({ children }: { children: React.ReactNode }) {
  return (
    <strong className="font-bold bg-[linear-gradient(transparent_65%,rgba(255,152,0,0.30)_65%)]">
      {children}
    </strong>
  );
}

// h2（BEST-FIT型：グレー地＋左グラデーションボーダー）
function H2({ id, num, children }: { id: string; num: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 mt-14 mb-6 bg-[#EAF1F8] border-l-[6px] border-transparent pl-5 pr-4 py-3 text-lg md:text-2xl font-black leading-snug tracking-wide text-foreground"
      style={{ borderImage: "linear-gradient(to bottom, #1B4F8A, #3E86C9) 1" }}
    >
      {num}｜{children}
    </h2>
  );
}

// h4（左に縦グラデーションバー）
function H4({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="relative pl-4 mt-8 mb-3 text-sm md:text-lg font-bold text-foreground">
      <span
        className="absolute left-0 top-0 bottom-0 w-[4px] rounded-l-[2px]"
        style={{ background: "linear-gradient(180deg, #1B4F8A 0%, #3E86C9 100%)" }}
      />
      {children}
    </h4>
  );
}

export default function AreaPageKawanishi() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】川西市の鍵開け・鍵交換業者おすすめ4選｜交換する錠を同じ型にするか別の型にするかの決め方も解説する鍵屋比較",
    description:
      "川西市で鍵開け・鍵交換を依頼できる鍵業者4社を、料金・受付時間の一次確認値で比較。錠の取り付け寸法による制約、同じ型と別の型の選び方、シリンダーのみを交換する選択肢も解説します。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-09-28T00:00:00+09:00",
    dateModified: `${UPDATED_ISO}T00:00:00+09:00`,
    author: { "@type": "Organization", name: "鍵トラブルナビ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "鍵トラブルナビ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "鍵トラブルナビ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "川西市の鍵開け・鍵交換業者おすすめ4選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#koukan",
      label: "1｜川西市で鍵交換を頼む場合の料金・鍵の選び方・流れ",
      sub: [
        { href: "#koukan-ryokin", label: "鍵交換の料金（各社の公式表示）" },
        { href: "#cp", label: "交換する鍵の選び方（兵庫県警察・警察庁の案内）" },
        { href: "#nagare", label: "川西市で鍵交換を依頼する流れ" },
      ],
    },
    {
      href: "#top5",
      label: "2｜川西市で依頼できるおすすめの鍵業者4選",
      sub: [
        { href: "#hikaku", label: "川西市の鍵業者の一覧比較表" },
        ...agents.map((a) => ({ href: `#${a.id}`, label: `${a.num}｜【${a.catch}】${a.name}` })),
      ],
    },
    { href: "#isogi", label: "3｜急いで鍵開けを依頼したい場合" },
    { href: "#shinya", label: "4｜深夜・早朝のトラブルの場合" },
    { href: "#meikaku", label: "5｜料金を事前に確認したい場合" },
    { href: "#jisha", label: "6｜自社スタッフによる対応を希望する場合" },
    { href: "#kawanishi-tips", label: "7｜川西市で鍵業者に依頼する前の確認事項（交換する錠を「今と同じ型」にするか「別の型」にするかの判断と、取り付け寸法による制約）" },
    { href: "#chiiki", label: `8｜${facts.title}` },
    { href: "#erabikata", label: "9｜鍵業者の選び方" },
    { href: "#faq", label: "10｜川西市の鍵業者でよくある質問" },
    { href: "#matome", label: "11｜まとめ" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-white text-foreground">
        <div className="mx-auto max-w-4xl px-4 pt-4 pb-12 md:pb-16">
          {/* パンくず */}
          <nav aria-label="パンくず" className="text-xs text-text-muted mb-4">
            <ol className="flex flex-wrap gap-1">
              <li>
                <Link href="/" className="hover:underline">鍵トラブルナビ</Link>
              </li>
              <li>/</li>
              <li className="text-foreground">川西市の鍵開け・鍵交換業者おすすめ4選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-foreground">
              【2026年最新】川西市の鍵開け・鍵交換業者おすすめ4選｜交換する錠を同じ型にするか別の型にするかの決め方も解説する鍵屋比較
            </h1>
            <div>
              <span className="inline-block rounded-[2px] bg-primary px-2 py-1 text-xs font-bold tracking-wide text-white">
                エリア別 鍵業者まとめ
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold tracking-wide text-text-muted">
              <span>
                更新日：<time dateTime={UPDATED_ISO}>{UPDATED}</time>
              </span>
              <span>PR掲載も含みます</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {["川西市", "錠前交換", "取り付け寸法", "シリンダー交換", "業者比較"].map((t) => (
                <li
                  key={t}
                  className="rounded-[2px] border border-border bg-white px-3 py-1.5 text-xs md:text-sm font-bold tracking-wide text-foreground shadow-[0px_2px_2px_0px_rgba(0,0,0,0.12)]"
                >
                  {t}
                </li>
              ))}
            </ul>
            <figure className="overflow-hidden rounded-[2px]">
              <Image
                src="/images/kv-top.jpg"
                alt="川西市の鍵開け・鍵交換業者の比較"
                width={1024}
                height={1024}
                className="w-full h-52 md:h-72 object-cover"
                priority
              />
            </figure>
          </header>

          {/* 導入文 */}
          <div className="mt-6 leading-loose text-foreground">
            <p className="mb-4">
              川西市で鍵交換を考えている場合は、兵庫県警察が公表している市ごとの被害件数と、警察が挙げている玄関の防犯対策が判断の材料になります。兵庫県警察「市区町別主な刑法犯認知状況（令和7年中・生活安全企画課調べ）」によると、令和7年中の川西市の認知件数は、空き巣が10件、忍込みが2件でした。
            </p>
            <p className="mb-4">
              兵庫県警察は、犯人は無施錠の玄関などから侵入したり、窓ガラスを割って侵入したりするとして、玄関などの出入り口の対策に、確実な戸締りと、防犯性能の高い建物部品（ドア、錠など）や補助錠の取り付けを挙げています。業者に鍵交換を頼むときは、交換後のシリンダーが<Link href="/cp-nintei-jou/" className="text-primary underline">CP部品</Link>かどうかを見積もりの段階で確認してください。川西市内から依頼できる業者4社は、下の比較表にまとめています。
            </p>
            <p className="mb-4 text-xs text-text-muted leading-relaxed">
              出典：
              <a href="https://www.police.pref.hyogo.lg.jp/seikatu/gaitou/statis/data/R07.pdf" className="underline" target="_blank" rel="noopener noreferrer">兵庫県警察「市区町別主な刑法犯認知状況（令和7年中）」（PDF）</a>
              ／
              <a href="https://www.police.pref.hyogo.lg.jp/seikatu/akisu/index.htm" className="underline" target="_blank" rel="noopener noreferrer">兵庫県警察「泥棒や強盗などの侵入を防ぎましょう！」</a>
              。いずれも2026年11月28日確認。
            </p>
            <p className="mb-4">
              川西市は兵庫県の南東部にあり、能勢電鉄と阪急・JRの沿線に住宅地が広がるまちです。建築年代の異なる住宅が並び、玄関に付いている錠の形もさまざまです。防犯性を上げたい、動きが悪いため交換したいといった理由で業者に相談すると、最初に、今の錠と同じ寸法で収まる製品を探すよう案内されることが一般的です。
            </p>
            <p>
              本記事では、川西市内から依頼できる主要な鍵業者4社を、当サイト編集部が各社公式サイト等で一次確認した料金・受付時間・運営会社の情報だけで比較しました。あわせて、錠の交換に伴う取り付け寸法の制約、同じ型と別の型の選び方、シリンダーのみを交換する方法について整理しています。
            </p>
          </div>

          {/* Contents 目次ボックス */}
          <nav
            aria-label="目次"
            className="mt-10 grid gap-4 rounded-[2px] border border-border px-5 py-8 md:gap-6 md:px-16 md:py-10"
          >
            <div className="text-2xl md:text-[32px] font-bold">
              <span className="bg-gradient-to-r from-primary to-[#3E86C9] bg-clip-text text-transparent">
                Contents
              </span>
            </div>
            <ol className="grid gap-2">
              {toc.map((item) => (
                <li key={item.href} className="grid gap-2">
                  <a
                    href={item.href}
                    className="w-fit text-sm md:text-base font-bold tracking-wide leading-relaxed hover:underline"
                  >
                    {item.label}
                  </a>
                  {item.sub && (
                    <ol className="grid gap-2 pl-4 md:pl-8">
                      {item.sub.map((s) => (
                        <li key={s.href}>
                          <a
                            href={s.href}
                            className="w-fit text-xs md:text-sm tracking-wide leading-relaxed hover:underline"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* 1｜鍵交換 */}
          <H2 id="koukan" num="1">川西市で鍵交換を頼む場合の料金・鍵の選び方・流れ</H2>
          <p className="leading-loose mb-6">
            川西市で玄関の鍵交換を業者に頼む場合、費用は業者の料金体系（部品代を含むか・出張料が別か）と、交換するシリンダーの種類で決まります。ここでは、各社の公式表示の料金、兵庫県警察が案内する防犯性能の高い錠（CP部品）、依頼の流れを順にまとめます。錠全体を今と同じ型にするか別の型にするかの判断は、7章で詳しく扱っています。
          </p>

          <h3 id="koukan-ryokin" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            鍵交換の料金（各社の公式表示）
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">業者名</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">鍵交換の料金（税込・最低額）</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">部品代・出張料</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { slug: "kagi110ban", name: "カギ110番", price: "14,300円〜（ご自宅の鍵交換）", note: "部材費込。交通費は別途かかる場合あり" },
                  { slug: "seikatsu-kyukyusha", name: "鍵の生活救急車", price: "11,000円＋部品代（開きドアのシリンダー）", note: "部品代は別。引き戸錠のシリンダーは16,500円＋部品代" },
                  { slug: "kagi-rescue", name: "鍵のレスキュー", price: "6,600円〜", note: "部材費は別。出張料4,400〜8,800円（地域により異なる）" },
                  { slug: "kagi-kyukyusha", name: "カギの救急車", price: "加盟店の見積もり", note: "公式サイトに一律の鍵交換料金の掲載なし" },
                ].map((r, i) => (
                  <tr key={r.slug} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <td className="border border-border px-3 py-2 font-bold whitespace-nowrap">
                      <Link href={`/agents/${r.slug}/`} className="text-primary underline">{r.name}</Link>
                    </td>
                    <td className="border border-border px-3 py-2">{r.price}</td>
                    <td className="border border-border px-3 py-2">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-4">
            出典：
            <a href="https://www.kagi110ban.jp/price/" target="_blank" rel="noopener noreferrer" className="text-primary underline">カギ110番 料金</a>
            ・
            <a href="https://kagi-help.com/price" target="_blank" rel="noopener noreferrer" className="text-primary underline">鍵の生活救急車 料金表</a>
            ・
            <a href="https://www.kagi110qq.co.jp/price/price.html" target="_blank" rel="noopener noreferrer" className="text-primary underline">鍵のレスキュー 料金</a>
            ・
            <a href="https://www.kagi110qq.co.jp/about/transaction.html" target="_blank" rel="noopener noreferrer" className="text-primary underline">同 特定商取引法上の表記</a>
            ・
            <a href="https://www.kagi1109948.com/service/koukan/" target="_blank" rel="noopener noreferrer" className="text-primary underline">カギの救急車 カギの交換/取付</a>
            （いずれも2026年10月30日確認）
          </p>
          <p className="leading-loose mb-10 text-sm">
            部品代を含むかどうかが社によって違うため、広告の金額だけで比べず<Hl>「シリンダー代・作業料・出張料を含めた総額」で見積もりを比べる</Hl>ことをおすすめします。急ぎでない鍵交換は、2〜3社に同じ条件（扉の数・シリンダーの種類・取り付け寸法）で見積もりを取って比べてください。賃貸の場合の費用負担は<Link href="/chintai-kagi-koukan-hiyou/" className="text-primary underline">賃貸の鍵交換費用</Link>、業者の選び方の一般的な確認点は<Link href="/kagiya-erabikata/" className="text-primary underline">鍵屋・鍵業者の選び方</Link>で解説しています。
          </p>

          <h3 id="cp" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            交換する鍵の選び方（兵庫県警察・警察庁の案内）
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <p className="leading-loose mb-4">
            兵庫県警察が掲載している警察庁のリーフレット「防犯建物部品について」では、ピッキングやドア錠のこじ破りなどを始めてから侵入できるまでの時間（抵抗時間）が<Hl>5分以上と試験で確認された建物部品が「防犯性能の高い建物部品」（CP部品）</Hl>として公表されていると説明しています。侵入に手間取ってあきらめる時間について「2分を超えて5分以内」と答えた被疑者が51.4％（「2分以内」は17.1％）だったという調査を紹介し、5分耐えれば約7割があきらめるとしています。一方で、CP部品も侵入を完全に防ぐものではないと注意書きがあります。
          </p>
          <p className="leading-loose mb-4">
            見積もりを取る際は、<Hl>交換後のシリンダーがCP部品かどうか</Hl>を業者に確認してください。CP部品の詳細は<Link href="/cp-nintei-jou/" className="text-primary underline">CP認定錠の解説</Link>をご覧ください。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<a href="https://www.police.pref.hyogo.lg.jp/seikatu/akisu/image/leaflet_cp.pdf" target="_blank" rel="noopener noreferrer" className="text-primary underline">兵庫県警察「防犯建物部品について」（警察庁リーフレット・PDF）</a>（2026年10月30日確認）
          </p>

          <h3 id="nagare" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            川西市で鍵交換を依頼する流れ
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <ol className="leading-loose mb-10 list-decimal pl-6 space-y-2">
            <li>賃貸の場合は、業者に連絡する前に管理会社・大家の許可を得る</li>
            <li>扉の数・現在のシリンダーの種類（刻みキー・ディンプルキー等）と、扉の端から鍵穴の中心までの距離・扉の厚みを確認する</li>
            <li>2〜3社に同じ条件で、部品代・作業料・出張料を含めた総額の見積もりを取る（錠全体か鍵穴だけかで分けてもらう）</li>
            <li>作業後は、領収書と新しい鍵の本数を確認して保管する</li>
          </ol>

          {/* 1｜業者一覧 */}
          <H2 id="top5" num="2">川西市で依頼できるおすすめの鍵業者4選</H2>
          <p className="leading-loose mb-2">
            川西市内から依頼できる主要な鍵業者4社を紹介します。掲載している料金・受付時間・運営会社は、いずれも編集部が各社公式サイト等で一次確認した値です（確認日は各社の欄に記載）。各社の対応エリアは「兵庫県」としての一次確認値のため、川西市での詳細な対応可否・条件は依頼時に各社へご確認ください。実際の総額は鍵の種類・時間帯・出張距離で変わるため、必ず作業前に見積もりで確認してください。
          </p>
          <p className="text-sm text-text-muted mb-8">
            ※川西市を含む関西エリアでは、全国（6県を除く）に対応する<Link href="/agents/kagizaru/" className="text-primary underline">鍵猿</Link>も選択肢になります（<Link href="/area/kobe/" className="text-primary underline">神戸版の比較記事</Link>に掲載しています）。近隣エリアの比較は<Link href="/area/itami/" className="text-primary underline">伊丹市版</Link>・<Link href="/area/takarazuka/" className="text-primary underline">宝塚市版</Link>もご覧ください。
          </p>

          <h3 id="hikaku" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            川西市の鍵業者の一覧比較表
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">業者名</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">鍵開け料金（一次確認値）</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">受付・スピード</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">特徴</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={r.slug} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                    <td className="border border-border px-3 py-2 font-bold whitespace-nowrap">
                      <Link href={`/agents/${r.slug}/`} className="text-primary underline">
                        {r.name}
                      </Link>
                      {hasAff(r.slug) && (
                        <span className="block mt-1">
                          <AffText slug={r.slug} variant="small" label="公式サイト" />
                        </span>
                      )}
                    </td>
                    <td className="border border-border px-3 py-2">{r.price}</td>
                    <td className="border border-border px-3 py-2">{r.time}</td>
                    <td className="border border-border px-3 py-2">{r.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mb-10">
            ※料金は各社公式サイト等の一次確認値（最低価格・目安）です。鍵の種類・時間帯・出張距離により総額は変動します。
          </p>

          {/* 各社カード */}
          {agents.map((a) => (
            <section key={a.id} id={a.id} className="scroll-mt-20 mb-16">
              <h3 className="relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold leading-snug text-foreground">
                {a.num}｜【{a.catch}】{a.name}
                <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
              </h3>

              <AgentIntro slug={a.slug} name={a.name}>{a.intro}</AgentIntro>

              <H4>このような方におすすめです</H4>
              <div className="rounded-[2px] bg-[#EFF3F8] px-5 py-4 md:px-6">
                <ul className="text-xs md:text-sm leading-[1.9] tracking-wide">
                  {a.recommend.map((r) => (
                    <li key={r}>・{r}</li>
                  ))}
                </ul>
              </div>

              <H4>料金／内容</H4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {a.table.map((row, i) => (
                      <tr key={row.k} className={i % 2 === 1 ? "bg-[#F5F8FC]" : "bg-white"}>
                        <th className="border border-border px-3 py-2 whitespace-nowrap bg-[#EAF1F8] text-left font-bold w-32 md:w-40">
                          {row.k}
                        </th>
                        <td className="border border-border px-3 py-2">
                          <span className="font-bold">{row.v}</span>
                          {row.note && (
                            <span className="block text-xs text-text-muted mt-1">{row.note}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <H4>編集部の一次確認メモ（{a.memoDate}）</H4>
              <div className="rounded-[2px] border border-border bg-white px-5 py-4 md:px-6">
                <p className="text-xs md:text-sm leading-relaxed text-foreground">{a.memo}</p>
              </div>

              {hasAff(a.slug) && (
                <div className="mt-6 flex flex-col items-center gap-3">
                  <AffBanner slug={a.slug} />
                  <AffText slug={a.slug} variant="button" label={`${a.name}の公式サイトで無料相談`} />
                </div>
              )}
              <div className="mt-6">
                <Link
                  href={`/agents/${a.slug}/`}
                  className="block w-full md:w-80 mx-auto rounded-[2px] bg-primary hover:bg-primary-dark transition-colors px-4 py-4 text-center text-[15px] font-bold text-white"
                >
                  {a.name}の詳細ページを見る
                </Link>
              </div>
            </section>
          ))}

          {/* 2｜急ぎ */}
          <H2 id="isogi" num="3">川西市で急いで鍵開けを依頼したい場合</H2>
          <p className="leading-loose mb-4">
            動きの悪い錠を使い続けていると、ある日まったく回らなくなることがあります。その場合は、交換よりも先に解錠が必要になります。駆けつけ時間の目安を公表している業者としては、<Hl>カギ110番が電話一本で最短5分の手配</Hl>（全国47都道府県の加盟店ネットワークから近隣の業者を手配する仕組み）を掲げています。
          </p>
          <p className="leading-loose mb-4 text-sm text-text-muted">
            ※いずれも「最短」の目安であり、拠点からの距離・交通状況・繁忙状況で到着時間は変わります。急ぎの場合も、電話の際に到着目安を確認してから依頼することをおすすめします。
          </p>

          {/* 3｜深夜 */}
          <H2 id="shinya" num="4">深夜・早朝の鍵トラブルの場合</H2>
          <p className="leading-loose mb-4">
            家に入れないまま夜を越すかどうかは、早い時間に判断する必要があります。帰宅した時点で錠が動かなくなると、その日のうちに解錠を依頼するかどうかを判断しなければなりません。一次確認値では<Hl>カギ110番・鍵のレスキューが24時間365日受付</Hl>を掲げています。
          </p>
          <p className="leading-loose mb-4 text-sm text-text-muted">
            ※24時間受付の業者でも、深夜帯は割増料金が加わる場合や、到着時間が変動する場合があります。電話の際に深夜料金の有無と総額を確認してから依頼することをおすすめします。
          </p>

          {/* 4｜料金明確 */}
          <H2 id="meikaku" num="5">料金を事前に確認したい場合</H2>
          <p className="leading-loose mb-4">
            錠の交換は、選ぶ製品によって部材費が大きく変わります。そのため、作業前に総額を示す方針の業者かどうかが重要になります。<Hl>鍵のレスキューは鍵開け6,600円〜（税込）と出張料4,400〜8,800円（税込・地域により異なる）を公式サイトで分けて公開</Hl>しています。また、<Hl>鍵の生活救急車は出張・見積もり・キャンセルが無料</Hl>のため、提示された金額を見てから依頼するかどうかを判断できます。
          </p>
          <p className="leading-loose mb-4">
            どの業者に依頼する場合も、作業前に出張料・部材費・深夜割増まで含めた総額の見積もりをご確認ください。料金の目安は<Link href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場ページ</Link>で解説しています。
          </p>

          {/* 5｜自社スタッフ */}
          <H2 id="jisha" num="6">自社スタッフによる対応を希望する場合</H2>
          <p className="leading-loose mb-4">
            鍵業者には、依頼を受けて加盟店を手配する「紹介型」と、自社のスタッフが直接対応する「自社対応型」があります。紹介型は対応範囲が広い一方、店舗によって技術・対応に差が出ることがあります。取り付け寸法は、現場で扉を確認しなければ確定しません。採寸できる担当者が来るかどうか、寸法が合わなかった場合の対応を、電話の段階で確認しておくことをおすすめします。
          </p>

          {/* 6｜エリア特有 */}
          <H2 id="kawanishi-tips" num="7">川西市で鍵業者に依頼する前の確認事項（交換する錠を「今と同じ型」にするか「別の型」にするかの判断と、取り付け寸法による制約）</H2>
          <p className="leading-loose mb-4">
            錠を交換する際、最初に制約となるのが寸法です。<Hl>扉には、錠を収めるための彫り込みと、ノブや鍵を通すための穴がすでに開いています</Hl>。新しい錠がそこに収まらない場合は、扉を削るか、穴を埋めて開け直すことになります。そのため業者は、まず現在の錠の寸法を測ります。主な測定箇所は、扉の端から鍵穴の中心までの距離（バックセット）、扉の側面に見える金属板（フロント）の縦横の寸法、扉の厚みです。錠の分類は<Link href="/joumae-type-zukan/" className="text-primary underline">錠前の種類図鑑</Link>で確かめられます。
          </p>
          <p className="leading-loose mb-4">
            寸法が分かると、選べる範囲が決まります。<Hl>最も確実に収まるのは、同じメーカーの同じ型</Hl>です。次に、同じメーカーの後継の型が候補となります。後継の型は取り付け寸法が引き継がれていることが多く、扉を加工せずに済む場合があります。別のメーカーの錠でも、寸法が合えば取り付けられます。合わない場合は、扉の加工が必要です。加工できるかどうかは扉の材質と厚みで変わり、金属の扉では難しいこともあります。賃貸や集合住宅では、加工の前に管理側の確認が必要です。
          </p>
          <p className="leading-loose mb-4">
            もうひとつの選択肢として、<Hl>錠全体ではなく、鍵を差す部分だけを交換する方法があります</Hl>。動きの悪さの原因が鍵穴の側にある場合は、その部分だけを交換して改善することがあります。防犯性の向上が目的であれば、この部分をより複雑な構造のものに交換するだけで目的を達成できる場合もあります。錠の本体やノブに問題がなければ、こちらのほうが費用も工期も抑えられます。一方、扉が閉まりきらない、ノブが空回りするといった症状の場合は、鍵穴だけを交換しても解決しません。ご自身で交換できる範囲は<Link href="/cylinder-koukan-diy/" className="text-primary underline">シリンダー交換のDIY</Link>、ノブまわりの不調は<Link href="/doorknob-koukan/" className="text-primary underline">ドアノブ・ラッチの故障と交換</Link>で扱っています。
          </p>
          <p className="leading-loose mb-4">
            交換後のことも考慮が必要です。<Hl>同じ型で交換すると、同程度の年数が経過した時点で再び同じ相談をすることになります</Hl>。別の型に交換すると初期費用は増えますが、その分、選べる性能の幅が広がります。鍵の複製のしにくさを重視する場合は、鍵の面にくぼみが並んだ構造のものが候補となり、部品を追加して補う方法もあります。どこまでの性能を求めるかは各家庭の事情によりますが、寸法の制約の中で何を選べるのかを業者に確認してから決めることをおすすめします。複雑な鍵の特徴は<Link href="/dimple-key/" className="text-primary underline">ディンプルキーの解説</Link>、部品を足す選択肢は<Link href="/hojo-jou/" className="text-primary underline">補助錠の選び方</Link>にまとめています。
          </p>

          {/* 8｜市区の公式情報 */}
          <H2 id="chiiki" num="8">{facts.title}</H2>
          <AreaLocalFacts facts={facts} checked="2026年12月17日" />

          {/* 7｜選び方 */}
          <H2 id="erabikata" num="9">川西市の鍵業者の選び方</H2>
          <p className="leading-loose mb-6">
            鍵業者を選ぶ際は、次の4つの手順で確認することをおすすめします。錠の交換は、寸法の確認が済んでいるかどうかで進め方が変わります。
          </p>
          {steps.map((s) => (
            <section key={s.t} className="mb-8">
              <h3 className="relative pb-3 mb-4 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
                {s.t}
                <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
              </h3>
              <p className="leading-loose text-sm md:text-base">{s.b}</p>
            </section>
          ))}
          <p className="leading-loose mb-8 text-sm md:text-base">
            電話で確認する質問（総額・断った場合の費用・運営会社・到着時刻）と、作業前・支払い時の確認事項は、地域を問わない<Link href="/kagiya-erabikata/" className="text-primary underline">鍵屋・鍵業者の選び方チェックリスト</Link>にまとめています（国民生活センターの出張解錠の相談事例にもとづく）。
          </p>

          {/* 8｜FAQ */}
          <H2 id="faq" num="10">川西市の鍵業者でよくある質問</H2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-[2px] border border-border">
                <p className="flex gap-3 px-5 py-4 font-bold text-foreground bg-[#EFF3F8]">
                  <span className="text-primary shrink-0">Q.</span>
                  {f.q}
                </p>
                <p className="flex gap-3 px-5 py-4 text-sm leading-relaxed">
                  <span className="text-accent font-bold shrink-0">A.</span>
                  <span>
                    {f.a}
                    {f.link && (
                      <>
                        {" "}
                        <Link href={f.link.href} className="text-primary underline">{f.link.label}</Link>
                      </>
                    )}
                  </span>
                </p>
              </div>
            ))}
          </div>

          {/* 9｜まとめ */}
          <H2 id="matome" num="11">まとめ</H2>
          <p className="leading-loose mb-4">
            川西市で鍵開け・鍵交換を依頼できる主要4社を、一次確認した料金・受付時間・運営会社の情報で比較しました。到着の早さを重視する場合はカギ110番、深夜・早朝の受付を重視する場合はカギ110番・鍵のレスキュー、料金の明確さを重視する場合は鍵のレスキューというように、目的によって適した業者は異なります。
          </p>
          <p className="leading-loose mb-8">
            錠の交換では、好みの製品を自由に選ぶのではなく、扉に収まるものを選ぶ必要があります。まず寸法を測り、同型・後継型・別型・鍵穴のみの4通りで見積もりを分けてもらいます。加工が必要な場合は、可否と費用を確認します。そのうえで、同じ型で交換するのか、性能の選択肢を広げるのかを決めます。この順番で検討することで、無理のない選び方ができます。本記事の一次確認値を参考に、目的と予算に合った業者をお選びください。
          </p>
          <div className="rounded-[2px] bg-primary text-white p-6 text-center">
            <p className="font-bold text-lg mb-2">鍵のトラブルでお困りの方へ</p>
            <p className="text-white/80 text-sm mb-4">各社の詳細ページと料金の一次確認値を比較し、条件に合う業者をお選びください。</p>
            <Link
              href="/agents/"
              className="inline-block rounded-[2px] bg-secondary hover:bg-secondary-dark transition-colors px-8 py-3 font-bold text-white"
            >
              鍵業者の一覧・比較を見る
            </Link>
          </div>

          {/* タグ */}
          <div className="mt-12">
            <p className="text-sm font-bold text-text-muted mb-3">タグ</p>
            <ul className="flex flex-wrap gap-2">
              {["川西市", "錠前の型", "取り付け寸法", "シリンダーのみ交換", "扉の加工", "エリア別"].map((t) => (
                <li
                  key={t}
                  className="rounded-[2px] border border-border bg-white px-3 py-1.5 text-xs md:text-sm font-bold tracking-wide text-foreground shadow-[0px_2px_2px_0px_rgba(0,0,0,0.12)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 他エリア */}
          <div className="mt-10">
            <p className="text-sm font-bold text-text-muted mb-3">他エリアの鍵業者まとめ</p>
            <ul className="grid gap-3 md:grid-cols-3">
              {[
                { href: "/area/itami/", label: "伊丹市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/takarazuka/", label: "宝塚市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/amagasaki/", label: "尼崎市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/nishinomiya/", label: "西宮市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kobe/", label: "神戸の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/kobe-chuo/", label: "神戸市中央区の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/toyonaka/", label: "豊中市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/suita/", label: "吹田市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/osaka/", label: "大阪の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/osaka-kita/", label: "大阪市北区の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/sanda/", label: "三田市の鍵開け・鍵交換業者おすすめ4選" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-[2px] border border-border bg-white px-4 py-3 text-sm font-bold text-primary hover:bg-[#F5F8FC] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 関連記事 */}
          <div className="mt-10">
            <p className="text-sm font-bold text-text-muted mb-3">関連記事</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {[
                { href: "/cylinder-koukan-diy/", label: "シリンダー交換のDIY" },
                { href: "/joumae-type-zukan/", label: "錠前の種類図鑑" },
                { href: "/doorknob-koukan/", label: "ドアノブ・ラッチの故障と交換" },
                { href: "/dimple-key/", label: "ディンプルキーの解説" },
                { href: "/hojo-jou/", label: "補助錠の選び方" },
                { href: "/kagi-koukan-timing/", label: "鍵交換のタイミング" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-[2px] border border-border bg-white px-4 py-3 text-sm font-bold text-primary hover:bg-[#F5F8FC] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </>
  );
}
