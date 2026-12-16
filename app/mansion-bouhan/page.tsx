import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/mansion-bouhan/";
const TITLE = "マンションの防犯対策｜4階建て以上は玄関からの侵入が65%・鍵の管理と施錠から見直す";
const DESC =
  "マンションの防犯対策を、警察庁の統計「令和７年の犯罪」と「共同住宅に係る防犯上の留意事項」などで2026年12月13日に確認して整理しました。4階建て以上の住宅では、侵入窃盗の65.4%が玄関などの表出入口から、24.6%が合鍵を使った侵入です。玄関・窓・共用部分の順に確認する点を説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月13日確認";

const SRC = {
  stat: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_018.xlsx",
  guide: "https://www.npa.go.jp/safetylife/seianki26/theme_c/pdf/h1804_01.pdf",
  apt: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/apartment.html",
  teguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
};

const rows: string[][] = [
  ["4階建て以上の住宅", "1,588件", "1,039件（65.4%）", "347件（21.9%）", "627件（39.5%）", "391件（24.6%）", "175件（11.0%）"],
  ["その他の住宅", "2,675件", "1,357件（50.7%）", "928件（34.7%）", "1,268件（47.4%）", "346件（12.9%）", "495件（18.5%）"],
  ["一戸建住宅", "13,744件", "2,661件（19.4%）", "7,957件（57.9%）", "5,706件（41.5%）", "364件（2.6%）", "5,802件（42.2%）"],
];

const guideRows: string[][] = [
  ["住戸の玄関扉", "扉（枠を含む）と錠は防犯建物部品等。ドアスコープ等とドアチェーン等を設置", "錠のメーカー名と型番、補助錠の有無、ドアチェーンの動き"],
  ["共用廊下に面した窓・接地階の窓", "防犯建物部品等のサッシ・ガラス、面格子など", "面格子のがたつき、補助錠の有無"],
  ["バルコニー側の窓", "侵入が想定される階では、防犯建物部品等のサッシ・ガラスなど", "クレセント錠のほかに補助錠があるか"],
  ["共用玄関", "オートロックシステムの導入が望ましい。平均水平面照度はおおむね50ルクス以上", "照明切れや、扉が閉まりきらない不具合（見つけたら管理会社へ連絡）"],
  ["共用玄関以外の出入口", "オートロックがある場合は、扉と自動施錠機能付きの錠を設置", "非常口や駐輪場側の扉が開け放されていないか"],
];

const faqs: Faq[] = [
  {
    q: "オートロックのマンションなら、玄関の鍵は開けておいても大丈夫ですか？",
    a: "施錠してください。静岡県警察は、オートロックマンションでも過信せず、入居者に続いて入り込む「共連れ」に注意するよう案内しています。警察庁の令和7年の統計では、4階建て以上の住宅の表出入口からの侵入1,039件のうち、439件が無締りでした（" + CHECKED + "）。",
  },
  {
    q: "高層階でも窓の施錠は必要ですか？",
    a: "必要です。静岡県警察は、2階以上の部屋でも、足場を伝って上の階に上がったり、ベランダから侵入されたりした例があるとしています（" + CHECKED + "）。高層階であることだけを理由に、窓を開けたまま外出しないでください。",
  },
  {
    q: "入居したときに鍵を交換したほうがよいですか？",
    a: "前の入居者や関係者が持つ合鍵の状況が分からない場合は、交換を検討する理由になります。賃貸住宅では管理会社・大家の承諾、分譲マンションでは管理規約の確認が必要です。",
  },
  {
    q: "玄関に補助錠を付けてもよいですか？",
    a: "賃貸住宅は管理会社・大家に、分譲マンションは管理組合に確認してから付けてください。扉に穴をあける工事が必要な製品は、とくに事前の確認が欠かせません。",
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
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "マンションの防犯対策" }]}
      answerLead="マンションの防犯は、玄関の施錠と鍵の管理から始めてください。警察庁の令和7年の統計では、4階建て以上の住宅の侵入窃盗は65.4%が玄関などの表出入口からで、手段は無締りが39.5%、合鍵の使用が24.6%です。"
      answerBody={
        <>
          <p>
            一戸建住宅では窓からの侵入が多く、マンションとは傾向が異なります。窓の対策を後回しにしてよいという意味ではありませんが、4階建て以上では、在宅中や短い外出でも玄関に鍵をかけること、合鍵の本数と持ち主を把握することの優先度が高くなります。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.stat}>警察庁「令和７年の犯罪」第18表（Excel）</Ext>（{CHECKED}）。割合は当サイトが件数から計算しました。
          </p>
        </>
      }
      sections={[
        {
          h2: "建物の種類別：侵入口と侵入手段の違い",
          body: (
            <>
              <p>
                警察庁の統計から、住宅の種類ごとに侵入口と侵入手段の件数を抜き出し、割合を計算しました。
              </p>
              <SimpleTable head={["住宅の種類", "侵入窃盗の件数", "表出入口から", "窓から", "無締り", "合鍵の使用", "ガラス破り"]} rows={rows} />
              <p>
                合鍵の使用は、一戸建住宅では2.6%ですが、4階建て以上の住宅では24.6%です。4階建て以上の表出入口からの侵入1,039件に限ると、無締りが439件、合鍵の使用が387件で、この2つで約8割を占めます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.stat}>警察庁「令和７年の犯罪」第18表（Excel）</Ext>。「4階建て以上の住宅」は統計の「中高層住宅」です。窓は縁側・ベランダ、居室、その他の窓の合計、ガラス破りは焼切り・こじ破り・その他の合計です。統計には空き巣のほか、就寝中や在宅中の侵入も含まれます（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "合鍵による侵入を防ぐための確認",
          body: (
            <>
              <p>
                警察庁は、合鍵への対策として、鍵は持ち歩いて郵便受けなど玄関付近に置かないこと、必要最低限の本数だけを複製して確実に管理することを挙げています。マンションでは、次の点を確かめてください。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>手元にある鍵の本数が、入居時に受け取った本数と合っているか</li>
                <li>以前の同居人、家族、知人に渡した鍵が返ってきているか</li>
                <li>郵便受け、メーターボックス、傘立てなどに鍵を置いていないか</li>
                <li>鍵に刻まれた番号を、写真などで人に見せていないか</li>
              </ul>
              <p>
                本数が合わない場合や、返してもらえない鍵がある場合は、シリンダーの交換を検討してください。賃貸住宅の費用負担は<a href="/chintai-kagi-koukan-hiyou/" className="text-primary underline">賃貸の鍵交換費用は誰が負担？</a>、分譲マンションの手続きは<a href="/bunjo-mansion-kagi-koukan/" className="text-primary underline">分譲マンションの玄関の鍵交換</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.teguchi}>警察庁「住まいる防犯110番」侵入手口</Ext>。確認項目は、警察庁の案内をもとに当サイトが具体化しました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "国の留意事項でみる、住戸と共用部分の確認箇所",
          body: (
            <>
              <p>
                警察庁と国土交通省の「共同住宅に係る防犯上の留意事項」は、新築・改修する共同住宅で配慮する点を示した資料です。義務を課すものではありませんが、自宅の設備を確認する目安になります。
              </p>
              <SimpleTable head={["場所", "留意事項の内容（抜粋）", "入居者が確認できること"]} rows={guideRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.guide}>警察庁「共同住宅に係る防犯上の留意事項」（PDF）</Ext>。右端の列は当サイトが補った項目です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "オートロックの建物に入るとき・部屋に入るとき",
          body: (
            <>
              <p>
                静岡県警察は、集合住宅で犯人に建物の中へ入られないための注意点を挙げています。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>建物に入る前に周囲を確認し、後ろから続いて入る人がいないか注意する</li>
                <li>エレベーターに乗る前に、周囲に不審な人がいないか確かめる</li>
                <li>玄関の鍵を開けるときに、待ち伏せしている人がいないか確認する</li>
                <li>ゴミ出しや郵便物の受け取りなど、敷地内の移動でも玄関を施錠する</li>
              </ul>
              <p>
                穴をあけずに付けられる補助錠や防犯フィルムは<a href="/chintai-bouhan/" className="text-primary underline">賃貸でもできる防犯強化</a>、のぞき見への備えは<a href="/door-scope-bouhan/" className="text-primary underline">ドアスコープの防犯対策</a>をご覧ください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.apt}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="マンションの防犯対策のよくある質問"
      faqs={faqs}
      related={[
        { href: "/chintai-bouhan/", label: "賃貸でもできる防犯強化", desc: "原状回復できる範囲の対策" },
        { href: "/autolock-shurui/", label: "オートロックの種類", desc: "共用玄関と玄関ドアの自動施錠" },
        { href: "/tomozure/", label: "共連れとは", desc: "オートロックで後ろから入られる侵入の防ぎ方" },
        { href: "/bunjo-mansion-kagi-koukan/", label: "分譲マンションの鍵交換", desc: "管理規約での錠の扱い" },
        { href: "/kodate-bouhan/", label: "戸建ての防犯対策", desc: "窓と玄関の侵入口別データ" },
        { href: "/mengoushi-bouhan/", label: "面格子の防犯対策", desc: "取り付け部とねじ、小窓の大きさの目安" },
      ]}
    />
  );
}
