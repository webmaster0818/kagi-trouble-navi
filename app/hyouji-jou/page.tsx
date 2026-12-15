import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/hyouji-jou/";
const TITLE = "表示錠とは｜トイレのドアに使う錠の仕組みと、間仕切錠・空錠との違い、交換前に測る寸法";
const DESC =
  "表示錠とは、施錠中か解錠中かを室外側の表示窓で知らせる室内用の錠です。ウエスト・アトムリビンテック・川口技研の公式資料を2026年12月16日に確認し、間仕切錠や空錠との違い、レバーハンドルへの取り替えに必要なドア厚とバックセットをまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  west: "https://west-lock.co.jp/faq",
  atom: "https://www.atomlt.com/faq/door_locks/885",
  nagasawa: "https://www.nagasawa-mfg.co.jp/glossary/",
  tk: "https://www.kawaguchigiken.co.jp/catalog/files/tk_lever.pdf",
  tkHow: "https://www.kawaguchigiken.co.jp/maintenance/care/lever-handle/doorknob06.html",
};

const compareRows: string[][] = [
  ["表示錠", "あり", "あり", "あり", "トイレ、洗面所"],
  ["間仕切錠", "あり", "なし", "あり", "寝室、個室"],
  ["空錠", "なし", "なし", "―", "居間、食堂"],
];

const tkRows: string[][] = [
  ["用途", "トイレ用（浴室は対象外）"],
  ["対応ドア厚", "26〜42mm"],
  ["バックセット", "60mm（55mmのドアは、別売りのラッチ本体で対応）"],
  ["表示窓の色", "施錠時はオレンジ、解錠時は青"],
  ["取り替えられる握り玉", "同社のホーム、ハイス、ホームカラー（廃番）の各シリーズ。戸襖錠とWC錠は不可（ハイス両玉WC錠は可）"],
];

const faqs: Faq[] = [
  {
    q: "表示錠と間仕切錠は、どちらを選べばよいですか？",
    a: "入る人が外から使用中かどうかを知る必要がある場所なら表示錠、個室のように表示が要らない場所なら間仕切錠が目安です。アトムリビンテックは、表示錠はトイレや洗面所、間仕切錠は寝室や個室に多く使われると案内しています（" + CHECKED + "）。",
  },
  {
    q: "表示窓の色は、赤と青に決まっていますか？",
    a: "製品によって異なります。川口技研のTKレバーの表示錠は、色の見え方の個人差に配慮した配色として、施錠時をオレンジ、解錠時を青で示しています（" + CHECKED + "）。",
  },
  {
    q: "トイレの中で人が倒れたとき、外から開けられますか？",
    a: "表示錠には、非常時に室外側から解錠できる機能が備わっているのが一般的です。アトムリビンテックも、表示錠の特徴として表示窓と非常解錠の2つを挙げています。ふだんのうちに、自宅のドアの外側で非常解錠の位置を確かめておくと安心です。",
  },
  {
    q: "表示窓の色と、実際の施錠の状態が合っていません。",
    a: "取り付けのときに、室外側の表示と室内側のつまみの向きが合っていないと、ずれることがあります。川口技研のTKレバーでは、コイン溝が縦で表示が青色の状態にしてから室外側を仮止めする手順です。ほかの製品は、その製品の取付説明書で向きを確かめてください（" + CHECKED + "）。",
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
      crumbs={[{ name: "錠前タイプ図鑑", href: "/joumae-type-zukan/" }, { name: "表示錠とは" }]}
      answerLead="表示錠とは、室内側のつまみで簡単に施錠でき、施錠中か解錠中かを室外側の表示窓で知らせる錠です。主にトイレや洗面所のドアに使われます。"
      answerBody={
        <>
          <p>
            外から見て使用中かどうかが分かるため、ノックや声かけをせずに済みます。鍵で開け閉めする錠ではなく、防犯を目的とした玄関の錠とは役割が異なります。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.west}>ウエスト「よくあるご質問：用語集」</Ext>、<Ext href={SRC.atom}>アトムリビンテック「空錠・間仕切錠・表示錠の違い」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "表示錠・間仕切錠・空錠の違い",
          body: (
            <>
              <p>
                室内ドアの錠は、施錠できるかどうかと、外に状態を示すかどうかで3つに分かれます。見分けるときは、ドアの外側に色の変わる窓があるかを最初に確認してください。
              </p>
              <SimpleTable head={["種類", "施錠", "表示窓", "非常解錠", "主な場所"]} rows={compareRows} />
              <p>
                呼び方はメーカーによって少し幅があります。長沢製作所は、室外や廊下側に施解錠の状態を示す表示部があるレバーハンドルやノブのセットを表示錠と説明しています。ウエストは、間仕切錠もトイレや浴室の扉に使われる錠としています。鍵の付かないドアは<a href="/kuujou/" className="text-primary underline">空錠とは</a>で詳しく扱っています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.atom}>アトムリビンテック</Ext>、<Ext href={SRC.nagasawa}>長沢製作所「用語集」</Ext>、<Ext href={SRC.west}>ウエスト「用語集」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "握り玉の表示錠をレバーハンドルに替えるときの寸法",
          body: (
            <>
              <p>
                古いトイレの丸いノブは、寸法が合えばドアに加工をせずにレバーハンドルへ替えられます。例として、川口技研の取替用レバーハンドル「TKレバー」の表示錠の条件を示します。
              </p>
              <SimpleTable head={["項目", "TKレバー 表示錠（DT1-4M）"]} rows={tkRows} />
              <p>
                バックセットは、ドアの側面（錠の金属板の表面）からノブの中心までの長さです。ドアの厚みと合わせて測り、側面の金属板にある刻印も控えておきます。ハンドルを替えるときは、ラッチ本体も一緒に替えるよう案内されています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.tk}>川口技研「TKレバー」カタログ（PDF）</Ext>、<Ext href={SRC.tkHow}>同 お取替え方法（表示錠・シリンダー錠）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "交換を考える時期と、開かなくなったとき",
          body: (
            <>
              <p>
                川口技研は、一般錠の耐用年数は10年とされているとして、定期的な交換を勧めています。つまみが重い、表示が途中で止まる、ラッチが戻りにくいといった変化は、交換を検討する目安になります。
              </p>
              <p>
                すでに開かない場合は、<a href="/shitsunai-toilet-kagi/" className="text-primary underline">室内ドア・トイレの鍵が開かないときの対処法</a>で、施錠によるものか故障によるものかを切り分けてください。賃貸住宅では、交換の前に管理会社への確認が必要です。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.tkHow}>川口技研「ドアノブからTKレバーへのお取替え方法」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="表示錠についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/shitsunai-toilet-kagi/", label: "室内ドア・トイレの鍵が開かないとき", desc: "非常解錠装置の確認と切り分け" },
        { href: "/kuujou/", label: "空錠とは", desc: "鍵の付かないドアの錠" },
        { href: "/doorknob-koukan/", label: "ドアノブ・ラッチの故障と交換", desc: "採寸と製品選びの基本" },
        { href: "/kodomo-pet-kagi-taisaku/", label: "子ども・ペットの鍵トラブル対策", desc: "トイレの閉じ込め予防" },
      ]}
    />
  );
}
