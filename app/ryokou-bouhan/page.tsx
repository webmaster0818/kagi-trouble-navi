import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/ryokou-bouhan/";
const TITLE = "旅行中の家の防犯対策｜出発前に郵便の不在届（最長30日）・新聞の休止・明かり・合鍵の置き場所を確認";
const DESC =
  "旅行や帰省で家を空けるときの防犯対策を、日本郵便・警視庁・山梨県警察・埼玉県の公開情報で2026年12月14日に確認して整理しました。郵便物は不在届で最長30日まで保管してもらえます。新聞の休止、明かりのタイマー、近所への声かけ、合鍵を屋外に置かないことなど、出発前に確かめる項目を表にしています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月14日確認";

const SRC = {
  post: "https://www.post.japanpost.jp/question/115.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  yamanashi: "https://www.pref.yamanashi.jp/police/p_anzen/anzenansin/akisu-sinobikomi.html",
  saitama: "https://www.pref.saitama.lg.jp/a0311/bouhanjyohou/hnzaitaisaku4.html",
};

const rows: string[][] = [
  ["郵便物", "郵便局に不在届を出し、不在の期間（最長30日）に届いた郵便物等を保管してもらう", "日本郵便"],
  ["新聞", "配達を止めてもらう。郵便受けにたまると留守であることを悟られる", "警視庁、山梨県警察"],
  ["明かり", "外出時は明かりをつけておくか、電源タイマーを使う。夜に明かりのない家は留守宅と分かる", "埼玉県、山梨県警察"],
  ["カーテン・洗濯物", "昼にカーテンを閉めたまま、雨でも洗濯物を取り込まない状態は留守のサインになる", "山梨県警察"],
  ["近所への声かけ", "旅行の前に近所に声をかけ、目配りをお願いする", "埼玉県、山梨県警察"],
  ["合鍵", "郵便受けや植木鉢の下など屋外に置かない。合鍵は家族一人ひとりが持って管理する", "警視庁、山梨県警察"],
  ["窓の施錠", "2階の部屋や、格子のある浴室・トイレの窓も施錠を確認する", "警視庁"],
];

const faqs: Faq[] = [
  {
    q: "郵便物は、旅行中に止めてもらえますか？",
    a: "日本郵便は、旅行や帰省などで長期間不在となる場合、不在となる期間（最長30日）を不在届で届け出れば、その期間内に到着した郵便物等を届出期間終了後に配達するとしています。提出先は自宅への配達を行う郵便局か最寄りの郵便局で、本人と確認できる資料（マイナンバーカード、運転免許証など）が必要です（" + CHECKED + "）。",
  },
  {
    q: "家族の分の郵便物だけを止めることはできますか？",
    a: "できません。日本郵便は、自宅あてのすべての郵便物等を保管し、家族の一部や郵便物等の種別を限定して保管することはできないとしています。また、保管期間中に家族のどなたかが在宅していると分かった場合は、保管しているすべての郵便物等を配達するとしています（" + CHECKED + "）。",
  },
  {
    q: "旅行中に合鍵を植木鉢の下に置いて、家族に使ってもらってもよいですか？",
    a: "避けてください。山梨県警察は、郵便受けの中や植木鉢の下は合いカギの隠し場所として空き巣犯にとっては常識だとしています。警視庁も、郵便受けや鉢など屋外には合鍵を絶対に置かないよう呼びかけています（" + CHECKED + "）。",
  },
  {
    q: "旅行先で家の鍵をなくしました。",
    a: "帰宅前に、家族や管理会社に合鍵の有無を確認してください。鍵を見つけられない場合の手順と、錠の交換を検討する目安は関連記事の「鍵をなくしたときの対処」で説明しています。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月14日"
      updatedIso="2026-12-14"
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "旅行中の家の防犯対策" }]}
      answerLead="旅行で家を空けるときは、郵便局に不在届を出して郵便物を最長30日まで保管してもらい（日本郵便）、新聞の配達を止めます（警視庁）。明かりのタイマー、近所への声かけ、合鍵を屋外に置かないことも、出発前に確かめてください。"
      answerBody={
        <>
          <p>
            山梨県警察は、ポストにたまった郵便物は留守のサインだとして、長期不在のときは郵便や新聞の配達を一時休止し、近所にも一声かけて目配りをお願いするよう呼びかけています。留守だと分かる状態をつくらないことが、旅行中の防犯の中心です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.post}>日本郵便「長期間不在とする場合の郵便物等の配達について」</Ext>、<Ext href={SRC.mpd}>警視庁「侵入窃盗の防犯対策」</Ext>、<Ext href={SRC.yamanashi}>山梨県警察「空き巣・忍込み被害に注意！！」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "出発前に確かめる項目",
          body: (
            <>
              <p>
                日本郵便と警察・自治体の公開情報が挙げる項目を並べました。出発の数日前から順に確認してください。
              </p>
              <SimpleTable head={["項目", "すること", "挙げている機関"]} rows={rows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.post}>日本郵便</Ext>、<Ext href={SRC.mpd}>警視庁</Ext>、<Ext href={SRC.yamanashi}>山梨県警察</Ext>、<Ext href={SRC.saitama}>埼玉県「住宅対象侵入窃盗対策」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "郵便の不在届の出し方",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>提出先：自宅への郵便物等の配達を行う郵便局、または自宅の最寄りの郵便局</li>
                <li>持ち物：本人と確認できる資料（例：マイナンバーカード、運転免許証）</li>
                <li>用紙：郵便局に用意されているほか、日本郵便のページからダウンロードして印刷できる</li>
                <li>保管期間：最長30日間。満了日の翌日（配達を行わない日の場合はその後の最初の配達日）に、すべての郵便物等が配達される</li>
                <li>確認：虚偽の不在届を防ぐため、受付後に「不在届受付確認票」が自宅に届く</li>
              </ul>
              <p>
                30日を超えて家を空ける場合や、届く郵便物を家族の分だけ止めたい場合は、この不在届では対応できません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.post}>日本郵便「長期間不在とする場合の郵便物等の配達について教えてください」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "留守の間の鍵の備え",
          body: (
            <>
              <p>
                山梨県警察は、窃盗犯は侵入に5分以上かかると7割があきらめるとして、防犯建物部品（CP製品）が被害防止に有効だとしています。警視庁は、1つのドアに錠が2つ以上ついていると侵入に時間を要するため泥棒は嫌がるとしています。
              </p>
              <p>
                長く家を空ける前に錠を見直す場合は、<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>と<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>をご覧ください。合鍵の置き場所は<a href="/kagi-hokan-basho/" className="text-primary underline">鍵の保管場所</a>、出かけた後に施錠が不安になる場合は<a href="/kagi-shimewasure-taisaku/" className="text-primary underline">鍵の閉じ忘れ対策</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.yamanashi}>山梨県警察</Ext>、<Ext href={SRC.mpd}>警視庁</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="旅行中の家の防犯についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/akisu-shitami/", label: "空き巣の下見で見られるところ", desc: "留守の見抜かれ方" },
        { href: "/akisu-jikantai/", label: "空き巣が多い時間帯", desc: "時間帯・曜日別の件数" },
        { href: "/kagi-funshitsu/", label: "鍵をなくしたときの対処", desc: "旅行先でなくした場合も" },
        { href: "/akisu-hairaretara/", label: "空き巣に入られたら最初にすること", desc: "片付けずに110番" },
      ]}
    />
  );
}
