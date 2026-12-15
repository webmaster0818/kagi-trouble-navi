import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/hikido-autolock/";
const TITLE = "引き戸の玄関をオートロックにする方法｜戸ごと替えるリフォームと引き戸用の後付け電子錠の違い・締め出しの注意";
const DESC =
  "引き戸の玄関も、自動施錠に対応した電気錠付きの玄関引戸に替えるか、引き戸用の電子錠を取り付ける方法でオートロックにできます。LIXIL・YKK AP・EPICの公式ページを2026年12月16日に確認し、自動施錠の条件、対応する戸の厚さ、電源、価格の目安を比較しました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  rechent: "https://www.lixil.co.jp/lineup/entrance/rechent_slide/",
  rechentKey: "https://www.lixil.co.jp/lineup/entrance/rechent_slide/feature/keyless/",
  lmove: "https://www.lixil.co.jp/lineup/entrance/lmove/",
  lmoveKey: "https://www.lixil.co.jp/lineup/entrance/lmove/feature/keystyle/",
  ykkS30: "https://www.ykkap.co.jp/consumer/products/door/concord_s30",
  ykkKey: "https://www.ykkap.co.jp/consumer/satellite/products/articles/door_textbook/key_style/",
  ykkFaq: "https://faq.ykkap.co.jp/faq_detail.html?id=9139",
  epic: "https://epic-lock.com/products/facey-25h/",
};

const optionRows: string[][] = [
  ["LIXIL リシェント玄関引戸２", "今の玄関引戸をリフォーム用の引戸に取り替える（施工は1日）", "簡易タッチキーシステム（電池式）は、戸が閉まるとオートロック", "409,900円〜"],
  ["LIXIL エルムーブ２", "玄関引戸の本体を選ぶときに電気錠を組み合わせる", "電気錠はFamiLockなど。自動施錠の条件は選ぶ電気錠の仕様で確認", "585,700円〜"],
  ["YKK AP コンコードS30", "玄関引戸の本体を選ぶときに「スマートコントロールキー」を組み合わせる", "電子キーで解錠し、閉めると施錠する設定に変更できる（初期設定はOFF）", "ページに記載なし"],
  ["EPIC FACEY 25H", "引き戸用の電子錠を戸に取り付ける", "オートロックを有効にすると、閉めたときに施錠。解錠後に開けないと再施錠", "製品ページに記載なし"],
];

const specRows: string[][] = [
  ["対応する戸", "引き戸（開き戸は別の製品）"],
  ["対応する戸の厚さ", "30〜45mm"],
  ["バックセット", "41〜46mm"],
  ["解錠の方法", "暗証番号（4〜12桁）・顔認証・指紋認証。リモコンとスマートフォンアプリは別売の機器が必要"],
  ["電源", "単3アルカリ乾電池8本（1日10回の使用で約11か月）。電池が切れたときはUSB-C（5V）から給電して解錠"],
  ["防火戸への取付け", "国土交通大臣の認定を受けた防火戸に取り付けると、防火戸ではなくなる"],
];

const faqs: Faq[] = [
  {
    q: "開き戸用のスマートロックを、引き戸に付けられますか？",
    a: "開き戸用として販売されている製品は、引き戸では使えないものがあります。EPICは開き戸用（FACEY 25D）と引き戸用（FACEY 25H）を分けて販売しています。購入前に、製品の対応ドアに「引き戸」の記載があるか、戸の厚さが範囲内かを確かめてください（" + CHECKED + "）。",
  },
  {
    q: "オートロックにすると、どのような場合でも必ず鍵がかかりますか？",
    a: "必ずかかるとは限りません。YKK APは、標準仕様のスマートドアについて、室内からつまみ（サムターン）で解錠して開けた場合は自動で鍵がかからず、施錠動作が必要だと説明しています。引き戸の場合は、戸が最後まで閉まっているかもあわせて確認してください（" + CHECKED + "）。",
  },
  {
    q: "停電や電池切れのときは、家に入れなくなりますか？",
    a: "製品ごとに非常時の手段が用意されています。YKK APのスマートコントロールキーは、停電や電池切れのときに非常用シリンダーを鍵で開け閉めできます。EPIC FACEY 25HはUSB-C（5V）のモバイルバッテリーから給電して解錠できます。鍵やモバイルバッテリーを外出時に携帯しておくと安心です（" + CHECKED + "）。",
  },
  {
    q: "賃貸住宅の引き戸にも取り付けられますか？",
    a: "戸や枠に穴をあける工事が必要になる製品があるため、先に大家・管理会社の許可を得てください。許可を得ずに取り付けると、退去時に原状回復の費用を求められるおそれがあります。",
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
      crumbs={[{ name: "引き戸（玄関）の鍵交換・後付け", href: "/hikido-kagi/" }, { name: "引き戸のオートロック" }]}
      answerLead="引き戸の玄関もオートロックにできます。方法は、自動施錠に対応した電気錠付きの玄関引戸に取り替えるか、今の戸に引き戸用の電子錠を取り付けるかの2つです。"
      answerBody={
        <>
          <p>
            LIXILのリフォーム用玄関引戸「リシェント玄関引戸２」は、簡易タッチキーシステムを選ぶと、戸が閉まったときにオートロックで施錠されます。今の戸を使い続ける場合は、EPICの「FACEY 25H」のように、引き戸用と明記された製品から選びます。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.rechentKey}>LIXIL「リシェント玄関引戸２：電気錠」</Ext>、<Ext href={SRC.epic}>EPIC「FACEY 25H」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "引き戸をオートロックにする製品の比較",
          body: (
            <>
              <p>3社の公式ページで、取り付け方と自動施錠の条件を確認しました。価格は各ページに記載された本体の目安で、電気錠の追加や工事の費用は見積もりで確認が必要です。</p>
              <SimpleTable head={["製品", "取り入れ方", "自動施錠の内容", "価格の目安"]} rows={optionRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.rechent}>LIXIL「リシェント玄関引戸２」</Ext>・<Ext href={SRC.rechentKey}>同「電気錠」</Ext>、<Ext href={SRC.lmove}>LIXIL「エルムーブ２」</Ext>・<Ext href={SRC.lmoveKey}>同「電気錠」</Ext>、<Ext href={SRC.ykkS30}>YKK AP「コンコードS30」</Ext>、<Ext href={SRC.ykkKey}>YKK AP「カギ」</Ext>、<Ext href={SRC.epic}>EPIC「FACEY 25H」</Ext>（いずれも{CHECKED}）。YKK APの自動施錠の説明は玄関ドアと共通のページの記載です。引戸で選べる仕様は、ショールームや販売店でご確認ください。
              </p>
            </>
          ),
        },
        {
          h2: "今の引き戸に後付けするときに確認する寸法",
          body: (
            <>
              <p>後付けの電子錠は、戸の厚さや框（かまち）の幅が合わないと取り付けられません。引き戸用の製品の例として、FACEY 25Hの仕様を整理しました。</p>
              <SimpleTable head={["項目", "FACEY 25H の仕様"]} rows={specRows} />
              <p>
                バックセットは、戸の端から錠の中心までの距離です。2枚の戸が中央で重なる引違い戸は、鍵が戸の重なる部分に付いていることが多く、戸の端に付ける錠とは取り付け位置が異なります。錠の位置ごとの違いは<a href="/hikido-kagi/" className="text-primary underline">引き戸（玄関）の鍵交換・後付け</a>で説明しています。建て付けが狂って鍵がかかりにくい戸は、電子錠を付ける前に戸車の調整を済ませてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.epic}>EPIC「FACEY 25H」スペック・ご注意</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "オートロックにする前に決めておく締め出し対策",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>ごみ出しや郵便受けの確認など、短い外出でも電子キーか鍵を持って出る</li>
                <li>家族の全員が、暗証番号・カード・鍵のいずれかで外から開けられるようにしておく</li>
                <li>電気錠の電池切れや停電に備え、非常用の鍵を家の中だけに置かない</li>
                <li>自動施錠の設定を変えられる製品では、小さな子どもや高齢の家族の使い方に合わせてON・OFFを選ぶ</li>
              </ul>
              <p>
                YKK APは、閉め出しを抑えるため、標準仕様のスマートドアでは室内からつまみで解錠した場合に自動で鍵がかからないようにしていると説明しています。自動で鍵がかかる範囲は製品によって違うため、契約や購入の前に「室内から開けて出たときにどうなるか」を確かめてください。玄関ドアも含めた仕組みの違いは<a href="/autolock-shurui/" className="text-primary underline">オートロックの種類</a>、締め出されたときの連絡先は<a href="/shimedashi/" className="text-primary underline">家を締め出されたとき</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ykkFaq}>YKK AP よくあるご質問「スマートドアは、オートロックされますか。」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="引き戸のオートロックについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/hikido-kagi/", label: "引き戸（玄関）の鍵交換・後付け", desc: "召合せ錠と戸先錠の違い" },
        { href: "/autolock-shurui/", label: "オートロックの種類", desc: "共用玄関・玄関ドア・後付けの違い" },
        { href: "/smart-lock/", label: "スマートロックのメリット・デメリット", desc: "締め出しと賃貸での注意点" },
        { href: "/denshijou-denchigire/", label: "電子錠の電池切れ対処法", desc: "非常用の給電と鍵の使い方" },
      ]}
    />
  );
}
