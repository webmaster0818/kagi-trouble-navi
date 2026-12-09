import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "鍵が抜けない・刺さらないときの対処法｜原因の切り分けと避けるべき行動 | 鍵トラブルナビ",
  description:
    "鍵が抜けない・刺さらない・途中で引っかかるときの対処法を解説。原因の切り分け方（鍵側の摩耗か鍵穴側の汚れか異物か）、自分でできる安全な対処（無理に回さない・鍵穴専用潤滑剤・掃除機での清掃）、油系潤滑剤の使用や力任せの引き抜きなどの避けるべき行動、業者に依頼すべき症状の判断基準を紹介します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/kagi-nukenai/" },
};

const causeFlow = [
  {
    check: "鍵が途中までしか刺さらない",
    cause: "鍵穴内部のゴミ・ほこり・異物",
    desc: "ゴールは、鍵が抜けにくいときは鍵穴にゴミ・ほこり等がつまっている場合があるとして、エアースプレー等で中の異物を吹き飛ばすよう案内しています。美和ロックも、鍵が抜けにくい・挿しにくいときの最初の手順として、掃除機を鍵穴につけて左右にふり、中のゴミを吸い出す方法を案内しています。ただしゴールは、故障の原因となるため無理に鍵穴内の異物を取り除く行為は避けるよう注意しています。接着剤などを詰められた形跡がある場合は、自分で取り除こうとせず業者に相談してください。",
  },
  {
    check: "刺さるが、抜くときに引っかかる・抜けない",
    cause: "鍵の摩耗・傷、または鍵穴内部の部品の変形・ゴミ",
    desc: "美和ロックは、鍵が回りづらいなどの症状の原因として、①シリンダー（鍵穴）に入ったゴミや埃が中の部品の動きを妨げている、②何らかの原因で中の部品が変形している、③鍵が摩耗または傷ついている、の3つを挙げ、多くは①でお手入れにより改善するとしています。純正キーと合鍵の両方で試し、特定の鍵だけ引っかかるなら鍵側、どの鍵でも起きるなら鍵穴側の見当がつきます。",
  },
  {
    check: "回した後、元の位置に戻さないと抜けない・戻しても抜けない",
    cause: "鍵の戻し位置のずれ、またはシリンダー内部の故障",
    desc: "まずは鍵を挿したときと同じ向き（まっすぐ）に戻し、軽い力でゆっくり引いてください。戻しても抜けない場合は、鍵穴内部の部品の不具合が考えられます。ゴールはシリンダーの分解は行わないよう注意しており、美和ロックもお手入れを試しても改善しない場合はサービス代行店へメンテナンスを依頼するよう案内しています。",
  },
  {
    check: "雨の日や冬の朝など、特定の条件でだけ抜けにくい",
    cause: "扉の建付け、または鍵穴の凍結",
    desc: "ゴールと美和ロックは、扉を開けた状態で鍵がスムーズに回るようであれば、扉の建付けに問題がある可能性があるとしています（ゴールは施工業者への相談を案内）。冬の朝だけ症状が出る場合について、JAF はクルマのドアの鍵穴などに水滴が少し残っているだけで凍結トラブルの可能性があるとしています。凍ったときの対処は「鍵穴の凍結・異物で鍵が開かないときの対処法」をご覧ください。",
  },
];

const selfSteps = [
  {
    title: "まず力を抜き、無理に引き抜かない",
    desc: "抜けない鍵を力任せに引き抜こうとすると、鍵穴の中で鍵が折れるおそれがあります。まず作業を止め、下の手順で原因の切り分けを行ってください。折れてしまった場合の対処は「鍵が折れた時の対処法」で解説しています。",
  },
  {
    title: "鍵を挿した向きに戻し、軽い力でゆっくり引く",
    desc: "鍵を挿したときと同じ向きに戻し、軽い力でゆっくり引きます。扉を開けた状態で試せる場合は、開けた状態でも試してください。ゴールと美和ロックは、扉を開けた状態で改善するなら扉の建付けに問題がある可能性があるとしています。あくまで軽い力で行うことが原則です。",
  },
  {
    title: "掃除機で鍵穴のホコリ・異物を吸い出す",
    desc: "美和ロックのお手入れ手順の1つ目は、掃除機を鍵穴につけ、左右にふって中のゴミを吸い出す方法です。パソコンのキーボードのゴミを飛ばすエアダスター等でもよいとしています。ゴールもエアースプレー等で中の異物を吹き飛ばすよう案内しています。",
  },
  {
    title: "鍵穴専用の潤滑剤を使う（応急処置は鉛筆の芯）",
    desc: "美和ロックは、油の含まれていない住居用鍵専用の潤滑剤を鍵穴に少量スプレーするか、鍵の切り込み部分を鉛筆で強めになぞって数回鍵穴に抜き差しする（終了後に黒鉛はふき取る）方法を案内しています。潤滑剤は使っている鍵に合った錠前メーカーの専用品を使うよう求めており、ゴールも自社シリンダー専用潤滑剤（CQ303）を少し吹き付けた後、純正キーを何度か抜き差しするよう案内しています。",
  },
  {
    title: "鍵本体の汚れ・変形を確認する",
    desc: "美和ロックは、鍵も古い歯ブラシ等で軽く掃除するよう案内し、ディンプルキーはくぼみに汚れがたまりやすいため丁寧にブラッシングするよう勧めています。鍵が曲がっている場合の扱いは「鍵が曲がった・変形したときの対処」で解説しています。",
  },
];

const ngActions = [
  {
    title: "油系の潤滑剤（KURE 5-56など）を注す",
    desc: "美和ロックは、鍵穴に油や市販の合成潤滑油（CRC、シリコンスプレー）などをさすのは絶対にやめるよう求めています。油に埃がつき鍵穴内部で粘着するため、すぐに作動不良になり、故障の原因になるとしています。ゴールも、シリンダー専用潤滑剤以外の油性系潤滑剤（油、工業用潤滑剤等）を注入しないよう注意しています。",
  },
  {
    title: "ペンチなどで力任せに引き抜く",
    desc: "工具で強く引くと、鍵穴の中で鍵が折れるおそれがあります。鍵が折れてしまった時の対処は「鍵が折れた時の対処法」で解説しています。",
  },
  {
    title: "針金・爪楊枝・ピンセットで鍵穴をいじる",
    desc: "ゴールは、故障の原因となるため、無理に鍵穴内の異物を取り除く行為は避けるよう注意しています。異物の除去は、掃除機での吸い出しやエアースプレー等での吹き飛ばしまでにとどめてください。",
  },
  {
    title: "シリンダー（鍵穴）を自分で分解する",
    desc: "ゴールは、シリンダーの分解は行わないよう注意しています。お手入れを試しても改善しない場合、美和ロックはサービス代行店へ、ゴールは最寄りのゴールメンテナンスステーション（GMS）へ相談するよう案内しています。",
  },
];

const proCases = [
  "掃除機での清掃・専用潤滑剤を試しても抜けない・刺さらない",
  "鍵穴の中で鍵が折れてしまった・折れそうなほど固い",
  "接着剤などのイタズラ・異物の詰め込みが疑われる",
  "鍵は抜けたが、シリンダーの動きが明らかにおかしい（空回り・引っかかりの頻発）",
  "外出先で車や金庫の鍵が抜けなくなった（対応範囲の広い業者が必要）",
];

const faqs = [
  {
    q: "鍵が抜けなくなりました。まず何をすればよいですか？",
    a: "まず力任せに引き抜くのをやめてください。鍵穴の中で折れるおそれがあります。次に、鍵を挿したときと同じ向き（まっすぐ）に戻し、軽い力でゆっくり引きます。抜けない場合は、美和ロックやゴールが案内する手順（掃除機やエアダスターで鍵穴のゴミを取る→メーカー専用の潤滑剤を少量使う）を試し、改善しない場合は無理をせず鍵の専門業者やメーカーのサービス代行店に相談してください。",
  },
  {
    q: "鍵が途中までしか刺さりません。原因は何ですか？",
    a: "ゴールは、鍵が抜けにくいときは鍵穴にゴミ・ほこり等がつまっている場合があるとしています。美和ロックは、鍵が回りづらいなどの原因として、ゴミや埃・中の部品の変形・鍵の摩耗や傷を挙げています。まず掃除機で鍵穴のゴミを吸い出し、合鍵があれば別の鍵でも試して、鍵側か鍵穴側かを切り分けてください。ゴールは無理に鍵穴内の異物を取り除く行為は避けるよう注意しています。接着剤を詰められた形跡がある場合は業者に相談し、悪質なイタズラなら警察への相談も検討してください。",
  },
  {
    q: "抜けにくい鍵に潤滑剤を使ってもよいですか？",
    a: "美和ロックは、鍵穴に油や市販の合成潤滑油（CRC、シリコンスプレー）などをさすのは絶対にやめるよう求めています（油に埃がつき鍵穴内部で粘着し、故障の原因になるため）。使う場合は、使っている鍵に合った錠前メーカーの専用品を少量にとどめてください。美和ロックは、鉛筆の黒鉛で代用する方法（鍵の切り込み部分を鉛筆で強めになぞり、数回抜き差しし、終了後にふき取る）も案内しています。",
  },
  {
    q: "鍵が抜けないまま放置するとどうなりますか？",
    a: "鍵が挿さったままでは、その鍵を持って外から施錠して出かけることができません。美和ロックは、お手入れを試しても改善しない場合はサービス代行店へメンテナンスを依頼するよう、ゴールは最寄りのゴールメンテナンスステーション（GMS）へ相談するよう案内しています。その日のうちに解消できない場合は、早めに鍵の専門業者へ抜き取りと点検を依頼してください。",
  },
];

const relatedLinks = [
  { href: "/kagi-ore/", label: "鍵が折れた時の対処法", desc: "折れ込んだ鍵の取り出しと交換の知識" },
  { href: "/kagi-mawaranai/", label: "鍵が回らない・回りにくい時の対処法", desc: "回転系トラブルの原因と対処" },
  { href: "/kuruma-kagi-nukenai/", label: "車の鍵が抜けないとき", desc: "シフトレバーの位置とキーの回し方" },
  { href: "/kagi-koukan-timing/", label: "鍵交換のタイミングと目安", desc: "摩耗した鍵を交換すべきサイン" },
  { href: "/ryokin/", label: "鍵開け・鍵交換の料金相場", desc: "業者へ依頼する前の費用の目安" },
  { href: "/kagiana-abura/", label: "鍵穴に油を差してしまったときの対処", desc: "メーカーが案内する清掃と専用潤滑剤" },
  { href: "/kagi-magatta/", label: "鍵が曲がった・変形したときの対処", desc: "曲げ戻さずに作り直す方法" },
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
    { "@type": "ListItem", position: 2, name: "鍵が抜けない・刺さらないときの対処法" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "鍵が抜けない・刺さらないときの対処法",
  description: "鍵が抜けない・刺さらない時の原因の切り分け方、自分でできる安全な対処、避けるべき行動、業者へ依頼する判断基準を解説した記事です。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-09",
  dateModified: "2026-12-09",
};

export default function KagiNukenaiPage() {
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
            <span className="text-text-secondary">鍵が抜けない・刺さらないときの対処法</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            鍵が抜けない・刺さらないときの対処法｜原因の切り分けと避けるべき行動
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月9日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">鍵が抜けない場合は、力任せに引かないことが原則です。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              鍵が抜けない時は、<strong>①力任せに引かない（鍵折れ防止）→ ②挿した時と同じ角度に戻し、軽く揺らしながらゆっくり引く → ③鍵穴専用潤滑剤（または鉛筆の芯）を使う</strong>の順で対処します。刺さらない場合は、まず<strong>鍵穴の異物を掃除機で吸い出して</strong>ください。<strong>KURE 5-56などの油系潤滑剤は使用できません</strong>（ホコリを吸着して悪化するため）。無理に引いて鍵穴の中で折れると被害が大きく拡大するため、改善しなければ専門業者へ依頼してください。
            </p>
          </div>

          {/* 原因の切り分け */}
          <h2 className="text-xl font-bold text-text-primary mb-4">原因の切り分け：症状別に見る4パターン</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            「抜けない・刺さらない」といっても、原因は鍵側（摩耗・変形）、鍵穴側（汚れ・異物・部品の故障）、扉側（建付け）や凍結に分かれます。合鍵と純正キーの両方で試すと、鍵側か鍵穴側かの見当がつきます。
          </p>
          <div className="space-y-3 mb-10">
            {causeFlow.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="text-sm text-text-secondary mb-1.5">
                  <span className="inline-block bg-surface-alt rounded px-2 py-0.5 text-xs font-bold text-text-primary mr-2">症状{i + 1}</span>
                  {c.check}
                </p>
                <p className="font-bold text-primary text-sm mb-1">→ {c.cause}</p>
                <p className="text-sm text-text-secondary leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* 自力対処 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">自分でできる対処手順（5ステップ）</h2>
          <ol className="space-y-3 mb-10">
            {selfSteps.map((s, i) => (
              <li key={i} className="flex gap-3 bg-white rounded-xl border border-black/10 p-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-xs text-text-muted leading-relaxed -mt-6 mb-10">
            出典：
            <a href="https://www.miwa-lock.jp/faq/show/339?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「鍵が抜けにくい、挿しにくいのですが、どうすればいいですか？」</a>／
            <a href="https://www.miwa-lock.jp/faq/show/1463?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「鍵を回すときに固いのですが、どうすればいいですか？」</a>／
            <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>／
            <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
            <a href="https://jafmate.jp/car/jafstory_20191215.html" target="_blank" rel="noopener noreferrer" className="underline">JAF Mate Online「スキー場近くの駐車場で愛車が凍結の憂き目に」</a>（いずれも2026年12月9日確認）
          </p>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">避けるべき行動</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            抜けない・刺さらないときに避けたい行動は次のとおりです。特に力任せの引き抜きは、<a href="/kagi-ore/" className="text-primary underline">鍵が折れるトラブル</a>につながるおそれがあります。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          {/* 業者判断 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に依頼すべきケースと選び方</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-3">次のような状態は、無理をせず鍵の専門業者やメーカーのサービス代行店に相談してください。</p>
          <ul className="space-y-2 mb-6">
            {proCases.map((p, i) => (
              <li key={i} className="flex gap-2 bg-white rounded-lg border border-black/10 px-4 py-3 text-sm text-text-secondary">
                <span className="text-primary font-bold shrink-0"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="5 12 10 17 19 7" /></svg></span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            依頼時は「鍵が抜けない（刺さらない）」という症状、鍵の種類（刻みキーかディンプルキーか）、いつから起きているかを伝えてください。国民生活センターは、必要な作業は一様ではなく、時間帯や現場の状況次第では広告に記載された料金で依頼できるとは限らないとして、「○○円～」などの安価な金額表示をうのみにせず、出張料やキャンセルした場合の金額も確認するよう呼びかけています。料金や作業内容に納得できない場合は、その場で支払いをしないことも案内しています。
          </p>
          <p className="text-xs text-text-muted leading-relaxed -mt-2 mb-4">
            出典：
            <a href="https://www.kokusen.go.jp/news/data/n-20241119_1.html" target="_blank" rel="noopener noreferrer" className="underline">国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」</a>（2026年12月9日確認）
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            費用の目安を事前に把握したい方は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>を、料金体系や対応エリアで業者を比べたい方は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>をご覧ください。抜けにくさが摩耗によるものなら、修理より交換が根本解決になることもあります。交換の判断は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換のタイミングと目安</a>が参考になります。
          </p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">抜けない鍵は無理せず業者に相談</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              力任せに引いて鍵を折ると、取り出しと交換が必要となり被害が拡大します。清掃・潤滑で直らない場合は、総額見積もりを確認できる業者に相談してください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵が抜けない・刺さらない時のよくある質問</h2>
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
