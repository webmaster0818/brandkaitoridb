import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "質屋と買取の違い — 質入れと売却を法律の定義で比べる",
  description:
    "ブランド品を質屋に預ける「質入れ」と、買取業者に「売る」取引は、根拠になる法律も品物の扱いも違います。質屋営業法と古物営業法の条文をもとに、所有権・期限・書面・本人確認の違いを表で整理しました。",
  alternates: { canonical: `${SITE_URL}/guide/shichiya/` },
};

const CHECKED = "2026年12月18日";

const rows = [
  {
    item: "取引の中身",
    shichi: "品物を質に取ってもらい、それを担保に金銭を借りる（質屋営業法 第1条）",
    kaitori: "品物を売る（古物営業法 第2条の「古物の売買」）",
  },
  {
    item: "品物は戻るか",
    shichi: "流質期限までに元利金を払えば、いつでも受け戻せる（第17条）",
    kaitori: "売った品物を取り戻す仕組みは法律にない",
  },
  {
    item: "期限を過ぎたら",
    shichi: "流質期限を過ぎた時点で、質屋が質物の所有権を取得する（第18条）",
    kaitori: "—",
  },
  {
    item: "期限の長さ",
    shichi: "流質期限は、質契約成立の日から3か月未満の期間で定めてはならない（第16条第2項）",
    kaitori: "—",
  },
  {
    item: "受け取る書面",
    shichi: "質札または通帳が交付される（第15条）",
    kaitori: "法律上の定めは業者の帳簿の記載義務（第16条）。売主に渡す書面は買取方法や業者による",
  },
  {
    item: "店内の掲示",
    shichi: "利率・利息計算の方法・流質期限などを営業所内に掲示する義務がある（第16条第1項）",
    kaitori: "—",
  },
  {
    item: "本人確認",
    shichi: "質屋は質置主の住所・氏名・職業・年齢を確認する（第12条）",
    kaitori: "古物商は相手方の住所・氏名・職業・年齢を確認する（第15条）",
  },
  {
    item: "営業の許可",
    shichi: "質屋営業の許可（公安委員会・営業所ごと／第2条）",
    kaitori: "古物商の許可（古物営業法 第2条第3項）",
  },
];

const points = [
  {
    eyebrow: "KEEP",
    title: "手放したくない品なら質入れ",
    body: "質入れは借金なので、期限までに元金と利息を払えば品物が手元に戻ります。一時的にお金が必要で、品物自体は持ち続けたい場合に向く仕組みです。利率と流質期限は質屋ごとに営業所内に掲示されているので、契約前に確認できます。",
  },
  {
    eyebrow: "SELL",
    title: "手放してよい品なら買取",
    body: "買取は売却なので、利息も返済もありません。その代わり品物は戻りません。手放すと決めている品は、実売相場で目安を知ったうえで複数の業者の査定を比べてから決めるのが基本です。",
  },
  {
    eyebrow: "DEADLINE",
    title: "質入れは期限を過ぎると戻らない",
    body: "流質期限を過ぎると、その時点で質物の所有権は質屋に移ります（質屋営業法 第18条）。返済の見込みが立たない場合は、最初から売却として比較したほうが金額の判断がしやすくなります。",
  },
];

const faqs = [
  {
    q: "質屋で品物を買い取ってもらうこともできますか？",
    a: "質屋の店舗で買取を受け付けていることはありますが、その場合は質契約ではなく古物の売買です。品物を買い受ける営業には古物商の許可が必要とされています（古物営業法 第2条第3項）。同じ店舗でも、質入れなのか売却なのかで、品物が戻るかどうかが変わるので、申込み時にどちらの取引かを確認してください。",
  },
  {
    q: "流質期限はどのくらいですか？",
    a: "質屋営業法は、流質期限を質契約成立の日から3か月未満で定めてはならないと定めています（第16条第2項）。具体的な期限は質屋ごとに決めて営業所内に掲示する決まりなので（同条第1項）、契約前に掲示と質札の記載を確認してください。",
  },
  {
    q: "質入れでも本人確認書類は必要ですか？",
    a: "必要です。質屋は質置主の住所・氏名・職業・年齢を確認しなければならないと定められています（質屋営業法 第12条）。買取でも古物商に同じ項目の確認義務があります（古物営業法 第15条）。買取の確認方法は「買取の本人確認書類」のページで条文に沿って整理しています。",
  },
];

const sources = [
  { label: "質屋営業法（e-Gov法令検索）", href: "https://laws.e-gov.go.jp/law/325AC0000000158" },
  { label: "古物営業法（e-Gov法令検索）", href: "https://laws.e-gov.go.jp/law/324AC0000000108" },
];

export default function ShichiyaPage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[
              { label: "売り方ガイド", href: "/guide/" },
              { label: "質屋と買取の違い" },
            ]}
          />
          <p className="eyebrow mt-8 mb-4">GUIDE — LAW</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            質屋と買取の違い
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            ブランド品をお金に換える方法には、質屋に預けてお金を借りる「質入れ」と、業者に売る「買取」があります。どちらも店頭で品物を見せて金額が決まるため似て見えますが、根拠になる法律が違い、品物が戻るかどうかが正反対です。質屋営業法と古物営業法の条文をもとに違いを整理します。
          </p>
        </div>
      </section>

      {/* 比較表 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">質入れと買取を条文で比べる</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-[0.86rem] leading-relaxed">
            <thead>
              <tr className="border-b border-line text-left text-ink">
                <th className="py-3 pr-4 w-[18%]">項目</th>
                <th className="py-3 pr-4">質入れ（質屋営業法）</th>
                <th className="py-3">買取（古物営業法）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.item} className="border-b border-line align-top text-ink-soft">
                  <th className="py-3 pr-4 text-left text-ink font-normal">{r.item}</th>
                  <td className="py-3 pr-4">{r.shichi}</td>
                  <td className="py-3">{r.kaitori}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.8rem] text-ink-soft">
          条文の番号は、質入れの列は質屋営業法、買取の列は古物営業法のものです（{CHECKED}にe-Gov法令検索で確認）。
        </p>
      </section>

      {/* 選び方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-10">どちらを選ぶかの考え方</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {points.map((p) => (
              <div key={p.title} className="card-lux p-7">
                <p className="eyebrow mb-3">{p.eyebrow}</p>
                <h3 className="text-lg text-ink mb-3">{p.title}</h3>
                <p className="text-[0.88rem] leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="note-box mt-10 max-w-3xl">
            当サイトは個別の質屋の利率や流質期限を掲載していません。利率と期限は質屋ごとに営業所内へ掲示する決まり（質屋営業法 第16条第1項）なので、店頭の掲示と質札の記載で確認してください。売却を選ぶ場合は、
            <a href="/souba/" className="text-gold underline">実売相場データ</a>
            で目安を確かめ、
            <a href="/ranking/" className="text-gold underline">買取業者の比較</a>
            で複数社を比べてから決めるのが基本です。
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">よくある質問</h2>
        <div className="max-w-3xl">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>

        <div className="note-box mt-10 max-w-3xl">
          <p className="mb-2">出典（{CHECKED}確認）</p>
          <ul className="space-y-1">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-gold underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            本ページは条文の概要をまとめた一般的な解説であり、個別の取引についての法的助言ではありません。
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <a href="/guide/honnin-kakunin/" className="btn-gold">買取の本人確認書類を読む</a>
          <a href="/guide/houhou/" className="btn-line">出張・宅配・店頭買取の違い</a>
          <a href="/guide/" className="btn-line">売り方ガイドに戻る</a>
        </div>
      </section>
    </main>
  );
}
