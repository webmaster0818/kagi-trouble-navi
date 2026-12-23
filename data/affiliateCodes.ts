// アフィリエイト計測コード（okina 提供 2026-10-17・okina-links-20261017.txt から機械生成）
// ★ASP から渡されたHTMLをそのまま保持する。href/src・パラメータ・http/https・1x1計測imgを一切変更しないこと。
// textLabel は提供HTML内のアンカーテキスト。表示文言を変える場合はコンポーネント側で置換する（タグ・属性は不変）。
export interface AffCode { asp: string; name: string; bannerHtml?: string; textHtml: string; textLabel: string }
export const affiliateCodes: Record<string, AffCode> = {
  // 2026-12-23 A8 s00000014894018（株式会社アシスト）。専用ページ /agents/kagi-shuriya/ だけで使用
  "kagi-shuriya": {
    asp: "A8",
    name: "鍵修理屋",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+CZDXSY+36X8+2Z68LU\" rel=\"nofollow\">鍵開け・鍵紛失にすぐに駆けつけます。【鍵修理屋】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIH3G+CZDXSY+36X8+2Z68LU\" alt=\"\">",
    textLabel: "鍵開け・鍵紛失にすぐに駆けつけます。【鍵修理屋】",
  },
  // 2026-12-10 A8 15223019（okina 提供 10/17）→ felmat 9636 に差し替え（tomomi-2 1580449199093186651・MediaXAI 1580448868485570685）
  "kagi110ban": {
    asp: "felmat",
    name: "カギ110番",
    bannerHtml: "<a href=\"https://t.felmat.net/fmcl?ak=Y96360.1.9141089H.P1382387\" target=\"_blank\" rel=\"nofollow noopener\"><img src=\"https://t.felmat.net/fmimg/Y96360.9141089H.P1382387\" width=\"300\" height=\"250\" alt=\"\" border=\"0\" /></a>",
    textHtml: "<a href=\"https://t.felmat.net/fmcl?ak=Y96360.1.8139842U.P1382387\" target=\"_blank\" rel=\"nofollow noopener\">年間通して高需要【カギ110番】</a><img src=\"https://t.felmat.net/fmimp/Y96360.8139842U.P1382387\" width=\"1\" height=\"1\" alt=\"\" style=\"border:none;\" />",
    textLabel: "年間通して高需要【カギ110番】",
  },
  // 2026-12-10 A8 s00000015204003（アスティ24・同指示）。/agents/kagi-kyukyusha/（カギの救急車）は別会社のため置かない
  "kagi-trouble-kyukyusha": {
    asp: "A8",
    name: "鍵のトラブル救急車",
    bannerHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+CUMGYQ+39BC+HXKQP\" rel=\"nofollow\"> <img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261202444777&wid=031&eno=01&mid=s00000015204003012000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIH3G+CUMGYQ+39BC+HXKQP\" alt=\"\">",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+CUMGYQ+39BC+HVFKY\" rel=\"nofollow\">鍵のトラブル出張修理！【鍵のトラブル救急車】</a>  <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIH3G+CUMGYQ+39BC+HVFKY\" alt=\"\">",
    textLabel: "鍵のトラブル出張修理！【鍵のトラブル救急車】",
  },
  // 2026-12-10 felmat 10606 キーレスキューサービス（SLS株式会社）。/agents/key-rescue-service/ に新設したページにだけ置く（/agents/kagi-rescue/ は別の事業者）。tomomi-2 1580452045398351966
  "key-rescue-service": {
    asp: "felmat",
    name: "キーレスキューサービス",
    textHtml: "<a href=\"https://t.felmat.net/fmcl?ak=R106066.1.V149060I.P1382387\" target=\"_blank\" rel=\"nofollow noopener\">鍵トラブルに迅速対応！【キーレスキューサービス】</a><img src=\"https://t.felmat.net/fmimp/R106066.V149060I.P1382387\" width=\"1\" height=\"1\" alt=\"\" style=\"border:none;\" />",
    textLabel: "鍵トラブルに迅速対応！【キーレスキューサービス】",
  },
};
export const getAff = (slug: string): AffCode | undefined => affiliateCodes[slug];
