import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/doorknob-gachagacha/";
const TITLE = "玄関のドアノブをガチャガチャされたとき｜開けずに110番・#9110の使い分けと、その後の鍵の見直し";
const DESC =
  "玄関のドアノブを誰かにガチャガチャ動かされたときの対応を、警視庁・墨田区と管内警察署・静岡県警察・政府広報などの公開資料で2026年12月12日に確認して整理しました。ドアを開けず、不審に感じたら110番、緊急でない相談は#9110。収まった後の施錠・補助錠・取付ねじの点検も説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月12日確認";

const SRC = {
  mpdVisitor: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/visitor_theft.html",
  mpdAkisu: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  sumida: "https://www.city.sumida.lg.jp/anzen_anshin/kurasinoanzen_ansin/tyuui/20230314.files/bouhan.pdf",
  shizuokaApt: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/apartment.html",
  gov: "https://www.gov-online.go.jp/article/201309/entry-7508.html",
  kanagawa: "https://www.police.pref.kanagawa.jp/assets/entry/pdf/d0124_05.pdf",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  miwa: "https://www.miwa-lock.co.jp/tec/support/safe.html",
};

const rows: string[][] = [
  ["今まさにドアノブを動かされている", "110番", "ドアを開けず、鍵とドアガードがかかっているか確かめる"],
  ["立ち去ったが、近くにいるかもしれない", "110番", "外に出て追いかけない。時刻と、見えた範囲の特徴を控える"],
  ["数日前のことだった・何度か続いている", "#9110または最寄りの警察署", "日時の記録を添えて相談し、管理会社にも伝える"],
  ["部屋を間違えた隣人だったと分かった", "通報は不要", "管理会社に共有し、施錠の習慣を見直す"],
];

const faqs: Faq[] = [
  {
    q: "ドアノブを回されただけで110番してもよいですか？",
    a: "不審に感じたら110番してください。墨田区と本所・向島の両警察署の資料は、不審者の訪問等があった場合はためらうことなく110番通報するよう呼びかけています。政府広報は、110番を、今すぐ警察官に駆けつけてもらいたいような緊急の事件・事故を受け付ける番号と説明しています（" + CHECKED + "）。",
  },
  {
    q: "#9110はどのようなときに使いますか？",
    a: "緊急の対応を必要としない相談に使います。犯罪や事故に当たるのか分からないときにも利用でき、電話をかけた地域を管轄する警察本部などの相談窓口につながります。土日・祝日と時間外は、一部の県警を除いて当直または音声案内での対応です（政府広報オンライン・" + CHECKED + "）。",
  },
  {
    q: "ドアを少しだけ開けて、相手を確かめてもよいですか？",
    a: "相手が分からないうちは開けないでください。警視庁は、点検などを装った訪問者への対策として、インターホンやドアスコープで相手を確認し、不審と感じた場合は絶対に玄関ドアを開けずに110番通報するよう案内しています。開ける場合も、いったんドアガードを掛けたままで対応するとしています（" + CHECKED + "）。",
  },
  {
    q: "ドアノブをガチャガチャされた後、鍵は交換したほうがよいですか？",
    a: "ノブを動かされただけで鍵を交換しなければならないという公的な案内は確認できませんでした。ただし、鍵穴や錠のまわりに傷がある、鍵の回り方が変わった、合鍵を持っている人に心当たりがあるといった場合は、警察に伝えたうえで、鍵業者の点検やシリンダー交換を検討してください。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月12日"
      updatedIso="2026-12-12"
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "ドアノブをガチャガチャされたとき" }]}
      answerLead="ドアを開けず、鍵とドアガード（チェーン）がかかっていることを確かめ、不審に感じたら110番してください。すでに収まっていて緊急でない場合は、警察相談専用電話の#9110か最寄りの警察署に相談します。"
      answerBody={
        <>
          <p>
            警視庁は、点検などを装った訪問者への注意として、不審と感じた場合は絶対に玄関ドアを開けずに110番通報するよう案内しています。部屋を間違えただけのこともありますが、ドアを開けて確かめる必要はありません。確認はインターホンやドアスコープ越しに行ってください。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.mpdVisitor}>警視庁「事業者等を装った訪問者に注意」</Ext>、<Ext href={SRC.gov}>政府広報オンライン「警察に対する相談は警察相談専用電話『＃9110』番へ」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "状況別：110番と#9110の使い分け",
          body: (
            <>
              <p>警察と政府広報の案内をもとに、ドアノブを動かされた場面に当てはめて整理しました。</p>
              <SimpleTable head={["状況", "連絡先", "あわせて行うこと"]} rows={rows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.gov}>政府広報オンライン</Ext>、<Ext href={SRC.mpdVisitor}>警視庁</Ext>、<Ext href={SRC.sumida}>墨田区・本所警察署・向島警察署（PDF）</Ext>（いずれも{CHECKED}）。状況の分け方は当サイトの整理です。確認した資料は不審な訪問者全般についてのもので、ドアノブを動かす行為だけを取り上げたものではありません。
              </p>
            </>
          ),
        },
        {
          h2: "その場でしないほうがよいこと",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>ドアを開けて相手を確かめる、外に出て追いかける</li>
                <li>一人でいることが分かる返事をする</li>
                <li>鍵をかけ直すつもりで、いったん解錠する。サムターンの向きは目で確かめる</li>
                <li>記録を残さずに終わらせる。日時、回数、音や声の様子をメモに残すと、相談のときに説明しやすくなる</li>
              </ul>
              <p>上の4点は、ドアを開けずに通報するという警察の案内に沿って、当サイトが具体的な行動に置き換えたものです。</p>
            </>
          ),
        },
        {
          h2: "在宅中の施錠が前提になる理由",
          body: (
            <>
              <p>
                静岡県警察は、窃盗犯人は在宅中にも侵入を試みることがあるとして、在宅中も玄関ドアなどを施錠する習慣を呼びかけています。神奈川県警察の資料も、無施錠の玄関ドアや窓から侵入されて性犯罪等の被害にあう事件が発生しているとして、短時間の外出でも施錠するよう求めています。
              </p>
              <p>
                警察庁「住まいる防犯110番」によると、共同住宅では3階建て以下・4階建て以上のどちらも、侵入窃盗の侵入手口の1位は無締り、侵入口の1位は表出入口です。ノブを動かされても、鍵がかかっていれば開きません。帰宅したらすぐに施錠し、ドアガードも掛けてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.shizuokaApt}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>、<Ext href={SRC.kanagawa}>神奈川県警察の防犯チェック表（PDF）</Ext>、<Ext href={SRC.npa}>警察庁「住まいる防犯110番」</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "収まった後に見直す鍵まわり",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>取付ねじ</strong>：美和ロックは、ハンドルやノブを上下に揺する、押し引きするなどして緩みを点検し、がたつきがあれば取付ねじを増し締めするよう案内しています</li>
                <li><strong>補助錠</strong>：警視庁は、1つのドアに錠が2つ以上付いていると侵入に時間を要するため、泥棒は嫌がるとしています</li>
                <li><strong>ドアスコープとサムターン</strong>：静岡県警察は、集合住宅の防犯グッズとして、玄関ドア内側のドアスコープカバーやサムターンカバーを挙げています</li>
                <li><strong>合鍵の持ち主</strong>：以前の同居人や知人に渡した合鍵がないかを確かめる</li>
              </ul>
              <p>
                鍵穴や錠のまわりに傷を見つけたときは、触る前に写真を撮り、警察に伝えてください。賃貸住宅で錠を追加・交換する場合は、管理会社・大家の承諾が必要です。緩みの直し方は<a href="/doorknob-yurumi/" className="text-primary underline">ドアノブの緩みの直し方</a>、のぞき見への対策は<a href="/door-scope-bouhan/" className="text-primary underline">ドアスコープの防犯対策</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.miwa}>美和ロック「製品のご注意・お手入れ方法」</Ext>、<Ext href={SRC.mpdAkisu}>警視庁「侵入窃盗の防犯対策」</Ext>、<Ext href={SRC.shizuokaApt}>静岡県警察</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="ドアノブをガチャガチャされたときのよくある質問"
      faqs={faqs}
      related={[
        { href: "/door-scope-bouhan/", label: "ドアスコープの防犯対策", desc: "のぞき見と取り外しへの備え" },
        { href: "/akisu-marking/", label: "空き巣のマーキング", desc: "印を見つけたときの対応" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "玄関の錠を2つにする" },
        { href: "/chintai-bouhan/", label: "賃貸住宅の防犯", desc: "原状回復に配慮した対策" },
      ]}
    />
  );
}
