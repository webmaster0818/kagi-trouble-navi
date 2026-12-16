import AreaLocalFacts from "@/components/AreaLocalFacts";
import facts from "@/data/areaFacts/kobe.json";
import AgentIntro from "@/components/AgentIntro";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { AffBanner, AffText, hasAff } from "@/components/AffLink";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/area/kobe/";
const UPDATED = "2026年12月16日";
const UPDATED_ISO = "2026-12-16";

export const metadata: Metadata = {
  title: {
    absolute:
      "【2026年最新】神戸の鍵交換・鍵開け業者おすすめ5選｜鍵交換料金の比較と24時間対応の鍵屋｜鍵トラブルナビ",
  },
  description:
    "神戸で鍵交換を頼める5社の料金（カギ110番 部材費込14,300円〜・鍵猿 11,000円〜＋部品代ほか）を公式表示で比較。兵庫県警が案内する防犯性能の高い錠（CP部品）の選び方、鍵開けの料金と受付時間、依頼前の確認事項もまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】神戸の鍵交換・鍵開け業者おすすめ5選｜鍵交換料金の比較と24時間対応の鍵屋",
    description:
      "神戸で鍵交換・鍵開けを依頼できる鍵業者5社を、公式表示の料金・受付時間で比較。兵庫県警が案内する防犯性能の高い錠（CP部品）の選び方と、依頼前の確認事項も解説します。",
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
        で、24時間365日受付・電話一本で最短5分の手配を掲げています。全国47都道府県の加盟店ネットワークが対象のため、神戸市をはじめ兵庫県内の依頼でも近隣の加盟店が手配される仕組みです。見積もりは無料で、出張料・作業費・部材費を含めた金額を事前に提示する明朗会計を掲げています。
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
      { k: "対応エリア", v: "全国47都道府県（兵庫県対応）" },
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
  {
    id: "kagizaru",
    slug: "kagizaru",
    num: "1-5",
    catch: "全国対応・自社施工",
    name: "鍵猿",
    intro: (
      <>
        鍵猿（かぎざる）は、<Hl>大阪に本社を置くSLS株式会社が運営する鍵トラブル解決サービス</Hl>
        で、北海道から沖縄まで全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）に対応し、神戸市を含む兵庫県も対応エリアに含まれます。
        <Hl>下請けを使わない自社施工</Hl>
        （自社コールセンター＋自社スタッフによる施工体制）で、鍵開けは
        <Hl>8,800円〜（税込・玄関の鍵開けの目安）</Hl>
        。基本料・見積料・出張料はすべて0円で、作業前に合計金額を提示し追加請求しない明朗会計を掲げ、
        <Hl>1年間の無料工事保証・無償商品保証</Hl>
        があります。最短15分到着をうたい、防犯設備士も在籍しています。
      </>
    ),
    recommend: [
      "神戸・関西エリアで実績の多い業者に依頼したい方",
      "下請けではなく自社スタッフの施工にこだわる方",
      "作業後の保証（1年保証）を重視する方",
      "鍵交換と合わせて防犯面も相談したい方",
    ],
    table: [
      { k: "鍵開け料金", v: "8,800円〜（税込）", note: "玄関の鍵開けの目安。鍵交換は11,000円〜（税込）＋部品代" },
      { k: "受付時間", v: "電話受付8:00〜23:00", note: "施工は深夜・早朝も対応・365日年中無休" },
      { k: "会計方式", v: "基本料・見積料・出張料0円", note: "作業前に合計金額を提示・追加請求なし" },
      { k: "保証", v: "1年間の無料工事保証・無償商品保証" },
      { k: "施工体制", v: "自社施工（下請けなし）・防犯設備士在籍" },
      { k: "運営会社", v: "SLS株式会社（大阪本社）" },
    ],
    memo:
      "公式サイトで鍵開け8,800円〜（税込）、基本料・見積料・出張料0円、1年間の無料工事保証・無償商品保証、自社スタッフ施工を確認（2026年7月7日時点）。北海道から沖縄まで全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）に対応する一方、電話受付は8:00〜23:00のため、深夜に新規で電話する場合は受付時間に注意が必要です。夜間などは料金が上がる場合があるため、作業前に提示される合計金額を必ずご確認ください。",
    memoDate: "2026年7月7日確認",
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
        : a.id === "kagizaru"
          ? "電話受付8:00〜23:00（施工は深夜・早朝も対応）"
          : "24時間365日",
  point:
    a.id === "kagi110ban"
      ? "最短5分手配・全国47都道府県"
      : a.id === "seikatsu-kyukyusha"
        ? "料金表を公開・見積キャンセル無料"
          : a.id === "kagi-rescue"
            ? "料金表を公式公開・出張料4,400〜8,800円"
            : a.id === "kagi-kyukyusha"
              ? "作業前に総額見積もり（公式明記）"
              : "全国対応・自社施工・1年保証",
}));

const steps = [
  {
    t: "① 状況と鍵の種類を整理する",
    b: "「開かない」「なくした」「折れた」など状況と、玄関・車・金庫といった対象、ディンプルキーなど鍵の種類をメモしておくと、電話での見積もりの精度が上がります。オートロック付きマンションの場合は、エントランスに入れないのか、自室の鍵のトラブルなのかも区別してお伝えください。賃貸物件の場合は、業者より先に管理会社・大家へ連絡することが基本です。",
  },
  {
    t: "② 出張料・夜間料金を含めた総額の見積もりを取る",
    b: "広告に記載の「◯◯円〜」は最低価格であり、実際の金額は鍵の種類・出張距離・時間帯によって変わります。作業前に、出張料・部材費・深夜割増まで含めた総額を必ずご確認ください。見積もり無料・キャンセル無料の業者であれば、金額を確認したうえで依頼を見送ることもできます。",
  },
  {
    t: "③ 運営会社を確認する",
    b: "鍵業界には「カギ110番」「鍵の110番救急車」「カギの救急車」「カギの生活救急車」など名前のよく似たサービスが複数あり、運営会社はそれぞれ別です。依頼前にサービス名だけでなく運営会社名も確認することで、取り違えを防ぐことができます。",
  },
  {
    t: "④ 急ぎでなければ複数社を比較する",
    b: "神戸は全国型の業者に加えて自社施工の業者（鍵猿）も選択肢に入るエリアです。締め出しなどの緊急時以外は、2〜3社から見積もりを取り、総額・条件を比較することをおすすめします。金額に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "神戸の鍵開け料金の相場はいくらですか？",
    a: "当サイトが一次確認した各社の公式表示では、鍵開けの基本料金はカギ110番11,000円〜、鍵のレスキュー6,600円〜（別途出張料4,400〜8,800円）、鍵猿8,800円〜（いずれも税込）、鍵の生活救急車8,800円〜、カギの救急車は公式目安11,000〜44,000円です。ただし、これらは最低価格または目安であり、鍵の種類（ディンプルキー等）・時間帯・出張距離で総額は変わります。作業前に総額の見積もりを取ることをおすすめします。詳しくは鍵開け・鍵交換の料金相場ページで解説しています。",
  },
  {
    q: "神戸で玄関の鍵交換を頼むと料金はいくらですか？おすすめの業者は？",
    a: "各社の公式表示（いずれも税込の最低額・目安）では、鍵交換はカギ110番が部材費込14,300円〜、鍵の生活救急車が11,000円＋部品代、鍵猿が11,000円〜＋部品代、鍵のレスキューが6,600円〜（部材費・出張料4,400〜8,800円は別）、カギの救急車が公式目安11,000〜55,000円です。部品代を含むかどうかが業者によって異なるため、広告の金額だけで比較せず、シリンダー代を含めた総額で見積もりを比較してください。急ぎでない鍵交換は、神戸を含む関西で自社施工・1年保証の鍵猿と、全国型の2〜3社から見積もりを取って比較することをおすすめします。賃貸の場合は、交換前に管理会社・大家の許可が必要です。",
  },
  {
    q: "鍵猿は神戸で依頼できますか？",
    a: "はい。鍵猿は大阪に本社を置くSLS株式会社が運営し、北海道から沖縄まで全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）に対応するサービスで、神戸市を含む兵庫県も対応エリアに含まれます。下請けを使わない自社施工で、鍵開けは8,800円〜（税込）、基本料・見積料・出張料は0円、1年間の無料工事保証があります。電話受付は8:00〜23:00のため、深夜に新規で連絡する場合は受付時間に注意してください。",
  },
  {
    q: "オートロックのマンションで締め出されたら鍵業者を呼べば解決しますか？",
    a: "オートロックのエントランスは共用部のため、鍵業者が独断で開けることは基本的にできません。まずは管理会社・大家・管理人にご連絡ください。他の入居者の出入りに合わせて共連れで入ることは、トラブルの原因になるため避けてください。自室の鍵のトラブル（紛失・鍵開け）であれば鍵業者に依頼できます。オートロック物件で締め出しを防ぐ習慣は、オートロックの締め出し予防ページで解説しています。",
  },
  {
    q: "賃貸マンションで勝手に鍵交換してもよいですか？",
    a: "賃貸の鍵は大家・管理会社の管理物にあたるため、無断で交換すると契約違反となる恐れがあります。締め出しや紛失のときも、まず管理会社・大家にご連絡ください。合鍵やマスターキーで開けてもらえる場合があり、費用がかからずに済むこともあります。交換が必要な場合も、必ず事前に許可を得てから行ってください。",
  },
  {
    q: "神戸で鍵業者はどう選べばよいですか？選び方のポイントは？",
    a: "国民生活センターは、出張解錠サービスで広告の金額より大幅に高い料金を請求される相談が寄せられているとして、「○○円〜」などの安価な表示をうのみにせず、出張料やキャンセルした場合の金額も確認するよう呼びかけています（2024年11月19日公表）。そのうえで、次の点を確認して選ぶことをおすすめします。①電話の段階で鍵の種類・状況を伝え、出張料・時間帯の加算・部品代を含めた総額の目安と、到着後に見積もりを聞いて断った場合の費用（出張料・キャンセル料）を確認する。②到着後は作業前に見積もりを提示してもらい、金額に合意してから作業を始めてもらう。③鍵開けでは、居住者本人であることを確認する手順（身分証の提示など）があるかを確かめる。④運営会社名・所在地を確認し、領収書など会社名と金額が書かれた書面を受け取る。⑤賃貸物件は業者より先に管理会社・大家へ連絡する。日頃から自宅の鍵の種類やメーカーを確認し、依頼先の候補を調べておくと、緊急時に慌てずに済みます。作業後の請求に納得できない場合は、その場での支払いを断り、消費者ホットライン「188」で最寄りの消費生活センターに相談できます。",
  },
  {
    q: "悪質な鍵業者を見分けるにはどうすればよいですか？",
    a: "広告の最低価格だけで選ばず、作業前に出張料・部材費まで含めた総額の見積もりを提示してもらうこと、承諾のない追加請求がない方針かを確認すること、運営会社名を確認すること（似た名前の別業者が複数あります）が重要です。提示額に納得できない場合は、その場で即決せずに断り、複数社を比較することをおすすめします。",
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

export default function AreaKobePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】神戸の鍵交換・鍵開け業者おすすめ5選｜鍵交換料金の比較と24時間対応の鍵屋",
    description:
      "神戸で鍵開け・鍵交換を依頼できる鍵業者5社を、料金・受付時間の一次確認値で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-08-10T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "神戸の鍵交換・鍵開け業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#koukan",
      label: "1｜神戸で鍵交換を頼む場合の料金・鍵の選び方・流れ",
      sub: [
        { href: "#koukan-ryokin", label: "鍵交換の料金（各社の公式表示）" },
        { href: "#cp", label: "交換する鍵の選び方（兵庫県警の案内）" },
        { href: "#nagare", label: "神戸で鍵交換を依頼する流れ" },
      ],
    },
    {
      href: "#kobe6",
      label: "2｜神戸で依頼できるおすすめの鍵業者5選",
      sub: [
        { href: "#hikaku", label: "神戸の鍵業者の一覧比較表" },
        ...agents.map((a) => ({ href: `#${a.id}`, label: `${a.num}｜【${a.catch}】${a.name}` })),
      ],
    },
    { href: "#isogi", label: "3｜急いで鍵開けを依頼したい場合" },
    { href: "#shinya", label: "4｜深夜・早朝のトラブルの場合" },
    { href: "#meikaku", label: "5｜料金を事前に確認したい場合" },
    { href: "#jisha", label: "6｜自社施工・自社スタッフによる対応を希望する場合" },
    { href: "#kobe-tips", label: "7｜神戸で鍵業者に依頼する前の確認事項" },
    { href: "#chiiki", label: `8｜${facts.title}` },
    { href: "#erabikata", label: "9｜鍵業者の選び方" },
    { href: "#faq", label: "10｜神戸の鍵業者でよくある質問" },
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
              <li className="text-foreground">神戸の鍵交換・鍵開け業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-foreground">
              【2026年最新】神戸の鍵交換・鍵開け業者おすすめ5選｜鍵交換料金の比較と24時間対応の鍵屋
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
              {["神戸", "鍵開け", "鍵交換", "24時間対応", "業者比較"].map((t) => (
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
                alt="神戸の鍵開け・鍵交換業者の比較"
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
              神戸で鍵交換を考えている場合は、兵庫県警察が公表している数字と防犯の案内が判断の材料になります。兵庫県警察の「市区町別主な刑法犯認知状況」によると、令和7年中の神戸市の認知件数は空き巣69件・忍込み14件でした（兵庫県全体では空き巣318件・忍込み108件）。兵庫県警察は、犯人は無施錠の玄関などから侵入するとして、短時間の外出や在宅中も施錠すること、防犯性能の高い建物部品（ドア・錠など）や補助錠を取り付けることを防犯ポイントに挙げています。業者に鍵交換を頼むときは、交換後のシリンダーが<Link href="/cp-nintei-jou/" className="text-primary underline">CP部品</Link>かどうかを見積もりの段階で確認すると、県警の案内に沿った選び方になります。
            </p>
            <p className="mb-4 text-xs text-text-muted leading-relaxed">
              出典：
              <a href="https://www.police.pref.hyogo.lg.jp/seikatu/gaitou/statis/index.htm" className="underline" target="_blank" rel="noopener noreferrer">兵庫県警察「地域の犯罪情勢（市区町別刑法犯認知状況）」令和7年中（生活安全企画課調べ）</a>
              ／
              <a href="https://www.police.pref.hyogo.lg.jp/seikatu/akisu/index.htm" className="underline" target="_blank" rel="noopener noreferrer">兵庫県警察「泥棒や強盗などの侵入を防ぎましょう！」</a>
              。2026年11月23日確認。
            </p>
            <p className="mb-4">
              マンションのオートロックの外で鍵がないことに気づいた場合や、引っ越しを機に鍵を交換したい場合など、神戸で鍵トラブルにあったときに、どの業者に依頼すればよいか迷う方は少なくありません。神戸は大阪と同様に、全国展開の鍵業者に加えて大阪に本社を置く自社施工の業者（鍵猿）も選択肢に入るエリアです。また、オートロック付きマンションの締め出しでは、鍵業者に依頼する前に、業者が対応できる範囲を把握しておくことが大切です。
            </p>
            <p>
              本記事では、神戸市内から依頼できる主要な鍵業者5社を、当サイト編集部が各社公式サイト等で一次確認した料金・受付時間・運営会社の情報のみで比較しています。全国型4社に、自社施工の鍵猿を加えた5社です。急ぎ・深夜・料金重視・自社施工重視といった目的別の選び方や、オートロック物件で業者に依頼する前の確認事項もまとめています。鍵業者選びの参考としてご活用ください。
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
          <H2 id="koukan" num="1">神戸で鍵交換を頼む場合の料金・鍵の選び方・流れ</H2>
          <p className="leading-loose mb-6">
            神戸で玄関の鍵交換を業者に頼む場合、費用は業者の料金体系（部品代を含むか・出張料が別か）と、交換するシリンダーの種類で決まります。
            ここでは、各社の公式表示の料金、兵庫県警が案内する防犯性能の高い錠の選び方、依頼の流れを順にまとめます。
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
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">鍵交換の料金（税込・最低額／目安）</th>
                  <th className="border border-border px-3 py-2 whitespace-nowrap text-left">部品代・出張料</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { slug: "kagi110ban", name: "カギ110番", price: "14,300円〜", note: "部材費込" },
                  { slug: "seikatsu-kyukyusha", name: "鍵の生活救急車", price: "11,000円＋部品代", note: "部品代は別" },
                  { slug: "kagizaru", name: "鍵猿", price: "11,000円〜＋部品代", note: "部品代は別・自社施工・1年保証" },
                  { slug: "kagi-rescue", name: "鍵のレスキュー", price: "6,600円〜", note: "部材費・出張料4,400〜8,800円は別" },
                  { slug: "kagi-kyukyusha", name: "カギの救急車", price: "11,000〜55,000円（公式目安）", note: "実額は加盟店ごとに異なる" },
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
          <p className="leading-loose mb-10 text-sm">
            部品代を含むかどうかが社によって違うため、広告の金額だけで比べず<Hl>「シリンダー代を含めた総額」で見積もりを比べる</Hl>ことをおすすめします。
            急ぎでない鍵交換は、2〜3社に同じ条件（扉の数・シリンダーの種類）で見積もりを取って比べてください。
            賃貸の場合の費用負担は<Link href="/chintai-kagi-koukan-hiyou/" className="text-primary underline">賃貸の鍵交換費用</Link>で解説しています。
          </p>

          <h3 id="cp" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            交換する鍵の選び方（兵庫県警の案内）
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <p className="leading-loose mb-4">
            兵庫県警察は、玄関などの出入り口の防犯ポイントとして、確実な戸締りに加えて<Hl>防犯性能の高い建物部品（ドア、錠など）と補助錠の取り付け</Hl>を挙げています。
            防犯性能の高い建物部品は、警察庁・関係省庁と民間団体による「官民合同会議」が一定の防犯性能があると評価して目録に掲載したもので、共通の標章が「CPマーク」です。
          </p>
          <p className="leading-loose mb-4">
            官民合同会議は、侵入までに「5分」以上かかること等を防犯性能の基準としています。
            同ページでは、侵入をあきらめる時間について侵入窃盗の被疑者の約17％が「2分」、約51％が「2分を超えて5分以内」と答えた調査を紹介し、<Hl>建物部品が5分耐えれば約7割が侵入をあきらめる</Hl>と説明しています。
            鍵を交換する際は、<Hl>見積もりの段階で、交換するシリンダーがCP部品（CPマーク付き）かどうかを業者に確認</Hl>してください。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<a href="https://www.police.pref.hyogo.lg.jp/seikatu/akisu/index.htm" target="_blank" rel="noopener noreferrer" className="text-primary underline">兵庫県警察「泥棒や強盗などの侵入を防ぎましょう！」</a>（2026年10月26日確認）
          </p>

          <h3 id="nagare" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            神戸で鍵交換を依頼する流れ
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-primary to-[#3E86C9]" />
          </h3>
          <ol className="leading-loose mb-10 list-decimal pl-6 space-y-2">
            <li>賃貸の場合は、業者に連絡する前に管理会社・大家の許可を得る</li>
            <li>扉の数と今の鍵の種類（メーカー・刻みキーかディンプルキーか）を確認する</li>
            <li>2〜3社に同じ条件で、部品代・出張料を含めた総額の見積もりを取り、交換するシリンダーがCP部品かどうかも確認する</li>
            <li>金額に合意してから作業を始めてもらい、作業後は会社名と金額が書かれた領収書を受け取る</li>
          </ol>

          {/* 2｜5選 */}
          <H2 id="kobe6" num="2">神戸で依頼できるおすすめの鍵業者5選</H2>
          <p className="leading-loose mb-2">
            神戸市内から依頼できる主要な鍵業者5社を紹介します。掲載している料金・受付時間・運営会社は、いずれも編集部が各社公式サイト等で一次確認した値です（確認日は各社の欄に記載）。実際の総額は鍵の種類・時間帯・出張距離で変わるため、必ず作業前に見積もりで確認してください。
          </p>
          <p className="text-sm text-text-muted mb-8">
            ※同じ関西の<Link href="/area/osaka/" className="text-primary underline">大阪版</Link>・<Link href="/area/kyoto/" className="text-primary underline">京都版</Link>や、<Link href="/area/tokyo/" className="text-primary underline">東京版</Link>もご覧ください。
          </p>

          <h3 id="hikaku" className="scroll-mt-20 relative pb-3 mb-5 border-b-4 border-[#EAF1F8] text-base md:text-[22px] font-bold text-foreground">
            神戸の鍵業者の一覧比較表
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
          <H2 id="isogi" num="3">神戸で急いで鍵開けを依頼したい場合</H2>
          <p className="leading-loose mb-4">
            締め出しなどで急ぎの鍵開けが必要な場合は、駆けつけ時間の目安を公表している業者が候補になります。<Hl>自社施工の鍵猿は最短15分到着</Hl>を掲げています。また、<Hl>カギ110番は電話一本で最短5分の手配</Hl>（全国47都道府県の加盟店ネットワークから近隣の業者を手配する仕組み）を掲げています。
          </p>
          <p className="leading-loose mb-4 text-sm text-text-muted">
            ※いずれも「最短」の目安であり、拠点からの距離・交通状況・繁忙状況で到着時間は変わります。急ぎの場合も、電話の際に到着目安を確認してから依頼することをおすすめします。
          </p>

          {/* 3｜深夜 */}
          <H2 id="shinya" num="4">深夜・早朝の鍵トラブルの場合</H2>
          <p className="leading-loose mb-4">
            深夜・早朝のトラブルでは、まず24時間受付かどうかが重要です。一次確認値では、<Hl>カギ110番・鍵のレスキューが24時間365日受付</Hl>を掲げています。一方、<Hl>鍵猿の電話受付は8:00〜23:00</Hl>（施工は深夜・早朝も対応・365日）のため、深夜に新規で電話する場合は24時間受付の業者のほうが確実です。
          </p>
          <p className="leading-loose mb-4 text-sm text-text-muted">
            ※24時間受付の業者でも、深夜帯は割増料金が加わる場合や、到着時間が変動する場合があります。電話の際に深夜料金の有無と総額を確認してから依頼することをおすすめします。
          </p>

          {/* 4｜料金明確 */}
          <H2 id="meikaku" num="5">料金を事前に確認したい場合</H2>
          <p className="leading-loose mb-4">
            鍵業者とのトラブルで多いのは、作業後に想定外の金額を請求されるケースです。料金の透明性を重視する場合、<Hl>鍵のレスキューは鍵開け6,600円〜（税込）と出張料4,400〜8,800円（税込・地域により異なる）を公式サイトで分けて公開</Hl>しています。<Hl>鍵猿も基本料・見積料・出張料0円で、作業前に合計金額を提示し追加請求しない方式</Hl>です。また、<Hl>鍵の生活救急車は出張・見積もり・キャンセルが無料</Hl>のため、提示された金額を見てから依頼するかどうかを判断できます。
          </p>
          <p className="leading-loose mb-4">
            どの業者に依頼する場合も、作業前に出張料・部材費・深夜割増まで含めた総額の見積もりをご確認ください。料金の目安は<Link href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場ページ</Link>で解説しています。
          </p>

          {/* 5｜自社施工 */}
          <H2 id="jisha" num="6">自社施工・自社スタッフによる対応を希望する場合</H2>
          <p className="leading-loose mb-4">
            鍵業者には、依頼を受けて加盟店を手配する「紹介型」と、自社のスタッフが直接対応する「自社対応型」があります。紹介型は対応範囲が広い一方、店舗によって技術・対応に差が出ることがあります。神戸で自社施工を重視する場合は、<Hl>兵庫県を含む全国（秋田・福井・鳥取・島根・徳島・宮崎を除く）に対応する鍵猿が選択肢</Hl>になります。下請けを使わない自社施工（自社コールセンター＋自社スタッフ）で、1年間の無料工事保証・無償商品保証があり、防犯設備士も在籍しています。
          </p>
          <p className="leading-loose mb-4">
            担当者の所属を確認したい場合は、依頼時に「自社スタッフか協力店か」をご確認ください。
          </p>

          {/* 6｜神戸特有 */}
          <H2 id="kobe-tips" num="7">神戸で鍵業者に依頼する前の確認事項</H2>
          <p className="leading-loose mb-4">
            オートロック付きマンションで締め出された場合、<Hl>エントランス（共用部）の解錠は鍵業者に頼んでも基本的に解決できません</Hl>。共用部は管理会社・管理組合の管理範囲のため、まず管理会社・大家・管理人にご連絡ください。鍵業者に依頼できるのは、自室玄関の鍵開けや紛失時の鍵交換など専有部のトラブルです。電話の際は、エントランスに入れないのか、自室の鍵のトラブルなのかを区別してお伝えください。オートロック物件で締め出しを防ぐ習慣は<Link href="/autolock-shimedashi-yobou/" className="text-primary underline">オートロックの締め出し予防</Link>で解説しています。
          </p>
          <p className="leading-loose mb-4">
            賃貸の鍵は大家・管理会社の管理物にあたるため、<Hl>締め出しや紛失のときは、鍵業者より先に管理会社・大家へ連絡するのが基本</Hl>です。合鍵やマスターキーで開けてもらえれば費用がかからずに済む場合があります。詳しい手順は<Link href="/shimedashi/" className="text-primary underline">鍵の閉じ込め・締め出しの対処法</Link>を、鍵をなくした場合は<Link href="/kagi-funshitsu/" className="text-primary underline">鍵をなくしたときの対処法</Link>（警察への遺失届を含む）をご覧ください。
          </p>
          <p className="leading-loose mb-4">
            また、神戸は加盟店型の業者と自社施工の業者の両方から選べるエリアです。急ぎでなければ、タイプの異なる業者（紹介型・自社施工型）から見積もりを取り、<Link href="/ryokin/" className="text-primary underline">料金相場</Link>と照らして比較すると、金額の妥当性を判断しやすくなります。
          </p>

          <H2 id="chiiki" num="8">{facts.title}</H2>

          <AreaLocalFacts facts={facts} checked="2026年12月16日" />

          {/* 7｜選び方 */}
          <H2 id="erabikata" num="9">神戸の鍵業者の選び方</H2>
          <p className="leading-loose mb-6">
            鍵業者を選ぶ際は、次の4つの手順で確認することをおすすめします。緊急時は即決しがちですが、依頼前に数分の確認を行うことで、多くのトラブルを防ぐことができます。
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
          <H2 id="faq" num="10">神戸の鍵業者でよくある質問</H2>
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
                    {f.q.includes("相場") && (
                      <>
                        {" "}
                        <Link href="/ryokin/" className="text-primary underline">料金相場の詳細はこちら</Link>
                      </>
                    )}
                    {f.q.includes("選び方") && (
                      <>
                        {" "}
                        <Link href="/kagiya-erabikata/" className="text-primary underline">鍵屋の選び方チェックリストはこちら</Link>
                        {" "}
                        <a href="https://www.kokusen.go.jp/news/data/n-20241119_1.html" target="_blank" rel="noopener nofollow" className="text-primary underline">出典：国民生活センター</a>
                      </>
                    )}
                    {f.q.includes("鍵猿") && (
                      <>
                        {" "}
                        <Link href="/agents/kagizaru/" className="text-primary underline">鍵猿の詳細ページはこちら</Link>
                      </>
                    )}
                    {f.q.includes("オートロック") && (
                      <>
                        {" "}
                        <Link href="/autolock-shimedashi-yobou/" className="text-primary underline">オートロックの締め出し予防はこちら</Link>
                      </>
                    )}
                    {f.q.includes("賃貸") && (
                      <>
                        {" "}
                        <Link href="/shimedashi/" className="text-primary underline">締め出し時の対処法はこちら</Link>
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
            本記事では、神戸で鍵開け・鍵交換を依頼できる主要5社を、一次確認した料金・受付時間・運営会社の情報で比較しました。駆けつけの速さを重視する場合は鍵の生活救急車・鍵猿・カギ110番、深夜・早朝の新規受付を重視する場合はカギ110番・鍵のレスキュー、自社施工と保証を重視する場合は自社施工の鍵猿、料金の明確さを重視する場合は鍵のレスキューや鍵猿というように、目的によって適した業者は異なります。
          </p>
          <p className="leading-loose mb-8">
            オートロック物件の締め出しは、共用部か専有部かによって連絡先が変わります。エントランスの問題はまず管理会社へ、自室の鍵のトラブルは鍵業者へ連絡するという区別を覚えておいてください。どの業者を選ぶ場合も、賃貸物件の場合はまず管理会社・大家への連絡、紛失の場合は警察への遺失届を済ませたうえで、作業前に総額の見積もりを確認することが、トラブルを防ぐための基本です。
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
              {["神戸", "鍵開け", "鍵交換", "24時間対応", "業者比較", "エリア別"].map((t) => (
                <li
                  key={t}
                  className="rounded-[2px] border border-border bg-white px-3 py-1.5 text-xs md:text-sm font-bold tracking-wide text-foreground shadow-[0px_2px_2px_0px_rgba(0,0,0,0.12)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 市内の区 */}
          <div className="mt-10">
            <p className="text-sm font-bold text-text-muted mb-3">神戸市内の区別ページ</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {[
                { href: "/area/kakogawa/", label: "加古川市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kobe-chuo/", label: "神戸市中央区の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/kobe-nada/", label: "神戸市灘区の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/kobe-kita/", label: "神戸市北区の鍵開け・鍵交換業者おすすめ3選" },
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

          {/* 他エリア */}
          <div className="mt-10">
            <p className="text-sm font-bold text-text-muted mb-3">他エリアの鍵業者まとめ</p>
            <ul className="grid gap-3 md:grid-cols-3">
              {[
                { href: "/area/takarazuka/", label: "宝塚市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/osaka/", label: "大阪の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/kyoto/", label: "京都の鍵開け・鍵交換業者おすすめ5選" },
                { href: "/area/tokyo/", label: "東京の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/nagoya/", label: "名古屋の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/yokohama/", label: "横浜の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/fukuoka/", label: "福岡の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/sapporo/", label: "札幌の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/saitama/", label: "さいたま・埼玉の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/chiba/", label: "千葉の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/sendai/", label: "仙台の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/hiroshima/", label: "広島の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/sakai/", label: "堺の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kawasaki/", label: "川崎の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kitakyushu/", label: "北九州の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/hamamatsu/", label: "浜松の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/shizuoka/", label: "静岡の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/okayama/", label: "岡山の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kumamoto/", label: "熊本の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/niigata/", label: "新潟の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kagoshima/", label: "鹿児島の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kanazawa/", label: "金沢の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/utsunomiya/", label: "宇都宮の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/matsuyama/", label: "松山の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/naha/", label: "那覇の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/takamatsu/", label: "高松の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/nagano/", label: "長野の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/gifu/", label: "岐阜の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/mito/", label: "水戸の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/maebashi/", label: "前橋の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/toyama/", label: "富山の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/fukui/", label: "福井の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kofu/", label: "甲府の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/nagasaki/", label: "長崎の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/oita/", label: "大分の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/miyazaki/", label: "宮崎の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/morioka/", label: "盛岡の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/akita/", label: "秋田の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/yamagata/", label: "山形の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/fukushima/", label: "福島の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/tsu/", label: "津の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/otsu/", label: "大津の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/wakayama/", label: "和歌山の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/tokushima/", label: "徳島の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/aomori/", label: "青森の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/nara/", label: "奈良の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/tottori/", label: "鳥取の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/matsue/", label: "松江の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/yamaguchi/", label: "山口の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kochi/", label: "高知の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/saga/", label: "佐賀の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/itami/", label: "伊丹市の鍵開け・鍵交換業者おすすめ4選" },
                { href: "/area/kawanishi/", label: "川西市の鍵開け・鍵交換業者おすすめ4選" },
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
                { href: "/ryokin/", label: "鍵開け・鍵交換の料金相場" },
                { href: "/ryokin-index/", label: "主要業者の料金一次確認まとめ" },
                { href: "/shimedashi/", label: "鍵の閉じ込め・締め出しの対処法" },
                { href: "/autolock-shimedashi-yobou/", label: "オートロックの締め出し予防" },
                { href: "/agents/", label: "鍵業者一覧・比較" },
                { href: "/agents/kagizaru/", label: "鍵猿の詳細ページ（口コミ・評判）" },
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
