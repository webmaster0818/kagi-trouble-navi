import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/sharehouse-kagi/";
const TITLE = "シェアハウスの鍵｜個室の鍵の有無と玄関の施錠ルール、盗難を防ぐために内見で確かめること";
const DESC =
  "シェアハウスの個室に鍵があるか、玄関の鍵を誰が持つかは物件ごとに異なります。国土交通省の調査では、運営事業者の92.7％が施錠のルールを設け、15.4％が入居者間の盗難を経験していました。内見・入居・退去の各段階で確認する鍵の項目を2026年12月17日に確認した資料で説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月17日確認";

const SRC = {
  guide: "https://www.mlit.go.jp/common/001207549.pdf",
  resident: "https://www.mlit.go.jp/common/001232765.pdf",
  operator: "https://www.mlit.go.jp/common/001232766.pdf",
  page: "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000056.html",
};

const dataRows: string[][] = [
  ["玄関・共用部・個室などの施錠のルールを設けている", "運営事業者", "92.7％"],
  ["退去時に鍵を回収している", "運営事業者", "87.8％"],
  ["入居者間のトラブルとして盗難があった", "運営事業者", "15.4％"],
  ["入居者の所有物の盗難があった", "入居者・経験者", "5.0％"],
  ["契約者以外の部外者が無断で宿泊した", "入居者・経験者", "10.4％"],
  ["運営事業者とのトラブルとして鍵の紛失があった", "入居者・経験者", "1.8％"],
];

const stageRows: string[][] = [
  ["内見", "個室のドアに、外からかける鍵と内側の鍵があるか", "かけてみて、合鍵を持つ人を尋ねる"],
  ["内見", "玄関の錠は鍵か暗証番号か", "退去者が出たときに番号や錠を替えるかを尋ねる"],
  ["契約", "施錠と来客のルール", "書面を受け取り、夜間や来客時の扱いを読む"],
  ["入居", "受け取った鍵の本数と番号", "玄関用と個室用に分けて控える"],
  ["退去", "鍵の返却先と返却日", "返した日を記録に残す"],
];

const faqs: Faq[] = [
  {
    q: "個室に鍵がないシェアハウスに、自分で鍵を付けてもよいですか？",
    a: "ドアや枠は建物の設備ですので、運営事業者の承諾を得てから付けます。穴を開けない内鍵は在宅中だけ使うもので、外出中の部屋は守れません。外出時に備える目的なら、鍵付きの収納を置く方法も相談してください。",
  },
  {
    q: "部屋の物がなくなりました。最初に何をすればよいですか？",
    a: "最後に見た日時と場所、なくなった物の特徴を書き留め、運営事業者と警察に伝えます。ほかの入居者を名指しして問い詰めると、別のトラブルになります。共用部の防犯カメラがある場合は、記録が消える前に確認を依頼してください。",
  },
  {
    q: "玄関の鍵をなくした場合は、自分だけの問題で済みますか？",
    a: "玄関の鍵は入居者全員に関わります。気づいた時点で運営事業者に知らせ、錠や暗証番号を替えるかの判断を任せます。費用の負担は契約書で確認してください。",
  },
  {
    q: "運営事業者は、個室に自由に入れますか？",
    a: "個室として借りている部分の立入りは、契約書の条文で確認します。国土交通省の賃貸住宅標準契約書は、緊急時を除いて借主の承諾を得ることとしています。共用部は、清掃や巡回のために運営事業者が出入りすることがあります。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月17日"
      updatedIso="2026-12-17"
      crumbs={[{ name: "賃貸住宅の防犯対策", href: "/chintai-bouhan/" }, { name: "シェアハウスの鍵" }]}
      answerLead="シェアハウスでは、玄関の鍵を入居者全員で共有し、個室の鍵は物件によってあったりなかったりします。内見のときに「個室を外から施錠できるか」「退去者が出たら玄関の番号や錠を替えるか」の2点を確かめてください。"
      answerBody={
        <>
          <p>
            国土交通省が2017年に行った調査では、運営事業者の15.4％が、入居者間のトラブルとして盗難を挙げました。外からの侵入への備えに加えて、建物の中での貴重品の管理が必要な住まい方です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.operator}>国土交通省「シェアハウスの運営事業者に対する運営実態等調査」（PDF・2017年6〜7月・回答123件）</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "国の調査でみる、シェアハウスの鍵と盗難",
          body: (
            <>
              <SimpleTable head={["項目", "答えた人", "割合"]} rows={dataRows} />
              <p>
                運営事業者の数字は、運営する物件で起きたことがあるかを尋ねたものです。入居者の数字は本人の経験で、両者をそのまま比べることはできません。調査から年数がたっているため、現在の割合は変わっている可能性があります。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.operator}>国土交通省の運営事業者調査（PDF・N=123）</Ext>、<Ext href={SRC.resident}>同「シェアハウスの入居経験者に対する居住実態等調査」（PDF・2017年6月）</Ext>。入居者・経験者の数字は、住宅確保要配慮者以外の500人の回答です（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "内見から退去までの、鍵の確認項目",
          body: (
            <>
              <SimpleTable head={["段階", "見るところ・聞くこと", "確かめ方"]} rows={stageRows.map((r, i) => [`${i + 1}. ${r[0]}`, r[1], r[2]])} />
              <p>
                国土交通省のガイドブックは、運営側の役割として、契約時の「鍵の引渡し又は暗証番号情報の提供」と、退去時の「鍵の回収又は暗証番号の設定変更」を挙げています。玄関が暗証番号式の物件では、退去者が出るたびに番号が変わるかどうかが、鍵の回収と同じ意味を持ちます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.guide}>国土交通省「共同居住型賃貸住宅（シェアハウス）の運営管理ガイドブック」（PDF）</Ext>、<Ext href={SRC.page}>掲載ページ</Ext>（{CHECKED}）。確認項目は当サイトがまとめたものです
              </p>
            </>
          ),
        },
        {
          h2: "個室のドアに付く鍵の見分け方",
          body: (
            <>
              <p>
                室内のドアに付いている錠には、トイレのように内側からかけて外側のコイン溝で開けられるものと、外側に鍵穴があるものがあります。前者は在室を知らせるための錠で、外出中は施錠できません。「鍵付き個室」と案内されていても、どちらの錠かを内見で確かめてください。
              </p>
              <p>
                錠の種類は<a href="/hyouji-jou/" className="text-primary underline">表示錠とは</a>、後から付ける方法は<a href="/heya-kagi-atozuke/" className="text-primary underline">部屋に鍵を後付けする方法</a>で説明しています。
              </p>
            </>
          ),
        },
        {
          h2: "入居後に続ける4つの習慣",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>短い外出でも個室を施錠する。</strong>キッチンや浴室を使う間も同じです。</li>
                <li><strong>通帳・印鑑・旅券は共用部に置かない。</strong>個室に鍵がない場合は、鍵付きの収納に入れます。</li>
                <li><strong>玄関の暗証番号を来客に教えない。</strong>訪ねてきた人は、自分で出迎えて見送ります。</li>
                <li><strong>最後に出る人が玄関を施錠する。</strong>「誰かがいるはず」と考えて開けたままにしないよう、入居者どうしで決めておきます。</li>
              </ul>
              <p>
                施錠したか不安になりやすい場合は、<a href="/kagi-shimewasure-taisaku/" className="text-primary underline">鍵の閉め忘れ対策</a>の確認方法も使えます。
              </p>
              <p className="text-xs text-text-muted">この章は当サイトが提案する対策です。</p>
            </>
          ),
        },
      ]}
      faqTitle="シェアハウスの鍵についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/heya-kagi-atozuke/", label: "部屋に鍵を後付けする方法", desc: "3つの方法と賃貸での承諾" },
        { href: "/ooya-katte-ni-hairu/", label: "大家が勝手に部屋に入るとき", desc: "承諾が要る場合と緊急時の例外" },
        { href: "/chintai-bouhan/", label: "賃貸住宅の防犯対策", desc: "工事をせずにできる対策" },
        { href: "/taikyo-kagi-trouble/", label: "退去時の鍵のトラブル", desc: "返却する本数と紛失時の連絡" },
      ]}
    />
  );
}
