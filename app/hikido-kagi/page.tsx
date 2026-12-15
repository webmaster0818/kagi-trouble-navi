import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "引き戸（玄関）の鍵交換・後付けの基礎知識｜引違い戸錠・召合せ錠・戸先錠の違い | 鍵トラブルナビ",
  description:
    "玄関引き戸の鍵の仕組みを一般知識として解説。2枚の戸が重なる中央に付く召合せ錠、戸の端に付く戸先錠、引き戸で多用される鎌錠の構造、交換時の採寸ポイント（戸の厚み・ビスピッチなど）、防犯性を高める補助錠の後付けの考え方、業者に依頼すべきケースをご紹介します。",
  alternates: { canonical: "https://kagi-trouble-navi.com/hikido-kagi/" },
};

const basics = [
  {
    title: "引き戸の鍵は「召合せ錠」と「戸先錠」の2か所が基本",
    desc: "2枚の戸を左右にスライドさせる引違い戸の玄関では、鍵の付く場所が大きく2つあります。ひとつは2枚の戸が重なる中央部分に付く召合せ錠（めしあわせじょう）、もうひとつは戸の端（戸先）と柱側の枠に付く戸先錠です。LIXILの説明書では、4枚建ての中央の錠を合掌錠と呼んでいます。交換を検討する際は、まず自宅の引き戸のどこに鍵が付いているかを確認してください。",
  },
  {
    title: "引き戸で多用されるのは「鎌錠」という引っ掛け式の錠",
    desc: "開き戸のデッドボルト（かんぬき）は真っ直ぐ出て枠の穴に入りますが、引き戸は戸がスライドするため、同じ方式では施錠できません。そこで使われるのが鎌錠（かまじょう）です。鎌のような形のフックが施錠時にせり出して回転し、相手側の受けに引っ掛かることで、戸をスライドできないように固定します。美和ロックの用語集は「引き違い戸の鎌もデッドボルトの一種」としています。LIXILの戸先錠の説明書でも、戸先錠・合掌錠とも鎌と錠受けの位置を合わせて掛かりを調整します。",
  },
  {
    title: "古い引き戸の鍵は防犯性能が現行水準に達していないことが多い",
    desc: "警視庁は侵入窃盗の防犯対策として、ピッキングやサムターン回しなどの不正解錠に強い防犯性能の高い建物部品（CP部品）への交換と、補助錠の取り付けを挙げ、「1つのドアに錠が2つ以上ついていると、侵入に時間を要するため、泥棒は嫌がります」としています。交換を検討すべきサインは鍵交換のタイミングの記事も参考にしてください。",
  },
  {
    title: "交換・後付けの可否は「戸の状態」と「寸法」で決まる",
    desc: "引き戸の錠交換で重要なのは採寸です。戸の厚み、既存の錠の取り付け穴の位置、召合せ錠なら上下のビス（ネジ）の間隔（ビスピッチ）、戸先錠なら戸と枠の隙間などが、交換用製品の適合条件になります。LIXILの説明書は、戸先錠の取付けの前に戸車で建付けを調整し、後で戸車を調整した場合は掛かり調整もやり直すよう求めています。錠だけでなく建付けもあわせて確かめてください。",
  },
];

const checkSteps = [
  {
    title: "既存の錠の種類と取り付け位置を確認する",
    desc: "まず自宅の引き戸に付いている鍵が召合せ錠か戸先錠か、あるいは両方かを確認します。外側に鍵穴があるのは通常は召合せ錠です。錠の表面やビスを外した内側にメーカー名・型番の刻印がないかも確認し、スマートフォンで全体と刻印を撮影してください。この情報があると、適合する交換部品を特定しやすくなります。",
  },
  {
    title: "戸の厚みとビスピッチを採寸する",
    desc: "交換用の引き戸錠には対応する戸の厚みの範囲が定められています。また召合せ錠は、固定用の上下ビスの中心間距離（ビスピッチ）が合わないと取り付けられません。メジャーで戸の厚み・ビスピッチ・既存の穴の位置を測り、控えておきます。採寸が合えば、既存の穴をそのまま使う無加工に近い交換ができる場合もあります。",
  },
  {
    title: "施錠が渋いだけなら建て付けと受けの位置を点検する",
    desc: "LIXILの説明書の手順は、まず戸車で建付けを調整し、それでも戸を閉めた状態で鍵が掛からない場合に、錠受けを上下に、錠本体を左右にずらして掛かりを合わせる順です。戸を開けた状態で鎌を出し、鎌と受けの位置が合っているかを確かめます。",
  },
  {
    title: "防犯を強化したい場合は補助錠の後付けを検討する",
    desc: "引き戸用の補助錠には、戸と枠に取り付けるタイプ、召合せ部分に追加するタイプ、レールに置いて戸の走行を物理的に止める簡易タイプなどがあります。警視庁は、1つのドアに錠を2つ以上付けると侵入に時間を要するとして、補助錠の取り付けを防犯対策に挙げています。補助錠の選び方は玄関の鍵の後付けの記事で詳しく解説しています。",
  },
];

const ngActions = [
  {
    title: "開き戸用のシリンダー錠を引き戸に流用しようとする",
    desc: "引き戸と開き戸は施錠の仕組みが根本的に異なり、開き戸用の錠前やシリンダーは引き戸には取り付けられません。必ず引き戸用（引違い戸錠・戸先錠・鎌錠）として販売されている製品から選んでください。",
  },
  {
    title: "採寸せずに通販で交換用の錠を購入する",
    desc: "戸の厚み・ビスピッチ・穴位置が合わない錠は取り付けられず、無理に付けると戸を傷めて加工費が余計にかかります。購入前の採寸と型番確認は省略しないでください。",
  },
  {
    title: "掛かりが渋い鍵を力任せに回して施錠し続ける",
    desc: "建て付けの狂いで鎌と受けがズレたまま力で施錠を続けると、鎌や受けの変形・破損が進み、最悪の場合は施錠も解錠もできなくなります。施錠が渋いと感じた場合は、先に建て付けを点検してください。",
  },
  {
    title: "賃貸の引き戸に無断で穴あけ加工をする",
    desc: "賃貸住宅で戸や枠に穴をあける補助錠の取り付けや錠の交換を無断で行うと、原状回復義務や契約違反の問題になります。まず大家・管理会社に相談し、許可の範囲内で穴あけ不要のタイプを選ぶなどの対応をとってください。",
  },
];

const faqs = [
  {
    q: "引き戸の鍵は自分で交換できますか？",
    a: "既存の錠と同じメーカー・同規格の後継品が入手でき、戸の厚みやビスピッチが適合する場合は、ドライバーでの交換が可能なケースもあります。ただし、採寸や型番特定に不安がある場合、戸の加工が必要な場合は、鍵の専門業者や建具店に依頼することをおすすめします。",
  },
  {
    q: "召合せ錠と戸先錠はどちらを交換すべきですか？",
    a: "外から鍵で施解錠するメインの鍵は召合せ錠のため、防犯性を上げたい場合はまず召合せ錠を現行水準のシリンダーを備えた製品に交換するのが基本です。警視庁は、不正解錠に強いCP部品への交換と、1つのドアに錠を2つ以上付ける補助錠の取り付けを、侵入窃盗の防犯対策に挙げています。",
  },
  {
    q: "引き戸の鍵が掛かりにくくなりました。錠の故障でしょうか？",
    a: "錠の故障と決める前に建付けを確かめてください。LIXILの戸先錠の説明書は、まず戸車で建付けを調整し、それでも鍵が掛からない場合に錠受け・錠本体の位置で掛かりを調整する手順を示しています。力任せの施錠は破損を早めるため避けてください。",
  },
  {
    q: "古い引き戸に防犯性の高い鍵を後付けできますか？",
    a: "警視庁は、不正解錠に強いCP部品への交換と補助錠の取り付けを防犯対策に挙げています。ただし戸の素材や状態（反り・建て付け）によって選べる製品や加工の要否が変わるため、戸の状態が悪い場合は建て付けの調整も含めて業者に相談することをおすすめします。賃貸の場合は事前に大家・管理会社の許可を得てください。",
  },
];

const relatedLinks = [
  { href: "/genkan-kagi-atozuke/", label: "玄関の鍵の後付け・補助錠", desc: "ワンドア・ツーロックの考え方と選び方" },
  { href: "/kagi-koukan-timing/", label: "鍵交換のタイミングと目安", desc: "交換を検討すべきサインと考え方" },
  { href: "/joumae-type-zukan/", label: "錠前タイプ図鑑", desc: "錠前の構造と型番確認の基礎知識" },
  { href: "/chintai-bouhan/", label: "賃貸住宅の防犯対策", desc: "賃貸物件で実施できる防犯強化の方法" },
  { href: "/sash-kagi-koukan/", label: "サッシの鍵交換", desc: "窓・勝手口ドア・引戸で替える部品の違い" },
  { href: "/hikido-autolock/", label: "引き戸をオートロックにする方法", desc: "リフォームと後付け電子錠の違い" },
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
    { "@type": "ListItem", position: 2, name: "引き戸（玄関）の鍵交換・後付け" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "引き戸（玄関）の鍵交換・後付けの基礎知識｜引違い戸錠・召合せ錠・戸先錠の違い",
  description: "玄関引き戸の召合せ錠・戸先錠・鎌錠の構造、交換時の採寸ポイント、補助錠後付けによる防犯強化の考え方、業者依頼の判断基準を一般知識として解説します。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-08-10",
  dateModified: "2026-12-02",
};

const SRC_LINK = "underline";
const SRC_NOTE = (
  <>
    出典：<a href="https://www.miwa-lock.co.jp/tec/support/glossary/lock/7.html" target="_blank" rel="noopener noreferrer" className={SRC_LINK}>美和ロック「錠と防犯の用語集：デッドボルト（本締）」</a>／
    <a href="https://assets.lixil.com/content/dam/lixil-assets/manual/oldmpi/2016/MDD_876642.pdf" target="_blank" rel="noopener noreferrer" className={SRC_LINK}>LIXIL「戸先錠・障子建付け 取付け調整説明書」（MAK-373D）</a>／
    <a href="https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html" target="_blank" rel="noopener noreferrer" className={SRC_LINK}>警視庁「侵入窃盗の防犯対策」</a>（いずれも2026年12月2日確認）
  </>
);

export default function HikidoKagiPage() {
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
            <span className="text-text-secondary">引き戸（玄関）の鍵交換・後付け</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            引き戸（玄関）の鍵交換・後付けの基礎知識｜引違い戸錠・召合せ錠・戸先錠の違い
          </h1>
          <p className="text-sm text-text-muted mb-6">最終更新日：2026年12月2日</p>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">引き戸の鍵は、鎌（かま）の形をしたかんぬきを受けに引っ掛けて、戸がスライドしないように固定する仕組みです。</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base mb-3">
              錠前メーカーの美和ロックは用語集で、デッドボルト（本締）を「シリンダーまたはサムターンの回転に連動してケースから突き出す」締まり機構と説明し、<strong>「引き違い戸の鎌もデッドボルトの一種」</strong>としています。いわゆる鎌錠（鎌形錠）は、この鎌が受けに掛かることで施錠されます。
            </p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base mb-3">
              鍵が付く場所は、戸の端の<strong>戸先錠</strong>と、2枚の戸が重なる中央の<strong>召合せ錠</strong>（4枚建ての中央は合掌錠）です。LIXILの引戸の戸先錠の取付け調整説明書は、<strong>まず戸車で建付けを調整し、それでも戸を閉めた状態で鍵が掛からない場合に、錠受けを上下に、錠本体を左右にずらして掛かりを調整する</strong>手順を示し、防犯性を維持するために錠の作動確認と掛かり調整を必ず行うよう求めています。鍵が掛かりにくいときは、錠の故障と決める前に建付けを確かめてください。
            </p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base mb-3">
              開き戸用の錠は引き戸には使えないため、交換は引き戸用の製品から、戸の厚み・ビスピッチ・型番を確認して選びます。補助錠を足して2か所で施錠する考え方は、下の「基礎3」と「手順4」で説明しています。
            </p>
            <p className="text-xs text-text-muted">
              出典：<a href="https://www.miwa-lock.co.jp/tec/support/glossary/lock/7.html" target="_blank" rel="noopener noreferrer" className="underline">美和ロック「錠と防犯の用語集：デッドボルト（本締）」</a>／<a href="https://assets.lixil.com/content/dam/lixil-assets/manual/oldmpi/2016/MDD_876642.pdf" target="_blank" rel="noopener noreferrer" className="underline">LIXIL「戸先錠・障子建付け 取付け調整説明書」（MAK-373D・2016年4月1日発行）</a>（いずれも2026年11月25日確認）
            </p>
          </div>

          {/* 本文解説 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">引き戸の鍵の基礎知識（4つのポイント）</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            引き戸の鍵は、開き戸とは構造がまったく異なります。どこにどのような錠が付いているのかを把握しておくと、交換や防犯強化の相談が具体的に進められます。
          </p>
          <div className="space-y-3 mb-10">
            {basics.map((t, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-4">
                <p className="font-bold text-primary text-sm mb-1.5">
                  <span className="inline-block bg-surface-alt rounded px-2 py-0.5 text-xs font-bold text-text-primary mr-2">基礎{i + 1}</span>
                  {t.title}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_NOTE}</p>

          {/* 自分でできること */}
          <h2 className="text-xl font-bold text-text-primary mb-4">交換・後付けの前に確認する4つの手順</h2>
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
          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_NOTE}</p>

          {/* NG行動 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">引き戸の鍵交換で避けるべき行動</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {ngActions.map((n, i) => (
              <div key={i} className="bg-white rounded-xl border border-red-200 p-5">
                <h3 className="font-bold text-red-700 mb-1.5 text-sm">避けるべき行動：{n.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>

          {/* 業者判断 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">業者に依頼すべきケースと依頼時の注意</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            引き戸の鍵交換は、適合部品の特定・戸の加工・建て付け調整という3つの課題があり、開き戸のシリンダー交換よりも判断が難しい分野です。<strong>型番が特定できない、戸の反りや戸車の摩耗がある、廃番で後継品が見つからない</strong>といった場合は、鍵の専門業者や建具店に依頼することをおすすめします。交換のタイミングの考え方は<a href="/kagi-koukan-timing/" className="text-primary underline">鍵交換のタイミングと目安</a>を、補助錠を含めた後付けの選択肢は<a href="/genkan-kagi-atozuke/" className="text-primary underline">玄関の鍵の後付け・補助錠</a>を参考にしてください。
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mb-10">
            依頼時は、戸の全体・錠の外観・刻印の写真と採寸値を伝えると見積もりの精度が上がります。費用は錠のグレードと加工の有無で変わるため、作業前に部品代・作業費・出張料を含む総額の見積もりを必ずご確認ください。費用の目安は<a href="/ryokin/" className="text-primary underline">鍵開け・鍵交換の料金相場</a>で、依頼先の検討は<a href="/agents/" className="text-primary underline">鍵業者の比較</a>でご確認いただけます。
          </p>

          {/* CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">引き戸の鍵は適合の判断が難しいため、判断に迷う場合は専門業者へご相談ください</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              戸の写真・刻印・採寸値を用意して相談すると、手配が円滑に進みます。作業前に総額の見積もりを確認してから依頼してください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/agents/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">鍵業者を比較する →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場を見る</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">引き戸の鍵のよくある質問</h2>
          <div className="space-y-3 mb-10">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>
          <p className="text-xs text-text-muted -mt-7 mb-10">{SRC_NOTE}</p>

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
