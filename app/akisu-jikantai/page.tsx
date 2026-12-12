import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/akisu-jikantai/";
const TITLE = "空き巣が多い時間帯は10〜12時｜令和7年の警察庁統計で見る時間帯・曜日別の件数";
const DESC =
  "空き巣が多い時間帯と曜日を、警察庁の統計「令和７年の犯罪」で2026年12月13日に確認しました。時間帯が分かっている空き巣661件のうち最も多いのは10〜12時の118件で、8〜18時が約7割です。忍込み・居空きとの違い、曜日別の件数、外出時の施錠の確認点も掲載しています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月13日確認";

const SRC = {
  t11: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_011.xlsx",
  t13: "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_013.xlsx",
  index: "https://www.npa.go.jp/toukei/soubunkan/R07/R07hanzaitoukei.htm",
  yamanashi: "https://www.pref.yamanashi.jp/police/p_anzen/anzenansin/akisu-sinobikomi.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  teguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
};

const rows: string[][] = [
  ["0〜2時", "31件（4.7%）", "113件（32.0%）", "7件（3.2%）"],
  ["2〜4時", "7件（1.1%）", "131件（37.1%）", "1件（0.5%）"],
  ["4〜6時", "8件（1.2%）", "49件（13.9%）", "6件（2.7%）"],
  ["6〜8時", "24件（3.6%）", "6件（1.7%）", "13件（5.9%）"],
  ["8〜10時", "75件（11.3%）", "1件（0.3%）", "31件（14.0%）"],
  ["10〜12時", "118件（17.9%）", "1件（0.3%）", "45件（20.3%）"],
  ["12〜14時", "107件（16.2%）", "0件（0.0%）", "26件（11.7%）"],
  ["14〜16時", "81件（12.3%）", "0件（0.0%）", "26件（11.7%）"],
  ["16〜18時", "75件（11.3%）", "0件（0.0%）", "15件（6.8%）"],
  ["18〜20時", "65件（9.8%）", "2件（0.6%）", "29件（13.1%）"],
  ["20〜22時", "47件（7.1%）", "19件（5.4%）", "15件（6.8%）"],
  ["22〜24時", "23件（3.5%）", "31件（8.8%）", "8件（3.6%）"],
  ["時間帯が分かっている件数", "661件", "353件", "222件"],
  ["時間帯が不明の件数", "11,023件", "4,431件", "462件"],
];

const weekRows: string[][] = [
  ["日曜日", "465件", "8.5%"],
  ["月曜日", "834件", "15.3%"],
  ["火曜日", "918件", "16.8%"],
  ["水曜日", "863件", "15.8%"],
  ["木曜日", "902件", "16.5%"],
  ["金曜日", "933件", "17.1%"],
  ["土曜日", "550件", "10.1%"],
];

const faqs: Faq[] = [
  {
    q: "空き巣は夜に多いのではないですか？",
    a: "時間帯が分かっている件数では、日中のほうが多くなっています。警察庁の令和7年の統計では、空き巣661件のうち8〜18時が456件です。夜間に多いのは、就寝中の家に入る忍込みです（" + CHECKED + "）。",
  },
  {
    q: "空き巣が多い曜日はいつですか？",
    a: "曜日が分かっている5,465件では、金曜日の933件が最も多く、火曜日の918件、木曜日の902件が続きます。日曜日は465件、土曜日は550件で、平日より少なくなっています（" + CHECKED + "）。",
  },
  {
    q: "短時間の外出なら、鍵をかけなくても大丈夫ですか？",
    a: "短時間でも鍵をかけてください。山梨県警察は、空き巣犯が侵入後に部屋を物色する時間は5〜15分だとして、ゴミ出しや近くのコンビニエンスストアに行くときも施錠するよう呼びかけています（" + CHECKED + "）。",
  },
  {
    q: "時間帯が不明の件数が多いのはなぜですか？",
    a: "統計の表には理由の説明がありません。空き巣は不在中の被害のため、いつ侵入されたのかを特定しにくいことが考えられますが、これは当サイトの推測です。",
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
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "空き巣が多い時間帯" }]}
      answerLead="空き巣が最も多い時間帯は10〜12時です。警察庁の令和7年の統計では、発生時間帯が分かっている661件のうち118件（17.9%）を占め、8〜18時の合計は456件（69.0%）です。"
      answerBody={
        <>
          <p>
            ただし、空き巣の認知件数11,684件のうち11,023件は、発生時間帯が不明です。「10時から12時だけ注意すればよい」という意味ではありません。仕事や買い物で家を空けることが多い日中は、全体を通して施錠の確認が必要です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.t11}>警察庁「令和７年の犯罪」第11表（Excel）</Ext>（{CHECKED}）。割合は当サイトが計算しました。
          </p>
        </>
      }
      sections={[
        {
          h2: "時間帯別の件数：空き巣・忍込み・居空き",
          body: (
            <>
              <p>
                住宅に侵入する3つの手口について、2時間ごとの件数をまとめました。割合は、時間帯が分かっている件数に対する値です。
              </p>
              <SimpleTable head={["時間帯", "空き巣（不在時）", "忍込み（就寝時）", "居空き（在宅時）"]} rows={rows} />
              <p>
                忍込みは0〜4時に244件（69.1%）が集中し、日中はほとんどありません。居空きは日中から夕食の時間にかけて発生しています。3つの手口の違いは<a href="/iaki/" className="text-primary underline">居空きとは</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.t11}>警察庁「令和７年の犯罪」第11表（Excel）</Ext>。時間帯の区切りは「0〜2時未満」のように、終わりの時刻を含みません（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "曜日別の件数：平日は土日より多い",
          body: (
            <>
              <p>
                空き巣のうち、発生した曜日が分かっている5,465件の内訳です。平日の5日間は1日あたり平均890件、土日は平均約508件でした。
              </p>
              <SimpleTable head={["曜日", "空き巣の件数", "割合"]} rows={weekRows} />
              <p>
                6,219件は曜日が不明です。家の人が仕事や学校に出ている平日の日中に、留守が重なりやすいことと合う結果です。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.t13}>警察庁「令和７年の犯罪」第13表（Excel）</Ext>。平均と割合は当サイトが計算しました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "時間帯に合わせた施錠と留守対策",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>朝、家を出る前</strong>：玄関だけでなく、浴室・トイレ・2階の窓も確かめる。警視庁は、2階の部屋や格子のある浴室・トイレの窓も施錠を確認するよう案内しています</li>
                <li><strong>日中の短い外出</strong>：ゴミ出しや買い物でも鍵をかける</li>
                <li><strong>帰宅が夜になる日</strong>：明かりをつけて出かける。山梨県警察は、夜に明かりがついていない家は留守だと分かるとしています</li>
                <li><strong>就寝前</strong>：0〜4時の忍込みに備え、すべての窓と出入口の鍵を確かめる</li>
              </ul>
              <p>
                警察庁によると、どの形態の住宅でも無締りでの被害が多く発生しています。玄関の鍵をかけたか不安になる場合は<a href="/kagi-shimewasure-taisaku/" className="text-primary underline">鍵の閉じ忘れ対策</a>、留守の見抜かれ方は<a href="/akisu-shitami/" className="text-primary underline">空き巣の下見で見られるところ</a>をご覧ください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mpd}>警視庁「侵入窃盗の防犯対策」</Ext>、<Ext href={SRC.yamanashi}>山梨県警察「空き巣・忍込み被害に注意！！」</Ext>、<Ext href={SRC.teguchi}>警察庁「住まいる防犯110番」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="空き巣の時間帯についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/iaki/", label: "居空きとは", desc: "在宅中に入られる手口との違い" },
        { href: "/akisu-shitami/", label: "空き巣の下見で見られるところ", desc: "留守を見抜かれる状態" },
        { href: "/kagi-shimewasure-taisaku/", label: "鍵の閉じ忘れ対策", desc: "施錠の確認と習慣" },
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなどの手口別" },
      ]}
    />
  );
}
