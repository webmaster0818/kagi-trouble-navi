import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/minpaku-kagi/";
const TITLE = "民泊の鍵の受け渡し方法｜対面・スマートロック・暗証番号の違いと、本人確認で決めておくこと";
const DESC =
  "民泊の鍵の受け渡しは、宿泊予約者であることの確認と組み合わせて決めます。国土交通省の標準契約書にある鍵の受け渡し・返却の定め、厚生労働省が公表した無人チェックインの3事例、長期滞在や不在時の注意点を、2026年12月17日に確認した資料でまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月17日確認";

const SRC = {
  keiyaku: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001611852.pdf",
  keiyakuPage: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_tk3_000001_00049.html",
  host: "https://www.mlit.go.jp/kankocho/minpaku/business/host/index.html",
  entrust: "https://www.mlit.go.jp/kankocho/minpaku/business/host/entrust.html",
  local: "https://www.mlit.go.jp/kankocho/minpaku/municipality.html",
  jirei: "https://www.mhlw.go.jp/content/001438667.pdf",
};

const wayRows: string[][] = [
  ["対面で手渡し", "その場で顔と身分証を確かめられる", "到着の遅れに合わせて待つ人が要る。返却も対面で確認する"],
  ["フロントなどに委託", "ホテルなどのフロントで、鍵の受け渡しと本人確認を一緒に行える", "受け渡しの場所と時間帯を契約で決める"],
  ["スマートロックの暗証番号", "物の鍵がなく、紛失が起きない", "本人確認が済んでから番号を知らせる。番号は宿泊ごとに変える"],
  ["キーボックス", "電源のない住宅でも使える", "番号を知る人が増え続けるため、退室のたびに番号を変える"],
];

const jireiRows: string[][] = [
  ["事業者A（香川県高松市）", "玄関のタブレットで顔写真を撮影し、事前に登録した身分証と照合", "確認後、画面に電子鍵のパスコードを表示", "退室後、番号が自動でランダムに変わる"],
  ["事業者B（福岡県福岡市）", "アプリで玄関などの二次元コードを読み取り、現地にいることと本人であることを確認", "確認後、スマートロックの暗証番号を表示", "番号がランダムに変わる機種を使用"],
  ["事業者C（東京都・大阪府など）", "タブレットのビデオ通話で、担当者が本人確認と注意事項の説明を行う", "確認後、タブレットに暗証番号を表示", "鍵の紛失がなくなり、鍵のトラブルが著しく減少したとしている"],
];

const faqs: Faq[] = [
  {
    q: "民泊の鍵は、必ず対面で渡さなければいけませんか？",
    a: "国土交通省の標準契約書は、対面での本人確認を一般的な方法としながら、テレビ電話やタブレット端末などを使う非対面の方法も挙げています。ただし、自治体が独自のルールを設けている場合があります。届出先の自治体の窓口で、鍵の受け渡しの条件を確認してください（" + CHECKED + "）。",
  },
  {
    q: "予約した人に暗証番号をメールで送るだけでもよいですか？",
    a: "番号を送るだけでは、届いた人が予約者本人か、何人で泊まるのかを確かめられません。宿泊者名簿は本人確認を行ったうえで作成することとされています。厚生労働省の事例集の3社は、いずれも本人確認が済んだ後に番号を表示する仕組みです（" + CHECKED + "）。",
  },
  {
    q: "宿泊先の鍵をなくしました。どうすればよいですか？",
    a: "予約サイトのメッセージや、宿の案内にある緊急連絡先へすぐに連絡します。自分で鍵業者を呼んで錠を交換することは避けてください。建物の錠は貸し手の設備で、オートロックと連動している場合もあります。",
  },
  {
    q: "宿泊者名簿は、どのくらい保管しますか？",
    a: "民泊制度ポータルサイトでは、作成の日から3年間保存することとされています。記載するのは氏名・住所・職業・宿泊日で、日本に住所のない外国人の場合は国籍と旅券番号も加わります（" + CHECKED + "）。",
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
      crumbs={[{ name: "キーボックスでの鍵管理", href: "/key-box-kanri/" }, { name: "民泊の鍵の受け渡し" }]}
      answerLead="民泊の鍵は、「宿泊予約者であることを確認してから渡す」のが基本です。対面で渡す方法のほか、本人確認が済んだ人にだけスマートロックの暗証番号を表示する方法が使われています。"
      answerBody={
        <>
          <p>
            国土交通省の「住宅宿泊管理受託標準契約書」は、鍵の受け渡しを、場所を決めたうえで宿泊予約者であることを確認して行う業務としています。返却の確認と、空室時の施錠の確認も、管理業務の一つに挙げています。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.keiyaku}>国土交通省「住宅宿泊管理受託標準契約書」別表第1・別表第3（PDF）</Ext>（令和5年5月30日修正版・{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "鍵の受け渡し方法の比較",
          body: (
            <>
              <SimpleTable head={["方法", "向いている点", "運用で決めること"]} rows={wayRows} />
              <p>
                どの方法でも、「誰が・いつ・どの鍵を受け取り、いつ返したか」が後から分かる状態にします。キーボックスを使う場合の設置場所と番号の管理は、<a href="/key-box-kanri/" className="text-primary underline">キーボックスでの鍵管理の注意点</a>で説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：フロントへの委託と電子キーの扱いは<Ext href={SRC.keiyaku}>国土交通省の標準契約書（解説）</Ext>、暗証番号の運用は<Ext href={SRC.jirei}>厚生労働省の事例集（PDF）</Ext>（{CHECKED}）。そのほかの比較は当サイトの整理です
              </p>
            </>
          ),
        },
        {
          h2: "無人チェックインの3つの事例",
          body: (
            <>
              <p>
                厚生労働省は、旅館業法の簡易宿所について、玄関帳場（フロント）の代わりにICTを使う事例をまとめています。住宅宿泊事業の民泊とは制度が異なりますが、鍵と本人確認の組み合わせ方の参考になります。
              </p>
              <SimpleTable head={["事業者", "本人確認", "鍵の渡し方", "番号・鍵の管理"]} rows={jireiRows} />
              <p>
                3社とも、防犯カメラの設置と、緊急時に現地へ駆け付ける体制を組み合わせています。鍵だけを電子化すれば無人で運営できる、という事例ではありません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.jirei}>厚生労働省「簡易宿所営業における玄関帳場等に関する効率化事例集について」（PDF）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "貸す側が、鍵の前に確認する決まり",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>不在になる場合は管理業者への委託。</strong>人を泊める間に事業者が不在となる場合や、居室が5を超える場合は、住宅宿泊管理業者への委託が必要です。日常の買い物などの一時的な不在は除かれ、その時間は原則1時間とされています。同じ建物や敷地に住んでいる場合などの例外もあります。
                </li>
                <li>
                  <strong>7日以上の滞在。</strong>標準契約書は、長期の滞在者に定期的に面会し、チェックイン時に本人確認をしていない人が泊まっていないかを確かめるとしています。番号を人に教えていないかも、あわせて尋ねます。
                </li>
                <li>
                  <strong>自治体の条例。</strong>鍵の渡し方や本人確認の方法は、自治体によって条件が加わることがあります。<Ext href={SRC.local}>各自治体の窓口一覧</Ext>から届出先を確認してください。
                </li>
              </ul>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.entrust}>民泊制度ポータルサイト「管理業務の委託について」</Ext>、<Ext href={SRC.keiyaku}>国土交通省の標準契約書 別表第1（7）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "オートロックのあるマンションで貸す場合",
          body: (
            <>
              <p>
                集合玄関の暗証番号や鍵は、建物の全員で共有している設備です。住戸の鍵と同じ感覚で宿泊者に教えると、退室後も建物に入れる人が増えていきます。民泊を認めているか、宿泊者が集合玄関をどう通るかを、管理規約と管理組合で先に確かめてください。
              </p>
              <p>
                集合玄関の鍵と住戸の鍵が連動している建物では、紛失したときに交換する範囲が広がることもあります。仕組みは<a href="/autolock-shurui/" className="text-primary underline">オートロックの種類</a>で確認できます。
              </p>
            </>
          ),
        },
        {
          h2: "泊まる側が、予約後に確認すること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1">
                <li>鍵や暗証番号を受け取る場所と時刻、到着が遅れる場合の連絡先</li>
                <li>本人確認に必要な物（身分証、海外からの旅行者は旅券）</li>
                <li>外出時に自動で施錠されるドアかどうか。締め出されたときの連絡先</li>
                <li>室内のチェーンや内鍵がかかるか</li>
                <li>退室時に鍵を返す場所と方法</li>
              </ul>
              <p>
                自動で施錠されるドアでは、鍵やスマートフォンを部屋に置いたまま出ると入れなくなります。予防の方法は<a href="/autolock-shimedashi-yobou/" className="text-primary underline">オートロックの締め出し予防</a>を参照してください。
              </p>
            </>
          ),
        },
      ]}
      faqTitle="民泊の鍵についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/key-box-kanri/", label: "キーボックスでの鍵管理の注意点", desc: "番号変更・設置場所・記録" },
        { href: "/smart-lock/", label: "スマートロックの基礎知識", desc: "仕組みと停電・電池切れの注意" },
        { href: "/genkan-anshou-bangou/", label: "玄関の暗証番号錠", desc: "暗証番号で開ける錠の選び方" },
        { href: "/autolock-shurui/", label: "オートロックの種類", desc: "集合玄関の開け方と鍵の連動" },
      ]}
    />
  );
}
