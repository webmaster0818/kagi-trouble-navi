import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/shutter-bouhan/";
const TITLE = "シャッターの防犯対策｜窓・車庫・店舗の種類別に、錠の数・中柱・電動スイッチの確認点を解説";
const DESC =
  "シャッターの防犯対策を、窓・車庫や店舗の手動式・電動式に分けて整理しました。警察庁、日本シヤッター・ドア協会、防犯建物部品の普及促進協議会の資料を2026年12月16日に確認し、2か所の施錠、中柱の固定、スイッチボックスの保護、CPマークの見方をまとめています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  guide: "https://www.jsd-a.or.jp/wp2/wp-content/uploads/2018/02/bouhan.pdf",
  caution: "https://www.jsd-a.or.jp/safely/caution/",
  npaParts: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_1_main.html",
  npaCp: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_c_1_main.html",
  npaTime: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_3_main.html",
  kagoshima: "http://www.pref.kagoshima.jp/ja09/police/hanzaihigai/chiikijoho/tian46.html",
  cp: "https://www.itakyo.or.jp/upload/kouhou2.pdf",
  ykk: "https://www.ykkap.co.jp/consumer/reform/columns/5228",
};

const typeRows: string[][] = [
  ["窓シャッター", "板（スラット）の厚み、左右のレールの強度、錠が複数あるか", "窓の鍵も必ずかける"],
  ["車庫・店舗の手動シャッター", "錠が2か所にあるか、中柱を床に固定できるか", "かけ忘れと、中柱の差し込みを毎回確かめる"],
  ["電動シャッター", "スイッチボックスの強度、操作できる人を限る仕組み", "使わない時間は電源を切る"],
];

const lockRows: string[][] = [
  ["中間錠", "シャッターの中ほどの高さ", "屋外から鍵で操作する"],
  ["座板錠", "一番下の板（座板）", "中間錠と合わせて2か所で留める"],
  ["内錠（補助錠）", "室内側", "屋外からは操作できない。外側の錠を補う"],
  ["中柱の上げ落し錠", "取り外し式の柱の足元", "柱を床の受け皿に差し込み、鍵で固定する"],
];

const faqs: Faq[] = [
  {
    q: "シャッターを閉めていれば、窓の鍵はかけなくてもよいですか？",
    a: "窓の鍵もかけてください。シャッターは侵入にかかる時間を延ばすための設備で、侵入を完全に防ぐものではありません。日本シヤッター・ドア協会の手引きにも、対策は完全に犯罪を防ぐものではないと書かれています（" + CHECKED + "）。",
  },
  {
    q: "シャッターにもCPマークの付いた製品がありますか？",
    a: "あります。鹿児島県警察は、CPマークの対象となる建物部品の1つにシャッターを挙げています。CPマークは、あらゆる状況で5分以上の抵抗を保証するものではないとも説明しています（" + CHECKED + "）。",
  },
  {
    q: "今あるシャッターに、あとから錠を足せますか？",
    a: "日本シヤッター・ドア協会の手引きは、紹介している対策は新設や取り替えのときだけでなく、既設のシャッターにも対応できるとして、メーカー各社への問い合わせを案内しています。手引きのPDFは2004年2月に作成されたものなので、対応できる製品は設置したメーカーに確かめてください（" + CHECKED + "）。",
  },
  {
    q: "シャッターの修理や改造を自分でしてもよいですか？",
    a: "避けてください。日本シヤッター・ドア協会は、修理・分解・改造を自分で行わないよう案内しています。異音や変形に気づいたときは使用を止め、メーカーや専門業者に点検を依頼します（" + CHECKED + "）。",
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
      crumbs={[{ name: "戸建ての防犯対策", href: "/kodate-bouhan/" }, { name: "シャッターの防犯対策" }]}
      answerLead="シャッターの防犯対策は、手動式なら「錠を2か所にする」「中柱を鍵付きの金具で固定する」、電動式なら「スイッチボックスを守る」が基本です。窓シャッターは、内側の窓の施錠と組み合わせて使います。"
      answerBody={
        <>
          <p>
            警察庁は、侵入に5分かかると侵入者の約7割があきらめ、10分以上かかるとほとんどがあきらめるとしています。シャッターの対策も、壊されない設備を求めるのではなく、開けるまでの時間を延ばすという考え方で選びます。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.guide}>日本シヤッター・ドア協会「シャッター防犯の手引き」（PDF・2004年）</Ext>、<Ext href={SRC.npaTime}>警察庁「住まいる防犯110番」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "シャッターの種類別に見る確認点",
          body: (
            <>
              <SimpleTable head={["種類", "設備で確認すること", "使うときの注意"]} rows={typeRows} />
              <p>
                警察庁は雨戸・シャッターの対策として、持ち上げて外されないための外れ止め、こじ開けられにくいレール、切り破られにくい材質の3点を挙げています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.npaParts}>警察庁「住まいる防犯110番」</Ext>、<Ext href={SRC.cp}>防犯建物部品の普及促進協議会の資料（PDF・2006年）</Ext>、<Ext href={SRC.guide}>日本シヤッター・ドア協会</Ext>。表は当サイトが整理しました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "手動シャッターは錠の数と中柱を確認する",
          body: (
            <>
              <p>
                日本シヤッター・ドア協会は、1つのシャッターに2つの錠を付けることを勧めています。中間の高さの錠だけが付いている場合は、座板錠や内錠を足せるかをメーカーに確認します。
              </p>
              <SimpleTable head={["錠の種類", "付く場所", "役割"]} rows={lockRows} />
              <p>
                間口の広い車庫や店舗では、2枚のシャッターの間に取り外し式の中柱を立てることがあります。床の穴に砂やごみがたまると金具が奥まで入らず、外されやすくなるため、穴の掃除も対策に含まれます。
              </p>
              <p>
                錠の交換や鍵の追加は<a href="/shutter-kagi-koukan/" className="text-primary underline">シャッターの鍵交換</a>、鍵が回らない場合は<a href="/shutter-kagi-akanai/" className="text-primary underline">シャッターの鍵が開かないとき</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.guide}>日本シヤッター・ドア協会「シャッター防犯の手引き」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "電動シャッターはスイッチを守る",
          body: (
            <>
              <p>
                電動シャッターには屋外側の錠がなく、協会の資料では、板の厚みも手動式の0.4〜0.8mmに対して約1.2mmや約1.6mmを選べるとされています。その代わり、開閉を操作するスイッチボックスの保護が必要です。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>リモコン式にして、屋外のスイッチボックスをなくす</li>
                <li>暗証番号やカードキーで操作する方式にする</li>
                <li>ふたと錠を強化したスイッチボックスに替える</li>
                <li>夜間や定休日は、タイマーで電源を切る</li>
              </ul>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.guide}>日本シヤッター・ドア協会「シャッター防犯の手引き」</Ext>。仕様はメーカーによって異なります（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "窓シャッターの効果と選び方",
          body: (
            <>
              <p>
                YKK APは、空き巣の多くが窓ガラスを割って侵入するとしたうえで、シャッターがあると窓を物理的に守れるうえ、室内の様子も外から分からなくなると説明しています。今ある窓にあとから付けられる製品もあります。
              </p>
              <p>
                防犯性能を製品で比べるときは、CPマークの有無を確かめます。警察庁によると、防犯建物部品は2026年3月末現在で17種類・3,545品目です。マークの意味は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>、窓側の錠は<a href="/katteguchi-mado-bouhan/" className="text-primary underline">勝手口・窓の鍵の防犯対策</a>を参照してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ykk}>YKK AP「雨戸とは？シャッターとの違いや役割と選び方」</Ext>、<Ext href={SRC.npaCp}>警察庁「住まいる防犯110番」防犯建物部品</Ext>、<Ext href={SRC.kagoshima}>鹿児島県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "日常の点検",
          body: (
            <>
              <p>
                協会は、鍵のかけ忘れが意外に多いとして、確実に施錠されているかの確認を呼びかけています。あわせて、開閉のときに異音や振動がないか、外観に変形がないか、決まった位置で止まるかを見ておきます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.guide}>日本シヤッター・ドア協会「シャッター防犯の手引き」</Ext>、<Ext href={SRC.caution}>同協会の安全に関する案内</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="シャッターの防犯についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/shutter-kagi-koukan/", label: "シャッターの鍵交換", desc: "鍵の追加と錠前の交換" },
        { href: "/kodate-bouhan/", label: "戸建ての防犯対策", desc: "侵入口別の割合と優先順位" },
        { href: "/katteguchi-mado-bouhan/", label: "勝手口・窓の鍵の防犯対策", desc: "クレセント錠と補助錠" },
        { href: "/tenpo-office-kagi-kanri/", label: "店舗・オフィスの鍵管理", desc: "複数人で使う鍵の管理方法" },
        { href: "/amado-kagi/", label: "雨戸の鍵と防犯", desc: "上下2か所の錠と外れ止めの確認" },
      ]}
    />
  );
}
