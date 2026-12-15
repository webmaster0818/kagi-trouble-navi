import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/entou-jou/";
const TITLE = "円筒錠（モノロック）とは｜ノブに鍵穴がある錠の特徴と、インテグラル錠・チューブラ錠との見分け方";
const DESC =
  "円筒錠は、ドアに円い穴をあけて取り付け、ノブの中にシリンダーを組み込んだ錠で、モノロックとも呼ばれます。リビングアメニティ協会・GOAL・ハンズマンの公開資料を2026年12月16日に確認し、かんぬきの有無、使う場所、似た錠との見分け方をまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  alia: "https://www.alianet.org/amenitycafe/steel/lock/about/",
  goal: "https://www.goal-lock.com/customer/products/index.html",
  hands: "https://www.handsman.co.jp/diy-howto/lock-type/",
  nagasawa: "https://www.nagasawa-mfg.co.jp/glossary/",
};

const compareRows: string[][] = [
  ["円筒錠（モノロック）", "なし", "ノブの中", "ドアの中の円筒形のケースに機構が入る"],
  ["インテグラル錠（本締付モノロック）", "あり", "ノブの中", "錠の本体は箱形。外観は円筒錠に似る"],
  ["チューブラ錠", "なし", "製品による", "1本の筒状のケースに機構が入る。ドアに円い穴を2つあけて取り付ける"],
  ["ケースロック（箱錠）", "あり", "ノブやレバーとは別の位置", "箱形のケースに機構が入る"],
];

const goalRows: string[][] = [
  ["間仕切・浴室・トイレ", "円筒錠（US、ULW-1、4）、インテグラル錠、ケースロックなど"],
  ["寝室・子供部屋・和室", "円筒錠（US、ULW-1、4）、インテグラル錠、レバーハンドル錠など"],
  ["勝手口・テラス", "レバーハンドル錠、ケースロック、本締錠、補助錠など（円筒錠の記載なし）"],
  ["玄関（戸建住宅など）", "プッシュ・プル錠、レバーハンドル錠、補助錠など（円筒錠の記載なし）"],
];

const faqs: Faq[] = [
  {
    q: "円筒錠とモノロックは同じものですか？",
    a: "リビングアメニティ協会の資料では「モノロック（円筒錠）」として、同じ錠を指す言葉として扱われています。一方「本締付モノロック」は、ノブと同じ軸にシリンダーとサムターンがありながら、かんぬき（デッドボルト）も備えた別の錠です（" + CHECKED + "）。",
  },
  {
    q: "玄関に円筒錠が付いています。そのまま使っても問題ありませんか？",
    a: "円筒錠にはかんぬきがないため、外に面したドアでは、かんぬきのある錠への交換や補助錠の追加を検討する候補になります。GOALの用途別の一覧でも、円筒錠が挙がっているのは室内のドアで、玄関の欄には記載がありません。賃貸住宅では、先に管理会社へ相談してください（" + CHECKED + "）。",
  },
  {
    q: "室内側の真ん中にあるボタンは何ですか？",
    a: "施錠するためのボタンです。リビングアメニティ協会は、一般的には内側のボタンを押すことで施錠されると説明しています。鍵を室内に置いたまま施錠すると締め出されるおそれがあるため、鍵の置き場所を決めておいてください。",
  },
  {
    q: "円筒錠を買い替えるとき、何を測ればよいですか？",
    a: "ドアの厚み、ドアの側面からノブの中心までの長さ（バックセット）、側面の金属板の寸法と刻印の3点です。ハンズマンは、アルミドアの場合は扉の厚みに注意が必要だとしています（" + CHECKED + "）。",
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
      crumbs={[{ name: "錠前タイプ図鑑", href: "/joumae-type-zukan/" }, { name: "円筒錠とは" }]}
      answerLead="円筒錠とは、ドアに円い穴をあけて取り付け、ノブの中にシリンダー（鍵穴）を組み込んだ錠です。モノロックとも呼ばれます。かんぬき（デッドボルト）はなく、室内側のボタンを押して施錠するものが一般的です。"
      answerBody={
        <>
          <p>
            取り付けや扱いが簡単なため、室内の間仕切りやトイレ、倉庫などで使われてきました。外に面したドアに付いている場合は、かんぬきのある錠との違いを確かめておくことをおすすめします。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.alia}>リビングアメニティ協会「住宅部品の基礎知識：錠前」</Ext>、<Ext href={SRC.hands}>ハンズマン「錠前の種類、特徴、用途」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "似ている錠との見分け方",
          body: (
            <>
              <p>
                丸いノブに鍵穴がある錠は、円筒錠のほかにインテグラル錠があります。ドアを開けて側面を見て、三角形のラッチだけなら円筒錠、四角いかんぬきも並んでいればインテグラル錠と考えられます。
              </p>
              <SimpleTable head={["錠の種類", "かんぬき", "鍵穴の位置", "構造の特徴"]} rows={compareRows} />
              <p>
                長沢製作所の用語集も、インテグラロックはラッチボルトとデッドボルトの両方を持ち、外観は円筒錠と類似していると説明しています。見た目だけで決めず、側面の刻印も合わせて確認してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.alia}>リビングアメニティ協会</Ext>、<Ext href={SRC.hands}>ハンズマン</Ext>、<Ext href={SRC.nagasawa}>長沢製作所「用語集」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "どの場所のドアに使う錠か",
          body: (
            <>
              <p>
                錠メーカーのGOALは、建物の場所ごとに使う錠を一覧にしています。住宅に関係する4つの場所について、円筒錠が挙がっているかどうかを整理しました。
              </p>
              <SimpleTable head={["場所", "GOALの一覧に挙がっている錠"]} rows={goalRows} />
              <p>
                この一覧では、円筒錠は室内のドア向けの錠という位置付けです。一方、ハンズマンは円筒錠の用途に玄関や通路も挙げており、外に面したドアで使われている例もあります。外に面したドアの錠を選ぶ考え方は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>、今ある錠にもう1つ足す方法は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.goal}>GOAL「製品情報」（法人のお客様）</Ext>、<Ext href={SRC.hands}>ハンズマン「錠前の種類、特徴、用途」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "交換を相談するときに伝えること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1">
                <li>ドアの場所（室内か、外に面しているか）とドアの材質</li>
                <li>ドアの厚みとバックセット</li>
                <li>側面の金属板に刻印されたメーカー名や記号</li>
                <li>室内側のノブの形（ボタン式か、つまみ式か）</li>
              </ul>
              <p>
                ノブのがたつきだけなら、交換の前に<a href="/doorknob-yurumi/" className="text-primary underline">ドアノブ・レバーハンドルの緩みの直し方</a>を確かめてください。ラッチが戻らない、空回りするといった症状は<a href="/doorknob-koukan/" className="text-primary underline">ドアノブ・ラッチの故障と交換の基礎知識</a>にまとめています。
              </p>
            </>
          ),
        },
      ]}
      faqTitle="円筒錠についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/joumae-type-zukan/", label: "錠前タイプ図鑑", desc: "インテグラル錠・箱錠などの系統" },
        { href: "/honjimari-jou/", label: "本締錠とは", desc: "かんぬきだけを備えた錠" },
        { href: "/doorknob-koukan/", label: "ドアノブ・ラッチの故障と交換", desc: "症状の切り分けと採寸" },
        { href: "/hyouji-jou/", label: "表示錠とは", desc: "トイレのドアに使う錠" },
      ]}
    />
  );
}
