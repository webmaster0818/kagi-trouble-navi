import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/thumb-turn/";
const TITLE = "サムターンとは｜室内側のつまみの役割と種類（ボタン式・取り外し式）、交換前に見る防犯性能の表示";
const DESC =
  "サムターンとは、ドアの室内側に付いている、鍵を使わずに錠を開け閉めするつまみです。美和ロック・アルファ・YKK APの公式資料を2026年12月16日に確認し、施錠の仕組み、防犯サムターンの種類、「耐サムターン回し性能」の表示の見方、交換や故障のときの相談先をまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  miwa: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/2.html",
  miwaFaq: "https://www.miwa-lock.jp/faq/show/48?site_domain=default",
  alpha: "https://www.kk-alpha.com/lock/security/",
  ykk: "https://www.ykkap.co.jp/consumer/satellite/products/articles/door_textbook/key_style/",
  npa: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
};

const typeRows: string[][] = [
  ["一般的なサムターン", "つまみを回すと、かんぬき（デッドボルト）が出て施錠される", "美和ロック 用語集"],
  ["ボタンを押しながら回す防犯サムターン", "2つのボタンを押しながら回したときだけ開け閉めできる。つまみだけを回しても空転する", "アルファ ES-S1"],
  ["取り外せる（脱着式）サムターン", "つまみを取り外しておける。ガラスを破って手や工具を入れられても、回されにくい", "YKK AP スマートコントロールキー"],
];

const labelRows: string[][] = [
  ["耐サムターン回し性能", "あり／なし", "複数の試験員が試験し、5分未満で解錠できたものがなければ「あり」"],
  ["耐ピッキング性能", "5分未満／5分以上／10分以上", "解錠までにかかった最も短い時間"],
  ["耐かぎ穴壊し性能", "5分未満／5分以上／10分以上", "シリンダーを壊して開けるまでの最も短い時間"],
  ["耐カム送り解錠性能", "あり／なし", "5分未満で解錠できたものがなければ「あり」"],
];

const faqs: Faq[] = [
  {
    q: "サムターンとシリンダーは何が違いますか？",
    a: "シリンダーは鍵を差し込んで回す部品、サムターンは鍵を使わずに手で回すつまみです。玄関ドアでは、外側にシリンダー、室内側にサムターンが付いているのが一般的です。どちらも、回すとかんぬきが動いて錠が開け閉めされます。",
  },
  {
    q: "サムターン回しとは、どのような手口ですか？",
    a: "警察庁は、玄関ドアの外側からドリルで穴を開けるなどして、内側のドアロック用のつまみを強引に回して侵入する手口と説明しています。対策は、つまみを覆うカバー、防犯サムターンへの交換、補助錠の追加などです（" + CHECKED + "）。",
  },
  {
    q: "サムターンが上下に2つあります。片方だけ回しても施錠されますか？",
    a: "回した側の錠だけがかかるのが基本です。YKK APの電気錠のように、上のサムターンを回すと上下2つの錠が連動して閉まる製品もありますが、同社は下のサムターンでは連動しないと案内しています。外出前と就寝前に、2つとも施錠されているか確かめてください（" + CHECKED + "）。",
  },
  {
    q: "つまみだけを交換できますか？",
    a: "錠の型番に合う部品があれば、サムターンだけを替えられる場合があります。合わない部品を付けると施錠できなくなるおそれがあるため、ドアの側面の刻印でメーカー名と型番を確認し、鍵業者やメーカーの代行店に相談してください。賃貸住宅では、交換の前に管理会社の許可が必要です。",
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
      crumbs={[{ name: "錠前タイプ図鑑", href: "/joumae-type-zukan/" }, { name: "サムターンとは" }]}
      answerLead="サムターンとは、ドアの室内側に付いている、錠を開け閉めするためのつまみです。つまみを回すと、かんぬき（デッドボルト）が錠の本体から出てドア枠の受座に入り、鍵を使わずに戸締まりができます。"
      answerBody={
        <>
          <p>
            室内から簡単に開けられる反面、外から工具などで回される「サムターン回し」という侵入の手口があります。美和ロックは、防犯対策にはサムターン回しがされにくい防犯サムターンが有効だとしています。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.miwa}>美和ロック「錠と防犯の用語集：サムターン」</Ext>、<Ext href={SRC.npa}>警察庁「住まいる防犯110番」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "サムターンの種類",
          body: (
            <>
              <p>見た目は似たつまみでも、回し方や取り外しの可否が異なります。メーカーの公式資料で確認できた3つのタイプを整理しました。</p>
              <SimpleTable head={["タイプ", "動き方", "確認した資料"]} rows={typeRows} />
              <p>
                取り外し式は、外したつまみの置き場所を家族で決めておかないと、災害や急病のときに室内から開けにくくなります。在宅中は付けておき、外出時だけ外すなど、使い方を決めてから選んでください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.miwa}>美和ロック 用語集</Ext>、<Ext href={SRC.alpha}>アルファ「防犯に関する知識」</Ext>、<Ext href={SRC.ykk}>YKK AP「カギ」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "交換するときに見る防犯性能の表示",
          body: (
            <>
              <p>
                住宅の玄関などに使う「シリンダー錠」「シリンダー」「サムターン」の3種類は指定建物錠とされ、2004年（平成16年）4月から防犯性能の表示が必要になりました。パッケージや説明書で、次の項目を見比べられます。
              </p>
              <SimpleTable head={["表示の項目", "表示の種類", "判定の考え方"]} rows={labelRows} />
              <p>
                サムターンを選ぶときは「耐サムターン回し性能」が「あり」かどうかが目安です。官民合同会議の試験に合格した部品を選ぶ考え方は<a href="/cp-nintei-jou/" className="text-primary underline">CP認定錠とは</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.alpha}>アルファ「防犯に関する知識：防犯性能表示について」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "サムターンが固い・回らないときの相談先",
          body: (
            <>
              <p>
                まずドアを開けた状態でつまみを回します。開けた状態で軽く回るなら、ドアの傾きや受座の位置のずれが考えられます。調整の手順は<a href="/strike-chousei/" className="text-primary underline">ストライク（受座）の調整</a>を参照してください。開けた状態でも固い、空回りする場合は、錠の本体やつまみの不具合が疑われます。
              </p>
              <p>
                美和ロックは、メーカーが直接訪問して修理する対応は行っておらず、最寄りのサービス代行店（SD店）に依頼するよう案内しています。賃貸住宅では、先に管理会社へ連絡してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.miwaFaq}>美和ロック よくある質問「錠前が故障したのですが、どこで修理してもらえますか？」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="サムターンについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/thumb-turn-taisaku/", label: "サムターン回し・ピッキングの対策", desc: "カバー・補助錠・シリンダー交換" },
        { href: "/cylinder-jou-shikumi/", label: "シリンダー錠の仕組み", desc: "シリンダー・ラッチ・デッドボルトの役割" },
        { href: "/kagi-mawaranai/", label: "鍵が回らないときの原因と対処法", desc: "鍵穴側の不具合" },
        { href: "/joumae-type-zukan/", label: "錠前タイプ図鑑", desc: "錠の形と型番の確認" },
      ]}
    />
  );
}
