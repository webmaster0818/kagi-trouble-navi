// 地域ページの「その市だけの公的な事実」。data/areaFacts/<slug>.json を表示する。
// 数字・受付状況は市・県警などの公式ページを checked の日に開いて確認した値。更新時は公式を開き直して checked も直す。

export interface AreaFacts {
  slug: string;
  title: string;
  blocks: {
    h3: string;
    paras: string[];
    table?: { head: string[]; rows: string[][] };
    sources: { label: string; url: string }[];
    checked?: string; // このブロックだけ確認日が違うとき
  }[];
}

// 電話番号が途中で改行されないようにする
function withTel(s: string) {
  return s
    .split(/(\d{2,5}-\d{1,4}-\d{3,4})/)
    .map((x, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{x}</span> : x));
}

export default function AreaLocalFacts({ facts, checked }: { facts: AreaFacts; checked: string }) {
  return (
    <>
      {facts.blocks.map((b) => (
        <section key={b.h3} className="mb-8">
          <h3 className="mb-3 text-base md:text-lg font-bold text-foreground">{b.h3}</h3>
          {b.paras.map((p) => (
            <p key={p.slice(0, 40)} className="leading-loose mb-4">
              {withTel(p)}
            </p>
          ))}
          {b.table && (
            <div className="mb-3 overflow-x-auto">
              <table className={`w-full border-collapse text-sm ${b.table.head.length >= 4 ? "min-w-[480px]" : ""}`}>
                <thead>
                  <tr>
                    {b.table.head.map((h) => (
                      <th key={h} scope="col" className="border border-border bg-[#EAF1F8] px-3 py-2 text-left font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r) => (
                    <tr key={r.join("|").slice(0, 60)}>
                      {r.map((c, i) => (
                        <td key={i} className="border border-border px-3 py-2 align-top leading-relaxed">
                          {withTel(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-xs text-text-muted leading-relaxed">
            出典：
            {b.sources.map((s, i) => (
              <span key={s.url + i}>
                {i > 0 && "、"}
                {/* 営利サイトからのリンクを断っている出典は url を空にし、名称だけを出す */}
                {s.url ? (
                  <a href={s.url} className="underline" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ) : s.label.includes("https://") ? (
                  <span className="break-all">{s.label}</span>
                ) : (
                  s.label
                )}
              </span>
            ))}
            （{b.checked ?? checked}確認）
          </p>
        </section>
      ))}
    </>
  );
}
