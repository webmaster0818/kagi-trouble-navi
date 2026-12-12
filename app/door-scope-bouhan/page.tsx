import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/door-scope-bouhan/";
const TITLE = "ドアスコープの防犯対策｜のぞき見を防ぐ室内側カバーと、外から外されにくい製品への交換";
const DESC =
  "玄関のドアスコープ（のぞき穴）から室内をのぞかれる、外から外されるといったリスクへの対策を、神奈川県警察・静岡県警察・警察庁・国土交通省・住宅リフォーム推進協議会・ALSOKの公開資料で2026年12月12日に確認して整理しました。室内側のカバー、交換、サムターンの対策と、賃貸での注意点を説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月12日確認";

const SRC = {
  kanagawa: "https://www.police.pref.kanagawa.jp/kurashi/anzen_machi/mesd0095.html",
  kanagawaPdf: "https://www.police.pref.kanagawa.jp/assets/entry/pdf/d0124_05.pdf",
  shizuoka: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/apartment.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  mlit: "https://www.mlit.go.jp/jutakukentiku/house/press/h12/130323-2.htm",
  reform: "https://j-reform.com/publish/pdf/bohan-reform26b.pdf",
  alsok: "https://www.alsok.co.jp/person/recommend/2014/",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/visitor_theft.html",
};

const rows: string[][] = [
  ["室内側にカバーを付ける・紙などで覆う", "のぞき見", "神奈川県警察、静岡県警察", "しやすい（室内側に貼る・掛けるもの）"],
  ["外から外されにくいドアスコープに交換する", "取り外し、のぞき見", "住宅リフォーム推進協議会、ALSOK", "管理会社・大家の承諾を得てから。元の部品は保管する"],
  ["サムターンカバー・防犯サムターン", "穴からつまみを回される侵入", "静岡県警察（カバー）、ALSOK", "カバーは付けやすい。交換は承諾が必要"],
  ["モニター付きインターホンで確認する", "ドアスコープを使う回数を減らす", "ALSOK", "工事が必要な機種は承諾が必要"],
];

const faqs: Faq[] = [
  {
    q: "ドアスコープは外から室内が見えるのですか？",
    a: "ALSOKは、そのままの状態では外から室内を見ることはできないものの、特殊なレンズを使うと外から見えてしまうと説明しています。室内側にカバーを付けて、使わないときは閉じておくと、のぞき見を防げます（" + CHECKED + "）。",
  },
  {
    q: "ドアスコープは、ふさいでしまってもよいですか？",
    a: "室内側から覆う方法は、神奈川県警察が対策として挙げています。ただし、警視庁は訪問者をインターホンやドアスコープで確認するよう案内しているため、カメラ付きのインターホンがない住まいでは、開け閉めできるカバーのほうが使いやすいといえます（" + CHECKED + "）。",
  },
  {
    q: "賃貸住宅でドアスコープを交換できますか？",
    a: "ドアの部品を替えることになるため、先に管理会社・大家の承諾を得てください。ALSOKは、賃貸住宅で交換する場合は元のドアスコープを保管し、退去時に戻せるようにしておくよう案内しています（" + CHECKED + "）。承諾が得られない場合は、室内側のカバーで対策します。",
  },
  {
    q: "ドアスコープがなくなっている・緩んでいるときはどうすればよいですか？",
    a: "室内側から穴をふさぎ、管理会社・大家に連絡してください。自然に緩むこともありますが、外から触られた形跡がある、室内をのぞかれた心当たりがある場合は、写真を撮って警察に相談します。不審な人が近くにいるときは110番、緊急でない相談は#9110です。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月12日"
      updatedIso="2026-12-12"
      crumbs={[{ name: "サムターン回し・ピッキングの手口と対策", href: "/thumb-turn-taisaku/" }, { name: "ドアスコープの防犯対策" }]}
      answerLead="ドアスコープの防犯対策は、室内側にカバーを付けてのぞき見を防ぐことから始めます。あわせて、外から外されにくい製品への交換と、サムターンカバーの取り付けを検討してください。"
      answerBody={
        <>
          <p>
            神奈川県警察は、玄関のドアスコープには室内側にスライド式カバーを取り付けるか、紙やカバーで覆うよう案内しています。静岡県警察も、集合住宅の防犯グッズとしてドアスコープカバーとサムターンカバーを挙げています。どちらも室内側の対策のため、賃貸住宅でも取り入れやすい方法です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.kanagawa}>神奈川県警察の防犯対策のページ</Ext>、<Ext href={SRC.shizuoka}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "対策の比較：何を防げるか・賃貸でできるか",
          body: (
            <>
              <p>公開資料で挙げられている対策を、防げることと賃貸住宅での取り入れやすさで並べました。</p>
              <SimpleTable head={["対策", "防げること", "挙げている資料", "賃貸住宅での取り入れやすさ"]} rows={rows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.kanagawaPdf}>神奈川県警察の防犯チェック表（PDF）</Ext>、<Ext href={SRC.shizuoka}>静岡県警察</Ext>、<Ext href={SRC.reform}>住宅リフォーム推進協議会の防犯リフォーム資料（2026年3月・PDF）</Ext>、<Ext href={SRC.alsok}>ALSOK「ドアスコープの危険性とは？」</Ext>（いずれも{CHECKED}）。賃貸での取り入れやすさは、ALSOKの注意点をふまえた当サイトの整理です。
              </p>
            </>
          ),
        },
        {
          h2: "ドアスコープにある2つのリスク",
          body: (
            <>
              <p>
                1つ目は<strong>のぞき見</strong>です。住宅リフォーム推進協議会の資料は、ドアスコープは室内の様子をのぞき込まれるおそれがあるとして、カバー付きの防犯型ドアスコープによる対策も必要だとしています。
              </p>
              <p>
                2つ目は<strong>取り外し</strong>です。警察庁「住まいる防犯110番」は、サムターン回しの説明の中で、壊したドアスコープの穴などから室内側のつまみを回されることもあるとしています。のぞき見への対策だけでは、こちらは防げません。サムターン側の対策もあわせて必要です。
              </p>
              <p>
                侵入手口の全体像とサムターンの対策は、<a href="/thumb-turn-taisaku/" className="text-primary underline">サムターン回し・ピッキングの手口と対策</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.reform}>住宅リフォーム推進協議会の防犯リフォーム資料（PDF）</Ext>、<Ext href={SRC.npa}>警察庁「住まいる防犯110番」</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "交換するときに確認すること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>外から回されても空転し、すぐには外れない構造かどうか（ALSOKが防犯性の高い製品の特徴として挙げている点）</li>
                <li>室内側に開け閉めできるカバーが付いているか</li>
                <li>今のドアスコープの穴の直径と、ドアの厚さに合うか</li>
                <li>賃貸住宅は管理会社・大家、分譲マンションは管理組合に、交換してよいか</li>
              </ul>
              <p>
                寸法が分からないときや、玄関ドアが防火戸に当たるか分からないときは、自分で穴を広げず、ドアのメーカーか管理会社、鍵業者に確認してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.alsok}>ALSOK「ドアスコープの危険性とは？」</Ext>（{CHECKED}）。穴の直径・ドアの厚さ・承諾の確認は当サイトが補った項目です。
              </p>
            </>
          ),
        },
        {
          h2: "ドアスコープそのものは防犯に役立つ設備",
          body: (
            <>
              <p>
                のぞき見が心配でも、外の様子を確かめる手段をなくすことはすすめられません。国土交通省の「共同住宅に係る防犯上の留意事項」は、住戸の玄関扉を、ドアスコープ等とドアチェーン等が設置されたものとするよう示しています。警視庁も、訪問者はインターホンやドアスコープで確認するよう案内しています。
              </p>
              <p>
                普段はカバーを閉じておき、訪問者があったときだけ開けて確かめる使い方であれば、のぞき見への対策と訪問者の確認を両立できます。ドアノブを動かされるなど不審なことがあったときの対応は、<a href="/doorknob-gachagacha/" className="text-primary underline">ドアノブをガチャガチャされたとき</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mlit}>国土交通省「共同住宅に係る防犯上の留意事項」</Ext>、<Ext href={SRC.mpd}>警視庁「事業者等を装った訪問者に注意」</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="ドアスコープの防犯についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/thumb-turn-taisaku/", label: "サムターン回しの対策", desc: "カバー・防犯サムターン・補助錠" },
        { href: "/doorknob-gachagacha/", label: "ドアノブをガチャガチャされたとき", desc: "110番と#9110の使い分け" },
        { href: "/chintai-bouhan/", label: "賃貸住宅の防犯", desc: "原状回復に配慮した対策" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "玄関の錠を2つにする" },
      ]}
    />
  );
}
