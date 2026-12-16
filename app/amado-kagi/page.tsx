import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/amado-kagi/";
const TITLE = "雨戸の鍵と防犯｜上下2か所の錠と外れ止めの確認、閉まらない・後付けしたいときの相談先";
const DESC =
  "雨戸の鍵の付き方と、防犯のために確かめることを整理しました。雨戸板1枚ごとの上下の錠、外れ止め、雨戸板と戸袋の条件を日本サッシ協会と警察庁の資料で2026年12月16日に確認し、台風のときの閉め方、鍵が掛からないときの見直し方もまとめています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  cp: "https://www.jsma.or.jp/Portals/0/images/bohan/cp_products202304.pdf",
  typhoon: "https://www.jsma.or.jp/Portals/0/images/useful/safety/pdf/common_typhoon.pdf",
  npaParts: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_1_main.html",
  npaTeguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  test: "https://www.mlit.go.jp/kisha/kisha03/07/071008_2/01.pdf",
  qa: "https://www.jsma.or.jp/documents/crimeprevention/tabid139.html",
};

const partRows: string[][] = [
  ["上部錠", "雨戸板の上側", "1枚ごとに付き、上の枠に掛かって止まるか"],
  ["下部錠", "雨戸板の下側", "1枚ごとに付き、下の枠に掛かって止まるか"],
  ["外れ止め", "雨戸板1枚ごとと、板どうしが合わさる部分", "外側から持ち上げても外れない位置にあるか"],
  ["雨戸板", "本体", "たわまず、切り破られにくい材質か"],
  ["戸袋", "雨戸をしまう箱", "鏡板（正面をふさぐ板）が付いているか"],
];

const troubleRows: string[][] = [
  ["最後まで閉まらない", "レールの砂や落ち葉、板の順番の入れ違い", "レールを掃除し、戸袋から出す順番を確かめる"],
  ["錠が枠に掛からない", "板が傾いている、受け側の穴がふさがっている", "閉め切ってから操作し、受け側のごみを取る"],
  ["錠がぐらつく、外れる", "取り付けねじのゆるみ、部品の割れ", "ねじを締め直し、割れていれば部品を替える"],
  ["閉めても板が持ち上がる", "外れ止めがずれている、付いていない", "販売店や工務店に調整を頼む"],
];

const faqs: Faq[] = [
  {
    q: "雨戸を閉めれば、窓の鍵は開けたままでもよいですか？",
    a: "窓の鍵もかけてください。日本サッシ協会は、強い風雨のときは雨戸だけでなく窓も必ず閉めてロックするよう案内しています。窓を閉めないと、雨戸の破損や漏水につながるおそれがあるためです。防犯のうえでも、二重に施錠したほうが侵入に時間がかかります（" + CHECKED + "）。",
  },
  {
    q: "留守の間は雨戸を閉めておくほうがよいですか？",
    a: "警察庁は、ガラスを割る手口への対策として、不在にするときに雨戸などを閉めることを挙げています。一方で、昼も閉めたままの日が続くと留守と分かりやすくなります。数日以上の旅行では、照明のタイマーや郵便物の配達停止も組み合わせてください（" + CHECKED + "）。",
  },
  {
    q: "今の雨戸が防犯用かどうかは、どこで分かりますか？",
    a: "防犯性能の試験に合格した製品には、CPマークのラベルが貼られています。日本サッシ協会は、一般の製品との見分け方としてこのラベルを挙げています。ラベルのない雨戸が使えないわけではなく、上下の錠と外れ止めがそろっているかを確かめます（" + CHECKED + "）。",
  },
  {
    q: "雨戸の鍵は自分で後付けできますか？",
    a: "雨戸板の材質と枠の形によって、付けられる部品が変わります。薄い金属の板に穴をあけると、強度が落ちたり、さびたりすることがあります。先に雨戸のメーカー名と型番を調べ、純正の錠が買えるかをサッシの販売店に聞いてください。賃貸の場合は、管理会社や大家の承諾も必要です。",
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
      crumbs={[{ name: "戸建ての防犯対策", href: "/kodate-bouhan/" }, { name: "雨戸の鍵と防犯" }]}
      answerLead="雨戸の鍵は、板1枚ごとに上と下の2か所で留め、持ち上げて外されないように外れ止めを付けるのが防犯の基本です。どちらかが欠けている場合は、閉めていても外されるおそれがあります。"
      answerBody={
        <>
          <p>
            日本サッシ協会は、防犯性能の試験に合格した雨戸の条件として、上部錠と下部錠、外れ止め、鏡板の付いた戸袋などを示しています。いまの雨戸と見比べると、足りない部品が分かります。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.cp}>日本サッシ協会「CP製品のご紹介」雨戸の防犯対策（PDF）</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "雨戸で確かめる5つの部分",
          body: (
            <>
              <SimpleTable head={["部分", "付いている場所", "確かめること"]} rows={partRows} />
              <p>
                警察庁も、防犯性能の高い雨戸の工夫として、持ち上げて外せない構造、こじ開けられにくい構造、切り破られない材質の3点を挙げています。国の官民合同会議の試験でも、この3つの破られ方を想定して、5分以上耐えたものを合格としています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.cp}>日本サッシ協会「CP製品のご紹介」</Ext>、<Ext href={SRC.npaParts}>警察庁「住まいる防犯110番」</Ext>、<Ext href={SRC.test}>国土交通省「試験方法一覧」（PDF・2003年）</Ext>。確かめることの列は当サイトの整理です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "鍵が掛からない・閉まらないときの見直し",
          body: (
            <>
              <SimpleTable head={["症状", "考えられる原因", "最初にすること"]} rows={troubleRows} />
              <p>
                2階の雨戸を外側から直そうとすると、落下の危険があります。日本サッシ協会も、高い場所での作業は絶対に行わず、専門の業者に相談するよう呼びかけています。室内側から手が届く範囲の掃除とねじの確認までにしてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：高所作業の注意は<Ext href={SRC.typhoon}>日本サッシ協会「台風や暴風雨時の備え」（PDF・2019年）</Ext>（{CHECKED}）。表は一般的な点検の順番を当サイトが整理したものです
              </p>
            </>
          ),
        },
        {
          h2: "台風のときは最後まで閉めて鍵をかける",
          body: (
            <>
              <p>
                途中で止めた雨戸や、鍵をかけていない雨戸は、風にあおられて壊れるおそれがあります。日本サッシ協会は、次のように案内しています。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>雨戸を最後まで閉めて、必ずロックする</li>
                <li>雨戸と一緒に、内側の窓も閉めてロックする</li>
                <li>来る前に、窓の錠のねじのゆるみと、下枠のごみを確かめる</li>
                <li>通り過ぎたあとに、開け閉めの異常と破損を点検する</li>
              </ul>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.typhoon}>日本サッシ協会「台風や暴風雨時の備え」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "錠を足す・雨戸ごと替えるときの相談先",
          body: (
            <>
              <p>
                錠や外れ止めが壊れているだけなら、部品の交換で済む場合があります。雨戸の端に貼られたラベルでメーカー名と型番を調べ、サッシの販売店か、家を建てた工務店に伝えます。生産が終わっていて部品がないときは、窓シャッターへの取り替えも候補になります。
              </p>
              <p>
                鍵業者は玄関や勝手口の錠が専門で、雨戸の錠を扱うかどうかは会社によって違います。頼む前に、雨戸の部品に対応しているかを電話で確かめてください。シャッターの錠については<a href="/shutter-bouhan/" className="text-primary underline">シャッターの防犯対策</a>、内側の窓は<a href="/crescent-koukan/" className="text-primary underline">クレセント錠の交換</a>で説明しています。
              </p>
            </>
          ),
        },
      ]}
      faqTitle="雨戸の鍵についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/shutter-bouhan/", label: "シャッターの防犯対策", desc: "錠の数・中柱・電動スイッチの確認点" },
        { href: "/bouhan-glass/", label: "防犯ガラスとは", desc: "網入り・強化ガラスとの違い" },
        { href: "/kodate-bouhan/", label: "戸建ての防犯対策", desc: "侵入口別の割合と優先順位" },
        { href: "/ryokou-bouhan/", label: "旅行中の防犯対策", desc: "留守にする前の確認" },
      ]}
    />
  );
}
