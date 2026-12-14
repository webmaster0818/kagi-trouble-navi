import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/akisu-hairaretara/";
const TITLE = "空き巣に入られたら最初にすること｜片付けずに110番・カードの停止・壊された鍵と窓の修理の順番";
const DESC =
  "空き巣に入られたときの対応を、宮城県警察・警視庁・埼玉県の公開資料で2026年12月14日に確認して整理しました。部屋を片付けずに110番する、キャッシュカード等の被害が分かったら警察の到着前でも金融機関に止めてもらう、警察が帰った後に壊された部分を早めに修理・交換する、の順で説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月14日確認";

const SRC = {
  miyagi: "https://www.police.pref.miyagi.jp/seian/pdf/akisu_sinobi.pdf",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  saitama: "https://www.pref.saitama.lg.jp/a0311/bouhanjyohou/hnzaitaisaku4.html",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html",
};

const rows: string[][] = [
  ["1", "部屋の中を片付けずに、すぐ110番する", "片付けると犯人の手がかりが消えるため", "宮城県警察"],
  ["2", "キャッシュカード・クレジットカード等の被害が分かったら、警察の到着前でも金融機関に連絡して止めてもらう", "犯人は、カードを止められる前に預金を引き出そうとするため", "宮城県警察"],
  ["3", "現金・貴金属のほか、健康保険証・パスポート・マイナンバーカードがなくなっていないか確かめる", "現金や換金できる物のほか、健康保険証やパスポートもねらわれるため", "埼玉県"],
  ["4", "警察が帰った後、ガラスなど壊された部分を早めに修理・交換する", "そのままにすると、再び被害に遭うため", "宮城県警察"],
  ["5", "鍵を盗まれた・錠を壊された場合は、錠を交換する（防犯性能の高いCP部品が目安）", "警視庁は、防犯性能の高い建物部品（CP部品）への交換を勧めている", "警視庁"],
];

const faqs: Faq[] = [
  {
    q: "盗まれた物の確認のために、先に部屋を片付けてもよいですか？",
    a: "宮城県警察は、部屋の中の片付けをしないで、すぐに警察に通報するよう案内しています。片付けると犯人の手がかりが消えてしまうためです（" + CHECKED + "）。盗まれた物は、警察の到着後に確認してください。",
  },
  {
    q: "キャッシュカードがなくなっていました。警察を待つべきですか？",
    a: "宮城県警察は、キャッシュカードやクレジットカード等の被害が分かったら、警察が到着する前に金融機関に連絡して止めてもらうよう案内しています。犯行後、カードを止められる前に預金を下ろそうとするためです（" + CHECKED + "）。",
  },
  {
    q: "玄関の鍵は交換したほうがよいですか？",
    a: "家の鍵が盗まれた、または錠が壊された場合は、合鍵で再び入られることを防ぐために錠の交換をご検討ください。宮城県警察は、警察が帰った後に壊された部分を早めに修理・交換するよう案内しています（" + CHECKED + "）。賃貸住宅では、先に管理会社・大家に連絡してください。",
  },
  {
    q: "鍵や窓の修理代は保険で出ますか？",
    a: "契約している火災保険などの補償内容によります。建物の盗難補償の考え方は、関連記事の「鍵交換は保険で補償される？」で説明しています。保険会社への連絡方法と、写真・見積書の扱いを先に確認しておくと手続きが円滑です。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月14日"
      updatedIso="2026-12-14"
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "空き巣に入られたら最初にすること" }]}
      answerLead="空き巣に入られたら、部屋の中を片付けずにすぐ110番してください。キャッシュカードやクレジットカード等の被害が分かったら、警察の到着前でも金融機関に連絡して止めてもらいます。警察が帰った後は、壊されたガラスや鍵を早めに修理・交換します（宮城県警察）。"
      answerBody={
        <>
          <p>
            宮城県警察は、被害に遭ってしまった場合の対応として、片付けをしないで通報すること、カード類を止めてもらうこと、壊された部分を早めに修理・交換することの3点を挙げています。室内に人の気配がある場合は中に入らず、外の安全な場所から110番してください。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.miyagi}>宮城県警察「空き巣・忍込み」防犯チラシ（泥棒被害を防ぐための10箇条）</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "空き巣に入られたときの対応の順番",
          body: (
            <>
              <p>
                警察・自治体の公開資料が挙げる対応を、行う順に並べました。番号の順に進めてください。
              </p>
              <SimpleTable head={["順番", "すること", "理由", "挙げている機関"]} rows={rows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.miyagi}>宮城県警察</Ext>、<Ext href={SRC.saitama}>埼玉県「住宅対象侵入窃盗対策」</Ext>、<Ext href={SRC.mpd}>警視庁「侵入窃盗の防犯対策」</Ext>。順番の並べ方は当サイトが整理しました（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "壊された鍵と窓の直し方",
          body: (
            <>
              <p>
                警察が帰った後に壊された部分をそのままにすると、再び被害に遭うおそれがあります（宮城県警察）。直すときは、元に戻すだけでなく、侵入に時間がかかる状態にすることが再発の防止になります。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>玄関：1つのドアに錠を2つ以上付ける。警視庁は、侵入に時間を要するため泥棒は嫌がるとしています</li>
                <li>玄関の錠：防犯性能の高い建物部品（CP部品）に交換する（警視庁）</li>
                <li>窓：補助錠を付ける。防犯ガラス・防犯フィルム・面格子も対策に挙げられています（埼玉県）</li>
                <li>合鍵：郵便受けや鉢など屋外に置かない（警視庁）</li>
              </ul>
              <p>
                錠の交換の流れは<a href="/kagi-funshitsu/" className="text-primary underline">鍵をなくしたときの対処</a>、CP部品の見分け方は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>、補助錠の種類は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>で説明しています。業者に頼む場合は、作業前に見積もりの総額を確認してください（<a href="/kagiya-erabikata/" className="text-primary underline">鍵屋・鍵業者の選び方</a>）。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.miyagi}>宮城県警察</Ext>、<Ext href={SRC.mpd}>警視庁</Ext>、<Ext href={SRC.saitama}>埼玉県</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "住宅の侵入窃盗の件数",
          body: (
            <>
              <p>
                警察庁によると、住宅を対象とした侵入窃盗は令和7年に1万7,152件で、前年から7.2%増えました。侵入窃盗の手口では空き巣が最も多く、全体の約4分の1を占めます。宮城県警察は、空き巣・忍込み被害のうち無締まりの箇所からの侵入が約半数を占めるとしています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.npa}>警察庁「住まいる防犯110番」侵入犯罪の現状</Ext>、<Ext href={SRC.miyagi}>宮城県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="空き巣に入られたときのよくある質問"
      faqs={faqs}
      related={[
        { href: "/kagi-koukan-hoken/", label: "鍵交換は保険で補償される？", desc: "建物の盗難補償の考え方" },
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなどの手口別" },
        { href: "/akisu-shitami/", label: "空き巣の下見で見られるところ", desc: "留守・入りやすさの確認表" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "1つのドアに錠を2つ" },
      ]}
    />
  );
}
