import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "サムターン回し・ピッキングの手口と対策｜すぐに始められる玄関の防犯強化 | 鍵トラブルナビ",
  description:
    "空き巣の代表的な侵入手口であるサムターン回しとピッキングの仕組みを防犯目的で解説します。サムターンカバー・防犯サムターン・補助錠によるワンドアツーロックなど、自分でできる対策から鍵交換の判断基準までご紹介します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/thumb-turn-taisaku/" },
};

const methods = [
  {
    title: "サムターン回しとは",
    desc: "サムターンとは、ドアの室内側に付いている施錠・解錠用のつまみのことです。警察庁「住まいる防犯110番」は、サムターン回しを、玄関ドアの外側からドリルで穴を開けるなどして室内側のつまみを強引に回して侵入する手口と説明し、壊したドアスコープや取り外したドアノブの穴、ドアと壁の隙間などに特殊工具を差し入れて回すこともあるとしています。神奈川県警察も、ドアのすき間、ドアスコープを取り外す、ドア等に穴を開けるなどして特殊な用具を差し込む手口として紹介しています。鍵穴ではなく室内側のつまみを操作する手口のため、鍵穴側とは別にサムターン側の対策が要ります。",
  },
  {
    title: "ピッキングとは",
    desc: "警察庁「住まいる防犯110番」は、ピッキングを、ピックと呼ばれる金属製の特殊工具を鍵穴に入れ、ドアの錠を短時間で開ける手口と説明し、ピッキング手口に対応した錠でなければ1分もかからず開錠されて屋内に侵入されてしまうとしています。防犯建物部品（CP部品）のシリンダーは、ピッキングに強い複雑な構造でドリル攻撃にも耐える強固なものになっていると紹介されています。お使いの錠が対応しているか分からない場合は、錠前のメーカー・型番を確かめて見直しを検討してください。",
  },
  {
    title: "その他の代表的な侵入手口",
    desc: "警察庁「住まいる防犯110番」は、ドアの隙間にバールなどを差し込み施錠部を強引にこじ開ける「ドア錠破り」や、特殊工具で錠シリンダーを迂回し錠ケース内部に働きかけてデッドボルトを作動させる「カム送り解錠（バイパス解錠）」も挙げています。同じページの侵入手口の順位では、共同住宅（3階建以下・4階建以上）の1位、一戸建住宅の2位が「無締り」（その他・不明を除く）で、いずれの形態の住宅でも無締りでの被害が多く発生しているとして、出入口や窓に確実に施錠する習慣を求めています。",
  },
];

const taisaku = [
  {
    title: "サムターンカバーを付ける",
    desc: "室内側のサムターンにかぶせるカバーです。大阪府警察（吹田警察署）は「サムターン防止カバー」を、サムターン回しを防止するためにサムターンにかぶせるカバーとして紹介し、大きささえ合えば容易に取り付けられるとしています。取り付けの際は、室内からの操作（特に緊急時の脱出）がしにくくならないか確認してください。",
  },
  {
    title: "防犯サムターンに交換する",
    desc: "警察庁「住まいる防犯110番」は、防犯建物部品の例として、施錠式やツーアクション式など耐サムターン回し性能の高いサムターンを紹介しています。錠前のメーカー・型番に適合する製品を選ぶ必要があるため、自分で交換する場合はドア側面の刻印（メーカー名・型番）を確認してから購入します。適合が分からない場合は、鍵業者に相談してください。",
  },
  {
    title: "補助錠を付けてワンドアツーロックにする",
    desc: "警察庁「住まいる防犯110番」は、ドア錠破りなどへの対策として補助錠の取り付け（ワンドア・ツーロック）を挙げています。警視庁は、1つのドアに錠が2つ以上ついていると侵入に時間を要するため泥棒は嫌がるとしています。賃貸で使える工事不要タイプもあります。補助錠の種類と選び方は「補助錠の選び方」の記事で詳しく解説しています。",
  },
  {
    title: "防犯性の高いシリンダーへ交換する",
    desc: "警視庁は、ピッキング、サムターン回し等の不正解錠に強い建物部品の設置を検討するよう呼びかけています。目安は防犯建物部品（CP部品）の表示です。CP部品は、平成14年11月に警察庁等関係省庁と民間団体が結成した「官民合同会議」で工具等を使用した試験を実施し、一定の防犯性能があると認定された建物部品（ドア・ガラス・サッシ・錠・シャッター・ウィンドウフィルム等）です（警視庁）。鍵交換のタイミングは関連記事もあわせてご参照ください。",
  },
  {
    title: "ドアスコープ・郵便受けまわりの対策",
    desc: "神奈川県警察は、玄関のドアスコープに室内側のスライド式カバーを取り付けたり、紙やカバーで覆ったりする工夫を挙げています。郵便受けについては、警察庁「住まいる防犯110番」がドアの鍵を郵便受け等玄関付近に置かないよう求めています。窓ガラスについては、警視庁がウィンドウフィルムを窓ガラス全面に貼付して防犯効果を高めるよう案内しています。",
  },
];

const ngActions = [
  {
    title: "見た目だけの対策で満足する",
    desc: "ダミーカメラや防犯ステッカーだけに頼り、錠前そのものが旧式のままというケースです。警視庁がドアの防犯対策として挙げているのは、補助錠の取り付け、ドア枠へのガードプレートの取り付け、不正解錠に強い防犯建物部品（CP部品）への交換です。錠まわりの対策を先にご確認ください。",
  },
  {
    title: "適合を確認せずに部品を購入・交換する",
    desc: "サムターンやシリンダーは錠前のメーカー・型番ごとに規格が異なります。適合しない部品を無理に取り付けると、施錠不良やドアの破損につながり、かえって防犯性が下がります。購入前に必ずドア側面の刻印を確認し、不明な場合は業者に相談してください。",
  },
  {
    title: "賃貸で無断でドアに穴を開ける・錠を交換する",
    desc: "賃貸住宅のドアや錠前は大家・管理会社の所有物です。無断でネジ穴を開けたり錠前を交換したりすると、原状回復費用を請求されるおそれがあります。工事不要タイプの補助錠やサムターンカバーを選ぶか、事前に管理会社の許可を得てから施工してください。",
  },
  {
    title: "緊急脱出できない状態にしてしまう",
    desc: "防犯を強化した結果、火災や地震のときに室内から素早く開けられなくなっては、安全を損ないます。取り外し式サムターンの部品を家族が知らない場所に保管する、操作が複雑な補助錠を高齢者の部屋に付けるなどは避け、家族全員が室内から確実に開けられることを確認してください。",
  },
];

const faqs = [
  {
    q: "サムターン回し対策で最も手軽な方法は何ですか？",
    a: "サムターンにかぶせるカバー（サムターン防止カバー）の取り付けです。大阪府警察（吹田警察署）は、大きささえ合えば容易に取り付けられると紹介しています。ほかに、施錠式やツーアクション式などの防犯サムターンへの交換や、補助錠を追加してワンドアツーロックにする方法があります。",
  },
  {
    q: "ピッキングに強い鍵はどのようなものですか？",
    a: "警察庁「住まいる防犯110番」は、防犯建物部品（CP部品）のシリンダーを、ピッキングに強い複雑な構造でドリル攻撃にも耐える強固なものと紹介しています。選ぶ際は、官民合同会議による「防犯性能の高い建物部品」（CPマーク）の表示が目安になります。",
  },
  {
    q: "賃貸住宅でもサムターン回し・ピッキング対策はできますか？",
    a: "対策は可能です。工事不要のサムターンカバーや、ドア枠に挟んで固定するタイプの補助錠であれば、ドアに穴を開けずに設置でき、退去時に原状回復できます。シリンダー交換を希望する場合は、必ず大家または管理会社の許可を得てから行ってください。",
  },
  {
    q: "防犯目的の鍵交換や補助錠の取り付けは業者に依頼すべきですか？",
    a: "サムターンカバーや工事不要の補助錠は自分で設置できます。一方、シリンダー交換・防犯サムターン交換・ネジ固定式の補助錠の取り付けは、適合部品の選定や施工精度が防犯性能に直結するため、不安がある場合は鍵業者への依頼をおすすめします。費用の目安は料金相場ページをご参照ください。",
  },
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
    { "@type": "ListItem", position: 2, name: "サムターン回し・ピッキングの手口と対策" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "サムターン回し・ピッキングの手口と対策",
  description: "空き巣の代表的な侵入手口の仕組みと、サムターンカバー・防犯サムターン・補助錠による対策を防犯目的で解説します。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-09",
  dateModified: "2026-12-07",
};

export default function ThumbTurnTaisakuPage() {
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
            <span className="text-text-secondary">サムターン回し・ピッキングの手口と対策</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            サムターン回し・ピッキングの手口と対策｜すぐに始められる玄関の防犯強化
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月7日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">サムターン回し・ピッキング対策の要点</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              サムターン回しは室内側のつまみを工具で回す手口、ピッキングは鍵穴内部を工具で操作する手口です。対策の柱は<strong>①サムターンカバーまたは防犯サムターンで室内側を守る、②補助錠を追加してワンドアツーロックにする、③旧式シリンダーは防犯性の高いものに交換する</strong>の3点です。手軽なものから順に取り入れることで、賃貸住宅でもすぐに防犯性を高められます。
            </p>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed mb-8">
            本記事は、住まいの防犯対策を目的として、空き巣の代表的な侵入手口の「仕組み」と「防ぎ方」を一般知識として解説するものです。手口の詳細な実行方法には触れません。自宅の鍵が古い方や、ドアスコープ付きの玄関ドアの住宅にお住まいの方は、ぜひ最後までご確認ください。
          </p>

          {/* 手口の解説 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">侵入手口の基礎知識</h2>
          <div className="space-y-4 mb-10">
            {methods.map((m, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-5">
                <h3 className="font-bold text-text-primary mb-1.5">{m.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>

          {/* 自分でできる対策 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">自分でできる5つの防犯対策</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            警察庁「住まいる防犯110番」は、侵入に手間取り5分かかると侵入者の約7割はあきらめ、10分以上かかるとほとんどはあきらめるといわれるとして、「侵入に時間をかけさせる」ことを大きなポイントに挙げています。以下の対策は、手軽なものから順に掲載しています。すべてを一度に行う必要はなく、できるところから積み重ねることが大切です。
          </p>
          <div className="space-y-4 mb-10">
            {taisaku.map((t, i) => (
              <div key={i} className="bg-surface-alt rounded-xl p-5">
                <h3 className="font-bold text-text-primary mb-1.5">{i + 1}. {t.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          {/* ワンドアツーロック */}
          <h2 className="text-xl font-bold text-text-primary mb-4">ワンドアツーロックが基本とされる理由</h2>
          <div className="bg-white rounded-xl border border-black/10 p-5 mb-10">
            <p className="text-sm text-text-secondary leading-relaxed mb-3">
              警視庁は、1つのドアに錠が2つ以上ついていると侵入に時間を要するため、泥棒は嫌がるとしています。警察庁「住まいる防犯110番」も、ドア錠破り・戸外しへの対策として<strong>補助錠の取り付け（ワンドア・ツーロック）</strong>とドア枠へのガードプレートの取り付けを挙げ、侵入に5分かかると侵入者の約7割はあきらめるといわれるとしています。
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              補助錠には、ドアに穴を開けて固定する本格的なタイプから、賃貸でも使える工事不要タイプまで幅があります。種類ごとの特徴と選び方は<a href="/hojo-jou/" className="text-primary underline">補助錠の選び方（ワンドア・ツーロック）</a>で詳しく解説しています。また、メインの錠自体が古い場合は、補助錠の追加より先にシリンダー交換を検討すべきケースもあります。判断の目安は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換のタイミング</a>を参考にしてください。
            </p>
          </div>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">避けるべき行動</h2>
          <div className="space-y-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-600 mb-1.5">{i + 1}. {n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          {/* 業者に頼む判断 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に依頼すべきケースと選び方</h2>
          <div className="bg-surface-alt rounded-xl p-5 mb-10">
            <p className="text-sm text-text-secondary leading-relaxed mb-3">
              サムターンカバーや工事不要の補助錠は自分で設置できますが、次のようなケースは鍵業者への依頼をおすすめします。<strong>①シリンダーを防犯性の高いものへ交換する場合、②防犯サムターンへの交換で適合部品が分からない場合、③ネジ・ビス固定式の補助錠をドアに正確に取り付ける場合、④ドア全体の防犯診断を希望する場合</strong>です。
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-3">
              業者を選ぶ際は、電話やメールの段階でドアのメーカー・錠前の型番（ドア側面の刻印）を伝え、部品代・作業費・出張料を含めた<strong>総額の見積もり</strong>を確認してください。防犯目的の作業は緊急性が低いため、複数社から相見積もりを取って比較する余裕があります。
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              鍵交換・補助錠取り付けの費用の目安は<a href="/ryokin/" className="text-primary underline">料金相場ページ</a>、業者の比較ポイントは<a href="/agents/" className="text-primary underline">業者比較ページ</a>にまとめています。
            </p>
          </div>

          {/* 内部リンクCTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">防犯目的の鍵交換・補助錠設置に対応できる業者を比較する</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              防犯工事は急ぎの解錠と異なり、時間をかけて比較できます。見積もり無料で、防犯建物部品の取り扱いがある業者を中心にお選びください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を詳しく見る</a>
              <a href="/cp-nintei-jou/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">CP認定錠とは</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">サムターン回し・ピッキング対策に関するよくある質問</h2>
          <div className="space-y-3 mb-10">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          <p className="text-xs text-text-muted leading-relaxed mb-10">
            出典：
            <a href="https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html" target="_blank" rel="noopener noreferrer" className="underline">警察庁「住まいる防犯110番」手口で見る侵入犯罪の脅威</a>／
            <a href="https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_3_main.html" target="_blank" rel="noopener noreferrer" className="underline">警察庁「住まいる防犯110番」５分が分かれ目</a>／
            <a href="https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_1_main.html" target="_blank" rel="noopener noreferrer" className="underline">警察庁「住まいる防犯110番」防犯建物部品の紹介</a>／
            <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className="underline">警視庁「侵入窃盗の防犯対策」</a>／
            <a href="https://www.police.pref.kanagawa.jp/kurashi/anzen_machi/mesd0095.html" target="_blank" rel="noopener noreferrer" className="underline">神奈川県警察「防犯のポイント」</a>／
            <a href="https://www.police.pref.osaka.lg.jp/ochikakunokeisatsusho/keisatsushobetsujoho/32/2/5/15421.html" target="_blank" rel="noopener noreferrer" className="underline">大阪府警察「侵入盗に関する防犯グッズ」（吹田警察署）</a>（いずれも2026年12月7日確認）
          </p>

          {/* 関連記事 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">関連記事</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/hojo-jou/", label: "補助錠の選び方（ワンドア・ツーロック）" },
              { href: "/door-scope-bouhan/", label: "ドアスコープの防犯対策" },
              { href: "/cp-nintei-jou/", label: "CP認定錠とは（防犯性能の判断基準）" },
              { href: "/thumb-turn/", label: "サムターンとは（種類と防犯性能の表示）" },
              { href: "/kagi-koukan-timing/", label: "鍵交換のタイミングと判断基準" },
              { href: "/ryokin/", label: "鍵トラブルの料金相場" },
            ].map((l, i) => (
              <a key={i} href={l.href} className="bg-white rounded-xl border border-black/10 p-4 text-sm font-medium text-text-primary hover:border-primary/40 hover:text-primary transition-colors">
                {l.label} →
              </a>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
