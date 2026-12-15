import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/kuujou/";
const TITLE = "空錠（くうじょう）とは｜鍵が付かないドアの錠の役割と使う場所、鍵付きに替えられる条件";
const DESC =
  "空錠は、レバーやノブとラッチボルトだけを備え、施錠の機能を持たない錠です。長沢製作所・ウエスト・国土交通省・美和ロックの公式資料を2026年12月16日に確認し、使う場所、寸法の基準、玄関で本締錠と組み合わせる理由、鍵付きへの取り替え条件をまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  nagasawa: "https://www.nagasawa-mfg.co.jp/glossary/",
  west: "https://west-lock.co.jp/faq",
  mlit: "https://www.mlit.go.jp/gobuild/content/001888816.pdf",
  pomr: "https://www.miwa-lock.co.jp/tec/products/pomr.html",
  goal: "https://www.goal-lock.com/product/info/lever.html",
  tk: "https://www.kawaguchigiken.co.jp/catalog/files/tk_lever.pdf",
  tkHow: "https://www.kawaguchigiken.co.jp/maintenance/care/lever-handle/doorknob05.html",
};

const placeRows: string[][] = [
  ["リビング、居間、食堂など", "レバーハンドルや握り玉の空錠だけを付ける", "施錠する必要がないため"],
  ["住宅の玄関", "プッシュ・プル空錠に、本締錠を組み合わせる", "開け閉めは空錠、施錠は本締錠が受け持つため"],
];

const specRows: string[][] = [
  ["適用する戸", "施錠の必要のない戸"],
  ["握り玉のバックセット", "60mm以上"],
  ["レバーハンドルのバックセット", "50mm以上"],
];

const faqs: Faq[] = [
  {
    q: "空錠の読み方は「くうじょう」ですか、「からじょう」ですか？",
    a: "ウエストの用語集は「クウジョウ」と読みを付けています。長沢製作所は、関連する機能の名前「空錠切替機能」に「くうじょう」と「そらじょう」の両方の読みを載せており、現場によって呼び方が異なることがあります（" + CHECKED + "）。",
  },
  {
    q: "空錠のドアに、あとから鍵を付けられますか？",
    a: "寸法が合えば、ノブやレバーごと鍵付きの製品に替えられます。川口技研のTKレバーは、空錠からシリンダー錠への取り替えにも対応しています。ドアに加工ができない場合の方法は「部屋（室内ドア）に鍵を後付けする方法」のページで説明しています（" + CHECKED + "）。",
  },
  {
    q: "空錠なのに、ドアが閉まらなくなりました。",
    a: "空錠の動く部品は、ドアの側面から出ているラッチボルトです。引っ込んだまま戻らない、受け側の金具に当たるといった不具合が考えられます。ドアを開けた状態でレバーを動かし、ラッチが滑らかに出入りするかを確かめてください。",
  },
  {
    q: "玄関のハンドルが空錠だと、防犯上の問題はありますか？",
    a: "ハンドル側が空錠でも、別に本締錠が付いていれば、施錠はそちらで行われます。GOALは、プッシュ・プル空錠の製品について、防犯性に優れた本締錠をツーロックで併用できると案内しています。本締錠が付いているか、数はいくつかを確かめてください（" + CHECKED + "）。",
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
      crumbs={[{ name: "錠前タイプ図鑑", href: "/joumae-type-zukan/" }, { name: "空錠とは" }]}
      answerLead="空錠（くうじょう）とは、レバーハンドルやノブと、ドアを閉じた位置で留めるラッチボルトだけを備えた錠です。施錠の機能はありません。リビングなど、鍵をかける必要のないドアに使われます。"
      answerBody={
        <>
          <p>
            「錠」という名前でも、鍵穴や室内側のつまみは付いていません。ドアが風などで勝手に開かないように保つのが役割です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.nagasawa}>長沢製作所「用語集：空錠」</Ext>、<Ext href={SRC.west}>ウエスト「よくあるご質問：用語集」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "空錠を使う場所",
          body: (
            <>
              <p>
                空錠は室内だけの錠ではありません。玄関でも、ハンドル部分を空錠にして、施錠は別の本締錠に任せる組み合わせがあります。
              </p>
              <SimpleTable head={["場所", "使い方", "理由"]} rows={placeRows} />
              <p>
                美和ロックには、風が強い日やレンジフードの使用中に玄関ドアが重くなる悩みに向けた「開力軽減プッシュプル空錠 POMR」があります。ハンドルの操作で扉と枠の間にすき間を作り、室内外の気圧差を減らす仕組みで、CP認定の本締錠と組み合わせられます。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.pomr}>美和ロック「開力軽減プッシュプル空錠 POMR」</Ext>、<Ext href={SRC.goal}>GOAL「プッシュプル・レバーハンドル錠」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "国の仕様書での空錠の扱い",
          body: (
            <>
              <p>
                国土交通省の「公共建築工事標準仕様書（建築工事編）令和7年版」は、開き戸に使う金物の1つとして空錠を挙げ、次のように定めています。庁舎などの公共建築物の基準で、住宅に義務付けられたものではありませんが、用途と寸法の目安になります。
              </p>
              <SimpleTable head={["項目", "空錠の基準（表16.8.1）"]} rows={specRows} />
              <p>
                バックセットは、ドアの側面からノブやレバーの回転軸の中心までの長さです。短すぎると、ノブを回す手がドア枠に近くなります。交換用の製品を選ぶときは、今のドアと同じ長さのものを探してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mlit}>国土交通省「公共建築工事標準仕様書（建築工事編）令和7年版」（PDF）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "空錠を鍵付きやトイレ用に替えるときの条件",
          body: (
            <>
              <p>
                川口技研の取替用レバーハンドル「TKレバー」には、空錠、トイレ用の表示錠、個室用のシリンダー錠の3種類があります。対応するドア厚は3種類とも26〜42mm、標準のバックセットは60mmです。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>対象は同社のホーム、ハイス、ホームカラーの各シリーズで、戸襖錠とWC錠は取り替えられません。</li>
                <li>ハンドルだけでなく、ラッチ本体も一緒に取り替えます。</li>
                <li>シリンダー錠は簡易なもので、玄関や事務所、施設では使用できないとされています。</li>
              </ul>
              <p>
                ほかのメーカーの錠が付いている場合は、側面の刻印を確認し、そのメーカーの対応品を探してください。鍵を付ける方法の比較は<a href="/heya-kagi-atozuke/" className="text-primary underline">部屋（室内ドア）に鍵を後付けする方法</a>、使用中が外から分かる錠は<a href="/hyouji-jou/" className="text-primary underline">表示錠とは</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.tk}>川口技研「TKレバー」カタログ（PDF）</Ext>、<Ext href={SRC.tkHow}>同 お取替え方法（空錠）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="空錠についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/heya-kagi-atozuke/", label: "部屋（室内ドア）に鍵を後付けする方法", desc: "空錠のドアに鍵を付ける" },
        { href: "/honjimari-jou/", label: "本締錠とは", desc: "空錠と組み合わせて使う錠" },
        { href: "/strike-chousei/", label: "ストライク（受座）の調整", desc: "ラッチがかからないとき" },
        { href: "/joumae-type-zukan/", label: "錠前タイプ図鑑", desc: "錠の系統と型番の確認" },
      ]}
    />
  );
}
