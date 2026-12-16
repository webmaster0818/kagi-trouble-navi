import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/mengoushi-bouhan/";
const TITLE = "面格子の防犯対策｜外されにくいねじ・格子の桟・サッシ一体型の違いと、小窓の大きさの目安";
const DESC =
  "面格子の防犯性能を、取り付け部、格子の強さ、固定のねじの3点で整理しました。人が通れる開口の大きさの目安、サッシ付きと後付けの違い、CPマークの有無、内側の窓の鍵との組み合わせを、日本サッシ協会と警察庁の資料で2026年12月16日に確認しています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  cp: "https://www.jsma.or.jp/Portals/0/images/bohan/cp_products202304.pdf",
  hb: "https://www.jsma.or.jp/Portals/0/images/bohan/b_handbook4(202505).pdf",
  pamphlet: "https://www.jsma.or.jp/Portals/0/images/bohan/bohanpamphlet(202304).pdf",
  qa: "https://www.jsma.or.jp/documents/crimeprevention/tabid139.html",
  npaParts: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_1_main.html",
  npaTeguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  test: "https://www.mlit.go.jp/kisha/kisha03/07/071008_2/01.pdf",
};

const pointRows: string[][] = [
  ["建物への固定", "ねじを外されない工夫、固定の強さ", "外から普通のドライバーで回せるねじが見えていないか"],
  ["格子と枠のつなぎ目", "補強材が入っているか", "手で揺すったときに、がたつきや浮きがないか"],
  ["格子そのもの", "横に通る桟で強くしているか", "縦の棒だけで、間隔が広くなっていないか"],
];

const sizeRows: string[][] = [
  ["長方形", "長辺400mm × 短辺250mm"],
  ["だ円形", "長径400mm × 短径300mm"],
  ["円形", "直径350mm"],
];

const faqs: Faq[] = [
  {
    q: "今付いている面格子に、防犯の性能はありますか？",
    a: "CPマークの付いた製品であれば、試験で確かめた性能があります。日本サッシ協会も、付いている面格子の性能はCPマークの有無で判断すると答えています。マークのないものは、目隠しや見た目のための製品の可能性があります（" + CHECKED + "）。",
  },
  {
    q: "面格子が付いていれば、浴室の窓を開けたまま出かけてもよいですか？",
    a: "閉めて鍵をかけてください。警察庁は、どの形の住宅でも無締り、つまり鍵のかかっていない場所からの被害が多いとしています。面格子は外されるまでの時間を延ばすもので、窓の施錠の代わりにはなりません（" + CHECKED + "）。",
  },
  {
    q: "賃貸の部屋に面格子を付けられますか？",
    a: "外壁や窓枠への固定は建物に手を加える工事なので、管理会社や大家の承諾が必要です。分譲マンションでも、外側の窓まわりは共用部分として扱われることが多く、管理規約の確認が要ります。承諾が取れない場合は、室内側に付ける補助錠から始めます。",
  },
  {
    q: "後付けの面格子を自分で付けても大丈夫ですか？",
    a: "防犯のために付けるなら、施工も含めて販売店に頼むほうが確実です。警察庁は、防犯性能の高い建物部品は、製品が指定する条件で正しく取り付けたときに限り性能を発揮すると注意しています。下地に届いていないねじでは、格子が丈夫でも枠ごと外れます（" + CHECKED + "）。",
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
      crumbs={[{ name: "勝手口・窓の鍵の防犯対策", href: "/katteguchi-mado-bouhan/" }, { name: "面格子の防犯対策" }]}
      answerLead="面格子で防犯の効果を得るには、「外から外せないねじ」「補強された取り付け部」「桟で強くした格子」の3つがそろっていることが必要です。格子があるだけでは、防犯用とは限りません。"
      answerBody={
        <>
          <p>
            防犯用かどうかは、CPマークのラベルで見分けます。マークのある面格子は、格子を外す・切るという2通りの破られ方を想定した試験で、5分以上耐えることを確かめた製品です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.cp}>日本サッシ協会「CP製品のご紹介」窓用面格子（PDF）</Ext>、<Ext href={SRC.test}>国土交通省「試験方法一覧」（PDF・2003年）</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "外されにくい面格子の3つの条件",
          body: (
            <>
              <SimpleTable head={["部分", "防犯用の製品の対策", "自宅で見るところ"]} rows={pointRows} />
              <p>
                見るのは外側からです。ねじの頭がさびていたり、壁との間にすき間があったりすれば、固定が弱くなっています。賃貸では自分で締め直さず、写真を撮って管理会社に伝えてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：対策の列は<Ext href={SRC.cp}>日本サッシ協会「CP製品のご紹介」</Ext>と<Ext href={SRC.npaParts}>警察庁「住まいる防犯110番」</Ext>（{CHECKED}）。自宅で見るところは当サイトの整理です
              </p>
            </>
          ),
        },
        {
          h2: "どの大きさの窓から対策するか",
          body: (
            <>
              <p>
                小さい窓でも、人が通れる大きさなら侵入口になります。防犯性能の試験では、次のどれかが通る開口を「侵入可能な開口」としています。自宅の窓が開く幅と高さを測り、この大きさを超える窓から優先して対策します。
              </p>
              <SimpleTable head={["形", "大きさ"]} rows={sizeRows} />
              <p>
                日本サッシ協会のパンフレットは、面格子を勧める場所として、2階の窓とトイレ・浴室の高窓を挙げています。換気のために開けたままにしやすく、道路から見えにくい窓ほど先に確かめてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.hb}>日本サッシ協会「防犯設計ハンドブック」CP製品の紹介（PDF・2025年5月版）</Ext>、<Ext href={SRC.pamphlet}>同協会「『窓とドア』の防犯対策」（PDF・2023年4月版）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "サッシ付きと後付けの違い",
          body: (
            <>
              <p>
                面格子には、サッシの枠に格子が組み込まれた「面格子付サッシ」と、壁などの建物側に取り付ける「後付け面格子」があります。窓ごと替える予定があれば前者、今の窓を残すなら後者です。
              </p>
              <p>
                後付けは、壁の下地にしっかり固定できるかどうかで強さが決まります。見積もりでは、製品名、CPマークの有無、使うねじの種類、下地の確認方法の4つを聞いておくと比べやすくなります。地震や火災のときに避難に使う窓には、固定式の格子を付けない判断も必要です。
              </p>
              <p className="text-xs text-text-muted">
                出典：2種類の区分は<Ext href={SRC.cp}>日本サッシ協会「CP製品のご紹介」</Ext>（{CHECKED}）。見積もりの確認点と避難の注意は当サイトの補足です
              </p>
            </>
          ),
        },
        {
          h2: "窓の鍵と組み合わせる",
          body: (
            <>
              <p>
                警察庁は、ガラスを割る手口への対策として、補助錠、防犯フィルム、防犯ガラス、面格子、窓シャッターを挙げています。面格子を付けた窓でも、内側の施錠と補助錠は続けます。
              </p>
              <p>
                窓を少し開けて換気するときは、途中の位置で止められる補助錠を使います。付ける位置は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方と付け方</a>、ガラスの強さは<a href="/bouhan-glass/" className="text-primary underline">防犯ガラスとは</a>を参照してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.npaTeguchi}>警察庁「住まいる防犯110番」手口で見る侵入犯罪</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="面格子についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/katteguchi-mado-bouhan/", label: "勝手口・窓の鍵の防犯対策", desc: "クレセント錠と補助錠" },
        { href: "/bouhan-glass/", label: "防犯ガラスとは", desc: "中間膜の厚さとCPマーク" },
        { href: "/amado-kagi/", label: "雨戸の鍵と防犯", desc: "上下の錠と外れ止め" },
        { href: "/mansion-bouhan/", label: "マンションの防犯対策", desc: "共用廊下に面した窓と玄関" },
      ]}
    />
  );
}
