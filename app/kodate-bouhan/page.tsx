import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/kodate-bouhan/";
const TITLE = "戸建ての防犯対策｜侵入口は窓が58%・場所別に見る無締りとガラス破りの割合";
const DESC =
  "戸建ての防犯対策を、警察庁の統計「令和７年の犯罪」と「住まいる防犯110番」で2026年12月13日に確認して整理しました。一戸建住宅の侵入窃盗13,744件のうち、窓からの侵入は57.9%です。玄関・勝手口・窓の場所ごとに、無締りとガラス破りの割合と、優先して見直す鍵を説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月13日確認";

const SRC = {
  stat: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_018.xlsx",
  mado: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup05.html",
  genkan: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup01.html",
  katte: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup02.html",
  hei: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup06.html",
  mono: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup03.html",
  mado2: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup10.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
};

const rows: string[][] = [
  ["居室の窓", "4,304件（31.3%）", "27.1%", "68.5%"],
  ["玄関などの表出入口", "2,661件（19.4%）", "69.0%", "4.8%"],
  ["縁側・ベランダの窓", "2,165件（15.8%）", "28.7%", "65.6%"],
  ["勝手口などその他の出入口", "1,817件（13.2%）", "55.4%", "22.3%"],
  ["その他の窓", "1,488件（10.8%）", "40.9%", "48.7%"],
];

const placeRows: string[][] = [
  ["玄関", "防犯性能の高い錠前または補助錠、ガードプレート、防犯サムターンかサムターンカバー", "錠が1つだけなら補助錠を追加する"],
  ["勝手口", "見通しの確保、防犯性能の高い錠前か補助錠、防犯フィルムなど。玄関より防犯性能が劣らないようにする", "在宅中も施錠する"],
  ["1階の窓", "防犯合わせガラスか防犯フィルム、補助錠、ロック付きクレセント。雨戸には雨戸錠", "補助錠はなるべくサッシの上側に付ける"],
  ["2階の窓", "1階と同様の対策", "庭木やベランダまわりの足場をなくす"],
  ["塀・門・庭木", "見通しがよく、足場にならない構造。門には門扉やインターホン", "庭木を剪定する"],
  ["物置・車庫", "2階への足場にならない位置。物置は確実に施錠", "はしごや工具を外に置かない"],
];

const faqs: Faq[] = [
  {
    q: "戸建てで最初に見直す場所はどこですか？",
    a: "費用をかけずに始めるなら、玄関と勝手口の施錠です。令和7年の統計では、玄関などの表出入口から入られた2,661件の69.0%が無締りでした。次に、侵入口として最も多い居室の窓に、補助錠や防犯フィルムを検討してください（" + CHECKED + "）。",
  },
  {
    q: "2階の窓にも補助錠は必要ですか？",
    a: "警察庁は、2階の窓も1階と同様の防犯対策を講じるよう案内しています。庭木、物置の屋根、ベランダまわりなど、足場になるものがないかもあわせて確認してください（" + CHECKED + "）。",
  },
  {
    q: "雨戸やシャッターがあれば、窓の鍵は開けておいてもよいですか？",
    a: "窓の鍵もかけてください。警察庁は、雨戸についても、各戸板の2か所以上に雨戸錠を付け、外れ止めを付けるよう案内しています（" + CHECKED + "）。",
  },
  {
    q: "防犯フィルムは自分で貼れますか？",
    a: "警視庁は、窓ガラス全面に貼ることと、専門の施工業者に貼付してもらうことが効果的だとしています（" + CHECKED + "）。クレセント錠のまわりだけに貼る方法は、全面に貼る場合と条件が異なります。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月13日"
      updatedIso="2026-12-13"
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "戸建ての防犯対策" }]}
      answerLead="戸建ての防犯は、窓と玄関で対策を分けて考えてください。警察庁の令和7年の統計では、一戸建住宅の侵入窃盗は57.9%が窓からです。居室の窓はガラス破り、玄関は鍵のかけ忘れ（無締り）が主な手段です。"
      answerBody={
        <>
          <p>
            居室の窓からの侵入は68.5%がガラス破りで、鍵をかけるだけでは防ぎきれません。一方、玄関などの表出入口は69.0%が無締りで、施錠の徹底が直接の対策になります。場所によって、優先する対策が異なります。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.stat}>警察庁「令和７年の犯罪」第18表（Excel）</Ext>（{CHECKED}）。割合は当サイトが件数から計算しました。
          </p>
        </>
      }
      sections={[
        {
          h2: "侵入口ごとの件数と、無締り・ガラス破りの割合",
          body: (
            <>
              <p>
                一戸建住宅の侵入窃盗13,744件について、主な侵入口ごとに手段の割合を計算しました。
              </p>
              <SimpleTable head={["侵入口", "件数（全体に占める割合）", "無締り", "ガラス破り"]} rows={rows} />
              <p>
                勝手口などの「その他の出入口」も、半数以上が無締りです。ゴミ出しや庭仕事で使った後に、鍵をかけ直しているか確かめてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.stat}>警察庁「令和７年の犯罪」第18表（Excel）</Ext>。「その他の出入口」には勝手口以外も含まれます。侵入口が不明のもの（929件）などは表から省きました。ガラス破りは、焼切り・こじ破り・その他の合計です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "場所別の対策：警察庁の案内から",
          body: (
            <>
              <p>
                警察庁「住まいる防犯110番」は、住まいの場所ごとに防犯の注意点を挙げています。
              </p>
              <SimpleTable head={["場所", "警察庁が挙げる対策（抜粋）", "最初に行うこと"]} rows={placeRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.genkan}>警察庁「住まいる防犯110番」玄関</Ext>、<Ext href={SRC.katte}>勝手口</Ext>、<Ext href={SRC.mado}>1階の窓</Ext>、<Ext href={SRC.mado2}>2階の窓</Ext>、<Ext href={SRC.hei}>塀・庭木</Ext>、<Ext href={SRC.mono}>物置</Ext>。右端の列は当サイトが優先順位を付けたものです（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "鍵の交換・追加を頼む前に確認すること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>玄関、勝手口、窓のうち、錠が1つしかない場所を数える</li>
                <li>玄関と勝手口の錠のメーカー名・型番を控える。ドアを開けたときに見える側面の板に記載されています</li>
                <li>部品を選ぶときは、防犯性能の試験に合格した「CPマーク」の有無を確かめる</li>
                <li>鍵を落とした、または以前の居住者の合鍵が残っている可能性がある場合は、シリンダーの交換をあわせて検討する</li>
              </ul>
              <p>
                玄関と勝手口を同じ鍵にそろえる方法は<a href="/ikkodate-kagi-koukan/" className="text-primary underline">一戸建ての鍵交換で確認すること</a>、窓の錠の種類は<a href="/katteguchi-mado-bouhan/" className="text-primary underline">勝手口・窓の鍵の防犯対策</a>、CPマークは<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは？</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mpd}>警視庁「侵入窃盗の防犯対策」</Ext>。確認項目は当サイトの整理です（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="戸建ての防犯対策のよくある質問"
      faqs={faqs}
      related={[
        { href: "/ikkodate-kagi-koukan/", label: "一戸建ての鍵交換", desc: "玄関と勝手口の鍵をそろえる" },
        { href: "/katteguchi-mado-bouhan/", label: "勝手口・窓の鍵の防犯対策", desc: "クレセント錠と補助錠" },
        { href: "/mansion-bouhan/", label: "マンションの防犯対策", desc: "玄関と合鍵の管理" },
        { href: "/akisu-shitami/", label: "空き巣の下見で見られるところ", desc: "留守と入りやすさの確認表" },
        { href: "/shutter-bouhan/", label: "シャッターの防犯対策", desc: "錠の数・中柱・電動スイッチの確認点" },
        { href: "/bouhan-glass/", label: "防犯ガラスとは", desc: "中間膜の厚さと網入り・強化ガラスとの違い" },
        { href: "/amado-kagi/", label: "雨戸の鍵と防犯", desc: "上下2か所の錠と外れ止めの確認" },
      ]}
    />
  );
}
