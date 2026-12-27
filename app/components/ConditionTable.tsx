/** 条件ごとに各社の扱いを並べる表。値は当サイトが公式サイトの記載を読んで整理したもの（原文は QuoteTable に載せる）。 */
export type ConditionRow = { label: string; cells: string[] };

export default function ConditionTable({ dealers, rows }: { dealers: { name: string; href: string }[]; rows: ConditionRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-[0.84rem] leading-relaxed border-collapse">
        <thead>
          <tr className="text-left border-b border-line">
            <th className="py-3 pr-4 font-bold text-ink whitespace-nowrap">条件</th>
            {dealers.map((d) => (
              <th key={d.href} className="py-3 pr-4 font-bold text-ink">
                <a href={d.href} className="hover:text-gold underline">
                  {d.name}
                </a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-4 text-left font-bold text-ink whitespace-nowrap">
                {r.label}
              </th>
              {r.cells.map((c, i) => (
                <td key={dealers[i].href} className="py-3 pr-4 text-ink-soft">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
