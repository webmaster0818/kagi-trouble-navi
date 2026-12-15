import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/nankinjou/";
const TITLE = "南京錠の種類と選び方｜鍵式・ダイヤル式・吊の長いタイプの違いと、同じ鍵で開いてしまう市販品の注意点";
const DESC =
  "南京錠は、鍵で開ける鍵式と暗証番号で開けるダイヤル式に大きく分かれます。錠前メーカーのアルファの公式ページを2026年12月16日に確認し、シリーズごとの材質・開け方・向いている使い方、市販品の鍵番号が重なることによる注意点、鍵をなくしたときの考え方をまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  std: "https://www.kk-alpha.com/lock/padlock/nankin_std.html",
  ctm: "https://www.kk-alpha.com/lock/padlock/nankin_ctm.html",
  ctmPdf: "https://www.kk-alpha.com/lock/catalog/pdf/1516-HCT-01_201506.pdf",
};

const typeRows: string[][] = [
  ["1000シリーズ（標準タイプ）", "鍵", "黄銅（真鍮）", "カバンから倉庫まで。サイズの種類が多い"],
  ["1000 L／Sシリーズ（吊長タイプ）", "鍵", "黄銅（真鍮）", "吊（U字の金具）を長くしたタイプ。一部はロット単位の受注生産"],
  ["N2740シリーズ（ストロングタイプ）", "鍵", "オールステンレス", "強度や堅牢性が必要な場所。吊の両側を止めるダブルビットを採用"],
  ["2800／2880シリーズ（十角符号錠）", "暗証番号", "（ページに記載なし）", "鍵を持ち歩かない使い方。2880は番号を変更できる"],
  ["2820シリーズ（ダイヤル南京錠）", "4桁の暗証番号", "本体は真鍮", "番号は10,000通りから設定でき、変更もできる"],
  ["カスタム南京錠", "ディンプルキー", "真鍮またはステンレス（吊はステンレス）", "完全受注生産。会社や施設で専用の鍵番号を使いたい場合"],
];

const pointRows: string[][] = [
  ["掛ける場所の穴の径と厚み", "吊の太さが穴を通るか、吊の内側の幅と高さに余裕があるか"],
  ["屋外か屋内か", "雨のかかる場所は、さびに強い黄銅製やステンレス製を選ぶ"],
  ["開ける人の数", "人数が多いときは暗証番号式か、複数の錠を同じ鍵で開けられる同一キーの仕様"],
  ["守る物の重要さ", "吊の両側を止めるタイプや、専用の鍵番号を使うタイプを検討する"],
  ["掛け金の強さ", "錠が丈夫でも、掛け金やねじが弱いと外されるおそれがあるため、取り付け側もあわせて確認する"],
];

const faqs: Faq[] = [
  {
    q: "違う南京錠なのに、同じ鍵で開くことはありますか？",
    a: "あります。アルファは、通販で買った一般的な南京錠で施錠していた貸倉庫で、隣の倉庫の利用者が誤って鍵を入れたところ、偶然同じ鍵番号だったために解錠してしまった例を紹介しています。重なると困る場所では、専用の鍵番号を使う製品を検討してください（" + CHECKED + "）。",
  },
  {
    q: "ダイヤル式は、3桁と4桁でどのくらい違いますか？",
    a: "番号の組み合わせは、3桁が1,000通り、4桁が10,000通りです。アルファの2820シリーズは4桁で、番号を自分で設定・変更できます。誕生日や連続した数字のように推測されやすい番号は避けてください（" + CHECKED + "）。",
  },
  {
    q: "南京錠の鍵をなくしました。鍵だけ買えますか？",
    a: "鍵や本体に番号が残っていれば、同じ番号の鍵を取り寄せられる場合があります。購入した店やメーカーに、メーカー名・品番・鍵番号を伝えて相談してください。なくした鍵を拾った人が開けられる状態になるため、屋外や共用の場所で使っている場合は南京錠ごと替えると安心です。",
  },
  {
    q: "南京錠を玄関の鍵の代わりに使えますか？",
    a: "南京錠は外側の掛け金に掛けて使うため、室内から鍵をかけたり、急いで外へ出たりする用途には向きません。玄関の鍵を増やしたい場合は、補助錠の取り付けを検討してください。",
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
      crumbs={[{ name: "鍵の種類図鑑", href: "/kagi-shurui-zukan/" }, { name: "南京錠の種類と選び方" }]}
      answerLead="南京錠は、U字の金具（吊）を掛け金に通して使う持ち運びできる錠です。開け方は鍵式とダイヤル式（暗証番号）に分かれ、屋外ならさびに強い真鍮製やステンレス製、複数人で使うなら暗証番号式が候補になります。"
      answerBody={
        <>
          <p>
            市販の南京錠は、別の製品でも鍵番号が同じになることがあります。倉庫や共用のゴミ置き場など、ほかの人に開けられると困る場所では、価格や大きさだけでなく鍵番号の扱いも確認して選んでください。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.std}>アルファ「南京錠」</Ext>、<Ext href={SRC.ctm}>アルファ「カスタム南京錠」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "南京錠の種類（アルファの6シリーズの例）",
          body: (
            <>
              <p>南京錠を約70年つくり続けているアルファの公式ページから、開け方・材質・向いている使い方を整理しました。</p>
              <SimpleTable head={["シリーズ", "開け方", "材質", "特徴と使い方"]} rows={typeRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.std}>アルファ「南京錠」</Ext>、<Ext href={SRC.ctm}>アルファ「カスタム南京錠」</Ext>（{CHECKED}）。寸法はメーカーの総合カタログでご確認ください。
              </p>
            </>
          ),
        },
        {
          h2: "買う前に確認する5つの項目",
          body: (
            <>
              <SimpleTable head={["項目", "確認すること"]} rows={pointRows} />
              <p>
                物置に使う場合は、本体に付いている錠を直せることもあります。メーカーごとの注文先は<a href="/monooki-kagi-koukan/" className="text-primary underline">物置の鍵交換</a>を参照してください。鍵の受け渡しに使う南京錠型の箱については、<a href="/key-box-kanri/" className="text-primary underline">キーボックスでの鍵管理</a>で注意点を説明しています。
              </p>
            </>
          ),
        },
        {
          h2: "鍵番号で変わる、南京錠の管理のしやすさ",
          body: (
            <>
              <p>アルファは、カスタム南京錠で選べる鍵の仕様を次のように説明しています。会社の倉庫や備品庫、マンションの共用部で複数の南京錠を使うときの参考になります。</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>市販番号</strong>：一般の販売店で鍵を購入できる番号</li>
                <li><strong>専用番号</strong>：利用者ごとに登録・管理され、ほかに流通しない番号</li>
                <li><strong>同一番号</strong>：複数の南京錠を同じ鍵で開けられる仕様</li>
                <li><strong>マスターキー</strong>：別々の鍵を持つ複数の南京錠を、1本の親鍵でも開けられる仕様</li>
              </ul>
              <p>
                同じ公式ページには、市販の南京錠を使っていたゴミ置き場で、居住者以外の人がスペアキーを手に入れてゴミを入れていた例も紹介されています。鍵を渡した人と本数は記録し、退去や退職のときに返却を確かめてください。鍵の管理方法は<a href="/tenpo-office-kagi-kanri/" className="text-primary underline">店舗・オフィスの鍵管理</a>、親鍵の考え方は<a href="/master-key-shikumi/" className="text-primary underline">マスターキーの仕組み</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ctm}>アルファ「カスタム南京錠」</Ext>、<Ext href={SRC.ctmPdf}>アルファ「カスタム南京錠 カタログ」（PDF・2015年）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="南京錠についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/kagi-shurui-zukan/", label: "鍵の種類図鑑", desc: "家の鍵の形と防犯性の目安" },
        { href: "/monooki-kagi-koukan/", label: "物置の鍵交換・鍵の紛失", desc: "メーカー別の注文先" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "玄関の鍵を増やしたいとき" },
        { href: "/key-number-aikagi/", label: "キーナンバーと合鍵", desc: "番号から鍵を注文できるか" },
      ]}
    />
  );
}
