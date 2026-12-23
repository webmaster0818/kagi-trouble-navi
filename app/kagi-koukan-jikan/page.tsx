import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/kagi-koukan-jikan/";
const TITLE = "鍵交換にかかる時間｜作業は20分〜1時間が目安・部品の取り寄せで数週間かかる場合";
const DESC =
  "玄関の鍵交換にかかる時間を、鍵猿・キーレスキューサービス・カギ110番の公式サイトの記載で比較しました。作業時間の目安は20分〜1時間ほどで、オートロック連動の鍵などは部品の納品まで約1カ月かかる場合があります。締め出されているときの解錠の時間や、当日を短く済ませる準備も2026年12月12日に確認して整理しました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月12日確認";

const SRC = {
  zaruChange: "https://sls.co.jp/kagizaru/trouble_type/change/",
  zaruCost: "https://sls.co.jp/kagizaru/trouble/post205/",
  krs: "https://kagiyakeyrescue.com/faq/",
  k110: "https://www.kagi110ban.jp/exchange-soba/",
  rescue: "https://www.kagi110qq.co.jp/",
  goal: "https://www.goal-lock.com/ec/shopping3/faq.html",
  miwa: "https://www.miwa-lock.co.jp/tec/support/duplicatekey.html",
};

const rows: string[][] = [
  ["鍵猿（SLS株式会社）", "おおよそ20分〜1時間ほど", "鍵交換の作業時間として案内"],
  ["キーレスキューサービス（SLS株式会社）", "おおむね30分〜1時間程度", "鍵交換に限らない作業全般の目安。内容によってはさらに時間がかかる"],
  ["カギ110番", "30分ほど", "店舗の出入り口のシリンダー交換1件の施工事例（2026年8月相談）。目安ではなく実例"],
];

const waitRows: string[][] = [
  ["オートロックと連動する鍵（逆マスターキー）", "約1カ月", "鍵猿。シリンダーをメーカーに発注するため"],
  ["ゴールのフレッシュキー（シリンダーを替えずに古い鍵を使えなくする方式）", "注文後2〜3週間", "ゴール。キーチェンジシステム付きのシリンダーに限る"],
  ["美和ロックの純正キーの追加", "一部の鍵で3〜4週間程度", "美和ロック。純正キーは即日対応できない"],
  ["ウェーブキーのシリンダー", "日数の記載なし（取り寄せになる場合がある）", "カギ110番。取り扱いが少なく在庫がないことがあるため"],
];

const faqs: Faq[] = [
  {
    q: "鍵交換は何分くらいで終わりますか？",
    a: "鍵猿は、鍵交換の作業はおおよそ20分〜1時間ほどで完了することが多いとしています。カギ110番の施工事例には、シリンダー交換が30分ほどで終わった例があります（" + CHECKED + "）。業者が到着するまでの時間と、見積もりの時間は別にかかります。",
  },
  {
    q: "当日中に交換してもらえますか？",
    a: "業者に合う部品の在庫があれば、当日中の交換が可能な場合があります。鍵猿は、部品の取り寄せが必要な場合は後日の作業になると案内しています（" + CHECKED + "）。電話の時点で、錠のメーカー名と型番、鍵の形を伝えて、在庫の有無を確認してください。",
  },
  {
    q: "作業中は立ち会いが必要ですか？",
    a: "立ち会える日時で予約してください。鍵猿は、玄関の解錠を伴う場合は本人の立ち会いと、現場の住所と一致する本人確認書類が必要だと案内しています（" + CHECKED + "）。交換だけの場合の扱いは、依頼先に確認してください。",
  },
  {
    q: "マンションの鍵交換は時間がかかりますか？",
    a: "玄関だけの鍵であれば、作業時間の目安は戸建てと変わりません。オートロックと連動している鍵は、シリンダーをメーカーに発注するため、鍵猿は納品まで約1カ月を見ておくよう案内しています（" + CHECKED + "）。分譲・賃貸とも、先に管理会社へ確認してください。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月12日"
      updatedIso="2026-12-12"
      crumbs={[{ name: "玄関の鍵交換はどこに頼む？", href: "/genkan-kagi-koukan-dokoni/" }, { name: "鍵交換にかかる時間" }]}
      answerLead="鍵交換の作業時間は、20分〜1時間ほどが目安です。ただし、合う部品の在庫がない場合は後日の作業になり、オートロックと連動する鍵では部品の納品まで約1カ月かかることがあります。"
      answerBody={
        <>
          <p>
            作業時間は、鍵猿が公式サイトで「おおよそ20分〜1時間ほど」と案内しています。家に入れない状態から依頼する場合は、交換の前に解錠の作業が加わります。予定を立てるときは、到着までの時間、見積もり、解錠、交換、動作確認を合わせて考えてください。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.zaruChange}>鍵猿「鍵の交換」</Ext>（{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "業者の公式サイトにある作業時間の比較",
          body: (
            <>
              <p>当サイトで各社の公式サイトを確認し、作業時間の記載があったものを並べました。鍵猿とキーレスキューサービスは、同じSLS株式会社が運営しています。交換の料金や夜間の加算は<a href="/agents/key-rescue-service/" className="text-primary underline">キーレスキューサービスの料金・対応エリア</a>で説明しています。</p>
              <SimpleTable head={["業者", "作業時間の記載", "記載の範囲"]} rows={rows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.zaruChange}>鍵猿「鍵の交換」</Ext>、<Ext href={SRC.krs}>キーレスキューサービス「よくある質問」</Ext>、<Ext href={SRC.k110}>カギ110番「玄関の鍵交換費用」</Ext>（いずれも{CHECKED}）。キーレスキューサービスとカギ110番は、当サイトの広告掲載先です。
              </p>
            </>
          ),
        },
        {
          h2: "部品の取り寄せで日数がかかる場合",
          body: (
            <>
              <p>部品の取り寄せが必要になると、作業時間とは別に日数がかかります。公式サイトに日数や取り寄せの記載があったものをまとめました。</p>
              <SimpleTable head={["鍵の種類・方法", "かかる期間", "案内元と理由"]} rows={waitRows} />
              <p>
                鍵猿は、オートロック連動の鍵の納品を待つ間の方法として、玄関だけを一般的なシリンダーに替え、エントランス用と玄関用の2本の鍵を持つ対応を挙げています。鍵を落とした場合など、急いで玄関の鍵を替えたいときは、管理会社に確認したうえで業者に相談してください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.zaruChange}>鍵猿「鍵の交換」</Ext>、<Ext href={SRC.goal}>ゴール「よくあるご質問」</Ext>、<Ext href={SRC.miwa}>美和ロック「合鍵の作製」</Ext>、<Ext href={SRC.k110}>カギ110番「玄関の鍵交換費用」</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "締め出されているときは解錠の時間が加わる",
          body: (
            <>
              <p>
                鍵猿は、ドアが開けられない状態では鍵を付け替えられないため、解錠してから交換の作業になると説明しています。解錠にかかる時間は、鍵のレスキューが、鍵の種類や状況にもよるものの、5分〜15分程度でほとんどの鍵を解錠できるとしています。
              </p>
              <p>
                解錠には本人確認書類が必要です。手元にない場合は、電話の時点で伝えてください。家に入れないときの連絡先の順番は<a href="/shimedashi/" className="text-primary underline">締め出されたときの対処法</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.zaruChange}>鍵猿「鍵の交換」</Ext>、<Ext href={SRC.rescue}>鍵のレスキュー公式サイト</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "当日の時間を短くするための準備",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>ドアを開けたときに見える錠の側面の板を撮影し、メーカー名と型番を電話で伝える</li>
                <li>鍵の形（ギザギザ、くぼみのあるディンプルなど）と、鍵穴の数を伝える</li>
                <li>替えたい鍵の種類と本数を、事前に決めておく</li>
                <li>賃貸住宅・分譲マンションは、管理会社への確認を依頼の前に済ませる</li>
                <li>見積もりは総額で確認し、作業時間の見込みもあわせて聞く</li>
              </ul>
              <p>
                鍵穴が2つあるドアは、交換する箇所も2つになります。依頼先の選び方は<a href="/genkan-kagi-koukan-dokoni/" className="text-primary underline">玄関の鍵交換はどこに頼む？</a>、費用は<a href="/ryokin/" className="text-primary underline">鍵の料金</a>、自分で交換する場合は<a href="/cylinder-koukan-diy/" className="text-primary underline">シリンダー交換を自分で行う方法</a>をご覧ください。
              </p>
            </>
          ),
        },
      ]}
      faqTitle="鍵交換にかかる時間のよくある質問"
      faqs={faqs}
      related={[
        { href: "/genkan-kagi-koukan-dokoni/", label: "玄関の鍵交換はどこに頼む？", desc: "住まい別の連絡先" },
        { href: "/kagi-koukan-timing/", label: "鍵交換のタイミング", desc: "いつ替えるかの判断" },
        { href: "/ryokin/", label: "鍵の料金", desc: "業者別の公式料金" },
        { href: "/bunjo-mansion-kagi-koukan/", label: "分譲マンションの鍵交換", desc: "管理規約とオートロック連動" },
      ]}
    />
  );
}
