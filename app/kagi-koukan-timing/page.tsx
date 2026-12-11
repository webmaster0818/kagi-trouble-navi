import type { Metadata } from "next";

const SITE = "https://kagi-trouble-navi.com";
const PATH = "/kagi-koukan-timing/";
const UPDATED = "2026年12月11日";
const CHECKED = "2026年12月11日";

const SRC = {
  npaTeguchi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html",
  npaMiyaburi: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_1_main.html",
  npa5fun: "https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_3_main.html",
  npaCp: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_c_1_main.html",
  npaCpParts: "https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_1_main.html",
  mlitHikkoshi: "https://www.mlit.go.jp/report/press/jidosha04_hh_000324.html",
  mlitGuideline: "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000020.html",
  mlitGuidelinePdf: "https://www.mlit.go.jp/common/001016469.pdf",
  mlitKeiyakuPdf: "https://www.mlit.go.jp/common/001479827.pdf",
  miwaFront: "https://www.miwa-lock.co.jp/tec/support/glossary/lock/6.html",
};

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="nofollow noopener" className="text-primary underline">
      {children}
    </a>
  );
}

export const metadata: Metadata = {
  title:
    "鍵交換・防犯見直しのベストタイミング｜引越しシーズンの混雑と料金 | 鍵トラブルナビ",
  description:
    "鍵交換や防犯の見直しに適した時期を、引越しシーズン(2〜4月)の混雑・料金の傾向と、警察庁の侵入窃盗統計をもとに解説します。引越し直後の鍵交換の必要性、空き巣に狙われやすい侵入口、防犯の確認ポイントまで掲載しています（統計の確認日：2026年12月11日）。",
  alternates: { canonical: `${SITE}${PATH}` },
};

const checkPoints = [
  "短時間の外出でも施錠を徹底する（警察庁の統計で、住宅対象侵入窃盗の侵入手口は「無締り（施錠のし忘れ）」が最も多いため）",
  "帰省・旅行などで家を長期に空ける前は、玄関・窓の施錠と補助錠を点検する",
  "緊急でない鍵交換は、鍵業者が混み合う2〜4月の繁忙期を避けると、予約が取りやすく複数社の見積もりも比較しやすい",
];

const seasons = [
  {
    label: "1〜3月・引越しの前",
    body:
      "新居に入る前に、入居時に鍵が取り替えられるかを管理会社・大家に確認します。" +
      "国土交通省のガイドラインは、入居者の入れ替わりに伴う鍵の取替え（破損・紛失のない場合）を、貸主の負担とすることが妥当としています。",
  },
  {
    label: "3〜4月・引越しが集中する時期",
    body:
      "国土交通省は、引越しの依頼が例年3月から4月にかけて集中し、3月の引越件数は通常月の約2倍だとして、時期の分散を呼びかけています。" +
      "鍵業者の予約の空き状況は業者ごとに異なるため、依頼先に問い合わせて確かめてください。",
  },
  {
    label: "5〜6月・急ぎでない鍵の見直し",
    body:
      "引越しの集中する3〜4月を外して、古い錠の交換を計画できます。" +
      "交換先は、警察庁などの官民合同会議が「侵入までに5分以上」などの防犯性能を確かめたCP部品（下記）かどうかを目安にします。",
  },
  {
    label: "7〜8月・長期不在の前",
    body:
      "警察庁は、侵入者は留守かどうかを下見で確かめることが多く、郵便受けに新聞や手紙が溜まっているのも危険だとして、旅行などで留守にする場合は新聞を止めるよう案内しています。" +
      "出発前に玄関・窓の施錠を確かめます。",
  },
  {
    label: "12〜1月・年末年始",
    body:
      "帰省などで家を空ける前は、夏と同じく郵便物と施錠を確かめます。" +
      "年末年始の受付時間や料金は鍵業者ごとに異なるため、依頼する前に各社の公式で確認してください。",
  },
];

const faqs = [
  {
    q: "鍵交換をするならいつがベストタイミングですか？",
    a:
      "①引越し（入居）時、②防犯性の低い古い鍵を長年使っている場合、③鍵の紛失・盗難のおそれがある場合が代表的なタイミングです。" +
      "緊急でない場合は、国土交通省が引越しの依頼が集中すると案内している3〜4月を外して計画できます。鍵業者の空き状況は依頼先に確かめてください。",
  },
  {
    q: "引越しシーズンは鍵交換の料金が高くなりますか？",
    a:
      "鍵業者の料金が季節で変わるかどうかは、業者ごとの料金表と見積もりで確かめてください。" +
      "国土交通省は引越しサービスについて、最繁忙期を避けた利用者から「引越代金が安くなった」「予約が取りやすくなった」との声があったと紹介しています（令和7年2月12日発表）。",
  },
  {
    q: "引越し直後は必ず鍵交換したほうがよいですか？",
    a:
      "賃貸では、まず入居時に鍵が取り替えられているかを管理会社・大家に確認してください。" +
      "国土交通省の「原状回復をめぐるトラブルとガイドライン」は、入居者の入れ替わりに伴う鍵の取替え（破損・紛失のない場合）を貸主の負担とすることが妥当としています。" +
      "ただし、すでに結んだ契約は契約内容に沿った取扱いが原則とされているため、契約書の費用負担の条項もあわせて確かめます。",
  },
  {
    q: "空き巣に狙われやすいのはどこですか？",
    a:
      "警察庁の統計（令和7年）では、侵入口は一戸建住宅で「窓」が57.9％、共同住宅では「表出入口」が3階建以下で50.7％、4階建以上で65.4％と最も多くなっています。" +
      "侵入手口は、一戸建住宅でガラス破り42.2％・無締り41.5％、共同住宅（3階建以下）で無締り47.4％です。",
  },
  {
    q: "防犯の見直しは何から始めればよいですか？",
    a:
      "警察庁は、いずれの形態の住宅でも無締りでの被害が多いとして、出入口や窓に確実に施錠する習慣を勧めています。" +
      "あわせて、防犯性能の高い建物部品（CP部品）の活用、補助錠の取り付け（ワンドア・ツーロック）などを手口ごとの対策として挙げています。鍵の交換や補助錠の設置は鍵業者に相談できます。",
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
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "鍵交換・防犯見直しのベストタイミング" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "鍵交換・防犯見直しのベストタイミング｜引越しシーズンの混雑と料金",
  description: "鍵交換や防犯見直しの最適な時期を、引越しシーズンの混雑傾向と警察庁の侵入窃盗統計をもとに解説します。",
  author: { "@type": "Organization", name: "鍵トラブルナビ編集部" },
  publisher: { "@type": "Organization", name: "鍵トラブルナビ" },
  datePublished: "2026-07-07",
  dateModified: "2026-12-11",
};

export default function TimingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />


      <main className="flex-1">
        <div className="bg-surface-alt border-b border-black/5">
          <div className="max-w-4xl mx-auto px-4 py-3 text-xs text-text-muted">
            <a href="/" className="hover:text-primary">ホーム</a>
            <span className="mx-1.5">/</span>
            <span className="text-text-secondary">鍵交換・防犯見直しのベストタイミング</span>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 leading-snug">
            鍵交換・防犯見直しのベストタイミング｜引越しシーズンの混雑と料金
          </h1>
          <p className="text-sm text-text-muted mb-1">最終更新日：{UPDATED}</p>
          <p className="text-xs text-text-muted mb-6">統計・情報の確認日：{CHECKED}</p>

          {/* 防犯の確認ポイント */}
          <div className="bg-secondary/10 border border-secondary/30 rounded-2xl p-5 sm:p-6 mb-8">
            <p className="font-bold text-primary mb-2">時期を問わない防犯の確認ポイント</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-text-secondary leading-relaxed">
              {checkPoints.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          {/* AEO 即答 */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-6 mb-10">
            <p className="font-bold text-primary mb-2">鍵交換・防犯見直しのタイミングの要点</p>
            <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
              鍵交換の代表的なタイミングは<strong>①引越し（入居）時、②防犯性の低い古い鍵を長年使っているとき、③鍵の紛失・盗難のおそれがあるとき</strong>です。緊急でない場合は、鍵業者・引越し業者が混み合う<strong>2〜4月の繁忙期は避け、5〜6月や11月などの閑散期</strong>に依頼すると予約が取りやすく、複数社の見積もりを比較しやすくなります。防犯面では、警察庁の統計で侵入手口の最多が「無締り（施錠のし忘れ）」であることから、まずは<strong>確実に施錠する習慣を付けること</strong>を最優先としてください。
            </p>
          </div>

          {/* 引越しシーズン */}
          <h2 className="text-xl font-bold text-text-primary mb-4">引越しシーズン（3〜4月）と鍵交換の時期</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
            国土交通省は、引越しの依頼が例年<strong>3月から4月にかけて集中</strong>し、<strong>3月の引越件数は通常月の約2倍</strong>だとして、引越時期の分散を呼びかけています。
            最繁忙期を避けた利用者からは「予約が取りやすくなった」「引越代金が安くなった」との声があったと紹介しています（いずれも引越しサービスについての発表です）。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
            鍵業者の予約の空き状況や料金は業者ごとに異なります。急ぎでない鍵の見直しは、引越しと同じ時期に重ねずに計画し、複数社の見積もりを比べてから依頼してください。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<Ext href={SRC.mlitHikkoshi}>国土交通省「引越時期の分散に御協力をお願いします！～３月の引越件数は通常月の約２倍！混雑時期を外してスムーズな引越を～」</Ext>（令和7年2月12日発表・{CHECKED}確認）
          </p>

          {/* 季節カレンダー */}
          <h2 className="text-xl font-bold text-text-primary mb-4">時期別・鍵と防犯の見直しカレンダー</h2>
          <div className="space-y-3 mb-10">
            {seasons.map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-black/10 p-5">
                <h3 className="font-bold text-primary mb-1.5">{s.label}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted -mt-7 mb-10">
            出典：<Ext href={SRC.mlitHikkoshi}>国土交通省「引越時期の分散に御協力をお願いします！」</Ext>、<Ext href={SRC.mlitGuidelinePdf}>同「原状回復をめぐるトラブルとガイドライン（再改訂版）」</Ext>、
            <Ext href={SRC.npaMiyaburi}>警察庁「住まいる防犯110番」侵入者プロファイリング～心理と行動①</Ext>、<Ext href={SRC.npaCp}>同「防犯性能の高い建物部品の開発・普及に関する官民合同会議」</Ext>（いずれも{CHECKED}確認）
          </p>

          {/* 統計 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">空き巣に狙われやすい侵入口（警察庁の統計）</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            警察庁「住まいる防犯110番」の令和7年の統計では、住宅への侵入窃盗の侵入口は、<strong>一戸建住宅で「窓」が57.9％（7,957件）</strong>と最も多く、
            共同住宅では<strong>「表出入口」が3階建以下で50.7％、4階建以上で65.4％</strong>と最も多くなっています。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            侵入手口は、一戸建住宅で<strong>ガラス破り42.2％・無締り41.5％</strong>、共同住宅（3階建以下）で<strong>無締り47.4％</strong>、共同住宅（4階建以上）で<strong>無締り39.5％・合かぎ24.6％</strong>です。
            3つの形態の件数を合わせると、無締り7,601件、ガラス破り6,472件の順になります。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            警察庁は、いずれの形態の住宅でも無締りでの被害が多いとして、出入口や窓に確実に施錠する習慣を勧めています。ガラス破りやドア錠破りの被害も多いため、防犯性能の高い建物部品（CP部品）の活用も挙げています。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<Ext href={SRC.npaTeguchi}>警察庁「住まいる防犯110番」手口で見る侵入犯罪の脅威</Ext>（令和7年の図・{CHECKED}確認）。合計件数は図の件数を当サイトで足したものです。
          </p>

          {/* 賃貸の費用負担 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">賃貸の鍵交換：費用負担の一般的な考え方</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            国土交通省の「原状回復をめぐるトラブルとガイドライン（再改訂版）」は、<strong>鍵の取替え（破損、鍵紛失のない場合）</strong>について、
            入居者の入れ替わりによる物件管理上の問題であり、<strong>賃貸人（貸主）の負担とすることが妥当</strong>と考えられるとしています。
            一方で同省は、すでに賃貸借契約を結んでいる場合は<strong>契約内容に沿った取扱いが原則</strong>としています。契約前・入居時に費用負担の条項を確認してください。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            同じガイドラインは、<strong>鍵の紛失や不適切な使用による破損</strong>での取替えは、賃借人（借主）の負担と判断される場合が多いとしています。
            紛失の場合の負担の単位はシリンダーの交換で、経過年数は考慮しないとされています。鍵をなくしたときは、早めに管理会社・大家へ連絡してください。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            また、国土交通省の賃貸住宅標準契約書（平成30年3月版）第8条第2項は、借主が貸主の書面による承諾を得ずに、本物件の改造や模様替えなどを行ってはならないと定めています。
            防犯のために自分で鍵を替えたい場合も、自分の契約書を確認し、先に管理会社・大家へ相談してください。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<Ext href={SRC.mlitGuideline}>国土交通省「『原状回復をめぐるトラブルとガイドライン』について」</Ext>、
            <Ext href={SRC.mlitGuidelinePdf}>同「原状回復をめぐるトラブルとガイドライン（再改訂版）」（PDF）</Ext>、
            <Ext href={SRC.mlitKeiyakuPdf}>同「賃貸住宅標準契約書 平成30年3月版・連帯保証人型」（PDF）</Ext>（いずれも{CHECKED}確認）
          </p>

          {/* 鍵の種類別 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵の種類別の防犯性と交換先の選び方</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
            鍵交換の効果を高めるには、「どの鍵からどの鍵へ替えるか」が重要です。代表的な種類と防犯性の目安は次のとおりです。
          </p>
          <div className="space-y-3 mb-4">
            <div className="bg-white rounded-xl border border-black/10 p-5">
              <h3 className="font-bold text-primary mb-1.5">ディスクシリンダー錠（旧型）</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                鍵の両側にギザギザの刻みがある旧型のシリンダーです。警察庁は、ピッキング手口に対応した錠でなければ<strong>1分もかからず開錠される</strong>としています。
                今の錠がどの程度の防犯性能かは、フロントの刻印（メーカー名・型式）から確かめ、長年使っている場合は時期を選んで計画的に交換を検討します。
              </p>
            </div>
            <div className="bg-white rounded-xl border border-black/10 p-5">
              <h3 className="font-bold text-primary mb-1.5">ディンプルキー（代表的な交換先）</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                鍵の表面に深さの異なる複数のくぼみ（ディンプル）がある鍵で、古いディスクシリンダーからの交換先として選ばれることがあります。
                防犯性能は製品ごとに異なるため、ディンプルキーかどうかだけで判断せず、次のCP部品かどうかや、メーカーが表示する防犯性能を確かめます。
              </p>
            </div>
            <div className="bg-white rounded-xl border border-black/10 p-5">
              <h3 className="font-bold text-primary mb-1.5">CP認定錠という判断基準</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                警察庁・国土交通省・経済産業省と民間団体による「防犯性能の高い建物部品の開発・普及に関する官民合同会議」は、防犯性能試験で<strong>「侵入までに5分以上の時間を要する」</strong>など一定の防犯性能があると評価された建物部品（防犯建物部品）を目録で公表しています。
                警察庁によると、防犯建物部品は令和8年3月末現在で17種類3,545品目です。錠前・シリンダーを選ぶときの目安になります。
              </p>
            </div>
          </div>
          <p className="text-xs text-text-muted mb-10">
            出典：<Ext href={SRC.npaTeguchi}>警察庁「住まいる防犯110番」手口で見る侵入犯罪の脅威</Ext>、
            <Ext href={SRC.npaCp}>同「防犯性能の高い建物部品の開発・普及に関する官民合同会議」</Ext>、<Ext href={SRC.miwaFront}>美和ロック「錠と防犯の用語集」フロント（面座）</Ext>（いずれも{CHECKED}確認）。具体的な製品選定は鍵業者に相談してください。
          </p>

          {/* 防犯強化 */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵交換とあわせて検討する防犯強化</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            鍵交換のタイミングは、玄関まわりの防犯を全体的に見直す機会になります。警察庁は、ドア錠破り・戸外しの対策として<strong>補助錠の取り付け（ワンドア・ツーロック）</strong>とドア枠へのガードプレートの取り付けを挙げています。
            また、侵入に5分かかると侵入者の約7割はあきらめ、10分以上かかるとほとんどがあきらめるといわれるとして、「侵入に時間をかけさせる」ことを大きなポイントにしています。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            「サムターン回し」は、ドアの外側からドリルで穴を開ける、壊したドアスコープや取り外したドアノブの穴、ドアと壁の隙間から特殊工具を入れるなどして、室内側のつまみ（サムターン）を回す手口です。
            警察庁は、防犯建物部品の例として、施錠式やツーアクション式など耐サムターン回し性能の高いサムターンを紹介しています。対策の詳細は<a href="/thumb-turn-taisaku/" className="text-primary underline">サムターン回し対策</a>にまとめています。
          </p>
          <p className="text-xs text-text-muted mb-10">
            出典：<Ext href={SRC.npaTeguchi}>警察庁「住まいる防犯110番」手口で見る侵入犯罪の脅威</Ext>、<Ext href={SRC.npa5fun}>同「侵入者プロファイリング～心理と行動③」</Ext>、
            <Ext href={SRC.npaCpParts}>同「防犯性能の高い建物部品の紹介」</Ext>（いずれも{CHECKED}確認）
          </p>

          {/* 業者依頼の流れ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">鍵交換を業者に依頼する場合の流れ</h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-3">
            鍵交換を業者に依頼する場合の一般的な流れは次のとおりです。まず<strong>①今付いている錠前の型番を確認</strong>します。美和ロックの用語集によると、錠のケース先端の板（フロント）にメーカー名や型式記号が刻印されており、交換時や故障時に確認する箇所です。次に<strong>②見積もりを取り、「部品代＋作業費＋出張料」を含む総額で確認</strong>します。合計金額と追加料金の有無は、依頼する前に確認してください。<strong>③作業の所要時間</strong>は、シリンダーだけの交換か錠前ごとの交換かなどで変わるため、見積もりの際にあわせて確かめます。
          </p>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
            なお、<strong>同一型番のシリンダーへの交換であればDIYも不可能ではありません</strong>。ただし、型番の読み違いやドア厚・ビスピッチの採寸ミスで部品が合わず、買い直しになるケースもあります。防犯性を上げたい場合や型番が特定できない場合は、業者に相談するほうが確実です。料金の目安や業者選びは以下のページで詳しく解説しています。
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">鍵交換の料金相場を見る</a>
            <a href="/agents/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">鍵業者を比較する</a>
          </div>

          {/* 内部リンク */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-text-primary mb-2">鍵交換・防犯対策を業者に相談する</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              鍵交換や補助錠の設置は鍵業者に相談できます。料金は業者・鍵の種類で異なるため、対応エリア・到着スピード・見積もりの明確さもあわせて比較してください。
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/ryokin-index/" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">業者別の料金インデックスを見る →</a>
              <a href="/ryokin/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">料金相場の目安</a>
              <a href="/agents/" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">鍵業者を比較する</a>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-xl font-bold text-text-primary mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-black/10 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium text-text-primary text-sm">Q. {f.q}</summary>
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed">A. {f.a}</div>
              </details>
            ))}
          </div>

          {/* 関連する解説 */}
          <h2 className="text-xl font-bold text-text-primary mt-10 mb-4">関連する解説</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/genkan-kagi-koukan-dokoni/", label: "玄関の鍵交換はどこに頼む？" },
              { href: "/ikkodate-kagi-koukan/", label: "一戸建ての鍵交換で確認すること" },
              { href: "/disc-cylinder/", label: "ディスクシリンダーとは（見分け方と後継品）" },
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
