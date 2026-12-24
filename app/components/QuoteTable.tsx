/** 業者の公式サイトの記載を並べる表（「」内は原文。業者名は当サイトのレビューへのリンク）。 */
export type QuoteRow = { name: string; href: string; items: string[]; source: string };

export default function QuoteTable({ rows }: { rows: QuoteRow[] }) {
  return (
    <div className="overflow-x-auto max-w-5xl">
      <table className="w-full min-w-[640px] text-[0.84rem] leading-relaxed border-collapse">
        <thead>
          <tr className="text-left border-b border-line">
            <th className="py-3 pr-4 font-bold text-ink whitespace-nowrap">業者</th>
            <th className="py-3 pr-4 font-bold text-ink">公式サイトの記載（「」内は原文）</th>
            <th className="py-3 font-bold text-ink whitespace-nowrap">出典</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-line align-top">
              <td className="py-3 pr-4 whitespace-nowrap">
                <a href={r.href} className="font-bold text-ink hover:text-gold underline">
                  {r.name}
                </a>
              </td>
              <td className="py-3 pr-4 text-ink-soft">
                <ul className="space-y-1">
                  {r.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </td>
              <td className="py-3 text-[0.78rem] text-ink-soft">{r.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
