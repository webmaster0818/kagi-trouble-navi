import type { Metadata } from "next";
import SimpleArticle, { Ext, type Faq } from "@/components/SimpleArticle";
import SimpleTable from "@/components/SimpleTable";

const PATH = "/handle-lock/";
const TITLE = "ハンドルロックの解除方法｜車の鍵が回らないとき・プッシュスタートが反応しないときの手順（トヨタ・スズキ・ダイハツ）";
const DESC =
  "ハンドルロックは、ハンドルを左右に動かしながら鍵を回す（プッシュスタートの車はエンジンスイッチを押す）と解除できます。トヨタ・スズキ・ダイハツの公式資料を2026年12月16日に確認し、解除の手順、かかる条件、解除できないときの確認項目、バイクのハンドルロックの役割を表にまとめました。";

export const metadata: Metadata = {
  title: `${TITLE} | 鍵トラブルナビ`,
  description: DESC,
  alternates: { canonical: `https://kagi-trouble-navi.com${PATH}` },
};

const CHECKED = "2026年12月16日確認";

const SRC = {
  toyotaFaq: "https://toyota.jp/faq/show/2383.html",
  yarisKey: "https://manual.toyota.jp/yaris/2207/cv/ja_JP/contents/vhch04se020401.php",
  yarisPush: "https://manual.toyota.jp/yaris/2207/cv/ja_JP/contents/vhch04se020402.php",
  suzuki: "https://www.suzuki.co.jp/car/owners_manual/data/pdf/Web99011-77R42-000.pdf",
  daihatsu: "https://www.daihatsu.co.jp/service/torisetu/move/pdf/move_full_2607.pdf",
  mpdCar: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/guard/car_bohan.html",
  mpdBike: "https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/guard/outobay.html",
};

const unlockRows: string[][] = [
  ["トヨタ（よくあるご質問）", "ハンドルを右、もしくは左に回しながら、同時にキーを回す", "ハンドルを右、もしくは左に回しながら、パワースイッチを押す"],
  ["スズキ ジムニー／ジムニーシエラ", "（解除手順の個別の記載は確認できず）", "ハンドルを左右に軽く動かしながら、エンジンスイッチを押す"],
  ["ダイハツ ムーヴ", "ハンドルを左右に動かしながら、エンジンスイッチを回す", "（キーフリーシステム装着車の解除手順は確認できず）"],
];

const lockRows: string[][] = [
  ["ダイハツ ムーヴ（キーを差す車）", "エンジンスイッチからキーを抜いて、ハンドルを左右どちらかに動かしたとき"],
  ["スズキ ジムニー（キーを差す車）", "エンジンスイッチをLOCK（OFF）にしてキーを抜いたとき"],
  ["スズキ ジムニー（プッシュスタートの車）", "エンジンスイッチをLOCK（OFF）にもどし、いずれかのドアを開閉したとき"],
  ["トヨタ ヤリス マニュアル車（プッシュスタートの車）", "エンジンスイッチをOFFにしたあとにドアを開閉したとき"],
];

const checkRows: string[][] = [
  ["シフトレバー", "オートマチック車はPに入っているか。ヤリスのマニュアル車はNにあることを確認してから操作する", "トヨタ・ダイハツ"],
  ["画面のメッセージ", "「ハンドルを左右に回しながら…」の表示は解除できていない合図。「ステアリングロック要点検」は異常が考えられるため、販売店で点検を受ける", "スズキ"],
  ["バッテリー", "エンジンがかからないときの確認項目として、ハンドルロックと並べてバッテリーあがりを挙げている", "ダイハツ"],
  ["スイッチの押し方", "短く確実に押せていないと、モードの切りかえやエンジンの始動ができない場合がある", "トヨタ"],
  ["電波の影響", "強い電波やノイズの影響を受けると、電源の切替えやエンジンの始動ができない場合がある", "スズキ"],
];

const faqs: Faq[] = [
  {
    q: "ハンドルロックがかかるのは故障ですか？",
    a: "故障とは限りません。ダイハツ ムーヴの取扱説明書は、エンジンを止めたあとにハンドルが回せなくなった場合について、盗難防止のため、キーをエンジンスイッチから抜くとロックされると説明しています（キーを差す車の場合。" + CHECKED + "）。",
  },
  {
    q: "ハンドルは、どちらの向きに動かせばよいですか？",
    a: "トヨタのよくあるご質問は「右、もしくは左」、スズキ ジムニーの取扱説明書は「左右に軽く」と案内しています。片方で動かないときは反対側も試してください。鍵だけを強い力で回すと、鍵が曲がる、折れる原因になります（" + CHECKED + "）。",
  },
  {
    q: "走行中にハンドルロックがかかることはありますか？",
    a: "走行中にエンジンスイッチをLOCKの位置にもどすと危険です。スズキ ジムニーの取扱説明書は、マニュアル車について、走行中は絶対にエンジンスイッチをLOCKにもどさないよう警告し、キーが万一抜けるとハンドルがロックされてまわせなくなり、思わぬ事故につながるおそれがあるとしています（" + CHECKED + "）。",
  },
  {
    q: "ハンドルロックを解除しても、鍵が回りません。",
    a: "シフトレバーの位置を確かめたうえで、別の鍵（スペアキー）があれば試してください。どちらでも回らない場合は、鍵やエンジンスイッチの不具合が考えられます。エンジンスイッチに潤滑剤を差したり、工具でこじったりせず、販売店に相談してください。",
  },
];

export default function Page() {
  return (
    <SimpleArticle
      path={PATH}
      h1={TITLE}
      description={DESC}
      updated="2026年12月16日"
      updatedIso="2026-12-16"
      crumbs={[{ name: "ハンドルロックの解除方法" }]}
      answerLead="ハンドルロックは、ハンドルを左右に動かしながら、同時に鍵を回すと解除できます。プッシュスタートの車は、ハンドルを左右に動かしながらエンジンスイッチ（パワースイッチ）を押します。"
      answerBody={
        <>
          <p>
            ハンドルロックは、エンジンを止めて鍵を抜いたあとなどに、ハンドルが動かないように固定する盗難防止の機能です。メーカーによっては「ステアリングロック」とも呼びます。鍵だけを回そうとしても回らないときは、ハンドルに力がかかったままになっていることがあります。
          </p>
          <p className="text-xs text-text-muted">
            出典：<Ext href={SRC.toyotaFaq}>トヨタ よくあるご質問「ハンドルロックがかかっている。キーが回らないが、どうすれば解除が出来る？」</Ext>、<Ext href={SRC.daihatsu}>ダイハツ ムーヴ取扱説明書</Ext>（いずれも{CHECKED}）
          </p>
        </>
      }
      sections={[
        {
          h2: "ハンドルロックの解除手順（メーカー別）",
          body: (
            <>
              <p>始動方式によって、ハンドルを動かしながら行う操作が「鍵を回す」か「スイッチを押す」かに分かれます。3社の公式資料の記載を並べました。</p>
              <SimpleTable head={["メーカー・車種", "鍵を差して回す車", "プッシュスタートの車"]} rows={unlockRows} />
              <p>
                トヨタ ヤリスのマニュアル車でプッシュスタートの場合は、解除できないときに画面へ「ハンドルを左右に回しながらエンジンスイッチを押してください」と表示されます。シフトレバーがNにあることを確認し、ハンドルを左右にまわしながら、エンジンスイッチを短く確実に押します。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.toyotaFaq}>トヨタ よくあるご質問</Ext>、<Ext href={SRC.yarisPush}>トヨタ ヤリス取扱説明書「エンジン（イグニッション）スイッチ（スマートエントリー＆スタートシステム装着車）」</Ext>、<Ext href={SRC.suzuki}>スズキ ジムニー／ジムニーシエラ取扱説明書 4-4ページ（PDF）</Ext>、<Ext href={SRC.daihatsu}>ダイハツ ムーヴ取扱説明書 202ページ（PDF）</Ext>（いずれも{CHECKED}）。車種・年式・グレードによって操作が異なるため、お使いの車の取扱説明書もご確認ください。
              </p>
            </>
          ),
        },
        {
          h2: "ハンドルロックがかかる条件",
          body: (
            <>
              <p>プッシュスタートの車は鍵を抜く動作がないため、エンジンスイッチを切ったあとのドアの開閉がきっかけになります。降りるときに一度ドアを開け、座り直してハンドルを回そうとすると動かない、という状況はこの条件に当てはまります。</p>
              <SimpleTable head={["車種・始動方式", "ロックがかかるとき"]} rows={lockRows} />
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.daihatsu}>ダイハツ ムーヴ取扱説明書 202ページ（PDF）</Ext>、<Ext href={SRC.suzuki}>スズキ ジムニー／ジムニーシエラ取扱説明書 4-2・4-3ページ（PDF）</Ext>、<Ext href={SRC.yarisPush}>トヨタ ヤリス取扱説明書</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "解除できないときに確認すること",
          body: (
            <>
              <SimpleTable head={["確認する項目", "内容", "記載のある資料"]} rows={checkRows} />
              <p>
                鍵を差し込めるのに途中で止まる、抜けないという症状は、シフトレバーの位置が関係していることがあります。<a href="/kuruma-kagi-nukenai/" className="text-primary underline">車の鍵が抜けないとき</a>で条件を説明しています。プッシュスタートの車でスマートキーそのものが反応していない場合は、<a href="/smart-key-denchi/" className="text-primary underline">スマートキーの電池切れ対処法</a>を参照してください。鍵が曲がっているときは、<a href="/kagi-magatta/" className="text-primary underline">曲げ戻さずに予備の鍵を使う</a>ことをおすすめします。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.yarisKey}>トヨタ ヤリス取扱説明書（キーを差す車）</Ext>、<Ext href={SRC.yarisPush}>同（プッシュスタートの車）</Ext>、<Ext href={SRC.suzuki}>スズキ ジムニー／ジムニーシエラ取扱説明書（PDF）</Ext>、<Ext href={SRC.daihatsu}>ダイハツ ムーヴ取扱説明書「故障かな？と思ったら」（PDF）</Ext>（{CHECKED}）
              </p>
            </>
          ),
        },
        {
          h2: "防犯用品のハンドルロックと、バイクのハンドルロック",
          body: (
            <>
              <p>
                「ハンドルロック」は、車に備わった機能のほかに、後から取り付ける盗難防止用品の名前としても使われます。警視庁は自動車盗難防止装置の一つとして、ハンドルに装着して固定する装置を挙げ、不正な解錠が難しいディンプルキー付きの物を推奨しています。
              </p>
              <p>
                バイクについては、車両から離れるときは短時間でもハンドルロックをしてキーを抜き、防犯性の高い補助錠を併用するよう案内しています。バイクの鍵をなくしてハンドルロックを解除できない場合の考え方は、<a href="/bike-kagi-funshitsu/" className="text-primary underline">バイクの鍵紛失</a>にまとめています。
              </p>
              <p className="text-xs text-text-muted">
                出典：<Ext href={SRC.mpdCar}>警視庁「『自動車盗』の防犯対策」（2024年9月12日更新）</Ext>、<Ext href={SRC.mpdBike}>警視庁「『オートバイ盗』の防犯対策」（2022年5月23日更新）</Ext>（いずれも{CHECKED}）
              </p>
            </>
          ),
        },
      ]}
      faqTitle="ハンドルロックについてのよくある質問"
      faqs={faqs}
      related={[
        { href: "/kuruma-kagi-nukenai/", label: "車の鍵が抜けないとき", desc: "シフトレバーの位置とキーの回し方" },
        { href: "/smart-key-denchi/", label: "車のスマートキー電池切れ対処法", desc: "ドアの開け方とエンジンのかけ方" },
        { href: "/kuruma-kagi-mark-tenmetsu/", label: "車のメーターの鍵マークが点滅するとき", desc: "イモビライザーの表示の見方" },
        { href: "/kuruma-kagi-shurui/", label: "車の鍵の種類", desc: "スマートキーとメカニカルキー" },
        { href: "/bike-kagi-funshitsu/", label: "バイクの鍵紛失の対処法", desc: "鍵がないときの依頼先" },
      ]}
    />
  );
}
