import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "鍵の閉じ忘れ対策｜施錠確認グッズ・オートロック・習慣化の工夫 | 鍵トラブルナビ",
  description:
    "「鍵をかけたか不安になる」「閉じ忘れが心配」への対策を一般知識として解説。施錠確認機能付きの鍵グッズ、スマートロックのオートロック機能、指差し確認などの習慣化テクニック、無締り（施錠忘れ）の防犯リスクと注意点を紹介します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/kagi-shimewasure-taisaku/" },
};

const basics = [
  {
    title: "無締り（施錠忘れ）は住宅侵入の代表的な原因のひとつ",
    desc: "警察庁「住まいる防犯110番」の侵入窃盗の侵入手口の順位（その他・不明を除く）では、共同住宅（3階建以下・4階建以上）の1位、一戸建住宅の2位が「無締り」で、いずれの形態の住宅でも無締りでの被害が多く発生しているとしています。同じページは「どんなに強固な防犯対策をとっても、無締りでは意味がありません」として、日頃から施錠する習慣を身につけるよう求めています。警視庁も、ゴミ出しや買い物など短時間の外出でも必ず戸締りをするよう呼びかけています。",
  },
  {
    title: "施錠確認機能付きグッズ｜鍵を見れば「かけたか」が分かる",
    desc: "「鍵をかけたか思い出せない」という不安には、施錠したことを後から確かめられる手段を用意しておく方法があります。施錠確認用の製品を使う場合は、対応する鍵や扉が決まっているものがあるため、購入前に自宅の鍵のメーカー・型番（刻印）を確かめてください。製品を使わなくても、施錠の瞬間にスマートフォンで鍵まわりを撮影しておけば、外出先で記録を見返せます。",
  },
  {
    title: "スマートロックのオートロック機能｜閉じ忘れ自体をなくす",
    desc: "スマートロックには、扉が閉まったあとに自動で施錠する機能を持つ製品があります。たとえばゴールのスマートロック「LaresIA（ラレシア）」は、開閉センサー（オプション）を使う場合、解錠して扉を開いた後で閉扉を感知すると一定時間が経ってから自動施錠し、自動施錠までの時間も設定で変えられると案内しています。スマホアプリ「LaresIA ON」で施解錠の履歴も確認できるとしています。一方で、同社は周囲の電波状況により時間が遅れたり作動しない場合があるとも注記しており、電池残量が少なくなると警告灯で知らせる仕組みです。鍵を持たずに出た間に施錠されると締め出しになるため、導入時は締め出し対策とセットで考えてください。",
  },
  {
    title: "習慣化の工夫｜「確認した記憶」を意識的に残す",
    desc: "道具に頼らない対策の基本は、施錠を無意識の動作から意識的な動作に変えることです。具体的には、施錠後にドアノブを引いて確認しながら「よし」と声に出す・指差し確認をする、施錠の瞬間にスマートフォンで鍵穴を撮影して記録を残す、玄関に「施錠確認」のステッカーを貼る、外出前のルーティン（火の元・窓・玄関）を決めて毎回同じ順番で確認する、といった方法です。行為に声・動作・写真という「引っかかり」を付けることで、後から施錠した記憶を呼び出しやすくなり、不安から自宅へ引き返す無駄も減らせます。",
  },
];

const checkSteps = [
  {
    title: "閉じ忘れが起きる場面を特定する",
    desc: "朝の出勤時か、ゴミ出しなどの短時間外出か、在宅中の無施錠か、まず自分の閉じ忘れパターンを振り返ります。場面によって有効な対策が変わり、出勤時には習慣化やチェッカー、短時間外出や在宅中にはオートロックや在宅時施錠の徹底が有効です。",
  },
  {
    title: "玄関以外の施錠ポイントも洗い出す",
    desc: "警察庁「住まいる防犯110番」は、出入口や窓には確実に施錠をする習慣を身につけるよう求めています。警視庁も、2階の部屋や格子のある浴室やトイレの窓も施錠を確認するよう呼びかけています。普段施錠を忘れがちな出入口・窓を家族で共有し、外出前の確認対象に含めてください。勝手口や窓の防犯は専用の記事もあわせて参考にしてください。",
  },
  {
    title: "自宅の鍵に合う施錠確認グッズを調べる",
    desc: "施錠確認用の製品は対応する鍵の形状・メーカーが限られるものがあるため、鍵の刻印（メーカー名・型番）を控えてから適合を確認します。適合品がない場合は、ドア側に付けるチェッカーや撮影習慣など代替手段を選びます。",
  },
  {
    title: "オートロック化する場合は締め出し対策をセットで用意する",
    desc: "スマートロックのオートロックを有効にする場合は、物理鍵の携帯を習慣にする、暗証番号や指紋など鍵なしの解錠手段を設定する、電池残量の通知を有効にする、といった締め出し予防策を導入と同時に整えます。家族全員への周知も忘れずに行ってください。",
  },
];

const ngActions = [
  {
    title: "「短時間だから」と無施錠で外出する",
    desc: "警視庁は、ゴミ出しや買い物など、短時間の外出でも必ず戸締りをするよう呼びかけています。警察庁「住まいる防犯110番」も、近所への買い物やペットの散歩など、わずかな留守の間でもガラス破りの被害に遭う可能性があるとしています。「短時間でも必ず施錠」を例外なしのルールにしてください。",
  },
  {
    title: "在宅中は施錠しなくてよいと考える",
    desc: "警察庁「住まいる防犯110番」は、家人の在宅の有無にかかわらず、窓ガラスを破壊して住宅に押し入る等の悪質な手口による侵入窃盗・強盗事件が発生しているとしています。在宅中も玄関・勝手口・窓の施錠を確かめてください。",
  },
  {
    title: "オートロックを導入して鍵を持ち歩かなくなる",
    desc: "自動施錠に慣れて物理鍵を持たずに出る癖がつくと、締め出しのリスクが大きく高まります。オートロック運用でも物理鍵の携帯は続けるのが安全です。",
  },
  {
    title: "不安のたびに確認だけで済ませ、仕組み化しない",
    desc: "「たぶんかけた」で毎回不安になるのは、記憶に頼っているからです。チェッカー・オートロック・指差し確認など、記憶に頼らない仕組みを一つでも導入するほうが、根本的な解決につながります。",
  },
];

const faqs = [
  {
    q: "鍵をかけたか毎回不安になります。手軽に始められる対策はありますか？",
    a: "道具を使わずに始められるのは、施錠時に指差し確認と声出しをセットにする習慣化や、スマートフォンで施錠の瞬間を撮影しておく方法です。施錠確認用の製品を使う場合は、対応する鍵のメーカー・型番を購入前に確かめてください。いずれも「記憶」ではなく「記録・動作」に確認を置き換えるのがポイントです。",
  },
  {
    q: "スマートロックのオートロックは閉じ忘れ対策として有効ですか？",
    a: "扉が閉まったあとに自動で施錠する機能を持つ製品なら、施錠の操作そのものを忘れることはなくなります。たとえばゴールのスマートロック「LaresIA」は、開閉センサー（オプション）使用時に閉扉を感知して一定時間後に自動施錠し、アプリ「LaresIA ON」で施解錠の履歴を確認できると案内しています。ただし同社は、電波状況により時間が遅れたり作動しない場合があるとも注記しています。鍵を持たずに出た際の締め出しにも備え、物理鍵の携帯・予備の解錠手段・電池残量の確認をセットで運用してください。",
  },
  {
    q: "無締りはそんなに危険なのですか？",
    a: "警察庁「住まいる防犯110番」の侵入窃盗の侵入手口の順位（その他・不明を除く）では、無締りは共同住宅（3階建以下・4階建以上）で1位、一戸建住宅でガラス破りに次ぐ2位です。同じページは「どんなに強固な防犯対策をとっても、無締りでは意味がありません」としています。侵入手口の全体像と対策は空き巣の侵入手口の記事で解説しているので、あわせて確認してください。",
  },
  {
    q: "家族の閉じ忘れが多い場合はどうすればよいですか？",
    a: "個人の注意力に頼らず、家庭として仕組みを整えることが有効です。具体的には、最後に出る人の施錠ルールと外出前の確認の順番を決めて玄関に掲示する、家族の鍵にも施錠確認グッズを付ける、オートロック付きスマートロックを導入して全員に締め出し対策を周知する、といった方法があります。子どもの鍵の持たせ方には別の配慮も必要なため、子ども向けの鍵対策の記事も参考になります。",
  },
];

const relatedLinks = [
  { href: "/smart-lock/", label: "スマートロックの基礎知識", desc: "オートロック機能や選び方について" },
  { href: "/akisu-shinnyu-teguchi/", label: "空き巣の侵入手口と対策", desc: "無締り・ガラス破りなど手口別の防犯" },
  { href: "/akisu-jikantai/", label: "空き巣が多い時間帯", desc: "日中の外出と就寝前の施錠" },
  { href: "/autolock-shimedashi-yobou/", label: "オートロック締め出しの予防", desc: "自動施錠を利用する方が備えるべき対策" },
  { href: "/katteguchi-mado-bouhan/", label: "勝手口・窓の防犯対策", desc: "玄関以外の施錠ポイントを強化" },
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
    { "@type": "ListItem", position: 2, name: "鍵の閉じ忘れ対策" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "鍵の閉じ忘れ対策｜施錠確認グッズ・オートロック・習慣化の工夫",
  description: "施錠確認機能付きグッズ、スマートロックのオートロック、指差し確認などの習慣化テクニックと、無締りの防犯リスクを一般知識として解説。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-12",
  dateModified: "2026-12-08",
};

export default function KagiShimewasureTaisakuPage() {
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
            <span className="text-text-secondary">鍵の閉じ忘れ対策</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            鍵の閉じ忘れ対策｜施錠確認グッズ・オートロック・習慣化の工夫
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月8日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">閉じ忘れ対策で重要なのは「記憶に頼らない仕組み化」です。施錠確認グッズ・オートロック・指差し確認の3本柱で、無締りによる侵入のリスクを防ぎます。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              施錠されていない出入口や窓から入られる<strong>無締り</strong>は、住宅侵入の代表的な原因のひとつです。対策の柱は次の3つです。①鍵に付けて施錠すると表示が変わる<strong>施錠確認グッズ</strong>で「かけたか」を後から確認できるようにする、②スマートロックの<strong>オートロック機能</strong>で閉じ忘れ自体をなくす（締め出し対策とセットが前提）、③<strong>指差し確認・声出し・撮影</strong>で施錠を意識的な動作に変える。「短時間でも・在宅でも施錠する」を例外なしのルールにすることが出発点です。
            </p>
          </div>

          {/* 本文解説 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">閉じ忘れ対策の基本知識（4つのポイント）</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            「鍵をかけたか不安になる」悩みと「実際にかけ忘れる」問題は、どちらも記憶に頼った施錠が原因です。リスクの理解と、記憶に頼らない3つのアプローチを整理します。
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
            <a href="https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html" target="_blank" rel="noopener noreferrer" className="underline">警察庁「住まいる防犯110番」手口で見る侵入犯罪の脅威</a>／
            <a href="https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html" target="_blank" rel="noopener noreferrer" className="underline">警察庁「住まいる防犯110番」侵入犯罪の現状</a>／
            <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className="underline">警視庁「侵入窃盗の防犯対策」</a>／
            <a href="https://www.goal-lock.com/product/laresia/" target="_blank" rel="noopener noreferrer" className="underline">ゴール「スマートロック LaresIA」</a>（いずれも2026年12月8日確認）
          </p>

          {/* 自分でできること */}
          <h2 className="text-xl font-bold text-text-primary mb-4">すぐに始められる対策（4ステップ）</h2>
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
          <h2 className="text-xl font-bold text-text-primary mb-4">閉じ忘れ対策で避けるべき行動</h2>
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
            <strong>スマートロックを確実に取り付けたい、ドアの形状で後付けできるか分からない、オートロック運用に合わせて補助錠や防犯シリンダーもまとめて見直したい</strong>といった場合は、鍵の専門業者に相談すると適合確認から施工まで一度に進められます。スマートロックの機能や選び方の基礎は<a href="/smart-lock/" className="text-primary underline">スマートロックの基礎知識</a>を、無締り以外も含めた侵入手口の全体像は<a href="/akisu-shinnyu-teguchi/" className="text-primary underline">空き巣の侵入手口と対策</a>をあわせて参考にしてください。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            取り付け作業を依頼する場合は、部品代・作業費・出張料を含む総額見積もりを作業前に必ず確認してください。費用の目安は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>で、依頼先の検討は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>でご確認いただけます。
          </p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">閉じ忘れを防ぐ仕組みづくりと鍵の見直し</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              スマートロックの後付けや防犯性の高い鍵への交換を検討する場合は、ドアの写真と鍵の刻印を控えて相談するとスムーズです。作業前には、総額見積もりを必ずご確認ください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵の閉じ忘れ対策のよくある質問</h2>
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
