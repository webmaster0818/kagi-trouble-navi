import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/taika-kinko-katei/";
const TITLE = "家庭用の耐火金庫の選び方｜耐火時間・紙とデータの違い・約20年の寿命と持ち去り対策";
const DESC =
  "家庭用の耐火金庫を選ぶときに見る項目を、金庫の業界団体である日セフ連の資料で整理しました。30分から4時間の耐火時間、書類用とデータ用で違う庫内温度、製造後約20年の有効耐用年数、床の重さの目安、持ち去りを防ぐ置き方を2026年12月16日に確認しています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  kind: "https://www.nihon-safe.jp/capability/",
  taika: "https://www.nihon-safe.jp/capability/taika_kinko.html",
  boutou: "https://www.nihon-safe.jp/capability/boutou_kinko.html",
  nensu: "https://www.nihon-safe.jp/capability/taiyou.html",
  mark: "https://www.nihon-safe.jp/capability/kinou_hyouji.html",
  qa: "https://www.nihon-safe.jp/topic/qanda.html",
  mochi: "https://www.nihon-safe.jp/pdf/mochisari-3.pdf",
  taishin: "https://www.nihon-safe.jp/pdf/taishin-3.pdf",
};

const checkRows: string[][] = [
  ["耐火時間", "30分・1時間・2時間・3時間・4時間の5種類", "扉の裏などの性能マークの数字（時間）"],
  ["何を守る性能か", "一般紙用は庫内177℃以下、磁気ディスク用は52℃以下かつ湿度80%以下", "「一般紙用」か「ディスク用」か"],
  ["壊されにくさ", "耐火金庫にはTS-15、防盗金庫にはTL・TRTLの区分がある", "防盗性能のマークの有無（数字は分）"],
  ["製造年", "有効耐用年数は製造後約20年", "本体や扉の表示。中古品は特に確認する"],
  ["重さと置き場所", "一般住宅の床の積載荷重は1㎡あたり約183kgが目安", "本体と中身の重さ、底の面積"],
];

const kindRows: string[][] = [
  ["耐火金庫", "火災から中身を守ることに重点", "権利証、契約書、通帳、印鑑などの保管"],
  ["防盗金庫", "耐火性能に加え、工具による破壊に耐える", "まとまった現金や貴金属を置く場合"],
  ["防盗庫", "壊されにくさだけで、耐火性能はない", "日セフ連の定義では金庫と呼ばない"],
];

const faqs: Faq[] = [
  {
    q: "耐火金庫にUSBメモリや写真のデータを入れても大丈夫ですか？",
    a: "一般紙用の耐火金庫は、火災のときに庫内を177℃以下に保つことが合格の基準で、記録媒体を守る基準ではありません。データ用には52℃以下という別の区分があります。大切なデータは、別の場所にも複製を置いてください（" + CHECKED + "）。",
  },
  {
    q: "古い金庫をもらいました。そのまま使えますか？",
    a: "製造年と鍵の2点を確かめます。日セフ連は、中古の金庫は前の所有者が同じ鍵を持っていたり番号を知っていたりする可能性があるため、錠の交換が望ましいとしています。製造から約20年を過ぎたものは、表示どおりの耐火性能を期待できません（" + CHECKED + "）。",
  },
  {
    q: "木造の家でも、金庫を床にボルトで固定できますか？",
    a: "日セフ連のガイドラインでは、アンカーによる床の固定が有効なのはコンクリートの床だけで、木製の床ではできません。金庫を広い鋼板の敷板に固定して運び出しにくくする方法などを、販売店に相談してください（" + CHECKED + "）。",
  },
  {
    q: "テンキーが動かず開きません。故障ですか？",
    a: "先に電池を交換してください。日セフ連は、テンキーや警報の電源はほとんどが電池であるとし、交換にはアルカリ乾電池を勧めています。交換しても開かないときは、購入先か日セフ連に連絡します（" + CHECKED + "）。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月16日"
      updatedIso="2026-12-16"
      crumbs={[{ name: "金庫が開かない時の対処法", href: "/kinko-kaijo/" }, { name: "家庭用の耐火金庫の選び方" }]}
      answerLead="家庭用の耐火金庫は、「耐火時間」「入れる物に合う区分」「製造年」「重さと置き場所」の順に確かめて選びます。火災への備えが中心の製品なので、盗難も心配な場合は防盗性能の表示と固定の方法も見ます。"
      answerBody={
        <>
          <p>
            金庫の業界団体である日本セーフ・ファニチュア協同組合連合会（日セフ連）は、家庭では主に耐火金庫が使われているとしたうえで、防盗金庫との性能の違いを理解して選ぶよう案内しています。耐火性能には寿命があり、基準は製造後約20年です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.kind}>日セフ連「金庫の賢い選び方」</Ext>、<Ext href={SRC.nensu}>同「金庫の耐用年数」</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "買う前に確かめる5つの項目",
          body: (
            <>
              <SimpleTable head={["項目", "基準・区分", "製品で見るところ"]} rows={checkRows} />
              <p>
                耐火時間は、火災のなかで庫内の温度を基準以下に保てる時間の区分です。耐火材の詰まった壁には厚みがあり、外寸から想像するより中は狭くなります。入れたい書類の大きさを先に測り、内寸で選んでください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.taika}>日セフ連「耐火金庫について」</Ext>、<Ext href={SRC.boutou}>同「防盗金庫について」</Ext>、<Ext href={SRC.mark}>同「性能表示マーク等」</Ext>、<Ext href={SRC.taishin}>同「耐震対策ガイドライン」（PDF）</Ext>。内寸の選び方は当サイトの補足です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "耐火金庫と防盗金庫の違い",
          body: (
            <>
              <SimpleTable head={["種類", "性能の重点", "向く使い方・注意"]} rows={kindRows} />
              <p>
                「金庫」として売られていても、耐火の表示がない保管箱は火災に備えた製品ではありません。反対に、耐火金庫の表示だけでは、工具で長く攻撃されることまでは想定されていません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.kind}>日セフ連による金庫の定義</Ext>（{CHECKED}）。向く使い方の例は当サイトの整理です
              </p>
            </>
          ),
        },
        {
          h2: "耐火性能が約20年で落ちる理由",
          body: (
            <>
              <p>
                耐火金庫の壁には、水分を含んだ耐火材が詰められています。日セフ連が製造後5〜30年の金庫を調べたところ、20年を過ぎると水分の20%程度が失われ、耐火性能が下がることが分かりました。扉や鍵が問題なく動いていても、火災への備えとしては古くなっているということです。
              </p>
              <p>
                買い替えるときは、古い金庫を粗大ごみに出せない地域が多いため、販売店に引き取りも相談します。処分の方法は<a href="/kinko-shobun/" className="text-primary underline">古い金庫の処分方法</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.nensu}>日セフ連「金庫の耐用年数」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "持ち去りを防ぐ置き方",
          body: (
            <>
              <p>
                日セフ連によると、金庫の盗難の約15%は金庫ごとの「持ち去り」で、犯行は5〜10分以内といわれています。重いから安心とは考えず、運び出しにくい場所に置きます。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>部屋の隅など、家具を動かさなければ取り出せない位置に置く</li>
                <li>金庫までの間に、鍵のかかるドアを複数はさむ</li>
                <li>正面以外の面をふさぎ、開いた面を減らす</li>
                <li>脚車の付いていない機種を選ぶ。付いている場合は固定と組み合わせる</li>
                <li>コンクリートの床なら、販売店にアンカー固定を相談する</li>
              </ul>
              <p>
                高さに比べて奥行きの浅い金庫は、地震で倒れやすくなります。寝室に置く場合は、倒れる方向に人が寝ない配置にしてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mochi}>日セフ連「持ち去り対策ガイドライン 第3版」（PDF・2024年2月）</Ext>、<Ext href={SRC.taishin}>同「耐震対策ガイドライン」（PDF）</Ext>（{CHECKED}）。寝室の配置は当サイトの補足です
              </p>
            </>
          ),
        },
        {
          h2: "鍵と番号の管理",
          body: (
            <>
              <p>
                金庫の鍵と暗証番号の控えは、金庫と別の場所に保管します。家族の誰も番号を知らないと、相続や急な入院のときに開けられなくなるため、控えの場所だけは信頼できる家族に伝えておきます。鍵番号と型番も控えておくと、紛失したときの問い合わせが早く進みます。
              </p>
              <p>
                すでに開かなくなっている場合は、<a href="/kinko-kaijo/" className="text-primary underline">金庫が開かない時の対処法</a>で電池切れ・番号忘れ・鍵の紛失に分けて説明しています。
              </p>
            </>
          ),
        },
      ]}
      faqTitle="家庭用の耐火金庫についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/kinko-kaijo/", label: "金庫が開かない時の対処法", desc: "電池切れ・番号忘れ・鍵紛失" },
        { href: "/kinko-shobun/", label: "古い金庫の処分方法", desc: "回収ルートと注意点" },
        { href: "/boudou-kinko/", label: "防盗金庫とは", desc: "TL・TRTLの等級と認定品の数" },
        { href: "/kokuyo-kinko-anshou-bangou/", label: "コクヨの金庫の暗証番号", desc: "番号を忘れたときの確認先" },
        { href: "/ryokou-bouhan/", label: "旅行中の防犯対策", desc: "留守にする前の鍵と貴重品" },
      ]}
    />
  );
}
