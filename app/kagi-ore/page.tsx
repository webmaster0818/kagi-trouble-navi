import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "鍵が折れた時の対処法：鍵穴に詰まった折れ鍵の抜き方と業者料金の確認方法【2026年版】 | 鍵トラブルナビ",
  description:
    "鍵が鍵穴の中で折れた時の対処法を手順で解説。GOALは無理に鍵穴内の異物を取り除く行為とシリンダーの分解を避けるよう案内しています。破片が鍵穴から出ている場合の抜き方、避けるべき行動、メーカーの相談窓口、賃貸での費用負担の考え方をご説明します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/kagi-ore/" },
};

const steps = [
  { title: "それ以上回さない・押し込まない", desc: "GOALは、故障の原因になるとして、無理に鍵穴内の異物を取り除く行為とシリンダーの分解を避けるよう案内しています。まず手を止めて、破片が鍵穴から出ているかどうかを見てください。" },
  { title: "破片が飛び出ていればピンセット等で優しく抜く", desc: "カギ110番は、折れた部分が鍵穴から出ていれば、はみ出ている部分をピンセットやペンチでつかんで引き出せる可能性があると説明しています。あわててつかもうとすると、破片を奥へ押し込んでしまうおそれがあるとしています。" },
  { title: "抜けない場合は業者に「折れ鍵の抜き取り」を依頼する", desc: "カギ110番は、折れた鍵が奥まで入り込んでいる場合は自分で取り出すのは難しいとして、業者に任せるよう案内しています。美和ロックの錠は同社認定のサービス代行店（SD店）、GOALの錠はゴールメンテナンスステーション（GMS）が相談先です。" },
  { title: "抜き取り後にスペアキーで動作を確認する", desc: "破片を抜いた後は、スペアキーが回るか確認します。美和ロックは、鍵が回らない・回りづらい場合に考えられることとして、鍵穴のゴミや埃、中の部品の変形、鍵の摩耗や傷を挙げ、お手入れで改善しないときはサービス代行店への依頼を案内しています。" },
  { title: "同じ鍵を使い続けるかを判断する", desc: "カギ110番は、折れた鍵は使わないよう案内しています。合鍵を作り直すときについて、美和ロックはシリンダー構造を痛めない高精度の純正キーを勧めています。" },
];

const faqs = [
  { q: "折れた鍵の抜き取りはいくらかかりますか？", a: "金額は破片の位置・鍵の種類・時間帯によって変わり、分解が必要な場合やシリンダーが傷んで交換になる場合は費用が増えます。金額は業者の見積もりで確認し、作業前に必ず総額をご確認ください。" },
  { q: "瞬間接着剤で折れた鍵を接着して抜く方法は使えますか？", a: "おすすめしません。カギ110番は、接着剤が鍵穴に垂れて固まると折れた鍵を引き出せなくなるとして、破片が鍵穴の奥まで入り込んでいる場合は接着剤を使わないよう案内しています。GOALも、無理に鍵穴内の異物を取り除く行為は故障の原因になるとしています。" },
  { q: "なぜ鍵は折れるのですか？", a: "カギ110番は、鍵が折れるおもな原因として、鍵の経年劣化、合鍵の精度の悪さ、鍵穴への異物の混入、製品の初期不良を挙げています。鍵が抜けにくい・回しにくいときは、鍵穴と鍵の手入れを試し、改善しなければメーカーのサービス代行店に相談してください。" },
  { q: "折れた鍵から合鍵は作れますか？", a: "カギ110番は、折れた鍵ではスペアキーを作れず、スペアキーがない場合はシリンダーの交換が必要になると説明しています。スペアキーや純正キーが残っていれば、それを元に作れます。美和ロックは、複製キーを元にして複製するとさらに誤差が生じるため、純正キーから複製するよう案内しています。純正キーは作製に日数がかかり、即日の対応はできません。" },
  { q: "鍵穴に油を差してもよいですか？", a: "差さないでください。美和ロックは、油や市販の合成潤滑油（CRC、シリコンスプレーなど）を鍵穴にさすと、油に埃がついて鍵穴内部で粘着し、故障の原因になるとしています。潤滑には錠前メーカーの専用品を使うか、鍵の切り込みを鉛筆で強めになぞって数回抜き差しする方法が案内されています。" },
  { q: "賃貸で鍵が折れたら費用は誰が負担しますか？", a: "国土交通省の「原状回復をめぐるトラブルとガイドライン」は、鍵の紛失や不適切な使用による破損は賃借人負担と判断される場合が多いとし、経年劣化による設備機器の故障は賃借人に責任はないとしています。契約内容によっても変わるため、自分で業者に依頼する前に管理会社や大家に連絡し、指示を受けてください。" },
  { q: "夜中に鍵が折れたら朝まで待つべきですか？", a: "家に入れない・鍵がかけられない場合は、賃貸ならまず管理会社や大家に連絡し、業者に頼む場合は深夜の割増を含む総額を作業前に確認してください。国民生活センターは、必要な作業は時間帯や現場の状況で変わるとして、「○○円～」などの広告の表示をうのみにしないよう注意を呼びかけています。別の出入口から入れて施錠もできる場合は、朝を待って依頼する方法もあります。" },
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
    { "@type": "ListItem", position: 2, name: "鍵が折れた時の対処法" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "鍵が折れた時の対処法：鍵穴に詰まった折れ鍵の抜き方と料金相場【2026年版】",
  description: "鍵が鍵穴の中で折れた時の対処手順、折れ鍵抜き取りの料金相場、避けるべき行動と予防法を解説。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-07-04",
  dateModified: "2026-12-04",
};

const SRC_STEPS = (
  <>
    出典：
    <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
    <a href="https://www.kagi110ban.jp/keyhole-key-broken/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番「鍵穴の中で鍵が折れたときの解決法！絶対やってはダメなケースに要注意」</a>／
    <a href="https://www.miwa-lock.jp/faq/show/1463?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「鍵を回すときに固いのですが、どうすればいいですか？」</a>／
    <a href="https://www.miwa-lock.jp/category/show/384?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「故障・修理」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>（いずれも2026年12月4日確認）
  </>
);
const SRC_SELF = (
  <>
    出典：
    <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
    <a href="https://www.kagi110ban.jp/keyhole-key-broken/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番「鍵穴の中で鍵が折れたときの解決法！絶対やってはダメなケースに要注意」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>（いずれも2026年12月4日確認）
  </>
);
const SRC_NG = (
  <>
    出典：
    <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
    <a href="https://www.kagi110ban.jp/keyhole-key-broken/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番「鍵穴の中で鍵が折れたときの解決法！絶対やってはダメなケースに要注意」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>（いずれも2026年12月4日確認）
  </>
);
const SRC_CAUSE = (
  <>
    出典：
    <a href="https://www.kagi110ban.jp/keyhole-key-broken/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番「鍵穴の中で鍵が折れたときの解決法！絶対やってはダメなケースに要注意」</a>／
    <a href="https://www.miwa-lock.jp/faq/show/1532?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「ドアノブが外れそうです。対処方法を教えてください。」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
    <a href="https://www.miwa-lock.jp/faq/show/1463?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「鍵を回すときに固いのですが、どうすればいいですか？」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>（いずれも2026年12月4日確認）
  </>
);
const SRC_ORDER = (
  <>
    出典：
    <a href="https://www.miwa-lock.jp/category/show/384?site_domain=default" target="_blank" rel="noopener noreferrer" className="underline">美和ロック よくある質問「故障・修理」</a>／
    <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
    <a href="https://www.kokusen.go.jp/news/data/n-20241119_1.html" target="_blank" rel="noopener noreferrer" className="underline">国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」</a>（いずれも2026年12月4日確認）
  </>
);
const SRC_FAQ = (
  <>
    出典：
    <a href="https://www.goal-lock.com/ec/shopping3/faq.html" target="_blank" rel="noopener noreferrer" className="underline">GOAL「よくあるご質問」</a>／
    <a href="https://www.kagi110ban.jp/keyhole-key-broken/" target="_blank" rel="noopener noreferrer" className="underline">カギ110番「鍵穴の中で鍵が折れたときの解決法！絶対やってはダメなケースに要注意」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/duplicatekey.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「合鍵を希望されるお客様へ」</a>／
    <a href="https://www.miwa-lock.co.jp/tec/support/safe.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「製品のご注意・お手入れ方法」</a>／
    <a href="https://www.mlit.go.jp/common/000991391.pdf" target="_blank" rel="noopener noreferrer" className="underline">国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」</a>／
    <a href="https://www.kokusen.go.jp/news/data/n-20241119_1.html" target="_blank" rel="noopener noreferrer" className="underline">国民生活センター「【広告より高額！？】出張解錠サービスの料金トラブルに注意」</a>（いずれも2026年12月4日確認）
  </>
);

export default function KagiOrePage() {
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
            <span className="text-text-secondary">鍵が折れた時の対処法</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            鍵が折れた時の対処法：鍵穴に詰まった折れ鍵の抜き方と料金相場【2026年版】
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月4日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">鍵が折れた場合は、次の順序で対処してください。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              鍵が鍵穴の中で折れたら、<strong>①それ以上回さない → ②破片が飛び出ていればピンセットで優しく抜く → ③抜けない場合は業者に「折れ鍵の抜き取り」を依頼</strong>の順で対処します。金額は業者の見積もりで確認してください。<strong>GOALは、無理に鍵穴内の異物を取り除く行為とシリンダーの分解を、故障の原因になるとして避けるよう案内しています</strong>。
            </p>
          </div>

          {/* 手順 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵が折れた時の対処手順（5ステップ）</h2>
          <ol className="space-y-3 mb-10">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3 bg-white rounded-xl border border-black/10 p-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-xs text-text-muted -mt-6 mb-10">{SRC_STEPS}</p>

          {/* 自力での抜き方 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">折れた鍵の自力での抜き方（試してよい範囲）</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            GOALは、無理に鍵穴内の異物を取り除く行為を避けるよう案内しています。カギ110番は、<strong>自分で対処できるかは折れた鍵が鍵穴から出ているかどうかで判断</strong>するよう案内し、奥まで入り込んでいる場合は、むやみに取り出そうとするとシリンダーごとの交換が必要になるおそれがあるとしています。
          </p>
          <div className="space-y-3 mb-4">
            {[
              { title: "破片が鍵穴から出ているかを確認する", desc: "折れた部分が鍵穴から出ているかを確認します。出ていない場合は、ピンセットなどを鍵穴の中に入れず、メーカーのサービス代行店や鍵業者に相談してください。" },
              { title: "はみ出した部分をつかみ、ゆっくり引き出す", desc: "カギ110番が案内している方法は、はみ出している部分をピンセットやペンチでつかみ、ゆっくり引き出すことです。つかむときと引き出すときのどちらもゆっくり行い、破片を奥へ押し込まないようにします。" },
              { title: "潤滑剤は錠前メーカーの専用品を使う", desc: "美和ロックは、ご使用の鍵に合った錠前メーカーの専用品の潤滑剤を使うよう案内しています。GOALも、シリンダー専用潤滑剤以外の油性系潤滑剤を鍵穴に注入しないよう案内しています。" },
              { title: "つかめなければ中止する", desc: "カギ110番は、ピンセットなどを鍵穴の奥まで入れてかき出そうとすると、シリンダー内部に傷を付け、取り出せてもスペアキーがうまく回らなくなるなどの故障の原因になるとしています。つかめない場合は業者への依頼に切り替えてください。" },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted mb-10">
            {SRC_SELF}
          </p>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">避けるべき行動</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              { title: "瞬間接着剤で破片を継ぐ", desc: "カギ110番は、接着剤が鍵穴に垂れて固まると折れた鍵が引き出せなくなるとして、破片が奥まで入り込んでいる場合の使用を避けるよう案内しています。" },
              { title: "針金などを鍵穴の奥まで入れる", desc: "カギ110番は、ピンセットや針金を鍵穴の奥まで入れてかき出そうとすると、シリンダーの内部に傷を付けるおそれがあるとしています。GOALも、無理に鍵穴内の異物を取り除く行為を避けるよう案内しています。" },
              { title: "シリンダーを自分で分解する", desc: "GOALは、シリンダーの分解を行わないよう案内しています。カギ110番も、メーカーによって構造や分解方法が異なり、元に戻せなくなるおそれがあるとしています。" },
              { title: "折れた鍵・不具合のある鍵を使い続ける", desc: "カギ110番は、一度折れた鍵は使わず、鍵の不具合を感じたら早めに交換するよう案内しています。" },
              { title: "CRCなどの油や合成潤滑油を吹き込む", desc: "美和ロックは、油や市販の合成潤滑油（CRC、シリコンスプレーなど）を鍵穴にさすと、油に埃がついて鍵穴内部で粘着し、すぐに作動不良になるとしています。" },
            ].map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-muted -mt-6 mb-10">{SRC_NG}</p>

          {/* 原因と予防策 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵が折れる原因と予防策</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            カギ110番が鍵の折れる原因として挙げるもののうち、使い方や手入れに関わる3つを、錠前メーカーの案内とあわせてまとめます。
          </p>
          <div className="space-y-3 mb-4">
            {[
              { title: "鍵の経年劣化", desc: "カギ110番は、鍵が折れる原因の1つに長年の使用による経年劣化を挙げています。美和ロックの案内では、日本ロック工業会が錠の耐用年数を一般錠で10年、電気錠で7年としており、耐用年数を超える場合は取り換えを検討するよう案内しています。" },
              { title: "合鍵の精度不足", desc: "カギ110番は、最近作った合鍵が折れた場合、複製の精度が悪かった可能性があるとしています。美和ロックは、複製キーを元にして複製するとさらに誤差が生じるため、純正キーから複製するよう案内しています。" },
              { title: "鍵穴の異物と回りにくさの放置", desc: "カギ110番は、ホコリやゴミなどの異物が混じると鍵が回りにくくなり、力を込めて回しているとやがて折れることがあるとしています。美和ロックは、鍵が回りづらい場合の多くはシリンダーに入ったゴミや埃が原因で、お手入れで改善するとしています。回りにくいと感じた時点での対処法は「鍵が回らない・回りにくい時の対処法」で解説しています。" },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="font-bold text-text-primary text-sm mb-1">{c.title}</p>
                <p className="text-sm text-text-secondary leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            手入れの手順として、美和ロックは、①掃除機で鍵穴のゴミを吸い出す、②鍵を古い歯ブラシ等で掃除する、③メーカー指定の潤滑剤を少量スプレーするか、鍵の切り込みを鉛筆で強めになぞって数回抜き差しする、の3段階を案内しています。回りにくさが続く場合は<a href="/kagi-mawaranai/" className="text-primary underline">鍵が回らない時の対処法</a>を、鍵自体が寿命を迎えている場合は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換の時期の目安</a>を参考に、折れる前の交換を検討してください。
          </p>

          <p className="text-xs text-text-muted -mt-6 mb-10">{SRC_CAUSE}</p>

          {/* 料金 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に依頼した場合の料金</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            金額は鍵の種類・作業内容・時間帯・地域によって変わるため、業者の見積もりで確認してください。各社が公式サイトに表示している料金は<a href="/ryokin-index/" className="text-primary underline">鍵トラブル料金インデックス（確認日を記載）</a>にまとめています。
          </p>

          {/* 依頼の流れと選び方 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に依頼する場合の流れと選び方</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            美和ロックはメーカー直接の現地での修理対応を行っておらず、同社認定のサービス代行店（SD店）へ依頼するよう案内しています。GOALの相談先はゴールメンテナンスステーション（GMS）です。鍵業者に依頼する場合は、次の順で確認してください。
          </p>
          <ol className="space-y-3 mb-4">
            {[
              { title: "電話・フォームで状況を伝える", desc: "「鍵が鍵穴の中で折れた」「破片が見えるか・見えないか」「鍵の種類（ギザギザ・ディンプルなど）」「玄関か勝手口か」を伝え、出張料とキャンセルした場合の金額も確認します。" },
              { title: "現地で診断・作業前に総額見積もりを確認する", desc: "作業に入る前に、抜き取りだけで済むのか、分解や部品交換が必要なのか、出張料・割増を含めた総額を確認します。国民生活センターは、料金や作業内容に納得できない場合は、その場での支払いを断るよう案内しています。" },
              { title: "抜き取り作業・動作確認", desc: "破片を抜いた後、スペアキーで施解錠がスムーズにできるかその場で確認します。引っかかりが残る場合は内部の点検を依頼してください。" },
              { title: "内部損傷があればシリンダー交換の検討", desc: "シリンダー交換を提案された場合は、交換の理由と内訳の説明を受け、納得してから依頼してください。" },
            ].map((s, i) => (
              <li key={i} className="flex gap-3 bg-white rounded-xl border border-black/10 p-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-text-primary text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            国民生活センターは、「○○円～」などのインターネット上の広告をうのみにせず、出張料やキャンセルした場合の金額も確認するよう案内しています。広告の表示額と実際の請求額が大きく異なる場合などは、クーリング・オフを適用できる可能性があるとして、消費者ホットライン「188」などへの相談を呼びかけています。各社の公式料金は<a href="/ryokin-index/" className="text-primary underline">料金インデックス</a>で確認し、複数社を比べたい場合は<a href="/agents/" className="text-primary underline">鍵業者の比較ページ</a>を活用してください。鍵の中折れを対応内容に挙げる業者の一例として、<a href="/agents/kagi-shuriya/" className="text-primary underline">鍵修理屋の料金と依頼の流れ</a>も掲載しています。
          </p>

          <p className="text-xs text-text-muted -mt-6 mb-10">{SRC_ORDER}</p>

          {/* 業者選び・内部リンク */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">折れ鍵に対応できる鍵業者を比較する</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              折れ鍵の抜き取りに対応しているかを電話で確かめ、作業前の総額見積もりで比較してください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を詳しく見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵折れに関するよくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          <p className="text-xs text-text-muted mt-3">{SRC_FAQ}</p>

          {/* 関連する解説 */}
          <h2 className="text-xl font-bold text-text-primary mt-10 mb-4">関連する解説</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/kagi-magatta/", label: "鍵が曲がった・変形したときの対処" },
              { href: "/kagiana-abura/", label: "鍵穴に油を差してしまったときの対処" },
              { href: "/monooki-kagi-koukan/", label: "物置の鍵交換・鍵の紛失" },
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
