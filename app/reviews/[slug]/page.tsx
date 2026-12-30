import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import { HIKAKAKU, HIKAKAKU_NONE, HIKAKAKU_CHECKED_AT, OFFICIAL_VOICES } from "../../lib/hikakaku";
import Breadcrumbs from "../../components/Breadcrumbs";

export function generateStaticParams() {
  return REVIEWS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = REVIEWS.find((x) => x.slug === slug);
  if (!r) return {};
  return {
    title: `${r.name}の買取は？口コミ・評判と買取方法・手数料・古物商許可を公式情報で検証【${r.confirmedAt.replace(/(\d+年\d+月).*/, "$1")}確認】`,
    description: `${r.name}（${r.company}）の口コミ・評判を調べる前に押さえたい買取方法・手数料・古物商許可・店舗網を公式サイトで一次確認して整理。買取不可品や返送料など確認できなかった項目はその旨を記載し、口コミの読み方まで案内します。架空の口コミは掲載しません。`,
    alternates: { canonical: `${SITE_URL}/reviews/${r.slug}/` },
  };
}

const METHOD_LABELS = ["宅配", "出張", "店頭"] as const;

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = REVIEWS.find((x) => x.slug === slug);
  if (!r) notFound();

  const methodsText = r.methods.join("・");
  const faqs = [
    {
      q: `${r.name}の口コミ・評判はどう読めばいいですか？`,
      a: `当サイトは架空の口コミを作成しないため、利用者の声そのものは掲載していません。口コミを読むときは、自分と同じ品目（例：${r.genres.slice(0, 2).join("・")}）・同じ買取方法（${methodsText}）の投稿を探し、良い評価と悪い評価の両方を確認してください。手数料・買取方法・古物商許可といった公式に確認できる事実は、このページに確認日（${r.confirmedAt}）つきで整理しています。`,
    },
    {
      q: `${r.name}の買取方法は何がありますか？`,
      a: `公式サイトに明記があるのは「${methodsText}」です（当サイト確認日 ${r.confirmedAt}）。${r.storesNote ? `店舗については「${r.storesNote}」と記載されています。` : "店舗網については公式サイト上で確認できませんでした。"}方法によって送料・返送料・出張エリアの条件が異なるため、申込み前に公式サイトで最新の条件をご確認ください。`,
    },
    {
      q: `${r.name}の手数料や送料はかかりますか？`,
      a: r.fees
        ? `公式サイトの記載は次のとおりです：${r.fees}${r.unconfirmed.length ? ` なお「${r.unconfirmed[0]}」は公式サイト上で明示記載を確認できませんでした。` : ""}`
        : `手数料・送料の条件は公式サイト上で明確な記載を確認できませんでした。査定前に直接確認することをおすすめします。`,
    },
    {
      q: `${r.name}は信頼できる業者ですか？（古物商許可・運営会社）`,
      a: `運営会社は${r.company}で、古物商許可は${r.license ? `「${r.license}」として公式サイトに表示されています` : "公式サイト上で確認できませんでした"}（当サイト確認日 ${r.confirmedAt}）。当サイトは公式サイトの実ページで運営会社名と許可番号を確認できた業者のみを掲載しています。信頼性の最終判断は、査定時の対応・書面の条件・相見積もりでの比較とあわせて行ってください。`,
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "業者レビュー", item: `${SITE_URL}/reviews/` },
      { "@type": "ListItem", position: 3, name: r.name, item: `${SITE_URL}/reviews/${r.slug}/` },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs items={[{ label: "業者レビュー", href: "/reviews/" }, { label: r.name }]} />
          <p className="eyebrow mt-8 mb-4">REVIEW — VERIFIED FACTS</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            {r.name}の口コミ・評判は？ブランド買取を公式情報で検証
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            このページの情報は、{r.name}の公式サイトを当サイトが直接確認して整理したものです（確認日: {r.confirmedAt}）。伝聞や口コミサイトからの引用はしていません。確認できなかった項目は「確認できなかったこと」として記載します。
          </p>
          {r.quickAnswer && (
            <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
              <p className="font-bold text-ink mb-2">{r.name}の買取の要点（公式サイトの記載）</p>
              <ul className="list-disc pl-5 space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
                {r.quickAnswer.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="mt-2 text-[0.8rem] text-muted">{r.confirmedAt}に当サイトが確認した内容です。条件の詳細は下の各項目をご覧ください。</p>
            </div>
          )}
        </div>
      </section>

      {/* 基本情報 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">公式サイトで確認できた基本情報</h2>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[640px] max-w-4xl">
            <tbody>
              <tr>
                <th className="w-44 text-left">サービス名</th>
                <td className="font-bold text-ink">{r.name}</td>
              </tr>
              <tr>
                <th className="text-left">運営会社</th>
                <td>{r.company}</td>
              </tr>
              <tr>
                <th className="text-left">古物商許可</th>
                <td>{r.license ?? "公式サイト上で確認できませんでした"}</td>
              </tr>
              <tr>
                <th className="text-left">買取方法</th>
                <td>
                  <span className="inline-flex flex-wrap gap-2">
                    {METHOD_LABELS.map((m) => (
                      <span
                        key={m}
                        className={
                          r.methods.includes(m)
                            ? "inline-block border border-gold px-3 py-1 text-[0.82rem] text-ink"
                            : "inline-block border border-line px-3 py-1 text-[0.82rem] text-muted line-through"
                        }
                      >
                        {m}
                      </span>
                    ))}
                  </span>
                  <span className="mt-2 block text-[0.78rem] text-muted">
                    公式サイトに明記があった方法のみ表示しています
                  </span>
                </td>
              </tr>
              <tr>
                <th className="text-left">主な取扱ジャンル</th>
                <td>{r.genres.join(" / ")}</td>
              </tr>
              <tr>
                <th className="text-left">店舗</th>
                <td>{r.storesNote ?? "公式サイト上で確認できませんでした"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.8rem] text-muted">
          出典: {r.name}公式サイト（当サイト確認日 {r.confirmedAt}）。内容は変更される場合があります。査定前に必ず公式サイトで最新情報をご確認ください。
        </p>
      </section>

      {/* 買取方法ごとの条件（公式の記載・2026-12-30） */}
      {r.methodTable && (
        <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18" id="methods">
          <h2 className="rule-gold text-2xl text-ink mb-6">宅配・出張・店頭の条件の違い</h2>
          <div className="overflow-x-auto">
            <table className="table-lux min-w-[760px]">
              <thead>
                <tr>
                  <th className="w-32 text-left">項目</th>
                  <th className="text-left">宅配買取</th>
                  <th className="text-left">出張買取</th>
                  <th className="text-left">店頭買取</th>
                </tr>
              </thead>
              <tbody>
                {r.methodTable.rows.map((x) => (
                  <tr key={x.label}>
                    <th className="text-left">{x.label}</th>
                    <td>{x.takuhai}</td>
                    <td>{x.shutcho}</td>
                    <td>{x.tento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.8rem] text-muted">{r.methodTable.note}</p>
        </section>
      )}

      {/* 手数料 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <div className="max-w-3xl">
            <h2 className="rule-gold text-2xl text-ink mb-6">手数料・費用の公式記載</h2>
            {r.fees ? (
              <p className="text-[0.95rem] leading-loose text-ink-soft">{r.fees}</p>
            ) : (
              <p className="text-[0.95rem] leading-loose text-ink-soft">
                手数料・費用の条件は公式サイト上で明確な記載を確認できませんでした。査定前に直接確認することをおすすめします。
              </p>
            )}
            <div className="note-box mt-8">
              <p className="font-bold text-ink mb-1">「無料」の範囲は必ず条件ごと確認を</p>
              <p>
                査定料が無料でも、キャンセル時の返送料や出張エリア外の扱いなど、条件によって費用が発生する場合があります。上記は確認日時点の公式記載の要約であり、実際の条件は申込み前に公式サイトでご確認ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 特徴 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <div className="max-w-3xl">
          <h2 className="rule-gold text-2xl text-ink mb-8">公式サイトで確認できた特徴</h2>
          <ul className="space-y-4">
            {r.facts.map((f) => (
              <li key={f} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                <span className="text-gold shrink-0">◆</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {r.itemNotes && (
        <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18" id="items">
          <div className="max-w-3xl">
            <h2 className="rule-gold text-2xl text-ink mb-6">買取できないもの・金額に影響すること</h2>
            {r.itemNotes.map((x) => (
              <div key={x.title} className="mb-6">
                <h3 className="text-lg text-ink mb-2">{x.title}</h3>
                <p className="text-[0.92rem] leading-relaxed text-ink-soft">{x.body}</p>
              </div>
            ))}
            <p className="text-[0.8rem] text-muted">
              出典: {r.name}公式サイト（確認日 {r.itemNotesAt ?? r.confirmedAt}）。ほかの業者の条件は
              <a href="/guide/not-accepted/">買取できないものの比較</a>にまとめています。
            </p>
          </div>
        </section>
      )}

      {/* 確認できなかったこと */}
      {r.unconfirmed.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
          <div className="max-w-3xl">
            <h2 className="rule-gold text-2xl text-ink mb-6">確認できなかったこと</h2>
            <p className="text-[0.9rem] leading-relaxed text-ink-soft mb-4">
              以下の項目は、確認日時点で公式サイト上に記載を見つけられませんでした。該当する条件が気になる場合は、査定申込み前に直接お問い合わせください。
            </p>
            <ul className="space-y-2">
              {r.unconfirmed.map((u) => (
                <li key={u} className="flex items-baseline gap-3 text-[0.92rem] text-ink-soft">
                  <span className="text-muted shrink-0">—</span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 口コミの掲載状況（第三者サイトの評点・2026-11-16） */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <div className="max-w-3xl">
          <h2 className="rule-gold text-2xl text-ink mb-6">口コミの掲載状況</h2>
          {HIKAKAKU[r.slug] ? (
            <>
              <p className="text-[0.9rem] leading-relaxed text-ink-soft mb-5">
                第三者サイトに掲載されている評点を、確認日つきで掲載します（当サイト確認日: {HIKAKAKU[r.slug].checkedAt ?? HIKAKAKU_CHECKED_AT}）。
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-line text-left text-ink">
                      <th className="py-2 pr-4 font-bold">出典</th>
                      <th className="py-2 pr-4 font-bold">対象</th>
                      <th className="py-2 pr-4 font-bold">口コミの評価</th>
                      <th className="py-2 font-bold">口コミ件数</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line align-baseline">
                      <td className="py-3 pr-4">
                        <a
                          href={`https://hikakaku.com/company/${HIKAKAKU[r.slug].id}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ヒカカク！
                        </a>
                      </td>
                      <td className="py-3 pr-4">{HIKAKAKU[r.slug].listing}</td>
                      <td className="py-3 pr-4">{HIKAKAKU[r.slug].score} / 5</td>
                      <td className="py-3">{HIKAKAKU[r.slug].count.toLocaleString()}件</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-[0.85rem] leading-relaxed text-muted">
                評点はヒカカク！の投稿者による評価で、当サイトの評価ではありません。
                {HIKAKAKU[r.slug].count < 10 &&
                  "口コミが10件未満のため、評点は傾向を示すものとしては読めません。"}
                {HIKAKAKU[r.slug].note}
                {" "}
                口コミの本文は著作権が投稿者にあるため、当サイトでは転載せず、評点・件数・出典リンクのみを掲載しています。出典のない口コミや、年代・地域を差し替えた体験談も作成しません。
              </p>
            </>
          ) : (
            <p className="text-[0.9rem] leading-relaxed text-ink-soft">
              {HIKAKAKU_NONE[r.slug] ??
                "第三者サイトに評点の掲載を確認できませんでした。"}
              {" "}
              当サイトは出典のない口コミや、年代・地域を差し替えた体験談を作成しません。このページでは、公式サイトで一次確認できた買取方法・手数料・古物商許可などの事実のみを、確認日つきで掲載しています（確認日: {r.confirmedAt}）。
            </p>
          )}
          {OFFICIAL_VOICES[r.slug] && (
            <p className="mt-5 text-[0.9rem] leading-relaxed text-ink-soft">
              公式サイトの口コミ：
              <a href={OFFICIAL_VOICES[r.slug].url} target="_blank" rel="noopener noreferrer">
                {OFFICIAL_VOICES[r.slug].label}
              </a>
              。{OFFICIAL_VOICES[r.slug].note}
              （確認日: {OFFICIAL_VOICES[r.slug].checkedAt}）
            </p>
          )}
        </div>
      </section>

      {/* 向き・事前チェック */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-lux p-7">
              <p className="eyebrow mb-3">FIT</p>
              <h2 className="text-lg text-ink mb-3">確認できた事実から言える「向いているケース」</h2>
              <p className="text-[0.9rem] leading-relaxed text-ink-soft">{r.fitFor}</p>
            </div>
            <div className="card-lux p-7">
              <p className="eyebrow mb-3">CHECK</p>
              <h2 className="text-lg text-ink mb-3">査定に出す前に確認しておきたい点</h2>
              <p className="text-[0.9rem] leading-relaxed text-ink-soft">{r.checkBefore}</p>
            </div>
          </div>
          <div className="note-box mt-8 max-w-3xl">
            <p className="font-bold text-ink mb-1">1社即決は避けてください</p>
            <p>
              どの業者でも、査定額は品物・時期・状態で変わります。実売相場で物差しを持ち、2〜3社の相見積もりで比べてから売り先を決めることをおすすめします。
            </p>
          </div>
        </div>
      </section>

      {/* 申し込み導線（ASP提供コードを改変せずそのまま出力・2026-12-14設置） */}
      {r.affiliateHtml && (
        <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <div className="max-w-3xl rounded-lg border border-line bg-ivory p-6">
            <p className="text-[0.78rem] font-bold text-muted mb-2">PR</p>
            <p className="text-[0.92rem] leading-relaxed text-ink mb-4">
              {r.affiliateNote ?? (
                <>
                  {r.name}の買取は公式サイトから申し込めます。このページに載せた買取方法・手数料・取扱ジャンルは、
                  当サイトが公式サイトで確認した{r.confirmedAt}時点の内容です。条件やキャンペーンは変わりますので、
                  申し込みの前に公式サイトで最新の内容をご確認ください。
                </>
              )}
            </p>
            <div
              className="text-[0.95rem] font-bold [&_a]:text-gold [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: r.affiliateHtml }}
            />
          </div>
        </section>
      )}

      {/* CTA(felmat計測リンク受領後のみ描画) */}
      {r.affiliateUrl && (
        <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <div className="max-w-3xl">
            <a href={r.affiliateUrl} rel="sponsored nofollow" className="btn-gold">
              {r.name}の無料査定を申し込む（公式サイト）
            </a>
            <p className="mt-3 text-[0.78rem] text-muted">
              上記は広告リンク（PR）です。広告の有無は当サイトの検証内容に影響しません。
            </p>
          </div>
        </section>
      )}

      {/* FAQ（口コミ・評判意図の受け皿・2026-09-21） */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <div className="max-w-3xl">
            <h2 className="rule-gold text-2xl text-ink mb-6">{r.name}の口コミ・評判に関するよくある質問</h2>
            {faqs.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <div className="faq-body">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 関連導線 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <div className="max-w-3xl">
          <h2 className="rule-gold text-2xl text-ink mb-6">あわせて使いたいページ</h2>
          <p className="text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            査定額を判断する物差しとして、実際に売買が成立した価格のデータを公開しています。レビューは「候補を絞る道具」、相場データは「査定額を測る道具」としてお使いください。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/souba/" className="btn-gold">実売相場データを見る</a>
            {r.relatedGuide && <a href={r.relatedGuide.href} className="btn-line">{r.relatedGuide.label}</a>}
            <a href="/reviews/" className="btn-line">業者レビュー一覧へ戻る</a>
            <a href="/verification-policy/" className="btn-line">検証ポリシー</a>
          </div>
        </div>
      </section>
    </main>
  );
}
