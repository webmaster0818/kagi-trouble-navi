import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/iaki/";
const TITLE = "居空きとは｜在宅中に入られる窃盗の意味と、空き巣・忍込みとの違い（令和7年の件数）";
const DESC =
  "居空きとは、家の人が昼寝や食事をしているすきに住宅へ侵入して金品を盗む手口です。空き巣・忍込みとの違いを、警察庁「住まいる防犯110番」と統計「令和７年の犯罪」で2026年12月13日に確認し、件数・発生場所・多い時間帯を比べました。在宅中と就寝中の施錠の確認点も説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月13日確認";

const SRC = {
  teigi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_a_1_main.html",
  t11: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_011.xlsx",
  t15: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_015.xlsx",
  apt: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/apartment.html",
  shizuoka: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/2006992.html",
  hyogo: "https://www.police.pref.hyogo.lg.jp/seikatu/akisu/index.htm",
  yamanashi: "https://www.pref.yamanashi.jp/police/p_anzen/anzenansin/akisu-sinobikomi.html",
};

const rows: string[][] = [
  ["居空き（いあき）", "昼寝や食事をしているすき", "684件", "537件（78.5%）", "10〜12時"],
  ["忍込み（しのびこみ）", "夜間、家の人が就寝した頃", "4,784件", "4,224件（88.3%）", "2〜4時"],
  ["空き巣（あきす）", "家の人が不在のとき", "11,684件", "8,214件（70.3%）", "10〜12時"],
];

const checkRows: string[][] = [
  ["掃除・洗濯・庭仕事の間", "玄関、勝手口、道路から見えない側の窓", "別の部屋や屋外にいる間も施錠する"],
  ["食事・入浴・昼寝の間", "浴室・トイレの窓、リビング以外の掃き出し窓", "人がいない部屋の窓は閉めて鍵をかける"],
  ["就寝前", "玄関、勝手口、すべての窓", "玄関のドアチェーンと窓の補助錠もかける"],
  ["ゴミ出し・郵便物の受け取り", "玄関", "数分でも鍵をかけて出る"],
];

const faqs: Faq[] = [
  {
    q: "居空きと忍込みはどう違いますか？",
    a: "時間帯と家の人の状態が違います。警察庁は、居空きを昼寝や食事をしているすきの侵入、忍込みを夜間の就寝した頃を見はからった侵入と説明しています。どちらも、家の中に人がいる点が空き巣と異なります（" + CHECKED + "）。",
  },
  {
    q: "在宅中に物音がしたら、見に行ってもよいですか？",
    a: "確かめに行かず、安全な場所に移って110番してください。警察庁は、侵入者が家の人と鉢合わせになると、とっさに家庭の包丁などを使って強盗に変わることもあるとしています（" + CHECKED + "）。",
  },
  {
    q: "在宅中でも玄関に鍵をかける必要はありますか？",
    a: "必要です。静岡県警察は、窃盗犯人は在宅中にも侵入を試みることがあるとして、在宅中も玄関ドアなどを施錠する習慣を呼びかけています。兵庫県警察も、在宅中も必ず施錠するよう案内しています（" + CHECKED + "）。",
  },
  {
    q: "2階で寝ていれば、1階の窓は開けておいても大丈夫ですか？",
    a: "1階の窓は閉めて鍵をかけてください。山梨県警察は、過去に県内で認知した忍込み69件のうち40件が無締まりの箇所からの侵入だったとして、就寝時の施錠も忘れないよう呼びかけています（2019年1月28日更新のページ）。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月13日"
      updatedIso="2026-12-13"
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "居空きとは" }]}
      answerLead="居空き（いあき）とは、家の人が昼寝や食事をしているすきに住宅へ侵入し、金品を盗む手口です。不在の家に入る空き巣、就寝中の家に入る忍込みとは、家の人の状態で区別されます。令和7年の認知件数は684件です。"
      answerBody={
        <>
          <p>
            件数は空き巣や忍込みより少ないものの、家の中に人がいるため、鉢合わせになる危険があります。警察庁は、鉢合わせから強盗に変わることもあると注意を促しています。在宅中も玄関と窓に鍵をかけることが、最初の対策です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.teigi}>警察庁「住まいる防犯110番」</Ext>、<Ext href={SRC.t11}>警察庁「令和７年の犯罪」第11表（Excel）</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "居空き・忍込み・空き巣の違い",
          body: (
            <>
              <p>
                警察庁の説明と令和7年の統計を、1つの表にまとめました。
              </p>
              <SimpleTable head={["手口", "侵入されるとき", "令和7年の認知件数", "うち一戸建住宅", "件数が最も多い時間帯"]} rows={rows} />
              <p>
                居空きは一戸建住宅が約8割ですが、4階建て以上の住宅でも49件、その他の住宅でも89件が認知されています。集合住宅でも、在宅中の施錠は欠かせません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.teigi}>警察庁「住まいる防犯110番」</Ext>、<Ext href={SRC.t11}>警察庁「令和７年の犯罪」第11表（Excel）</Ext>、<Ext href={SRC.t15}>警察庁「令和７年の犯罪」第15表（Excel）</Ext>。時間帯は、発生時間帯が分かっているもの（居空き222件、忍込み353件、空き巣661件）の中で最も多い2時間です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "居空きは日中、忍込みは深夜に多い",
          body: (
            <>
              <p>
                発生時間帯が分かっている件数をみると、居空きは10〜12時の45件が最も多く、8〜10時が31件、18〜20時が29件と続きます。家事や食事で、家の人が1つの部屋に集まりやすい時間と重なります。
              </p>
              <p>
                忍込みは0〜4時に集中しています。時間帯が分かっている353件のうち244件（69.1%）が、この4時間に発生しています。
              </p>
              <p>
                居空きは全体の67.5%、忍込みは92.6%で発生時間帯が不明のため、傾向の目安としてご覧ください。空き巣を含む時間帯別の件数は<a href="/akisu-jikantai/" className="text-primary underline">空き巣が多い時間帯</a>に掲載しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.t11}>警察庁「令和７年の犯罪」第11表（Excel）</Ext>。割合は当サイトが計算しました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "在宅中・就寝前の施錠の確認表",
          body: (
            <>
              <p>
                家の中にいる場面ごとに、鍵を確かめる場所を整理しました。
              </p>
              <SimpleTable head={["場面", "確認する場所", "行うこと"]} rows={checkRows} />
              <p>
                山梨県警察は、浴室やトイレの窓は鍵のかけ忘れが起こりやすいとして、確認の習慣づけを呼びかけています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.apt}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>、<Ext href={SRC.hyogo}>兵庫県警察「泥棒や強盗などの侵入を防ぎましょう！」</Ext>、<Ext href={SRC.yamanashi}>山梨県警察</Ext>。場面の分け方は当サイトの整理です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "在宅中の侵入に備える鍵と設備",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>玄関の補助錠：内側からかけられるものを選ぶと、在宅中の施錠にも使えます</li>
                <li>ドアチェーン・ドアガード：訪問者に応対するときは、かけたまま話します。静岡県警察も、ドアチェーンやドアロック越しの対応を案内しています</li>
                <li>窓の補助錠：クレセント錠だけに頼らず、換気のために少し開けるときは、開く幅を制限できる製品を使います</li>
                <li>自動で施錠する錠：鍵のかけ忘れを減らせますが、鍵を持たずに外へ出ると締め出されます</li>
              </ul>
              <p>
                かけ忘れを減らす方法は<a href="/kagi-shimewasure-taisaku/" className="text-primary underline">鍵の閉じ忘れ対策</a>、補助錠の種類は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.shizuoka}>静岡県警察「侵入犯罪の防犯対策」</Ext>。設備の選び方は当サイトが補った内容です（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="居空きについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/goutou-taisaku-ie/", label: "家の強盗対策", desc: "在宅中も鍵をかける・下見と電話への対応" },
        { href: "/akisu-jikantai/", label: "空き巣が多い時間帯", desc: "手口別・曜日別の件数" },
        { href: "/kagi-shimewasure-taisaku/", label: "鍵の閉じ忘れ対策", desc: "施錠の確認と習慣" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "玄関の錠を2つにする" },
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなどの手口別" },
      ]}
    />
  );
}
