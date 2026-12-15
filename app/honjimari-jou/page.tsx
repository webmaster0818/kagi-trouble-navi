import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/honjimari-jou/";
const TITLE = "本締錠（ほんじまりじょう）とは｜かんぬきだけの錠の役割と、面付・彫込の違い、補助錠としての使い方";
const DESC =
  "本締錠は、ラッチボルトがなく、デッドボルト（かんぬき）だけで施錠する錠です。リビングアメニティ協会・ウエスト・美和ロック・長沢製作所の公式資料を2026年12月16日に確認し、面付型と彫込型の違い、補助錠として足すときの確認点をまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  west: "https://west-lock.co.jp/faq",
  alia: "https://www.alianet.org/amenitycafe/steel/lock/about/",
  nd3: "https://www.miwa-lock.co.jp/tec/products/nd3fr.html",
  miwaHojo: "https://www.miwa-lock.co.jp/tec/support/glossary/series/1.html",
  nagasawa: "https://www.nagasawa-mfg.co.jp/glossary/",
  hands: "https://www.handsman.co.jp/diy-howto/lock-type/",
  mlit: "https://www.mlit.go.jp/gobuild/content/001888816.pdf",
};

const typeRows: string[][] = [
  ["面付本締錠", "ドアの表面に取り付ける。室内側にデッドボルトが付く", "今あるドアに足す補助錠"],
  ["彫込本締錠", "ドアの中に錠を埋め込む", "ハンドル（空錠）と組み合わせた玄関の錠など"],
  ["チューブラ本締錠", "筒状のケースに機構が入っている", "ほかの錠と併用するツーロック"],
];

const ndRows: string[][] = [
  ["ND3R型", "標準のデッドボルト", "防犯建物部品"],
  ["ND3F型", "鎌付きのデッドボルト（バールなどによる破壊に備えた仕様）", "防犯建物部品"],
];

const faqs: Faq[] = [
  {
    q: "本締錠だけで、ドアを閉めておけますか？",
    a: "本締錠にはラッチボルトがないため、施錠していない間はドアを閉じた位置で留める力がありません。リビングアメニティ協会は、多くは空錠や別の把手などと組み合わせて使用すると説明しています（" + CHECKED + "）。",
  },
  {
    q: "本締錠と補助錠は同じ意味ですか？",
    a: "分け方が異なります。本締錠は「かんぬきだけで施錠する」という構造の呼び名で、補助錠は「主錠のほかに防犯のために足す」という役割の呼び名です。本締錠は補助錠としてよく使われますが、主錠として使われることもあります。",
  },
  {
    q: "本締（デッドボルト）と仮締（ラッチボルト）は、どう見分けますか？",
    a: "ドアを開けて側面を見ます。つまみや鍵を回したときだけ出てくる四角いボルトがデッドボルト、ふだんから出ていて押すと引っ込む斜めのボルトがラッチボルトです。側面にデッドボルトしかない錠が本締錠です。",
  },
  {
    q: "古い本締錠は、同じ穴のまま交換できますか？",
    a: "製品によります。美和ロックの面付本締錠ND3F・ND3Rは、従来品のND2F・ND2R型と切り欠きの寸法が同じで、追加の加工なしで交換できるとされています。型番は錠の側面などの刻印で確かめてください（" + CHECKED + "）。",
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
      crumbs={[{ name: "錠前タイプ図鑑", href: "/joumae-type-zukan/" }, { name: "本締錠とは" }]}
      answerLead="本締錠（ほんじまりじょう）とは、ラッチボルトがなく、デッドボルト（かんぬき）だけを備えた錠です。鍵またはサムターンで施錠・解錠します。"
      answerBody={
        <>
          <p>
            ドアを閉じた位置で留める部品を持たないため、単独ではなく、ハンドル付きの空錠や取っ手と組み合わせて使うのが一般的です。玄関にもう1つ鍵を足す、ワンドア・ツーロックの補助錠としても使われます。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.west}>ウエスト「よくあるご質問：用語集」</Ext>、<Ext href={SRC.alia}>リビングアメニティ協会「住宅部品の基礎知識：錠前」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "本締錠の種類は取り付け方で分かれる",
          body: (
            <>
              <SimpleTable head={["種類", "取り付け方", "主な使い方"]} rows={typeRows} />
              <p>
                面付本締錠は、ドアの中を大きく加工しないため、すでに使っているドアにも足しやすい形です。彫込型は錠の本体がドアの中に入るため、取り付けにはドアの加工が必要です。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.nagasawa}>長沢製作所「用語集」</Ext>、<Ext href={SRC.hands}>ハンズマン「錠前の種類、特徴、用途」</Ext>、<Ext href={SRC.alia}>リビングアメニティ協会</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "補助錠として足す場合の例",
          body: (
            <>
              <p>
                美和ロックは、補助錠を付けていると分かることが、侵入をあきらめさせる有効な対策になるとしています。同社の面付本締錠には、かんぬきの形が異なる2つの型があります。
              </p>
              <SimpleTable head={["型式", "かんぬきの形", "防犯性能の区分"]} rows={ndRows} />
              <p>
                どちらも、不正な解錠を防ぐスイッチ式のサムターンを標準で備えています。取り付け方によって鍵を回す向きが左右どちらにもなるため、今ある錠と同じ向きにそろえておくと操作に迷いにくくなります。
              </p>
              <p>
                補助錠の置き場所や費用の考え方は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>、防犯建物部品の目印は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>を参照してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.nd3}>美和ロック「面付本締錠 ND3F/ND3R」</Ext>、<Ext href={SRC.miwaHojo}>同 用語集「補助錠」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "選ぶときに確認すること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1">
                <li>ドアの厚みと材質、枠との段差（受け側の金具が付けられるか）</li>
                <li>気密性の高いドアかどうか。美和ロックのND3には、エアタイト扉用の型式があります。</li>
                <li>賃貸住宅や分譲マンションでは、穴あけや外観の変更の許可が必要か</li>
              </ul>
              <p>
                公共建築の分野では、国土交通省の標準仕様書が、鋼製やステンレス製の建具に使う本締り錠について、JIS A 1541-2の実用性能項目でグレード3以上と定めています（耐じん性能を除く）。住宅の義務ではありませんが、カタログの性能表示を読むときの参考になります。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mlit}>国土交通省「公共建築工事標準仕様書（建築工事編）令和7年版」表16.8.1（PDF）</Ext>、<Ext href={SRC.nd3}>美和ロック ND3F/ND3R</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="本締錠についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "ワンドア・ツーロックの考え方" },
        { href: "/kuujou/", label: "空錠とは", desc: "本締錠と組み合わせるハンドル側の錠" },
        { href: "/cylinder-jou-shikumi/", label: "シリンダー錠の仕組み", desc: "デッドボルトとラッチの役割" },
        { href: "/genkan-kagi-atozuke/", label: "玄関ドアの鍵の後付け方法", desc: "取り付け方法の比較" },
      ]}
    />
  );
}
