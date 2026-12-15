import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/goutou-taisaku-ie/";
const TITLE = "家の強盗対策｜在宅中も鍵をかける・下見と電話への対応（令和7年の住宅侵入強盗146件）";
const DESC =
  "住宅をねらう強盗への対策を、警察庁「住まいる防犯110番」・新潟県警察・港区の公開資料で2026年12月14日に確認して整理しました。住宅を対象とした侵入強盗は令和7年に146件（前年比13.2%増）です。在宅中も鍵をかける、補助錠やCP部品を付ける、下見や個人情報を聞く電話に応じない、の3点を説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月14日確認";

const SRC = {
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
  niigata: "https://www.pref.niigata.lg.jp/site/kenkei/goutouhigaibousi-hanzaikatanbousi.html",
  minato: "https://www.city.minato.tokyo.jp/seikatsuanzen/yamibaito.html",
};

const statRows: string[][] = [
  ["侵入強盗の認知件数（全体）", "349件", "前年比2.2%減"],
  ["うち住宅を対象とした侵入強盗", "146件", "前年比13.2%増"],
  ["発生場所：一戸建住宅", "22.1%", "全体349件に占める割合"],
  ["発生場所：共同住宅（3階建以下）", "10.3%", "同上"],
  ["発生場所：共同住宅（4階建以上）", "9.5%", "同上"],
  ["侵入強盗に伴う身体犯", "128件", "前年比3.8%減。強盗殺人・致死、強盗傷人など"],
];

const measureRows: string[][] = [
  ["鍵かけ", "家にいるときも、換気などで必要な場合以外は玄関や窓の鍵をかける。ゴミ出しなどの外出時・就寝時も確認する", "新潟県警察、港区"],
  ["防犯機器", "ドアや窓の補助錠、ガラスの防犯フィルムなど防犯性能の高い建物部品（CP部品）を付ける。防犯カメラやセンサーライトを使う", "新潟県警察"],
  ["見た目で思いとどまらせる", "センサー付きライト・面格子・防犯カメラは、犯人に一見して侵入しづらいと思わせる効果もある", "港区"],
  ["来訪者への対応", "突然の来訪者にはすぐに玄関ドアを開けず、インターフォンやドアスコープから相手を確認する", "港区"],
  ["下見への警戒", "犯人は無料点検や引っ越し業者・送迎などを装い、家を下見している可能性がある。不審者や車を見かけたら通報する", "新潟県警察、港区"],
  ["電話への対応", "預金額・暗証番号・間取り・家族構成などを聞き出そうとする電話には答えない", "新潟県警察、港区"],
];

const faqs: Faq[] = [
  {
    q: "家にいるときも、玄関の鍵をかけたほうがよいですか？",
    a: "はい。新潟県警察は、家にいるときでも、換気等で必要な場合以外は玄関や窓のカギをかけるよう呼びかけています。港区も、在宅時でも家の玄関や窓のカギをかけることを挙げています（" + CHECKED + "）。",
  },
  {
    q: "住宅をねらう強盗は増えていますか？",
    a: "警察庁によると、住宅を対象とした侵入強盗は令和7年に146件で、前年比13.2%の増加でした。侵入強盗全体は349件（前年比2.2%減）で、そのうち住宅を対象としたものが41.9%を占めています（" + CHECKED + "）。",
  },
  {
    q: "資産や家族構成を聞く電話がかかってきました。",
    a: "答えずに電話を切ってください。港区は、家族構成や資産状況などを聞き出したうえで家に押し入る「アポ電強盗」が発生しているとして注意を呼びかけています。不審に感じたら110番、判断に迷う場合は警察相談専用電話「#9110」に相談してください（" + CHECKED + "）。",
  },
  {
    q: "防犯カメラや補助錠の費用に助成はありますか？",
    a: "自治体によっては助成があります。たとえば港区は、補助錠・防犯フィルム・防犯カメラ・センサー付きライトなどの設置費用の一部を助成しています。お住まいの区市町村の窓口でご確認ください。東京都内の制度は関連記事にまとめています。",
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
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "家の強盗対策" }]}
      answerLead="家の強盗対策の基本は、在宅中も換気などで必要な場合以外は玄関や窓の鍵をかけること、補助錠や防犯フィルムなど防犯性能の高い建物部品（CP部品）を付けること、下見や個人情報を聞き出す電話に応じないことです（新潟県警察）。住宅を対象とした侵入強盗は令和7年に146件（前年比13.2%増）でした（警察庁）。"
      answerBody={
        <>
          <p>
            新潟県警察は、全国で住宅対象の強盗事件が連続発生しているとして、「カギかけ」「防犯機器の活用」「警察への通報等」の3つの対策を挙げています。港区も、犯人が事前に引っ越し業者や送迎を装って家の下見をし、犯行時にはためらうことなく暴行・監禁などの手段を用いるとして、住宅の防犯対策の強化を呼びかけています。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.niigata}>新潟県警察「強盗被害に遭わないために／犯罪に加担しないために」</Ext>、<Ext href={SRC.minato}>港区「闇バイト対策」</Ext>、<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "住宅をねらう侵入強盗の件数（令和7年）",
          body: (
            <>
              <p>
                警察庁「住まいる防犯110番」に掲載されている侵入強盗のデータを、件数と発生場所に分けて抜き出しました。住宅を対象とした侵入強盗は、全体349件のうち41.9%です。
              </p>
              <SimpleTable head={["区分", "令和7年", "補足"]} rows={statRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状（侵入強盗データ）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "家でできる強盗対策",
          body: (
            <>
              <p>
                警察と自治体の公開資料が挙げる対策を、項目ごとに並べました。上の2つは鍵と建物の対策、下の3つは人と電話への対応です。
              </p>
              <SimpleTable head={["項目", "すること", "挙げている機関"]} rows={measureRows} />
              <p>
                補助錠の種類は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>、CP部品の見分け方は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>、ドアガードがかかって入れないときの対処は<a href="/door-guard-shimedashi/" className="text-primary underline">ドアガードの締め出し</a>、のぞき穴の対策は<a href="/door-scope-bouhan/" className="text-primary underline">ドアスコープの防犯対策</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.niigata}>新潟県警察</Ext>、<Ext href={SRC.minato}>港区</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "不審に感じたときの連絡先",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>不審者の目撃や異変を感じたとき：すぐに110番する</li>
                <li>判断に迷う場合：警察相談専用電話「#9110」に相談する</li>
                <li>家の周りの下見と思われる人や車を見かけたとき：警察に通報する</li>
              </ul>
              <p>
                港区は、見覚えのない電話番号からの電話には出ないこと、電話で家族や知人から個人情報を聞かれても簡単に答えないことも挙げています。下見で確認される項目は<a href="/akisu-shitami/" className="text-primary underline">空き巣の下見で見られるところ</a>、在宅中に入られる窃盗は<a href="/iaki/" className="text-primary underline">居空きとは</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.minato}>港区「闇バイト対策」</Ext>、<Ext href={SRC.niigata}>新潟県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="家の強盗対策についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/bouhan-hojo-tokyo/", label: "東京都内の防犯対策の補助金", desc: "区市町村の助成制度" },
        { href: "/iaki/", label: "居空きとは", desc: "在宅中に入られる窃盗" },
        { href: "/koureisha-hitorigurashi-bouhan/", label: "高齢者の一人暮らしの防犯対策", desc: "訪問者と電話への対応" },
        { href: "/kodate-bouhan/", label: "戸建ての防犯対策", desc: "一戸建てで見直す箇所" },
        { href: "/mansion-bouhan/", label: "マンションの防犯対策", desc: "共同住宅で見直す箇所" },
      ]}
    />
  );
}
