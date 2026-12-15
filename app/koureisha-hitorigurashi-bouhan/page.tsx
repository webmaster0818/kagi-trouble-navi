import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/koureisha-hitorigurashi-bouhan/";
const TITLE = "高齢者の一人暮らしの防犯対策｜在宅中の施錠・訪問者への対応・留守番電話の確認表";
const DESC =
  "高齢の方が一人で暮らす家の防犯対策を、内閣府「令和8年版高齢社会白書」・警視庁・広島県警察・鹿児島県警察の公開資料で2026年12月15日に確認して整理しました。在宅中も玄関に鍵をかける、点検や宅配を装う訪問者にすぐドアを開けない、固定電話を留守番電話にする、の3点と、離れて暮らす家族ができることを説明します。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月15日確認";

const SRC = {
  setai: "https://www8.cao.go.jp/kourei/whitepaper/w-2026/html/zenbun/s1_1_3.html",
  seikatsu: "https://www8.cao.go.jp/kourei/whitepaper/w-2026/html/zenbun/s1_2_4.html",
  visitor: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/visitor_theft.html",
  akisu: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html",
  hiroshima: "https://www.pref.hiroshima.lg.jp/site/bouhanshishin/koureisha.html",
  kagoshima: "https://www.pref.kagoshima.jp/ja09/seiankihanyoku20230823.html",
};

const checkRows: string[][] = [
  ["玄関・窓の鍵", "短時間の外出でも戸締まりをする。在宅中も玄関や窓に鍵をかける習慣をつける", "広島県警察、警視庁"],
  ["合鍵", "郵便受けなど屋外に置かず、外出時は必ず持ち歩く", "広島県警察、警視庁"],
  ["訪問者", "インターホンやドアスコープで相手を確認し、開けるときもドアガードを掛けたままで対応する", "警視庁"],
  ["宅配の荷物", "インターホン越しに非対面での受け取りを希望し、業者がいなくなってから受け取る", "警視庁、鹿児島県警察"],
  ["固定電話", "在宅中も留守番電話に設定する。非通知の着信を拒否し、防犯機能付き電話の設置も検討する", "鹿児島県警察、広島県警察"],
  ["現金", "大金は自宅ではなく金融機関に預ける", "鹿児島県警察"],
  ["錠・窓ガラス", "補助錠や防犯性能の高い錠・窓ガラス、防犯カメラを取り入れる", "鹿児島県警察、警視庁"],
];

const dataRows: string[][] = [
  ["65歳以上の人口に占める一人暮らしの割合（令和2年）", "男性15.0％・女性22.1％"],
  ["同（令和32年の見込み）", "男性26.1％・女性29.3％"],
  ["刑法犯の被害のうち、主な被害者が65歳以上の割合（令和6年）", "14.7％"],
  ["特殊詐欺の被害のうち、65歳以上の件数と割合（令和7年・暫定値）", "1万4,232件・51.3％（法人被害を除く）"],
  ["キャッシュカード詐欺盗の被害のうち、65歳以上の割合（同）", "98.9％"],
];

const faqs: Faq[] = [
  {
    q: "家にいるときも、玄関の鍵をかけたほうがよいですか？",
    a: "はい。警視庁は、昼間に在宅していても玄関ドアを必ず施錠しておくよう呼びかけています。広島県警察の防犯指針も、在宅時でも玄関や窓に鍵をかける習慣をつけることを挙げています（" + CHECKED + "）。",
  },
  {
    q: "「ガスの点検に来た」と言われたら、ドアを開けてもよいですか？",
    a: "開ける前に、契約しているガス会社などに自分で確認してください。警視庁は、点検をしていないと分かった場合や、服装などに不審を感じた場合は、絶対に玄関ドアを開けずに110番通報するよう案内しています（" + CHECKED + "）。",
  },
  {
    q: "固定電話はどのように設定すればよいですか？",
    a: "在宅中も留守番電話に設定し、犯人からの電話を直接受けないようにします。鹿児島県警察は、常に留守番電話に設定することと、非通知番号を着信拒否に設定することを確認項目に挙げています（" + CHECKED + "）。",
  },
  {
    q: "離れて暮らす親の家の合鍵は、どこに預けるとよいですか？",
    a: "警視庁は、敷地内であっても郵便受けや鉢など屋外に合鍵を絶対に置かないよう呼びかけています。家族が持つか、自治体や見守りサービスの鍵の預かりを確認してください。預かりの例は関連記事の「安否確認で鍵開けを頼むとき」で説明しています。",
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
      crumbs={[{ name: "家の強盗対策", href: "/goutou-taisaku-ie/" }, { name: "高齢者の一人暮らしの防犯対策" }]}
      answerLead="高齢の方の一人暮らしでは、在宅中も玄関と窓に鍵をかける、訪問者にすぐドアを開けない、固定電話を留守番電話にしておく、の3点から始めてください。いずれも警察が高齢の方や家庭に呼びかけている対策で、費用をかけずに始められます。"
      answerBody={
        <>
          <p>
            警視庁は、ガス点検や宅配を装った訪問者が玄関ドアを開けさせて家に入り、現金などを奪う事件が発生しているとして、在宅中の施錠と、ドアを開ける前の確認を呼びかけています。家にいる時間が長い方ほど、留守中だけでなく在宅中の備えが必要です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.visitor}>警視庁「事業者等を装った訪問者に注意」</Ext>、<Ext href={SRC.hiroshima}>広島県警察「高齢者の安全確保に関する防犯指針」</Ext>、<Ext href={SRC.kagoshima}>鹿児島県警察「ご自宅の『防犯対策』は，大丈夫ですか？」</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "一人暮らしの家で確かめる項目",
          body: (
            <>
              <p>
                警視庁・広島県警察・鹿児島県警察の資料が挙げる対策を、家の中で確かめる順に当サイトで整理しました。帰省や訪問の際に、家族と一緒に確認してください。
              </p>
              <SimpleTable head={["項目", "すること", "挙げている機関"]} rows={checkRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.hiroshima}>広島県警察</Ext>、<Ext href={SRC.visitor}>警視庁「事業者等を装った訪問者に注意」</Ext>・<Ext href={SRC.akisu}>「侵入窃盗の防犯対策」</Ext>、<Ext href={SRC.kagoshima}>鹿児島県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "訪問者が来たときの対応の順番",
          body: (
            <>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>玄関の鍵をかけたまま、インターホンやドアスコープで相手を確認する</li>
                <li>点検と言われたら、ドアを開ける前に、契約しているガス会社などへ自分で確認する。「これから点検に行く」という電話があった場合も同じ</li>
                <li>点検の予定がない、服装が点検にそぐわないなど不審に感じたら、ドアを開けずに110番通報する</li>
                <li>確認がとれて開ける場合も、いったんドアガードを掛けたままで対応する</li>
              </ol>
              <p>
                ドアガードは、来訪者の確認に使う部品です。外出時の施錠にはならないため、外から守る錠を増やす場合は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>をご覧ください。のぞき見への備えは<a href="/door-scope-bouhan/" className="text-primary underline">ドアスコープの防犯対策</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.visitor}>警視庁「事業者等を装った訪問者に注意」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "統計で見る一人暮らしの増加と被害",
          body: (
            <>
              <p>
                内閣府の令和8年版高齢社会白書によると、65歳以上の一人暮らしは男女とも増えています。犯罪の被害では、電話から始まる特殊詐欺で65歳以上の割合が高く、玄関の鍵とあわせて電話の対策が欠かせません。
              </p>
              <SimpleTable head={["項目", "値"]} rows={dataRows} />
              <p className="text-xs text-text-muted">
                出典：内閣府「令和8年版高齢社会白書（全体版）」<Ext href={SRC.setai}>家族と世帯</Ext>・<Ext href={SRC.seikatsu}>生活環境</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "離れて暮らす家族ができること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>電話で本人と分かる「合い言葉」を決め、日ごろから連絡を取り合う（広島県警察）</li>
                <li>固定電話の留守番電話と非通知拒否の設定を、帰省したときに一緒に済ませる</li>
                <li>長く家を空けるときは、郵便や新聞を止め、信頼できる隣家に伝えておく（広島県警察）。手順は<a href="/ryokou-bouhan/" className="text-primary underline">旅行中の家の防犯対策</a>を参照</li>
                <li>合鍵を誰が持つかを決めておく。連絡が取れないときの流れは<a href="/anpi-kakunin-kagiake/" className="text-primary underline">安否確認で鍵開けを頼むとき</a>で確認する</li>
              </ul>
              <p>
                不審な電話や訪問で判断に迷うときは、警察相談専用電話「#9110」か最寄りの警察署に相談してください。東京都内の錠や防犯カメラの費用助成は<a href="/bouhan-hojo-tokyo/" className="text-primary underline">東京都の防犯機器補助</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.hiroshima}>広島県警察「高齢者の安全確保に関する防犯指針」</Ext>、<Ext href={SRC.kagoshima}>鹿児島県警察</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="高齢者の一人暮らしの防犯についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/goutou-taisaku-ie/", label: "家の強盗対策", desc: "在宅中の施錠と電話への対応" },
        { href: "/anpi-kakunin-kagiake/", label: "安否確認で鍵開けを頼むとき", desc: "警察・管理会社・鍵預かりの制度" },
        { href: "/haikai-boushi-kagi/", label: "認知症の徘徊防止と玄関の鍵", desc: "補助錠を付ける前の注意" },
        { href: "/iaki/", label: "居空きとは", desc: "在宅中に入られる窃盗" },
      ]}
    />
  );
}
