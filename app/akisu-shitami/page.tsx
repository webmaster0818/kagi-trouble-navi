import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/akisu-shitami/";
const TITLE = "空き巣の下見で見られるところ｜留守・入りやすさ・逃げやすさの3項目と、自宅の確認表";
const DESC =
  "空き巣の下見で何が見られるのかを、警察庁「住まいる防犯110番」と警視庁・山梨県警察・静岡県警察の公開資料で2026年12月13日に確認して整理しました。確認されるのは、留守かどうか、侵入しやすいか、逃げやすいかの3項目です。自宅を点検するための表と、不審な訪問への対応も説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月13日確認";

const SRC = {
  profile: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_1_main.html",
  profile3: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_3_main.html",
  yamanashi: "https://www.pref.yamanashi.jp/police/p_anzen/anzenansin/akisu-sinobikomi.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  shizuoka: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/2006992.html",
  mado: "https://www.npa.go.jp/safetylife/seianki26/theme_c/c_popup05.html",
};

const rows: string[][] = [
  ["インターホンを鳴らして応答を確かめる", "留守かどうか", "警察庁", "応答がなくても訪問者が分かる録画機能付きインターホンを使う"],
  ["郵便受けに新聞や手紙がたまっている", "留守かどうか", "警察庁、警視庁、山梨県警察", "長期の不在時は、新聞や郵便の配達を止める"],
  ["夜に室内の明かりがついていない、昼にカーテンを閉めている、雨でも洗濯物を取り込まない", "留守かどうか", "山梨県警察", "帰宅が夜になる日は、明かりをつけて出かける"],
  ["庭木などの死角、足場になるもの", "侵入しやすいか", "警察庁", "庭木を剪定し、脚立やポリバケツを片付ける"],
  ["窓のクレセント錠が開けやすい位置にある", "侵入しやすいか", "警察庁", "窓に補助錠を追加し、ロック付きクレセントにする"],
  ["通行人が少ない、立ち話をしている人がいない", "逃げやすいか", "警察庁", "近所とあいさつを交わし、不審な人には声をかける"],
];

const faqs: Faq[] = [
  {
    q: "インターホンが鳴って、出たら誰もいませんでした。下見でしょうか？",
    a: "いたずらや部屋の間違いの可能性もありますが、警察庁は、侵入者が留守を見抜く方法で最も多いのは「インターホンで呼んでみる」ことだとしています。すぐにいたずらと判断せず、安全を確保しながら周囲に不審な人がいないか確かめるよう案内しています（" + CHECKED + "）。",
  },
  {
    q: "下見をしている人を見かけたら、どうすればよいですか？",
    a: "不審に感じたときは110番してください。警察庁は、不審者を見かけたら「何かご用ですか？」などと声をかけることを勧めていますが、危険を感じる場合は近づかず、離れた場所から通報してください。",
  },
  {
    q: "下見されやすい家は、お金のある家ですか？",
    a: "警察庁が挙げる下見の確認項目は、留守かどうか、侵入しやすいか、逃げやすいかの3つです（" + CHECKED + "）。住まいの豪華さより、留守の分かりやすさや施錠の状態を見直してください。",
  },
  {
    q: "玄関に見覚えのない印がありました。",
    a: "写真を撮ってから消し、警察に連絡してください。対応の順番は、関連記事の「空き巣のマーキング」で説明しています。",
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
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "空き巣の下見で見られるところ" }]}
      answerLead="空き巣の下見で確認されるのは、「留守かどうか」「侵入しやすい家かどうか」「逃げやすいかどうか」の3項目です（警察庁）。留守を見抜く方法で最も多いのは、インターホンで呼んでみることとされています。"
      answerBody={
        <>
          <p>
            警察庁「住まいる防犯110番」は、侵入者は下見を行うケースが多いといわれるとして、確認される項目を挙げています。山梨県警察も、窃盗犯人は下見をして犯行の機会をうかがっているため、無締まりの家ほど狙われる可能性が高くなると説明しています。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.profile}>警察庁「住まいる防犯110番」侵入者プロファイリング①</Ext>、<Ext href={SRC.yamanashi}>山梨県警察「空き巣・忍込み被害に注意！！」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "下見で見られる項目と、自宅でできる対策",
          body: (
            <>
              <p>
                警察の公開資料が挙げる項目を3つに分け、対策と対応させました。道路側から自宅を見て、当てはまるものがないか確認してください。
              </p>
              <SimpleTable head={["具体的な状態", "見られること", "挙げている警察", "自宅でできる対策"]} rows={rows} />
              <p>
                警察庁は、指定日以外にゴミが出ている地域では侵入者に安心感を与えるとも説明しています。地域でゴミ出しの日を守ることも、下見への対策に含まれます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.profile}>警察庁「住まいる防犯110番」</Ext>、<Ext href={SRC.mpd}>警視庁「侵入窃盗の防犯対策」</Ext>、<Ext href={SRC.yamanashi}>山梨県警察</Ext>。録画機能付きインターホンと、項目の分け方は当サイトが補いました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "下見を兼ねた訪問への対応",
          body: (
            <>
              <p>
                静岡県警察は、不用品買取業者、リフォーム業者、官公庁の調査員になりすました訪問が、強盗に入るための事前準備かもしれないと注意を呼びかけています。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>不用意にドアを開けず、ドアスコープやインターホン越しに確認する</li>
                <li>対応するときも、インターホン、ドアチェーン、ドアロック越しに行う</li>
                <li>電話などで在宅状況、家族構成、資産状況を聞かれても答えない</li>
                <li>不審に感じたときは、ためらわずに110番する</li>
              </ul>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.shizuoka}>静岡県警察「侵入犯罪の防犯対策」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "下見の後に侵入をあきらめさせる鍵の条件",
          body: (
            <>
              <p>
                警察庁は、侵入に5分かかると侵入者の約7割があきらめ、10分以上かかるとほとんどがあきらめるといわれていると説明しています。下見の段階で時間がかかりそうだと見えることが、対策の目安になります。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>玄関：1つのドアに2つ以上の錠を付ける。警視庁は、侵入に時間を要するため泥棒は嫌がるとしています</li>
                <li>窓：補助錠は、なるべくサッシの上側に取り付ける。警察庁は、こじ開けられにくくなるとしています</li>
                <li>合鍵：郵便受けや植木鉢の下に置かない。山梨県警察は、隠し場所として空き巣犯にとっては常識だとしています</li>
              </ul>
              <p>
                補助錠の種類は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>、窓の対策は<a href="/katteguchi-mado-bouhan/" className="text-primary underline">勝手口・窓の鍵の防犯対策</a>、合鍵の置き場所は<a href="/kagi-hokan-basho/" className="text-primary underline">鍵の保管場所</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.profile3}>警察庁「住まいる防犯110番」侵入者プロファイリング③</Ext>、<Ext href={SRC.mado}>同・窓の防犯</Ext>、<Ext href={SRC.mpd}>警視庁</Ext>、<Ext href={SRC.yamanashi}>山梨県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="空き巣の下見についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/akisu-marking/", label: "空き巣のマーキング", desc: "印の例と、見つけたときの順番" },
        { href: "/akisu-jikantai/", label: "空き巣が多い時間帯", desc: "時間帯・曜日別の件数" },
        { href: "/ryokou-bouhan/", label: "旅行中の家の防犯対策", desc: "郵便の不在届・新聞の休止" },
        { href: "/doorknob-gachagacha/", label: "ドアノブをガチャガチャされたとき", desc: "110番と#9110の使い分け" },
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなどの手口別" },
      ]}
    />
  );
}
