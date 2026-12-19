import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, SITE_TAGLINE } from "./lib/site";
import { REVIEWS } from "./lib/reviews";
import { SOUBA_SUMMARY } from "./lib/soubaSummary";

export const metadata: Metadata = {
  title: `${SITE_NAME}｜${SITE_TAGLINE}`,
  description:
    "ブランド品（バッグ・財布・時計・ジュエリー）の買取業者を、実際の売買データと公式サイトの記載にもとづいて比較。相場の実売レンジ、買取方法の違い、売る前の準備までこの1サイトで。",
  alternates: { canonical: `${SITE_URL}/` },
};

const pillars = [
  {
    eyebrow: "DATA",
    title: "実売相場データ",
    body: "「参考買取価格」ではなく、実際に売買が成立した価格（件数・平均・最高・取得日・出典を併記）でブランド別の相場を公開します。",
    href: "/souba/",
    cta: "相場データを見る",
  },
  {
    eyebrow: "REVIEW",
    title: "公式確認の業者レビュー",
    body: "手数料・買取方法・古物商許可番号まで各社公式サイトで確認し、確認日を明記して掲載しています。架空の口コミは一切作成しません。",
    href: "/reviews/",
    cta: "業者レビューを見る",
  },
  {
    eyebrow: "GUIDE",
    title: "売る前の実務ガイド",
    body: "出張・宅配・店頭の違い、査定前の準備、訪問購入のクーリングオフ（特定商取引法）まで、後悔しないための知識を整理。",
    href: "/guide/",
    cta: "ガイドを読む",
  },
];

const flow = [
  { step: "01", title: "相場を知る", body: "売りたいブランドの実売レンジを確認し、査定額を判断する物差しを持つ。" },
  { step: "02", title: "業者を比較する", body: "買取方法（出張・宅配・店頭）と得意ジャンルで2〜3社に絞り込む。" },
  { step: "03", title: "複数査定で決める", body: "1社即決を避け、相見積もりで納得できる条件の業者に売る。" },
];

// 査定・買取方法ごとの対応社数（業者レビューのデータから算出）
const methodRows = [
  { name: "宅配", how: "品物を送って査定を受ける" },
  { name: "出張", how: "自宅などに来てもらって査定を受ける" },
  { name: "店頭", how: "店舗に持ち込んで査定を受ける" },
].map((m) => ({ ...m, count: REVIEWS.filter((r) => r.methods.includes(m.name)).length }));

const beforeAppraisal = [
  { label: "箱・保証書がない", body: "付属品がない品を受け付けるかどうかの公式記載", href: "/guide/no-box/", cta: "箱なし・付属品なしで売る" },
  { label: "傷や使用感がある", body: "状態の悪い品の受付と、減額されやすい箇所", href: "/guide/damaged/", cta: "傷・使用感のある品を売る" },
  { label: "売れる品か分からない", body: "買取不可とされている品の一覧", href: "/guide/not-accepted/", cta: "買取不可になるもの" },
  { label: "必要な書類を知りたい", body: "店頭と宅配での本人確認の方法", href: "/guide/honnin-kakunin/", cta: "買取の本人確認書類" },
];

// トップで案内するブランド（値は /souba/ の一覧表と同じデータから描画）
const featuredSouba = [
  "grand-seiko", "balenciaga", "chopard", "bvlgari", "tag-heuer", "iwc",
  "franck-muller", "zenith", "chrome-hearts", "berluti", "vivienne-westwood", "louis-vuitton",
].flatMap((slug) => SOUBA_SUMMARY.filter((s) => s.slug === slug));

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20">
          <p className="eyebrow mb-5">HONEST COMPARISON</p>
          <h1 className="text-3xl md:text-[2.9rem] leading-[1.35] text-ink max-w-3xl">
            <span className="text-gold">実売データ</span>にもとづく、
            <br className="md:hidden" />
            ブランド品の買取ガイド
          </h1>
          <p className="mt-6 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            {SITE_NAME}は、バッグ・財布・時計・ジュエリーの買取業者を「実際に売れた価格」と「公式サイトで確認した事実」だけで比較する情報メディアです。誇張した買取実績や架空の口コミは掲載せず、売却前に確認すべき事項をご案内します。
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="/ranking/" className="btn-gold">業者を比較する</a>
            <a href="/souba/" className="btn-line">実売相場を見る</a>
          </div>
        </div>
      </section>

      {/* 3 pillars */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="rule-gold text-2xl text-ink mb-10">このサイトでできること</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <a key={p.href} href={p.href} className="card-lux p-7 block">
              <p className="eyebrow mb-3">{p.eyebrow}</p>
              <h3 className="text-lg text-ink mb-3">{p.title}</h3>
              <p className="text-[0.88rem] leading-relaxed text-ink-soft mb-5">{p.body}</p>
              <span className="text-[0.82rem] font-bold text-gold">{p.cta} →</span>
            </a>
          ))}
        </div>
      </section>

      {/* ブランド別の実売相場 */}
      <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
        <h2 className="rule-gold text-2xl text-ink mb-6">ブランド別の買取相場の目安（落札実績）</h2>
        <p className="max-w-3xl text-[0.92rem] leading-loose text-ink-soft mb-8">
          公開オークションで成立した落札価格を、ブランドごとに品目別で集計しています。下の表は主なブランドの単品での最高落札価格です。平均価格と件数は各ブランドのページに掲載しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-[0.88rem] border border-line bg-white">
            <thead className="bg-ivory-deep text-ink">
              <tr>
                <th className="p-3 text-left">ブランド</th>
                <th className="p-3 text-left">単品の最高落札価格</th>
                <th className="p-3 text-left">品目</th>
                <th className="p-3 text-left">取得日</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {featuredSouba.map((s) => (
                <tr key={s.slug} className="border-t border-line">
                  <th className="p-3 text-left font-bold">
                    <a href={`/souba/${s.slug}/`} className="text-gold underline">{s.name}の買取相場</a>
                  </th>
                  <td className="p-3">{s.topMax}</td>
                  <td className="p-3">{s.topCat}</td>
                  <td className="p-3">{s.fetchedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[0.82rem] leading-relaxed text-ink-soft">
          落札価格は買取業者の査定額ではなく、査定額は一般にこれより低くなります。ほかのブランドは
          <a href="/souba/" className="text-gold font-bold underline">{SOUBA_SUMMARY.length}ブランドの相場一覧</a>でご確認ください。
        </p>
      </section>

      {/* 査定を受ける前に */}
      <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
        <h2 className="rule-gold text-2xl text-ink mb-6">ブランド品の査定を受ける方法と、事前に確認すること</h2>
        <p className="max-w-3xl text-[0.92rem] leading-loose text-ink-soft mb-8">
          ブランド品の査定は、宅配・出張・店頭のいずれかで受けられます。当サイトが公式サイトで確認した買取業者{REVIEWS.length}社について、それぞれの対応社数をまとめました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[480px] text-[0.88rem] border border-line bg-white">
            <thead className="bg-ivory-deep text-ink">
              <tr>
                <th className="p-3 text-left">査定の方法</th>
                <th className="p-3 text-left">受け方</th>
                <th className="p-3 text-left">対応する業者（{REVIEWS.length}社中）</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {methodRows.map((m) => (
                <tr key={m.name} className="border-t border-line">
                  <th className="p-3 text-left text-ink font-bold">{m.name}</th>
                  <td className="p-3">{m.how}</td>
                  <td className="p-3">{m.count}社</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[0.82rem] leading-relaxed text-ink-soft mb-10">
          対応社数は、公式サイトに買取方法の記載があるものだけを数えています。受付を一時停止している業者も含むため、申し込みの前に各業者のレビューをご確認ください。業者ごとの内訳は
          <a href="/ranking/" className="text-gold font-bold underline">買取業者{REVIEWS.length}社の比較表</a>、3つの方法の違いは
          <a href="/guide/houhou/" className="text-gold font-bold underline">出張・宅配・店頭買取の違い</a>に掲載しています。
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {beforeAppraisal.map((b) => (
            <a key={b.href} href={b.href} className="card-lux p-5 block">
              <h3 className="text-base text-ink mb-2">{b.label}</h3>
              <p className="text-[0.86rem] leading-relaxed text-ink-soft mb-3">{b.body}</p>
              <span className="text-[0.82rem] font-bold text-gold">{b.cta} →</span>
            </a>
          ))}
        </div>
      </section>

      {/* 売り方の流れ */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="rule-gold text-2xl text-ink mb-10">高く売るための3ステップ</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {flow.map((f) => (
              <div key={f.step} className="flex gap-5">
                <span className="serif text-3xl text-gold-soft leading-none">{f.step}</span>
                <div>
                  <h3 className="text-base text-ink mb-2">{f.title}</h3>
                  <p className="text-[0.86rem] leading-relaxed text-ink-soft">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 編集方針 */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="max-w-3xl">
          <h2 className="rule-gold text-2xl text-ink mb-8">当サイトの編集方針</h2>
          <ul className="space-y-4 text-[0.92rem] leading-relaxed text-ink-soft">
            <li className="flex gap-3">
              <span className="text-gold font-bold shrink-0">◆</span>
              <span>相場の数値は、実際の売買データ（出典・収集期間・取得日を明記）のみを使用します。裏付けのない「買取実績◯円」は掲載しません。</span>
            </li>
            <li className="flex gap-3">
              <span className="text-gold font-bold shrink-0">◆</span>
              <span>業者情報（手数料・買取方法・許可番号）は各社公式サイトで確認し、確認日を記載します。</span>
            </li>
            <li className="flex gap-3">
              <span className="text-gold font-bold shrink-0">◆</span>
              <span>架空の口コミ・体験談は作成しません。広告（PR）の有無は評価・掲載順位に影響しません。</span>
            </li>
          </ul>
          <a href="/verification-policy/" className="btn-line mt-8">検証ポリシーの詳細</a>
        </div>
      </section>
    </main>
  );
}
