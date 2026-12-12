import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "キーナンバー（鍵番号）で合鍵は作れる？刻印の場所と注文できない場合 | 鍵トラブルナビ",
  description:
    "キーナンバー（鍵番号）が分かれば、メーカー純正の合鍵を注文できる場合があります。美和ロックの公式通販では鍵番号の入力が必要で、手元に鍵がない・番号が消えた・セキュリティ認証ID番号が分からない場合は注文できません。刻印の場所と番号を見られたときの対策も解説します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/key-number-aikagi/" },
};

const basics = [
  {
    title: "キーナンバーとは｜純正キーの注文に使う番号",
    desc: "美和ロックは、鍵番号（キーナンバー）を純正キーの裏面に記載された数字・アルファベット・記号と説明し、公式オンラインショップでの合鍵の注文には鍵番号が必要としています。ゴールも、メーカー純正キーの製作には鍵番号が必ず必要な情報だとしています。ただし、注文できる条件はメーカーと窓口によって異なり、美和ロックの公式オンラインショップでは、現在手元に鍵がない場合は注文できません。",
  },
  {
    title: "キーナンバーの記載場所｜鍵本体の刻印とセキュリティカード",
    desc: "美和ロックの鍵番号は純正キーの裏面に記載され、使う文字は数字、I（アイ）とO（オー）を除く大文字アルファベット、記号（＋－＝＄％＆＊＃？／）です。2行で記載されている場合は2行続けて入力します。ゴールのハンズフリーキーは、キー開閉ボタンを押すとキーが立ち上がり、キーの内側に刻印されています。セキュリティ認証IDシステム付きの鍵では、鍵の引き渡し時にオーナーに渡されるセキュリティカードのID番号と鍵番号の2つがそろわないと、複製を注文できません。",
  },
  {
    title: "純正キーと複製キーの違い",
    desc: "美和ロックは、純正キーにはMIWA刻印とキーナンバーが入り、メーカーオリジナルとして作製するため高精度である一方、作製に日数がかかり緊急時の即日対応はできないと説明しています。複製キーは代理店等の店舗で手持ちの鍵に倣って作る鍵で、即日対応も可能ですが若干の誤差が生じ、キーナンバーは入らず、メーカー保証はないとしています。サービス代行店（SD店）での注文は、一部の鍵で納期が3〜4週間程度かかる場合があります。詳しくは純正キー再発行の記事で解説しています。",
  },
  {
    title: "キーナンバーを他人に見せない理由と対策",
    desc: "美和ロックは、セキュリティ認証IDシステム付きではない鍵では、他人に鍵番号を見られると、鍵番号だけで不正に鍵が複製されるおそれがあるとしています。鍵の取り扱いについては、第三者に鍵を貸さないこと、机の上などに不用意に放置しないこと、キーケース等に入れて外から見えないように持ち歩くことを挙げています。鍵番号を過去に他人に見られた可能性がある場合は、シリンダー交換を勧めています。",
  },
];

const checkSteps = [
  {
    title: "自宅の鍵のメーカー名とキーナンバーの位置を確認する",
    desc: "鍵にメーカーの刻印（美和ロックならMIWA刻印）と鍵番号があるかを確かめます。美和ロックは、MIWA刻印がない鍵（複製キー）や、鍵番号がない・消えている鍵からは公式オンラインショップで注文できないとしています。",
  },
  {
    title: "セキュリティカード・IDタグの有無を確認する",
    desc: "セキュリティ認証IDシステム付きの鍵は、カードのID番号がないと複製を注文できません。美和ロックは、セキュリティカードの有無が分からない場合は同社に問い合わせるよう案内しています。ゴールは、IDタグ（セキュリティIDカード）を紛失した場合はスペアキーを製作できず、新たなシリンダーとキーへの交換になるとしています。",
  },
  {
    title: "合鍵の作り方を選ぶ｜純正キーか、その場の複製か",
    desc: "美和ロックは、純正キーは作製に日数がかかり即日対応できない一方、複製キーは即日対応も可能だが若干の誤差が生じるとしています。合鍵はシリンダー構造を痛めない高精度の純正キーを勧め、複製キーを元に複製するとさらに誤差が生じるため純正キーから複製するよう求めています。ゴールは、純正キーの納期短縮は原則できないとしています。合鍵作成の基本は合鍵の記事で解説しています。",
  },
  {
    title: "鍵を他人の目に触れない形で持ち歩く",
    desc: "美和ロックは、鍵はキーケース等に入れて外から見えないように持ち歩き、机の上などに不用意に放置しないよう案内しています。",
  },
];

const ngActions = [
  {
    title: "鍵を机の上に置いたままにする・見える状態で持ち歩く",
    desc: "美和ロックは、鍵は他人の目に触れないように管理し、不用意に机の上等に放置せず、キーケース等に入れて外から見えないように持ち歩くよう案内しています。",
  },
  {
    title: "第三者に鍵を貸す",
    desc: "美和ロックは、鍵の取り扱いの注意として、第三者に鍵を貸さないよう求めています。",
  },
  {
    title: "セキュリティカード・IDタグをなくす",
    desc: "ゴールは、IDタグ（セキュリティIDカード）を紛失した場合はスペアキーを製作できないとしています。鍵を増やす必要があるときは、新たなシリンダーとキーを製作・交換することになります。",
  },
  {
    title: "番号を見られた可能性を放置する",
    desc: "美和ロックは、鍵番号を過去に他人に見られた可能性がある場合はシリンダー交換を勧めています。鍵を紛失した場合、特に住所が特定できるものと一緒に紛失した場合は、早急にシリンダーを交換するよう勧めています。",
  },
];

const faqs = [
  {
    q: "キーナンバーはどこに書いてありますか？",
    a: "美和ロックの鍵番号は、純正キーの裏面に数字・アルファベット・記号で記載されています（2行の場合もあります）。ゴールのハンズフリーキーは、キー開閉ボタンを押して立ち上がったキーの内側に刻印されています。セキュリティ認証IDシステム付きの鍵では、鍵番号とは別に、セキュリティカードにセキュリティ認証ID番号が記載されています（2026年12月10日確認）。",
  },
  {
    q: "鍵をすべてなくしても、キーナンバーが分かれば作れますか？",
    a: "注文できない場合があります。美和ロックの公式オンラインショップでは、現在手元に鍵がない場合は注文できないと案内されています（2026年10月31日確認）。他のメーカーや販売店での扱いは、メーカー名とキーナンバーを伝えて事前に確認してください。美和ロックは純正キーは即日対応できないとし、サービス代行店での注文は一部の鍵で納期が3〜4週間程度かかる場合があるとしています。すぐに家に入れない状況の場合は、鍵開けと純正キーの手配を並行して進めることになります。紛失時の全体の動き方は鍵をなくしたときの記事を参照してください。",
  },
  {
    q: "キーナンバーを人に見られるとどんな危険がありますか？",
    a: "美和ロックは、セキュリティ認証IDシステム付きではない鍵では、他人に鍵番号を見られると、鍵番号だけで不正に鍵が複製されるおそれがあるとしています。鍵番号を過去に他人に見られた可能性がある場合は、シリンダー交換を勧めています（2026年12月10日確認）。",
  },
  {
    q: "純正キーの取り寄せと合鍵店での複製はどちらがよいですか？",
    a: "美和ロックは、純正キーは高精度だが作製に日数がかかり即日対応できない、複製キーは即日対応も可能だが若干の誤差が生じ、キーナンバーは入らずメーカー保証もない、と説明しています。そのうえで、合鍵はシリンダー構造を痛めない高精度の純正キーを勧め、複製キーを元に複製するとさらに誤差が生じるとしています（2026年12月10日確認）。急ぎかどうかと、鍵の種類（純正キーを注文できるか）で選んでください。",
  },
];

const relatedLinks = [
  { href: "/aikagi/", label: "合鍵作成の基礎知識", desc: "合鍵の作り方・依頼先の選び方" },
  { href: "/junsei-key-saihakkou/", label: "メーカー純正キーの再発行", desc: "純正キー取り寄せの流れと必要なもの" },
  { href: "/dimple-key/", label: "ディンプルキーの基礎知識", desc: "登録制シリンダー・キーカードの仕組み" },
  { href: "/kagi-funshitsu/", label: "鍵をなくしたときの対処法", desc: "紛失時の動き方の全体像はこちら" },
  { href: "/kagi-otoshita-ie-bareru/", label: "鍵を落としたら家がバレる？", desc: "鍵番号や身分証が手がかりになるか" },
  { href: "/kagi-magatta/", label: "鍵が曲がった・変形したときの対処", desc: "曲げ戻さずに作り直す方法" },
  { href: "/bunjo-mansion-kagi-koukan/", label: "分譲マンションの玄関の鍵交換", desc: "管理規約での扱いとオートロック連動の鍵" },
  { href: "/maker/miwa/aikagi/", label: "美和ロック（MIWA）の合鍵の頼み方", desc: "MIWA Directの5種類と価格、注文できない鍵" },
  { href: "/maker/goal/aikagi/", label: "GOAL（ゴール）のスペアキー注文", desc: "鍵番号でわかるキーチェンジ機能と納期" },
  { href: "/maker/showa/spare-key/", label: "ミネベアショウワのスペアキー", desc: "キー名別の価格と納期、FAX・郵送での注文" },
  { href: "/maker/west/aikagi/", label: "ウエスト（WEST）の合鍵の頼み方", desc: "キーナンバーの頭文字で分かる注文先" },
  { href: "/maker/alpha/fb-lock/", label: "アルファのFBロックのスペアキー", desc: "セキュリティカードで注文・1本3,000円（税別）" },
  { href: "/maker/", label: "錠メーカー別ガイド", desc: "5社の合鍵の窓口・価格を一覧で比較" },
  { href: "/suitcase-kagi-funshitsu/", label: "スーツケースの鍵をなくしたときの対処", desc: "カギ番号でメーカーに鍵を注文する" },
  { href: "/aikagi-kara-aikagi/", label: "合鍵から合鍵は作れる？", desc: "複製キーの誤差と純正キーでの作り直し" },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://kagi-trouble-navi.com/" },
    { "@type": "ListItem", position: 2, name: "キーナンバーと合鍵作成" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "キーナンバー（鍵番号）で合鍵は作れる？刻印の場所と注文できない場合",
  description: "キーナンバー（鍵番号）から純正の合鍵を注文できる条件と注文できない場合（美和ロック公式で確認）、刻印の場所、番号を隠すべき理由と対策を解説。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-12",
  dateModified: "2026-12-10",
};

export default function KeyNumberAikagiPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />


      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-surface-alt border-b border-black/5">
          <div className="max-w-4xl mx-auto px-4 py-3 text-xs text-text-muted">
            <a href="/" className="hover:text-primary">ホーム</a>
            <span className="mx-1.5">/</span>
            <span className="text-text-secondary">キーナンバーと合鍵作成</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            キーナンバー（鍵番号）で合鍵は作れる？刻印の場所と注文できない場合
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月10日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">キーナンバー（鍵番号）が分かれば、メーカー純正の合鍵を注文できる場合があります。ただし、鍵が手元にない、番号が消えている、セキュリティカードの番号が分からない場合は、メーカーの公式通販では注文できないことがあります。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base mb-3">
              美和ロック（MIWA）の場合、鍵番号は純正キーの裏面に記載された数字・アルファベット・記号で、2行で記載されている場合は2行続けて入力します。公式オンラインショップ「MIWA Direct」で注文できるのはMIWA刻印のある5種類（WR・U9・UR・PR・PS）で、注文時には鍵番号の入力に加えて鍵の正面と側面の撮影が必要です（セキュリティ認証IDシステム付きの鍵は撮影の代わりにID番号を入力します）。
            </p>
            <ul className="text-sm text-text-secondary leading-relaxed list-disc pl-5 mb-3 space-y-1">
              <li><strong>注文できない鍵：</strong>MIWA刻印がない鍵（複製キー）、鍵番号がない・消えている鍵、現在手元に鍵がない場合、セキュリティ認証ID番号が分からない場合、マスターキーなどの特殊な鍵</li>
              <li><strong>セキュリティカード付きの鍵：</strong>カードのセキュリティ認証ID番号と鍵番号の2つがそろわないと複製を注文できません</li>
              <li><strong>上記で注文できない鍵：</strong>JC・LBなど一部は専用の注文用紙、それ以外は美和ロックのサービス代行店（SD店）に相談します</li>
            </ul>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base mb-3">
              美和ロックは、セキュリティ認証IDシステムの付いていない鍵では、鍵番号を他人に見られると番号だけで不正に複製されるおそれがあるとし、過去に見られた可能性がある場合はシリンダー交換を勧めています。他のメーカーの鍵は、そのメーカーまたは販売店に注文の条件を確認してください。
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              出典：<a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="nofollow noopener" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／<a href="https://www.shop.miwa-lock.co.jp/ec/orderableKey" target="_blank" rel="nofollow noopener" className="underline">MIWA Direct「ご注文可能なキー」</a>／<a href="https://www.shop.miwa-lock.co.jp/ec/inputKeyNo" target="_blank" rel="nofollow noopener" className="underline">MIWA Direct「鍵情報のご入力」</a>（いずれも2026年10月31日確認）
            </p>
          </div>

          {/* 本文解説 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">キーナンバーの基礎知識4つ</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            キーナンバーは純正キーの注文に使う番号で、他人に見られると不正な複製につながるおそれもあります。仕組み・場所・使い方・守り方の順で、メーカーの案内を整理します。
          </p>
          <div className="space-y-3 mb-10">
            {basics.map((t, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="font-bold text-primary text-sm mb-1.5">
                  <span className="inline-block bg-surface-alt rounded px-2 py-0.5 text-xs font-bold text-text-primary mr-2">ポイント{i + 1}</span>
                  {t.title}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted leading-relaxed -mt-6 mb-10">
            出典：
            <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
            <a href="https://www.shop.miwa-lock.co.jp/ec/inputKeyNo" target="_blank" rel="noopener noreferrer" className="underline">MIWA Direct「鍵情報のご入力」</a>／
            <a href="https://www.shop.miwa-lock.co.jp/ec/orderableKey" target="_blank" rel="noopener noreferrer" className="underline">MIWA Direct「ご注文可能なキー」</a>／
            <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>（いずれも2026年12月10日確認）
          </p>

          {/* 自分でできること */}
          <h2 className="text-xl font-bold text-text-primary mb-4">自分でできるキーナンバー管理4ステップ</h2>
          <ol className="space-y-3 mb-10">
            {checkSteps.map((s, i) => (
              <li key={i} className="flex gap-3 bg-white rounded-xl border border-black/10 p-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">キーナンバーの扱いで避けるべき行動</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted leading-relaxed -mt-6 mb-10">
            出典：
            <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
            <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>（いずれも2026年12月10日確認）
          </p>

          {/* 業者判断 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者・メーカーに相談すべきケースと依頼時の注意</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            <strong>純正キーの取り寄せ、登録制シリンダーの追加キー注文、キーカードを紛失した場合の手続き、番号流出が疑われる場合のシリンダー交換</strong>は、メーカーの相談窓口か鍵の専門業者に相談してください。美和ロックは、サービス代行店（SD店）に依頼する際は電話で金額・納期などを必ず確認するよう案内し、合鍵の注文を受けていないSD店もあるとしています。ゴールは、なりすまし等による不正を防ぐため、スペアキーの注文で本人確認を行っています。純正キー取り寄せの具体的な流れは<a href="/junsei-key-saihakkou/" className="text-primary underline">メーカー純正キーの再発行</a>を、その場で複製する方法や依頼先の選び方は<a href="/aikagi/" className="text-primary underline">合鍵作成の基礎知識</a>をあわせて参考にしてください。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            費用は鍵の種類（刻みキーかディンプルキーか）や純正・複製の別で変わるため、注文前に金額と納期を確認してください。費用の目安は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>で、依頼先の検討は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>でご確認いただけます。
          </p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">合鍵の手配はメーカー名とキーナンバーの確認から始めてください</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              相談の際は、メーカー名（刻印）と鍵番号、セキュリティカードの有無を伝えてください。ゴールは、メーカー純正キーの製作には鍵番号が必ず必要な情報だとしています。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">キーナンバーのよくある質問</h2>
          <div className="space-y-3 mb-10">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          {/* 関連記事 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedLinks.map((r, i) => (
              <a key={i} href={r.href} className="bg-white rounded-xl border border-black/10 p-4 hover:border-primary/40 transition-colors">
                <p className="font-bold text-primary text-sm mb-1">{r.label}</p>
                <p className="text-xs text-text-muted leading-relaxed">{r.desc}</p>
              </a>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
