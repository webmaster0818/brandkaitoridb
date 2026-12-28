import { BRAND_DEALERS, BRAND_DEALERS_AT } from "../lib/brandDealers";
import { REVIEWS } from "../lib/reviews";

/** ブランド名の買取を公式に案内している業者の表。業者名はレビューへのリンク、買取方法は reviews.ts から。 */
export default function BrandDealers({ slug }: { slug: string }) {
  const { brand, rows, at = BRAND_DEALERS_AT } = BRAND_DEALERS[slug];
  return (
    <section id="dealers" className="scroll-mt-32 mx-auto max-w-6xl px-5 py-14 md:py-18">
      <h2 className="rule-gold text-2xl text-ink mb-4">{brand}の買取を公式サイトで案内している業者</h2>
      <p className="max-w-3xl text-[0.92rem] leading-loose text-ink-soft mb-6">
        当サイトのレビュー掲載社のうち、公式サイトに{brand}の買取ページがあることを確認できた{rows.length}社です。付属品がない品や状態の悪い品について、そのページに書かれている内容を原文で並べました。並び順は評価の順位ではありません。
      </p>
      <div className="overflow-x-auto">
        <table className="table-lux min-w-[680px]">
          <thead>
            <tr>
              <th>業者</th>
              <th>買取方法</th>
              <th>公式ページの記載（「」内は原文）</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => {
              const r = REVIEWS.find((x) => x.slug === d.slug);
              if (!r) throw new Error(`BrandDealers: ${d.slug} がレビューにありません`);
              return (
                <tr key={d.slug}>
                  <td className="font-bold">
                    <a href={`/reviews/${r.slug}/`} className="text-gold underline underline-offset-2">{r.name}</a>
                  </td>
                  <td>{["宅配", "出張", "店頭"].filter((m) => r.methods.some((x) => x.includes(m))).join("・")}</td>
                  <td>
                    <ul className="space-y-1">
                      {d.quotes.map((q) => (
                        <li key={q}>{q.includes("「") ? `『${q}』` : `「${q}」`}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-[0.85rem] leading-relaxed text-muted">
        ※出典：各社公式サイトの{brand}買取ページ（{at}確認）。表にない業者が{brand}を扱わないという意味ではありません。買取できるかどうかと金額は査定で決まります。送料・キャンセル時の費用は各社のレビューで確認できます。
      </p>
    </section>
  );
}
