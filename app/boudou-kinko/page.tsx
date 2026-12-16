import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/boudou-kinko/";
const TITLE = "防盗金庫とは｜TL・TRTL・TS-15の等級の見方と、認定品1,120型式のうち61型式という割合";
const DESC =
  "防盗金庫は、工具による破壊に規定の時間耐えることを試験で確かめた金庫です。TL・TRTL・TS-15の等級の違いと、金庫の業界団体である日セフ連の型式認定一覧（2026年5月現在）を当サイトで集計した等級別の型式数、家庭で検討するときの確認項目を掲載しています。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月17日確認";

const SRC = {
  boutou: "https://www.nihon-safe.jp/capability/boutou_kinko.html",
  kind: "https://www.nihon-safe.jp/capability/",
  mark: "https://www.nihon-safe.jp/capability/kinou_hyouji.html",
  list: "https://www.nihon-safe.jp/capability/nintei_list.html",
  jis: "https://www.nihon-safe.jp/pdf/JIS_nintei_list_v4.pdf",
  hijis: "https://www.nihon-safe.jp/pdf/hiJIS_nintei_list_v4.pdf",
  mochi: "https://www.nihon-safe.jp/pdf/mochisari-3.pdf",
  qa: "https://www.nihon-safe.jp/topic/qanda.html",
};

const gradeRows: string[][] = [
  ["TRTL-60", "耐溶断・耐工具", "60分", "2型式"],
  ["TRTL-30", "耐溶断・耐工具", "30分", "24型式"],
  ["TRTL-15", "耐溶断・耐工具", "15分", "0型式"],
  ["TL-60", "耐工具", "60分", "0型式"],
  ["TL-30", "耐工具", "30分", "29型式"],
  ["TL-15", "耐工具", "15分", "6型式"],
  ["TS-15", "耐火金庫に適用する耐破壊性能（バールが中心）", "15分", "490型式"],
  ["防盗性能の表示なし", "耐火性能のみ", "―", "569型式"],
];

const fixRows: string[][] = [
  ["敷板に固定し、敷板も床に固定", "◎", "◎", "床の条件により、アンカー固定ができない場合がある"],
  ["金庫を敷板へ固定", "―", "◎", "溶接する方法と、溶接しない方法がある"],
  ["金庫と床面をアンカー固定", "○", "―", "床の条件により、施工できない場合がある"],
  ["アラーム装置の取付", "○", "―", "移動・衝撃・傾きなどで警報が鳴る"],
];

const faqs: Faq[] = [
  {
    q: "防盗金庫は火事のときも中身を守れますか？",
    a: "日セフ連は、防盗金庫は耐火性能も備えるものとしています。2026年5月現在の認定一覧では、TLまたはTRTLの表示がある61型式のすべてに、2時間または3時間の耐火性能の表示がありました。耐火性能のない「防盗庫」は別の製品ですので、購入前に耐火の表示も確認してください（" + CHECKED + "）。",
  },
  {
    q: "TS-15の金庫は防盗金庫ですか？",
    a: "日セフ連は、TS-15をJIS S 1037で耐火金庫に適用する耐破壊性能と説明しています。試験は、施錠装置への攻撃と、扉のこじ開けなどの2系列です。庫内に侵入口を開ける試みまで含む3系列で試験するTL・TRTLとは区分が異なります（" + CHECKED + "）。",
  },
  {
    q: "等級の数字は、泥棒が開けるまでの時間という意味ですか？",
    a: "試験で攻撃を続けた正味の時間です。工具の準備や交換、金庫の移動、作業員の休憩の時間は含まれません。実際の犯行で同じ時間だけ持ちこたえることを約束する数字ではないため、置き場所や警報装置と合わせて考えます（" + CHECKED + "）。",
  },
  {
    q: "防盗金庫の鍵をなくしたときは、どこに連絡しますか？",
    a: "日セフ連は、まず購入先に連絡して指示を受けるよう案内しています。購入先が分からない場合は、日セフ連が相談先になります（" + CHECKED + "）。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月17日"
      updatedIso="2026-12-17"
      crumbs={[{ name: "金庫が開かない時の対処法", href: "/kinko-kaijo/" }, { name: "防盗金庫とは" }]}
      answerLead="防盗金庫は、ドリルやハンマーなどの工具、ガスによる溶断といった破壊行為に、規定の時間耐えることを試験で確かめた金庫です。扉などに付くTLまたはTRTLのマークで見分けます。"
      answerBody={
        <>
          <p>
            TLは工具による攻撃、TRTLは工具に溶断を加えた攻撃への強さを表し、後ろの数字は試験時間（分）です。日本セーフ・ファニチュア協同組合連合会（日セフ連）の認定一覧を当サイトで数えたところ、TL・TRTLの表示がある製品は1,120型式のうち61型式（約5％）でした。一般に売られている金庫の多くは、火災への備えを中心とした耐火金庫です。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.boutou}>日セフ連「防盗金庫について」</Ext>、<Ext href={SRC.list}>同「金庫の認定品リスト」</Ext>（2026年5月現在の一覧・{CHECKED}）。型式数と割合は当サイトの集計です
          </p>
        </>
      }
      sections={[
        {
          h2: "防盗性能の等級と、認定一覧に載っている型式数",
          body: (
            <>
              <SimpleTable head={["表示", "試験の種類", "試験時間", "認定一覧の型式数"]} rows={gradeRows} />
              <p>
                TRTL-15とTL-60は、規格に等級があるものの、現在の一覧に該当する型式が見当たりません。防盗金庫を探すと、実際の候補はTL-30とTRTL-30が中心になります。
              </p>
              <p>
                同じ構造の製品が、複数の会社からそれぞれの型式で登録されている場合があります。表の数は一覧の行数であり、構造の異なる製品の種類の数ではありません。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.boutou}>日セフ連「防盗金庫について」</Ext>、<Ext href={SRC.jis}>同「JIS認証製品 型式認定一覧表」（PDF・298型式）</Ext>、<Ext href={SRC.hijis}>同「非JIS認証製品 型式認定一覧表」（PDF・822型式）</Ext>（いずれも2026年5月現在・{CHECKED}）。型式数は2つの一覧を当サイトが合算したものです
              </p>
            </>
          ),
        },
        {
          h2: "TLとTS-15では、試験の範囲が違います",
          body: (
            <>
              <p>
                防盗金庫の試験は、次の3つの攻撃をそれぞれ規定の時間行います。
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>施錠装置への攻撃</li>
                <li>扉をこじ開ける試みと、かんぬきを開放する試み</li>
                <li>庫内に侵入口を開ける試み</li>
              </ul>
              <p>
                TS-15で行うのは、このうち最初の2つです。使う工具も特定のものに限られます。商品説明に「防盗性能試験合格」とだけ書かれている場合は、マークの文字がTSかTLかを確かめてください。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.boutou}>日セフ連「防盗金庫について」試験方法</Ext>、<Ext href={SRC.mark}>同「性能表示マーク等」</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "家庭で防盗金庫を検討する目安",
          body: (
            <>
              <p>
                保管する物の中心が権利証や契約書であれば、優先するのは耐火性能です。まとまった現金や貴金属を自宅に置く事情があるときに、防盗金庫が選択肢になります。銀行の貸金庫などに預けられる物は、自宅に置かないことも検討してください。
              </p>
              <p>
                書類用の耐火金庫で足りる場合の選び方は、<a href="/taika-kinko-katei/" className="text-primary underline">家庭用の耐火金庫の選び方</a>で、耐火時間・庫内温度・製造後の年数に分けて説明しています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.kind}>日セフ連「金庫の賢い選び方」</Ext>（{CHECKED}）。保管する物ごとの考え方は当サイトの整理です
              </p>
            </>
          ),
        },
        {
          h2: "等級が高くても、持ち去りへの対策は別に必要です",
          body: (
            <>
              <p>
                日セフ連の資料では、金庫盗難の約50％が「扉こじ開け」、約15％が「持ち去り」です。TL・TRTLは壊されにくさの等級で、金庫ごと運び出されることを防ぐ表示ではありません。購入時に、次のような固定の方法を販売店と相談します。
              </p>
              <SimpleTable head={["対策", "移動を防ぐ", "搬出を防ぐ", "施工前の確認"]} rows={fixRows} />
              <p className="text-xs text-text-muted">
                ◎は効果的、○は効果がある、―は資料に印がない項目です。資料は、これらの対策を「持ち去りを完全に阻止するものではない」としています。出典：<Ext href={SRC.mochi}>日セフ連「耐火金庫・防盗金庫持ち去り対策ガイドライン」（PDF）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "購入前に販売店へ確認すること",
          body: (
            <>
              <ul className="list-disc pl-5 space-y-1">
                <li>型式が日セフ連の認定一覧に載っているか、表示の等級は何か</li>
                <li>耐火性能の時間と、製造年</li>
                <li>本体の重さに、置く部屋の床が耐えられるか</li>
                <li>搬入の経路と、将来の処分の引き受け</li>
                <li>鍵を紛失した場合の連絡先と、番号を変更する手順</li>
              </ul>
              <p>
                中古品は、前の所有者が同じ鍵を持っていたり、番号を知っていたりする可能性があるため、日セフ連は錠前やダイヤル錠の交換が望まれるとしています。
              </p>
              <p className="text-xs text-text-muted">
                出典：中古品の注意は<Ext href={SRC.qa}>日セフ連「金庫Q&amp;A」</Ext>（{CHECKED}）。確認項目は当サイトがまとめたものです
              </p>
            </>
          ),
        },
      ]}
      faqTitle="防盗金庫についてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/taika-kinko-katei/", label: "家庭用の耐火金庫の選び方", desc: "耐火時間・書類用とデータ用の違い" },
        { href: "/kinko-kaijo/", label: "金庫が開かない時の対処法", desc: "電池切れ・番号忘れ・鍵の紛失" },
        { href: "/kinko-shobun/", label: "古い金庫の処分方法", desc: "買い替えるときの引き取り先" },
        { href: "/kodate-bouhan/", label: "一戸建ての防犯対策", desc: "金庫の前に見直す窓と玄関" },
      ]}
    />
  );
}
