import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/akisu-marking/";
const TITLE = "空き巣のマーキングとは｜警察の公開資料にある例と、見つけたときの対応（撮影・消去・110番）";
const DESC =
  "玄関や電気メーターに残される「マーキング」について、茨城県警察・新潟県警察・広島県の公開資料が挙げる例と、見つけたときの対応を2026年12月12日に確認して整理しました。写真を撮ってから消し、110番するよう案内されています。記号の意味は警察の資料に記載がないため掲載していません。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月12日確認";

const SRC = {
  ibaraki: "https://www.pref.ibaraki.jp/kenkei/a01_safety/security/hushinnahoumon_marking.html",
  niigata: "https://www.pref.niigata.lg.jp/uploaded/attachment/473793.pdf",
  hiroshima: "https://www.pref.hiroshima.lg.jp/uploaded/attachment/681222.pdf",
  nagasaki: "https://www.police.pref.nagasaki.jp/police/wp-content/uploads/2026/05/aab43633b874a876920b1e5158a610a3.pdf",
  chiba: "https://www.pref.chiba.lg.jp/seikouan/bouhan/anzen/renzokugoutou2410.html",
  yamanashi: "https://www.pref.yamanashi.jp/police/p_anzen/anzenansin/akisu-sinobikomi.html",
};

const rows: string[][] = [
  ["インターホン", "数字や英数字が書かれていた", "茨城県警察、新潟県警察"],
  ["ポスト", "開けると石が落ちるように仕掛けられていた", "茨城県警察、新潟県警察"],
  ["電気メーター", "見覚えのないシールが貼られていた", "茨城県警察、新潟県警察"],
  ["車のワイパー", "実在しない会社のチラシが挟まっていた", "茨城県警察、新潟県警察"],
  ["建物の周辺（場所の指定なし）", "置き石、テープやシール、英数字や記号の羅列", "広島県の公開資料"],
];

const faqs: Faq[] = [
  {
    q: "マーキングを見つけたら、すぐに消してもよいですか？",
    a: "先に写真を撮ってください。茨城県警察は、写真を撮ってから、取る・剥がす・消すよう案内しています。新潟県警察も、消す前に写真を撮って警察に通報するよう呼びかけています（" + CHECKED + "）。",
  },
  {
    q: "マーキングの記号には、どのような意味がありますか？",
    a: "当サイトが確認した茨城県警察・新潟県警察・広島県の公開資料には、マーキングの例はありますが、記号ごとの意味は書かれていません。根拠を確認できないため、当サイトでは意味の一覧を掲載していません。意味を読み解くより、撮影して警察に伝えることを優先してください。",
  },
  {
    q: "見覚えのないシールは、すべて空き巣の下見ですか？",
    a: "シールだけでは判断できません。警察の資料も、下見の「可能性」があるものとして注意を呼びかけています。電気・ガスの検針や設備点検、管理会社の作業で貼られたものかもしれないため、心当たりの会社や管理会社にも確認してください。",
  },
  {
    q: "110番と#9110のどちらに連絡すればよいですか？",
    a: "茨城県警察と新潟県警察は、不審な訪問・マーキングは110番と案内しています。千葉県は、不審な訪問や電話について、不審者が帰らないなど緊急の場合は110番、緊急でない場合は最寄りの警察署か#9110と案内しています（" + CHECKED + "）。不審な人が近くにいるときは、迷わず110番してください。",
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
      crumbs={[{ name: "空き巣の侵入手口と対策", href: "/akisu-shinnyu-teguchi/" }, { name: "空き巣のマーキング" }]}
      answerLead="マーキングとは、強盗や空き巣などの犯人が、下見をした場所に付けることがあるとされる印です。見つけたら、写真を撮ってから消し、110番するよう茨城県警察と新潟県警察が案内しています。"
      answerBody={
        <>
          <p>
            警察の資料が挙げる例は、インターホンに書かれた数字、電気メーターの見覚えのないシール、ポストに仕掛けられた石などです。いずれも下見の可能性があるものとして注意を呼びかけており、印があれば必ず被害にあうという意味ではありません。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.ibaraki}>茨城県警察「不審な訪問・マーキングに注意！」</Ext>、<Ext href={SRC.niigata}>新潟県警察「不審な訪問・マーキングに注意！」（PDF）</Ext>、<Ext href={SRC.hiroshima}>広島県「犯罪の下見活動に注意！」（PDF）</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "警察などの資料が挙げるマーキングの例",
          body: (
            <>
              <p>3つの公開資料に載っている例を、見つかった場所ごとに並べ直しました。玄関まわりを点検するときの確認箇所としてご利用ください。</p>
              <SimpleTable head={["場所", "資料にある例", "掲載している資料"]} rows={rows} />
              <p>
                記号ごとの意味（家族構成や在宅時間など）は、この3つの資料には書かれていません。当サイトでは、根拠を確認できない意味の一覧は掲載していません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ibaraki}>茨城県警察</Ext>（2026年9月24日更新のページ）、<Ext href={SRC.niigata}>新潟県警察（PDF）</Ext>、<Ext href={SRC.hiroshima}>広島県（PDF）</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "見つけたときの対応の順番",
          body: (
            <>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>周囲に不審な人や車がいないかを確かめる。いる場合は近づかず、家の中など安全な場所から110番する</li>
                <li>印の全体と、付いていた場所が分かるように写真を撮る。見つけた日時も控える</li>
                <li>警察に連絡する</li>
                <li>取る・剥がす・消す。集合住宅の共用部分は、管理会社にも伝えてから対応する</li>
              </ol>
              <p>
                撮影してから消すという順番は、茨城県警察と新潟県警察の案内に共通しています。1番目と、日時の記録・管理会社への連絡は、当サイトが補った内容です。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ibaraki}>茨城県警察</Ext>、<Ext href={SRC.niigata}>新潟県警察（PDF）</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "印だけでなく「不審な訪問」にも注意",
          body: (
            <>
              <p>
                警察の資料では、マーキングは不審な訪問と一緒に取り上げられています。家族構成や資産、留守にする時間を知るための訪問が、下見を兼ねている可能性があるためです。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>茨城県警察：家の中に入れず、扉を開けずにインターホン越しに対応する。社員証などの提示を求め、拒む場合は要注意</li>
                <li>長崎県警察：貴金属の保管場所を物色・撮影する買取業者、無断で家の周りを撮影する行為、普段着での営業や点検などを例に挙げ、不審な訪問はその場で110番通報するよう案内</li>
                <li>千葉県：資産状況や家族構成などの個人情報は一切答えない</li>
              </ul>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.ibaraki}>茨城県警察</Ext>、<Ext href={SRC.nagasaki}>長崎県警察本部（令和8年5月27日・PDF）</Ext>、<Ext href={SRC.chiba}>千葉県「不審な訪問や電話での調査にご注意ください」</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "下見をされても入られにくくする：鍵まわりの見直し",
          body: (
            <>
              <p>
                山梨県警察は、窃盗犯人は下見をして犯行の機会をうかがっているため、無締まりの家ほど狙われる可能性が高くなると説明しています。印を消すことに加えて、次の点を確かめてください。
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>在宅中、ゴミ出しなどの短い外出、就寝時にも鍵をかける</li>
                <li>玄関と窓に補助錠を付ける</li>
                <li>郵便受けや植木鉢の下に合鍵を置かない</li>
                <li>長期の不在時は、郵便や新聞の配達を止める</li>
              </ul>
              <p>
                補助錠の種類は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方</a>、侵入の手口ごとの対策は<a href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口と鍵の関係</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.yamanashi}>山梨県警察「空き巣・忍込み被害に注意！！」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="空き巣のマーキングについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなどの手口別" },
        { href: "/akisu-shitami/", label: "空き巣の下見で見られるところ", desc: "印のほかに確認される状態" },
        { href: "/doorknob-gachagacha/", label: "ドアノブをガチャガチャされたとき", desc: "110番と#9110の使い分け" },
        { href: "/hojo-jou/", label: "補助錠の選び方", desc: "ワンドア・ツーロックの考え方" },
        { href: "/kagi-hokan-basho/", label: "鍵の保管場所", desc: "合鍵を屋外に置かない理由" },
      ]}
    />
  );
}
