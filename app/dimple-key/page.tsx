import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ディンプルキーとは？防犯性の仕組みと交換の考え方をわかりやすく解説 | 鍵トラブルナビ",
  description:
    "ディンプルキーとは、鍵の表面に複数の丸いくぼみ（ディンプル）を持つピッキングに強い鍵のことです。構造の仕組み、従来の刻みキーとの防犯性の違い、合鍵が作りにくい理由（セキュリティカード式）、交換するときの選び方の基準を一般知識としてわかりやすく解説します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/dimple-key/" },
};

const features = [
  {
    title: "ピンの配列が複雑",
    desc: "ウエストは、従来のピンシリンダーを鍵穴の上部にピンが配置されたシンプルな構造、ディンプルシリンダーを内部のピンが水平方向に配置された構造と説明しています。同社には3方向・5方向のピンを持つ製品もあります。美和ロックのJNシリンダーは4方向から多数のピンタンブラーを備え、理論鍵違い数は約172億通りです。ピンの方向や鍵違い数は製品によって異なります。",
  },
  {
    title: "不正解錠に強い構造",
    desc: "ピッキングは、警視庁の説明では、鍵穴に特殊な工具を差し込み、錠シリンダー部分を操作して解錠する手口です。ウエストは、ディンプルシリンダーについて、構造がピンシリンダーより複雑で不正解錠に強いとしています。製品ごとの強さは、試験で解錠するまでにかかった時間のうち最も短い時間を示す「耐ピッキング性能表示」で確かめられます。",
  },
  {
    title: "裏表を気にせず挿し込める製品がある",
    desc: "美和ロックのJNシリンダーはリバーシブルのキーで、挿し込むときに鍵を持ち替える必要がありません。リバーシブルかどうかは製品によって異なるため、購入前にメーカーの製品ページで確認してください。",
  },
  {
    title: "合鍵が簡単には作れない",
    desc: "ウエストは、ディンプルキーは特殊な設備がないと複製できないため、ギザギザの山鍵よりも複製しにくいとしています。また、美和ロックのセキュリティ認証IDシステム付きのキーは、セキュリティカードの認証ID番号と鍵に刻印された鍵番号の2つが揃わないと、複製を注文できません。",
  },
];

const selfChecks = [
  {
    title: "今使っている鍵の種類を確認する",
    desc: "まず自宅の鍵がどのタイプかを確認してください。鍵の側面がギザギザなら刻みキー、表面に丸いくぼみが並んでいればディンプルキーです。鍵本体やシリンダーの刻印にはメーカー名や型番が入っていることが多く、これが分かると交換の相談や見積もりが正確になります。刻印の意味が分からない場合は、スマホで鍵の写真を撮っておくと業者への説明が円滑になります（写真をSNSに投稿すると複製されるおそれがあるため、投稿は避けてください）。",
  },
  {
    title: "シリンダーの使用年数を調べる",
    desc: "日本ロック工業会は、錠の耐用年数を一般錠10年・電気錠7年と定めています。建物の引き渡し後または購入後から数える、取り替えまでの目安の期間です。入居時から付いていた鍵で年数が分からない場合は、管理会社やメーカーに型番を伝えて確認してください。交換時期の考え方は関連記事で詳しく解説しています。",
  },
  {
    title: "ドアの錠前の規格を確認する",
    desc: "シリンダー交換は、今付いている錠前（錠ケース）の規格に合うシリンダーを選ぶ必要があります。ドア側面の金属プレート（フロントプレート）に刻印された型番をメモしておくと、適合するディンプルシリンダーを探しやすくなります。交換できるかどうかは製品によって分かれるため、メーカーや業者に型番を伝えて確認してください。",
  },
  {
    title: "賃貸の場合は管理会社の承諾を取る",
    desc: "賃貸物件の鍵は貸主の所有物のため、防犯目的でも無断で交換してはいけません。ディンプルキーに替えたい場合は、必ず管理会社・大家の事前承諾を得てください。費用の負担者や、退去時に元のシリンダーへ戻すかどうかも、事前に確認しておくことをおすすめします。詳しくは賃貸の鍵交換費用の記事で解説しています。",
  },
];

const ngActions = [
  {
    title: "「ディンプル＝絶対安全」と過信する",
    desc: "侵入の手口はピッキングだけではありません。警視庁は、ドアの対策として補助錠・ガードプレート・CP部品への交換を、窓の対策として補助錠・防犯フィルム・CP部品への交換を挙げています。鍵の交換とあわせて確認してください。",
  },
  {
    title: "価格の安さだけでシリンダーを選ぶ",
    desc: "同じ「ディンプルキー」でも、耐ピッキング性能や合鍵の注文方法は製品によって異なります。建物の出入口用に製造されたシリンダー錠には防犯性能の表示が義務づけられているため、価格とあわせて性能表示を確認してください。",
  },
  {
    title: "鍵穴に油（潤滑油）を注す",
    desc: "美和ロックは、油や市販の合成潤滑油（CRC、シリコンスプレーなど）を鍵穴にさすと、油に埃がついて内部で粘着し、故障の原因になるとしています。手入れは、鍵穴のゴミを掃除機で吸い出し、鍵を歯ブラシ等で掃除したうえで、錠前メーカー指定の潤滑剤を使う手順です。ディンプルキーはくぼみに汚れがたまりやすいため、定期的なブラッシングが案内されています。",
  },
  {
    title: "セキュリティカードや鍵番号を放置・公開する",
    desc: "美和ロックは、セキュリティ認証IDシステム付きではないキーの場合、他人に鍵番号を見られると、鍵番号だけで不正に複製されるおそれがあるとしています。セキュリティカード付きの鍵では、カードが合鍵の注文に必要です。カードは鍵とは別の場所に保管し、鍵番号が写った写真を公開しないでください。",
  },
];

const faqs = [
  {
    q: "ディンプルキーと普通の鍵（刻みキー）の違いは何ですか？",
    a: "刻みキー（山鍵）は、鍵穴の上部に並んだピンの形状に合わせてギザギザの鍵山がついた鍵です。ディンプルキーは、水平方向に配置されたピンの形状に合わせて、鍵の側面に丸いくぼみ（ディンプル）がついた鍵です。ウエストは、ディンプルシリンダーについて、構造がピンシリンダーより複雑で不正解錠に強いとしています。",
  },
  {
    q: "ディンプルキーの合鍵はどこで作れますか？",
    a: "メーカーの純正キーは、メーカーの窓口や代理店から注文します。注文先は鍵の種類によって異なり、美和ロックのセキュリティカード付きの鍵では、カードの認証ID番号と鍵番号の両方が必要です。純正キーの作製には日数がかかり、即日の対応はできないと案内されています。店舗で作る複製キーは即日対応も可能ですが、若干の誤差が生じ、メーカー保証の対象外です。詳しくは合鍵の作り方の記事で解説しています。",
  },
  {
    q: "ディンプルキーへの交換費用はどのくらいですか？",
    a: "交換費用は、選ぶシリンダーのメーカー・型番・性能グレード、依頼する業者、時間帯（深夜・早朝の割増）によって大きく変わるため、一概には言えません。作業前に「部品代＋作業費＋出張料の総額」の見積もりを必ずご確認ください。料金の目安は料金相場のページで解説しています。",
  },
  {
    q: "ディンプルキーにすれば空き巣対策は万全ですか？",
    a: "万全ではありません。警視庁は、ドアには補助錠・ガードプレート・CP部品、窓には補助錠・防犯フィルム・CP部品を対策として挙げています。1つのドアに錠が2つ以上ついていると侵入に時間を要するともしており、鍵の交換だけでなく、補助錠や窓の対策と組み合わせて考えてください。",
  },
];

const relatedLinks = [
  { href: "/kagi-koukan-timing/", label: "鍵交換のタイミングと目安", desc: "交換を検討すべきサインと考え方" },
  { href: "/aikagi/", label: "合鍵の作り方と値段の考え方", desc: "作れる場所・作れない鍵を解説" },
  { href: "/chintai-kagi-koukan-hiyou/", label: "賃貸の鍵交換費用は誰が負担？", desc: "賃貸物件で交換する場合の手順と費用負担" },
  { href: "/ryokin/", label: "鍵開け・鍵交換の料金相場", desc: "依頼前に確認すべき料金の目安" },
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
    { "@type": "ListItem", position: 2, name: "ディンプルキーとは？防犯性と交換の考え方" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ディンプルキーとは？防犯性の仕組みと交換の考え方",
  description: "ディンプルキーの構造・ピッキング耐性・合鍵が作りにくい理由と、交換時の選び方を一般知識として解説します。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-09",
  dateModified: "2026-12-03",
};

const SRC_FEATURES = (
  <>
    出典：
    <a href="https://www.west-lock.co.jp/faq" target="_blank" rel="noopener noreferrer" className="underline">ウエスト「よくあるご質問」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/products/miwa_cylinder.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「シリンダーの種類」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/products/performance.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「指定建物錠の性能表示」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
    <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className="underline">警視庁「侵入窃盗の防犯対策」</a>（いずれも2026年12月3日確認）
  </>
);
const SRC_KEYS = (
  <>
    出典：
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
    <a href="https://www.west-lock.co.jp/faq" target="_blank" rel="noopener noreferrer" className="underline">ウエスト「よくあるご質問」</a>（いずれも2026年12月3日確認）
  </>
);
const SRC_CHECK = (
  <>
    出典：
    <a href="https://www.miwa-lock.co.jp/tec/support/maintenance.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「錠の耐用年数と保守点検制度について」</a>／
    <a href="https://www.west-lock.co.jp/faq" target="_blank" rel="noopener noreferrer" className="underline">ウエスト「よくあるご質問」</a>（いずれも2026年12月3日確認）
  </>
);
const SRC_NG = (
  <>
    出典：
    <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className="underline">警視庁「侵入窃盗の防犯対策」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/products/performance.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「指定建物錠の性能表示」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>（いずれも2026年12月3日確認）
  </>
);
const SRC_BUY = (
  <>
    出典：
    <a href="https://jlma.org/knowledge/cp/" target="_blank" rel="noopener noreferrer" className="underline">日本ロック工業会「防犯建物部品CP錠とは」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/products/performance.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「指定建物錠の性能表示」</a>（いずれも2026年12月3日確認）
  </>
);
const SRC_FAQ = (
  <>
    出典：
    <a href="https://www.west-lock.co.jp/faq" target="_blank" rel="noopener noreferrer" className="underline">ウエスト「よくあるご質問」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
    <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className="underline">警視庁「侵入窃盗の防犯対策」</a>（いずれも2026年12月3日確認）
  </>
);

export default function DimpleKeyPage() {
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
            <span className="text-text-secondary">ディンプルキーとは？防犯性と交換の考え方</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            ディンプルキーとは？防犯性の仕組みと交換の考え方をわかりやすく解説
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月3日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">ディンプルキーの要点</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              ディンプルキーとは、鍵の表面に<strong>丸いくぼみ（ディンプル）が複数並んだタイプの鍵</strong>のことです。ウエストは、ピンシリンダーより構造が複雑で<strong>不正解錠に強く</strong>、特殊な設備がないと複製できないと説明しています。合鍵の注文に<strong>セキュリティカードが必要な製品</strong>もあります。日本ロック工業会は、錠の耐用年数を一般錠10年と定めています。
            </p>
          </div>

          {/* 構造と特徴 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">ディンプルキーの構造と4つの特徴</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            ディンプルキーは、ピンシリンダー錠の一種です。鍵の縁がギザギザに刻まれた従来の「刻みキー」と違い、鍵の表面に彫られたくぼみの深さ・位置で内部のピンを正しい高さに揃える構造になっています。
          </p>
          <div className="space-y-3 mb-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="font-bold text-primary text-sm mb-1.5">
                  <span className="inline-block bg-surface-alt rounded px-2 py-0.5 text-xs font-bold text-text-primary mr-2">特徴{i + 1}</span>
                  {f.title}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_FEATURES}</p>

          {/* 合鍵の考え方 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">合鍵の仕組み（セキュリティカード式）について</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            セキュリティカード式の鍵は、鍵番号だけでは合鍵を注文できません。美和ロックの<strong>セキュリティ認証IDシステム</strong>は、セキュリティカードに記載された認証ID番号と鍵に刻印された鍵番号の2つを照合し、確認が取れた場合だけ複製の注文を受け付ける仕組みです。注文方法はシリンダーの種類によって異なります。カードの有無が分からない場合は、メーカーに問い合わせて確認してください。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            ウエストは、街の鍵屋で作る合鍵は純正の鍵より寸法精度が悪くなり、使い続けるとシリンダーの寿命を縮めるとして、純正の合鍵を推奨しています。合鍵の作り方や純正取り寄せとの違いは<a href="/aikagi/" className="text-primary underline">合鍵の作り方と値段の考え方</a>で詳しく解説しています。
          </p>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_KEYS}</p>

          {/* 自分でできること */}
          <h2 className="text-xl font-bold text-text-primary mb-4">交換を検討する前の確認事項</h2>
          <ol className="space-y-3 mb-10">
            {selfChecks.map((s, i) => (
              <li key={i} className="flex gap-3 bg-white rounded-xl border border-black/10 p-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_CHECK}</p>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">避けるべき行動とよくある誤解</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_NG}</p>

          {/* 交換の考え方・業者 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">ディンプルキーへ交換するときの選び方と業者依頼のポイント</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            交換を決めたら、シリンダー選びは「錠前の規格に適合すること」「耐ピッキング性能などの性能表示」「合鍵の注文にセキュリティカードが必要かどうか」を確認してください。<strong>CPマーク</strong>は、侵入攻撃に5分間以上防御できるかを試験し、クリアした防犯建物部品に使われるマークです。交換タイミングの考え方は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換のタイミングと目安</a>で詳しく解説しています。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            交換費用は、<strong>選ぶシリンダーのグレード・鍵の種類・依頼する時間帯によって大きく変わります</strong>。ご自身での採寸や取り付けに不安がある場合は、専門業者への依頼をご検討ください。依頼時は作業前に総額の見積もりをご確認ください。費用の目安は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>で、業者の比較は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>で確認してください。
          </p>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_BUY}</p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">防犯性の高い鍵への交換は、実績のある業者へご相談ください</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              錠前の型番とメーカー名を伝えると、適合するシリンダーの相談ができます。作業前に総額の見積もりを確認してから依頼してください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">ディンプルキーのよくある質問</h2>
          <div className="space-y-3 mb-10">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_FAQ}</p>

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
