import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/tomozure/";
const TITLE = "共連れとは？オートロックで後ろから入られる侵入の防ぎ方｜経験者は26.6％・入口から部屋までの確認表";
const DESC =
  "共連れとは、オートロックを開けた入居者に続いて、不審者が一緒に建物へ入ることです。静岡県警察の案内とパナソニックの調査（経験がある人は26.6％）を2026年12月15日に確認し、エントランス・エレベーター・玄関前で確認することと、部屋の鍵でできる備えを表にまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月15日確認";

const SRC = {
  shizuoka: "https://www.pref.shizuoka.jp/police/kurashi/bohan/higai/akisu/apartment.html",
  pana05: "https://panasonic.jp/topics/2025/05/000001048.html",
  pana11: "https://panasonic.jp/topics/2025/11/000001124.html",
  mpd: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/visitor_theft.html",
};

const placeRows: string[][] = [
  ["帰り道", "明るく人通りのある道を選ぶ。スマートフォンの操作や音楽を聴きながらの「ながら歩き」を避け、後をつける人に気付けるようにする"],
  ["エントランス", "入る前に周囲を確認し、続いて入ろうとする不審者がいないか注意を払う"],
  ["エレベーター", "乗る前に周囲を確認し、不審者がいれば電話に出るふりなどをして一緒に乗らない。二人きりになったら壁を背にし、非常ボタンを押せる位置に立ち、危険を感じたら次の階で降りる"],
  ["部屋の前", "玄関の鍵を開けるときに、待ち伏せしている人がいないか確認する"],
  ["部屋に入るとき", "一人暮らしの場合は、インターフォンを押す、「ただいま」と声を出すなどして、一人暮らしだと悟られないようにする"],
];

const surveyRows: string[][] = [
  ["オートロックの解錠時に共連れに遭ったことがある", "26.6％", "首都圏・20〜69歳800人（2025年4月）"],
  ["オートロックがあるため個別の防犯対策は不要と思う", "27.2％", "同上"],
  ["防犯面で不安なこと：マンションでの共連れ侵入", "47.1％（最多）", "全国・一人暮らしの10〜40代800人（2025年10月）"],
  ["実際にしている対策：ドアスコープやドアチェーンの活用", "35.1％（最多）", "同上"],
  ["自分の防犯対策は十分にできている", "10.1％", "同上"],
];

const faqs: Faq[] = [
  {
    q: "共連れは、どう読みますか？",
    a: "「ともづれ」と読みます。住まいの防犯では、オートロックの扉を開けた入居者に追随して、不審者が一緒に建物へ入る手口を指します。オフィスの入退室管理では、1人の認証で複数の人が入室することも共連れと呼びます。",
  },
  {
    q: "オートロックのマンションなら、短い外出で鍵をかけなくても大丈夫ですか？",
    a: "施錠してください。静岡県警察は、郵便物を取りに行く、ごみを捨てに行くなど短時間の外出でも必ず玄関ドアを施錠し、在宅中も施錠する習慣をつけるよう呼びかけています（" + CHECKED + "）。",
  },
  {
    q: "後ろから知らない人が来たときは、どうすればよいですか？",
    a: "オートロックを開ける前であれば、その場で開けずに人が離れるのを待つ方法があります。静岡県警察は、エレベーターの前で不審者に気付いた場合の例として、携帯電話の着信に応じるふりなどをして一緒に乗らないことを挙げています。身の危険を感じたら110番通報してください（" + CHECKED + "）。",
  },
  {
    q: "鍵を忘れたとき、ほかの住人に続いて入ってもよいですか？",
    a: "避けてください。住人同士でも、不審者と区別がつかずトラブルの原因になります。管理会社や管理人に連絡して開けてもらう手順は、関連記事の「オートロックの締め出し予防策」で説明しています。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月15日"
      updatedIso="2026-12-15"
      crumbs={[{ name: "マンションの防犯対策", href: "/mansion-bouhan/" }, { name: "共連れとは" }]}
      answerLead="共連れ（ともづれ）とは、オートロックの扉を開けた入居者に続いて、不審者が一緒に建物へ入ることです。防ぐには、エントランスを開ける前に周囲を確認し、部屋の玄関は在宅中も施錠しておきます。"
      answerBody={
        <>
          <p>
            静岡県警察は、オートロックマンションでも過信せず、入る前に周囲をしっかり確認するよう呼びかけています。パナソニックの2025年4月の調査では、オートロックのある集合住宅に住む人の26.6％が、解錠したときに不審な人が一緒に入ってくる共連れに遭ったことがあると答えました。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.shizuoka}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>、<Ext href={SRC.pana05}>パナソニック調べ「マンション暮らしに関する防犯意識調査」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "帰宅時に場所ごとに確認すること",
          body: (
            <>
              <p>静岡県警察が集合住宅に住む人へ案内している注意点を、帰り道から部屋に入るまでの順に整理しました。</p>
              <SimpleTable head={["場所", "確認すること"]} rows={placeRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.shizuoka}>静岡県警察「マンション・アパート等にお住まいの方の防犯対策」</Ext>（2026年2月12日更新、{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "調査で見る共連れの経験と対策の差",
          body: (
            <>
              <p>
                パナソニックが公表した2つの調査から、共連れに関係する回答を抜き出しました。不安に感じる人が多い一方で、対策が十分と答えた人は約1割です。対象の地域と年代が異なるため、2つの調査の数値どうしは比べられません。
              </p>
              <SimpleTable head={["回答", "割合", "調査の対象"]} rows={surveyRows} />
              <p className="text-xs text-text-muted">
                出典：パナソニック調べ <Ext href={SRC.pana05}>「マンション暮らしに関する防犯意識調査」（2025年5月29日公表）</Ext>・<Ext href={SRC.pana11}>「ひとり暮らしの防犯意識調査」（2025年11月18日公表）</Ext>（{CHECKED}）。いずれも対象はオートロックのある集合住宅に住む人
              </p>
            </>
          ),
        },
        {
          h2: "建物に入られた場合に備える、部屋の鍵の対策",
          body: (
            <>
              <p>共連れで建物に入られても、部屋の玄関が施錠されていれば侵入に時間がかかります。静岡県警察と警視庁の案内から、住戸でできる対策をまとめました。</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>在宅中も、短時間の外出でも、玄関ドアを施錠する</li>
                <li>玄関ドアと窓に補助錠を付ける（<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>）</li>
                <li>玄関ドアの内側に、ドアスコープカバーやサムターンカバーを付ける（<a href="/door-scope-bouhan/" className="text-primary underline">ドアスコープの防犯対策</a>）</li>
                <li>訪問者は、エントランスで応答した後も玄関前で相手を確認し、開けるときはドアガードを掛けたままで対応する</li>
                <li>宅配の荷物は、インターフォン越しに非対面での受け取りを希望する</li>
              </ul>
              <p>
                賃貸住宅で錠を付け替える場合は、工事の前に管理会社の許可が必要です。許可なくできる範囲は<a href="/chintai-bouhan/" className="text-primary underline">賃貸でもできる防犯強化</a>で説明しています。エントランスの扉が閉まるまでの時間や、共用部の出入口の開け放しが気になる場合は、管理会社・管理組合に相談してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.shizuoka}>静岡県警察</Ext>、<Ext href={SRC.mpd}>警視庁「事業者等を装った訪問者に注意」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="共連れについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/mansion-bouhan/", label: "マンションの防犯対策", desc: "玄関からの侵入と鍵の管理" },
        { href: "/autolock-shurui/", label: "オートロックの種類", desc: "共用玄関と玄関ドアの違い" },
        { href: "/autolock-shimedashi-yobou/", label: "オートロックの締め出し予防策", desc: "鍵を忘れたときの連絡先" },
        { href: "/goutou-taisaku-ie/", label: "家の強盗対策", desc: "在宅中の施錠と来訪者への対応" },
      ]}
    />
  );
}
