import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/bouhan-glass/";
const TITLE = "防犯ガラスとは｜中間膜30ミル以上が目安・網入りや強化ガラスとの違いと窓の鍵との組み合わせ";
const DESC =
  "防犯ガラスの条件を、板硝子協会が2025年10月に発表した3つのグレードと警察庁の実験の説明で整理しました。網入りガラス、強化ガラス、防犯フィルムとの違い、CPマークの見方、クレセント錠と補助錠を合わせる理由を2026年12月16日に確認した資料でまとめています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  grade: "https://www.itakyo.or.jp/upload/press-release_20251015.pdf",
  bouhan: "https://www.itakyo.or.jp/disaster-safety-glass/bouhan-glass.html",
  qa: "https://www.itakyo.or.jp/disaster-safety-glass/question.html",
  npaGlass: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_2_main.html",
  npaList: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_4_main.html",
  sash: "https://www.jsma.or.jp/Portals/0/images/bohan/cp_products202304.pdf",
};

const gradeRows: string[][] = [
  ["防災防犯ガラス", "60ミル以上", "防犯に加え、台風の飛来物の衝突に耐える", "割れにくさと災害対策を両方求める窓"],
  ["防犯ガラス", "30ミル以上（約0.76mm）", "打ち破りなどの侵入手口に抵抗する", "1階の窓、ベランダに面した窓"],
  ["一般の合わせガラス", "30ミル未満", "割れても破片が飛び散りにくい", "けがの防止が目的の場所"],
];

const compareRows: string[][] = [
  ["フロート板ガラス（一般の1枚ガラス）", "望めない", "広く使われている板ガラス。短時間で破られる"],
  ["網入り板ガラス", "期待できない", "火災のときに割れ落ちて火が広がるのを防ぐ"],
  ["強化ガラス", "期待できない", "風圧への強さは約3倍。割れると粒状になる"],
  ["防犯フィルム（全面貼り）", "高い", "総厚350μm以上が多い。5mmの板ガラスへの一枚全面貼りが条件"],
  ["防犯ガラス", "高い", "7回の打撃でも、侵入に十分な大きさの穴が開かない"],
];

const faqs: Faq[] = [
  {
    q: "網入りガラスなら割られても入られませんか？",
    a: "網入りガラスに防犯の効果は期待できません。板硝子協会は、網入り板ガラスは防火用で、工具でたたくと一般のガラスと同じように穴が開くと説明しています（" + CHECKED + "）。",
  },
  {
    q: "今のサッシのまま、ガラスだけ防犯ガラスに替えられますか？",
    a: "替えられる場合があります。ただし板硝子協会は、合わせガラスは総厚が厚くなるため、今のサッシに入らないことがあると案内しています。サッシの溝の幅をガラス店やサッシの販売店に測ってもらってから決めてください（" + CHECKED + "）。",
  },
  {
    q: "防犯フィルムをクレセント錠の周りだけに貼っても効果はありますか？",
    a: "部分貼りは避けてください。警察庁の説明では、A3サイズのフィルムを部分的に貼った5mmのガラスは、1〜2回の打撃で穴が開いています。防犯フィルムとして認められるのは、ガラス全面に1枚で貼った場合です（" + CHECKED + "）。",
  },
  {
    q: "防犯ガラスにすれば、窓の補助錠は不要ですか？",
    a: "不要にはなりません。日本サッシ協会の資料では、防犯性能の試験に合格した引き違い窓は、防犯ガラスに加えて、ロック付きクレセントと補助錠を1個ずつ装着しています（" + CHECKED + "）。",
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
      crumbs={[{ name: "勝手口・窓の鍵の防犯対策", href: "/katteguchi-mado-bouhan/" }, { name: "防犯ガラスとは" }]}
      answerLead="防犯ガラスは、2枚の板ガラスの間に30ミル（約0.76mm）以上の中間膜を挟んだ合わせガラスです。網入りガラスや強化ガラスは目的が違い、侵入を防ぐ効果は期待できません。"
      answerBody={
        <>
          <p>
            割れないガラスではなく、割れても穴が広がりにくいガラスです。手を入れて窓の鍵を回されるまでの時間を延ばします。製品を選ぶときは、5分以上の抵抗を試験で確かめた「CPマーク」の有無を見ます。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.bouhan}>板硝子協会「防犯ガラス」</Ext>、<Ext href={SRC.sash}>日本サッシ協会「CP製品のご紹介」（PDF）</Ext>、<Ext href={SRC.npaGlass}>警察庁「住まいる防犯110番」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "板硝子協会の3つのグレード",
          body: (
            <>
              <p>
                板硝子協会は2025年10月、合わせガラスを中間膜の厚さで3つに分ける制度を発表しました。カタログや見積書で「合わせガラス」とだけ書かれているときは、中間膜が何ミルかを確かめると、防犯用かどうかを判断できます。
              </p>
              <SimpleTable head={["呼び名", "中間膜の厚さ", "主な性能", "向く場所の例"]} rows={gradeRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.grade}>板硝子協会「新グレード制」発表会の報告（PDF・2025年10月15日）</Ext>、<Ext href={SRC.bouhan}>同協会「防犯ガラス」</Ext>。mm換算は<Ext href={SRC.sash}>日本サッシ協会の資料</Ext>。向く場所の例は当サイトの整理です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "網入りガラス・強化ガラス・防犯フィルムとの違い",
          body: (
            <>
              <SimpleTable head={["種類", "防犯性能", "警察庁の説明の要点"]} rows={compareRows} />
              <p>
                断熱用の複層ガラスも、一般の板ガラスを2枚使ったものは防犯用ではありません。断熱と防犯を両方求める場合は、片側に防犯ガラスを使った「防犯合わせ複層ガラス」を選びます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.npaGlass}>警察庁「住まいる防犯110番」ガラスの防犯性能</Ext>。複層ガラスは<Ext href={SRC.sash}>日本サッシ協会「CP製品のご紹介」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "窓の鍵とそろえて考える",
          body: (
            <>
              <p>
                ガラスを割る手口のねらいは、手を入れて内側の鍵を開けることです。ガラスだけを強くしても、鍵をかけ忘れれば意味がありません。日本サッシ協会が示す引き違い窓の対策は、次の3つの組み合わせです。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>防犯ガラス</li>
                <li>ロック付きのクレセント錠と、離れた位置の補助錠を1個ずつ</li>
                <li>戸を持ち上げて外されないようにする外れ止め</li>
              </ul>
              <p>
                先に費用を抑えて始めるなら、補助錠の追加からでも構いません。取り付ける場所は<a href="/katteguchi-mado-bouhan/" className="text-primary underline">勝手口・窓の鍵の防犯対策</a>、クレセント錠の部品交換は<a href="/crescent-koukan/" className="text-primary underline">クレセント錠の交換</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.sash}>日本サッシ協会「CP製品のご紹介」引き形式サッシ</Ext>（{CHECKED}）。補助錠から始めるという順番は当サイトの考え方です
              </p>
            </>
          ),
        },
        {
          h2: "CPマークの見方と、完了時に確かめること",
          body: (
            <>
              <p>
                窓に貼られるCPマークは、サッシとガラスで別々です。ガラスだけを替えた場合は、ガラス側のラベルか刻印を確かめます。サッシまで認定品になるわけではありません。
              </p>
              <p>
                警察庁は、認定品であってもあらゆる状況で5分以上の侵入を防げるわけではなく、決められた施工条件で取り付けたときに性能を発揮すると注意しています。見積もりの段階で製品名と中間膜の厚さを書面に残し、取り付け後にラベルと照らし合わせてください。
              </p>
              <p>
                マークの制度そのものは<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>で解説しています。お住まいの自治体に防犯設備の補助がある場合は、契約前の申請が条件になっていることもあるため、先に要件を確認します。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.sash}>日本サッシ協会「CP製品のご紹介」</Ext>、<Ext href={SRC.npaList}>警察庁「住まいる防犯110番」目録利用の注意</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="防犯ガラスについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/katteguchi-mado-bouhan/", label: "勝手口・窓の鍵の防犯対策", desc: "補助錠と防犯フィルムの使い方" },
        { href: "/mengoushi-bouhan/", label: "面格子の防犯対策", desc: "小窓に付ける格子の選び方" },
        { href: "/crescent-koukan/", label: "クレセント錠の交換", desc: "寸法の測り方と部品の選び方" },
        { href: "/kodate-bouhan/", label: "戸建ての防犯対策", desc: "侵入口別の割合と優先順位" },
      ]}
    />
  );
}
