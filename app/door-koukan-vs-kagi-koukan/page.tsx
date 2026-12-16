import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "玄関ドアごと交換と鍵だけ交換、どちらを選ぶ？判断基準を解説 | 鍵トラブルナビ",
  description:
    "玄関の不調で「ドアごと交換」と「鍵（シリンダー・錠前）だけ交換」のどちらにするかを、ゴール・美和ロックの案内（扉を開けた状態での切り分け）、LIXILのカバー工法、国交省の標準管理規約・標準契約書をもとに整理します（2026年12月12日確認）。",
  alternates: { canonical: "https://kagi-trouble-navi.com/door-koukan-vs-kagi-koukan/" },
};

const SRC = {
  miwaCylinder: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/1.html",
  miwaCase: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/3.html",
  miwaLatch: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/5.html",
  miwaDead: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/7.html",
  miwaFaq1463: "https://www.miwa-lock.jp/faq/show/1463?site_domain=default",
  goalFaq: "https://www.goal-lock.com/ec/shopping3/faq.html",
  lixilXe: "https://newsroom.lixil.com/hubfs/newsroom/PDF/JapanComms/20231127_RechentDoorXE.pdf",
  npaTeguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  mlitKiyaku: "https://www.mlit.go.jp/jutakukentiku/house/content/002048165.pdf",
  mlitKeiyaku: "https://www.mlit.go.jp/common/001479827.pdf",
};

const CHECKED = "2026年12月12日";

const sources = [
  { label: "美和ロック「錠と防犯の用語集」シリンダー", url: SRC.miwaCylinder },
  { label: "美和ロック「錠と防犯の用語集」ケース（錠箱）", url: SRC.miwaCase },
  { label: "美和ロック「錠と防犯の用語集」ラッチボルト（仮締）", url: SRC.miwaLatch },
  { label: "美和ロック「錠と防犯の用語集」デッドボルト（本締）", url: SRC.miwaDead },
  { label: "美和ロック よくある質問「鍵を回すときに固いのですが、どうすればいいですか？」", url: SRC.miwaFaq1463 },
  { label: "ゴール よくあるご質問（鍵をまわすとき、固くて扱いにくい）", url: SRC.goalFaq },
  { label: "LIXIL ニュースリリース「リシェント玄関ドア3 XEモデル」発売（2023年11月27日）", url: SRC.lixilXe },
  { label: "警察庁「住まいる防犯110番」侵入窃盗の手口と対策", url: SRC.npaTeguchi },
  { label: "国土交通省「マンション標準管理規約（単棟型）」令和7年改正", url: SRC.mlitKiyaku },
  { label: "国土交通省「賃貸住宅標準契約書」平成30年3月版・連帯保証人型", url: SRC.mlitKeiyaku },
];

const basics = [
  {
    title: "鍵（シリンダー）だけの交換で解決できる範囲",
    desc:
      "美和ロックの用語集では、シリンダーは鍵を差し込んで錠前を操作する「鍵穴」の部分で、そのシリンダー用以外の鍵では回転しないとされています。" +
      "美和ロックは、シリンダーを攻撃する侵入手口が多いため、防犯性の高いCP認定錠のシリンダーへの交換を勧めています。" +
      "国土交通省の賃貸住宅標準契約書の別表も、鍵を紛失した場合の費用にシリンダーの交換を含めています。",
  },
  {
    title: "錠前（ケース側）の不調が疑われるケース",
    desc:
      "美和ロックの用語集では、錠前の機構はケース（錠箱）に納められ、ドアが風などで開かないよう枠にとめるラッチボルト（仮締）と、" +
      "シリンダーやサムターンの回転に連動してケースから突き出すデッドボルト（本締）があるとされています。" +
      "ゴールは、扉を開けた状態でも鍵の回しにくさが変わらない場合は、錠前のどこかの部品の故障や劣化が考えられるとしています。" +
      "相談先として、ゴールはゴールメンテナンスステーション（GMS）、美和ロックはサービス代行店を案内しています。",
  },
  {
    title: "ドア側に原因がある場合とドアごとの交換",
    desc:
      "ゴールは、扉を開けた状態で症状が改善される場合は扉の建付け調整が必要だとして、施工業者への相談を案内しています。" +
      "美和ロックも、扉を開けた状態で鍵がスムーズに回るなら、扉の建付けに問題がある可能性があるとしています。" +
      "ドアごと交換する製品の例として、LIXILはリフォーム用玄関ドア「リシェント玄関ドア3」シリーズで、外壁工事を必要としないカバー工法による1dayリフォームを案内しています（2023年11月27日発表）。" +
      "同シリーズのXEモデルは、高断熱仕様と同様の扉厚60mmの構造をベースに断熱性を確保したとしています。",
  },
  {
    title: "相談先の違い",
    desc:
      "錠前の不調の相談先として、ゴールはゴールメンテナンスステーション（GMS）、美和ロックはサービス代行店を案内しています。" +
      "扉の建付けの調整は、ゴールは施工業者への相談を案内しています。" +
      "ドアごとの交換は、対応する製品と工事の内容を施工店に確認してください。どの場合も、作業前に総額の見積もりを確認します。",
  },
];

const checkSteps = [
  {
    title: "扉を開けた状態で鍵を回して切り分ける",
    desc:
      "ゴールは、鍵をまわすとき固い場合は、扉を開けた状態で鍵をまわすよう案内しています。" +
      "開けた状態で症状が改善される場合は扉の建付け調整が必要（施工業者に相談）、開けた状態でも変わらない場合は錠前の部品の故障や劣化が考えられるとしています。",
  },
  {
    title: "鍵穴のごみや埃を取り除いてみる",
    desc:
      "美和ロックは、鍵を回すときに固い原因として、シリンダーにごみや埃が入っている、中の部品が変形している、鍵が摩耗・傷ついている、の3つを挙げ、多くの場合はごみや埃が原因でお手入れで改善するとしています。" +
      "掃除機で吸い出す方法を勧め、改善しない場合はサービス代行店にメンテナンスを依頼するよう案内しています。",
  },
  {
    title: "防犯が目的なら補助錠も選択肢にする",
    desc:
      "警察庁「住まいる防犯110番」は、ドア錠破り・戸外しへの対策として、補助錠を取り付ける（ワンドア・ツーロック）こと、ドア枠にガードプレートを取り付けることを挙げています。" +
      "あわせて、防犯性能の高い建物部品（CP部品）の活用を呼びかけています。",
  },
  {
    title: "賃貸か分譲マンションかで、先に確認する相手を決める",
    desc:
      "国土交通省の賃貸住宅標準契約書第8条第2項は、借主は貸主の書面による承諾を得ることなく、物件の増築、改築、移転、改造若しくは模様替をしてはならないと定めています。" +
      "分譲マンションでは、マンション標準管理規約（単棟型）第7条第2項が「玄関扉は、錠及び内部塗装部分を専有部分とする」としています。" +
      "実際の扱いは各契約・各マンションの管理規約によるため、管理会社・大家・管理組合に先に確認してください。",
  },
];

const ngActions = [
  {
    title: "扉を開けた状態での確認をせずに錠前の交換を決める",
    desc:
      "ゴール・美和ロックとも、扉を開けた状態で鍵がスムーズに回る場合は、扉の建付けに原因がある可能性を挙げています。" +
      "交換を決める前に、扉を開けた状態での確認を先に行ってください。",
  },
  {
    title: "鍵穴のお手入れを試さずに交換を決める",
    desc:
      "美和ロックは、鍵が回りにくい原因の多くはシリンダー内のごみや埃で、お手入れで改善するとしています。" +
      "お手入れで改善しない場合に、サービス代行店や鍵業者に相談してください。",
  },
  {
    title: "賃貸・分譲で無断のドア工事・鍵交換をする",
    desc:
      "賃貸住宅標準契約書第8条第2項は、貸主の書面による承諾のない改造・模様替を禁じています。" +
      "マンション標準管理規約では、玄関扉のうち専有部分は錠と内部塗装部分で、第22条は、玄関扉などの開口部の防犯・断熱等の改良工事は管理組合が計画修繕として実施するとしています。" +
      "管理組合が速やかに実施できない場合は、区分所有者が理事長に申請して承認を受けたうえで実施できるとされています。",
  },
  {
    title: "交換を機に防犯グレードを下げる",
    desc:
      "警察庁は、ガラス破りやドア錠破りの被害も多く発生しているとして、防犯性能の高い建物部品（CP部品）の活用を呼びかけています。" +
      "交換するときは、交換後の錠やドアがCP部品かどうかを確かめてください。",
  },
];

const faqs = [
  {
    q: "鍵の調子が悪いとき、まず鍵交換とドア交換のどちらを検討すべきですか？",
    a:
      "ゴールは、まず扉を開けた状態で鍵をまわすよう案内しています。開けた状態で症状が改善される場合は扉の建付け調整が必要で施工業者へ、" +
      "開けた状態でも変わらない場合は錠前の部品の故障や劣化が考えられ、ゴールメンテナンスステーション（GMS）へ相談するよう案内しています。" +
      "美和ロックも、扉を開けた状態でスムーズに回る場合は扉の建付けに問題がある可能性があるとしています（" + CHECKED + "確認）。",
  },
  {
    q: "ドアごと交換するとどんなメリットがありますか？",
    a:
      "LIXILは、リフォーム用玄関ドア「リシェント玄関ドア3」シリーズを、外壁工事を必要としないカバー工法による1dayリフォームの製品として案内しています。" +
      "同シリーズのXEモデルは、高断熱仕様と同様の扉厚60mmの構造をベースに断熱性を確保したとしています（2023年11月27日発表・" + CHECKED + "確認）。" +
      "対応する製品と工事の内容は、ドアの状態によって施工店に確認してください。",
  },
  {
    q: "分譲マンションの玄関ドアは自分で交換できますか？",
    a:
      "国土交通省のマンション標準管理規約（単棟型）第7条第2項は「玄関扉は、錠及び内部塗装部分を専有部分とする」と定めています。" +
      "第22条は、玄関扉などの開口部の改良工事で防犯・防音・断熱等の性能の向上に資するものは管理組合が計画修繕として実施し、" +
      "管理組合が速やかに実施できない場合は、区分所有者が理事長に申請して書面（または電磁的方法）による承認を受けて実施できるとしています。" +
      "実際の扱いは各マンションの管理規約で確認してください。",
  },
  {
    q: "鍵交換とドア交換では相談する業者が違いますか？",
    a:
      "錠前の不調の相談先として、ゴールはゴールメンテナンスステーション（GMS）、美和ロックはサービス代行店を案内しています。" +
      "扉の建付けの調整は、ゴールは施工業者への相談を案内しています。どちらの場合も、作業前に部品代・工事費を含む総額の見積もりを確認してください。",
  },
];

const relatedLinks = [
  { href: "/kagi-koukan-timing/", label: "鍵交換のタイミングと目安", desc: "交換を検討すべきサインと考え方" },
  { href: "/joumae-type-zukan/", label: "錠前タイプ図鑑", desc: "錠前の系統と型番確認の基礎知識" },
  { href: "/kagi-jumyou/", label: "鍵の寿命と経年劣化", desc: "寿命のサインと長持ちさせる方法" },
  { href: "/reform-kagi-azukeru/", label: "リフォーム業者に鍵を預けるとき", desc: "渡す前の確認と預かり記録" },
  { href: "/doorknob-koukan/", label: "ドアノブ・ラッチの故障と交換", desc: "ノブ・ラッチ側の不調はこちら" },
  { href: "/genkan-kagi-koukan-dokoni/", label: "玄関の鍵交換はどこに頼む？", desc: "住まい別の連絡先と依頼先の違い" },
  { href: "/ikkodate-kagi-koukan/", label: "一戸建ての鍵交換で確認すること", desc: "複数の出入口と同じ鍵での統一" },
  { href: "/bunjo-mansion-kagi-koukan/", label: "分譲マンションの玄関の鍵交換", desc: "管理規約での扱いとオートロック連動の鍵" },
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
    { "@type": "ListItem", position: 2, name: "ドア交換と鍵交換の判断基準" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "玄関ドアごと交換と鍵だけ交換、どちらを選ぶ？判断基準を解説",
  description: "扉を開けた状態での切り分け、錠前の相談先、カバー工法のドア交換、賃貸・分譲での確認先を、メーカーと国交省の資料で整理。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-12",
  dateModified: "2026-12-12",
};

export default function DoorKoukanVsKagiKoukanPage() {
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
            <span className="text-text-secondary">ドア交換と鍵交換の判断基準</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            玄関ドアごと交換と鍵だけ交換、どちらを選ぶ？判断基準を解説
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月12日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">ドア交換と鍵交換のどちらを選ぶかは、原因によって判断します。原因が鍵穴・錠前にある場合は鍵交換、ドア本体の劣化・断熱・防犯性能まで及ぶ場合はドア交換を検討します。切り分けは、ドアを開けた状態で鍵を回す確認が基本です。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              玄関の不調は、工事の規模が小さい順に<strong>シリンダー交換 → 錠前一式交換 → ドアごと交換</strong>の3段階で検討するのが合理的です。ドアを開けた状態で鍵がスムーズに回る場合は原因が建て付け側にあり、鍵を替えても直りません。反対に、開けた状態でも重い場合は鍵穴・錠前側の問題です。ドアの反りや腐食、断熱性の不足、旧式ドアの防犯性まで改善したい場合に初めて、リフォーム工事である<strong>ドアごと交換</strong>が候補になります。賃貸・分譲では管理会社・管理組合への事前確認が必須です。
            </p>
          </div>

          {/* 本文解説 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">「鍵だけ交換」と「ドアごと交換」の違い</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            同じ「玄関の交換」でも、対象が鍵穴（シリンダー）か、錠前のケース側か、ドア本体かで、相談先が変わります。錠前メーカー・LIXIL の案内をもとに4つに分けて整理します。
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

          {/* 自分でできること */}
          <h2 className="text-xl font-bold text-text-primary mb-4">依頼前に自分でできる確認4ステップ</h2>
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
          <h2 className="text-xl font-bold text-text-primary mb-4">選択を誤りやすい避けるべき行動</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          {/* 業者判断 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に相談すべきケースと依頼時の注意</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            錠前の不調は、ゴールは<strong>ゴールメンテナンスステーション（GMS）</strong>、美和ロックは<strong>サービス代行店</strong>を相談先として案内しています。扉を開けた状態で鍵の回りが改善するなど<strong>扉の建付け</strong>が原因と考えられる場合、ゴールは施工業者への相談を案内しています。交換すべきかどうかの判断軸は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換のタイミングと目安</a>を、自宅の錠の系統と型番の調べ方は<a href="/joumae-type-zukan/" className="text-primary underline">錠前タイプ図鑑</a>をあわせて参考にしてください。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            どちらの場合も、作業前に部品代・工事費・出張料を含む総額見積もりを必ず確認してください。鍵側の交換の費用の目安は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>で、依頼先の検討は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>でご確認いただけます。
          </p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">症状の切り分けと、鍵側の不調の場合の鍵の専門業者への相談</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              扉を開けた状態で鍵を回したときの様子を確かめてから相談してください。作業前に総額の見積もりを必ずご確認ください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">ドア交換と鍵交換のよくある質問</h2>
          <div className="space-y-3 mb-10">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          <h2 className="text-xl font-bold text-text-primary mb-4">出典・確認日</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-text-muted leading-relaxed mb-10">
            {sources.map((x, i) => (
              <li key={i}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{x.label}</a>（{CHECKED}確認）
              </li>
            ))}
          </ul>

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
