import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import { SUITCASE_SOUBA } from "../../lib/suitcaseSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";

export const metadata: Metadata = {
  title: "ブランドスーツケースの買取ガイド｜8品目の実売相場と傷・付属品の扱い",
  description:
    "リモワ・ルイ・ヴィトン・トゥミ・サムソナイトなどスーツケース8品目の実売相場と、傷・ステッカー・付属品の扱いを買取業者の公式サイトで比較。宅配買取で送れる大きさの上限も確認できます。",
  alternates: { canonical: `${SITE_URL}/guide/suitcase/` },
};

const CHECKED = "2026年12月21日";

function QuoteTable({ rows }: { rows: { name: string; href: string; external?: boolean; items: string[]; source: string }[] }) {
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
                {r.external ? (
                  <a href={r.href} target="_blank" rel="nofollow noopener noreferrer" className="font-bold text-ink hover:text-gold underline">
                    {r.name}
                  </a>
                ) : (
                  <a href={r.href} className="font-bold text-ink hover:text-gold underline">
                    {r.name}
                  </a>
                )}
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

const conditions = [
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "買取強化の対象に、リモワ・グローブ・トロッター・トゥミ・サムソナイトと電動スーツケースを挙げている",
      "「元箱、説明書、鍵、スーツケースカバー」などの付属品がそろっていると査定額が上がると案内",
      "ブランド品のスーツケースのベルトなどは「単体でもお値段が付くケースもございます。」",
    ],
    source: "スーツケース買取のページ",
  },
  {
    name: "コメ兵",
    href: "/reviews/komehyo/",
    items: [
      "リモワは「表面の傷や凹みがある」状態や「付属品が揃っていない」場合でも、鑑定士が査定すると案内",
      "買取できないのは「明らかな破損、ひどい汚れや劣化の激しい品物」",
    ],
    source: "リモワ買取のページ",
  },
  {
    name: "ブランドゥール",
    href: "/reviews/brandoule/",
    items: [
      "リモワは「汚れやダメージ、傷、ステッカーやシールが貼ってある状態でも」買い取れるケースが多いと案内",
      "「次にご使用になる方の使用に支障が生じてしまうような状態」は買取できない",
      "箱や保存袋の有無が金額に影響することがある",
    ],
    source: "リモワ買取のページ",
  },
  {
    name: "RINKAN",
    href: "/reviews/rinkan/",
    items: [
      "買取対象のバッグ類にスーツケースを挙げている",
      "「通常使用が困難なほど破損してしまった物」は原則として買取を断っている",
    ],
    source: "買取できる状態のページ",
  },
];

const shipping = [
  {
    name: "高山質店",
    href: "/reviews/takayama-shichiten/",
    items: [
      "宅配買取の対象外：「ボックスサイズ大(高さ41cm × 幅65cm × 奥行43cm) または80kg超の大型品」",
      "上限を超える品物を送った場合の送料・返送料はお客様負担。店頭では買い取れる場合もあると案内",
    ],
    source: "宅配買取で買取りできない品物・宅配キットのページ",
  },
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: ["「現在、宅配買取は行っておりません。」", "店頭への持ち込みか、出張買取で依頼する"],
    source: "リモワ買取のページ（よくある質問）",
  },
];

const steps = [
  {
    title: "シリーズ名と容量を確かめる",
    body: "同じリモワでも、エッセンシャルとサルサでは平均落札価格が約4倍違います。購入時の書類や保証書で、シリーズ名・型番・容量（L）を確認してください。申込み時に伝えると、概算の査定を受けやすくなります。",
  },
  {
    title: "動く部分を点検する",
    body: "車輪が回るか、伸縮する持ち手が止まるか、鍵とファスナーが開閉できるかを確認します。使用に支障がある品物は買取を断る業者があるため、不具合は申込み時に伝えます。暗証番号は控えておき、施錠したまま送らないようにします。",
  },
  {
    title: "中身を空にして付属品をまとめる",
    body: "内ポケットと仕切りの裏まで確認し、私物を取り出します。保証書・鍵・ベルト・荷札・カバーは一緒に査定へ出します。無理にステッカーをはがすと跡が残ることがあるため、先に業者へ写真を送って相談するほうが安全です。",
  },
];

const faqs = [
  {
    q: "傷やへこみのあるスーツケースは売れますか？",
    a: "売れる場合があります。コメ兵とブランドゥールは、リモワについて傷や汚れのある品物も査定の対象にすると公式サイトに記載しています。ただし、明らかな破損や、使用に支障が出る状態の品物は、コメ兵・ブランドゥール・RINKANのいずれも買取の対象外としています。",
  },
  {
    q: "ステッカーを貼ったままでも売れますか？",
    a: "ブランドゥールは、リモワについてステッカーやシールが貼ってある状態でも買い取れるケースが多いと案内しています。ほかの業者では公式サイトで記載を確認できなかったため、写真を送って先に確認してください。",
  },
  {
    q: "スーツケースは宅配買取で送れますか？",
    a: "業者によって違います。高山質店は、高さ41cm・幅65cm・奥行43cmの箱を超える品物を宅配買取の対象外としています。おたからやは宅配買取を行っていません。大型のスーツケースは、外寸を測ったうえで、店頭か出張で売る方法も比べてください。",
  },
  {
    q: "表の落札価格は買取価格と同じですか？",
    a: "違います。表はオークションで売買が成立した価格です。業者の買取価格は、ここから販売の費用や利益を差し引いて決まるため、落札価格より低くなるのが一般的です。提示された金額を判断するための目安として使ってください。",
  },
];

const DEALERS = ["komehyo", "otakaraya", "brandoule", "rinkan", "takayama-shichiten"];

export default function SuitcaseGuidePage() {
  const dealers = REVIEWS.filter((r) => DEALERS.includes(r.slug));
  return (
    <GuideShell
      path="/guide/suitcase/"
      eyebrow="GUIDE — SUITCASE"
      crumb="ブランドスーツケースを売る実務"
      title="ブランドスーツケースの買取ガイド"
      lead="スーツケースは、ブランドとシリーズで実売価格が10倍以上変わります。大きさのために宅配で送れないことがある点も、バッグとの違いです。8品目の実売相場と、業者が公式サイトに書いている条件を並べました。"
      faqs={faqs}
      related={[
        { href: "/souba/rimowa/", label: "リモワの実売相場データを見る", primary: true },
        { href: "/guide/bag/", label: "バッグを高く売る実務を読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. ブランドスーツケースの実売相場（{SUITCASE_SOUBA.length}品目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格を、{CHECKED}に集計しました。平均落札価格は、サムソナイトの7,126円からリモワ・エッセンシャルの104,644円まで開きがあります。最高落札価格にはコラボ品や新品が含まれるため、目安には平均を使ってください。集計期間は、リモワのエッセンシャルとサルサが直近30日、ほかは直近90日です。
        </p>
        <ItemSoubaTable rows={SUITCASE_SOUBA} />
        <p className="mt-4 max-w-3xl text-[0.8rem] text-ink-soft">
          ※件数と平均は、オークファンで出品名に各ブランド名・シリーズ名を含む落札をまとめた値です。別のブランドの品が混ざる場合があり、当サイトは個々の出品の内訳をすべては確認していません。最高落札価格は、Yahoo!オークションの落札相場で確認した単品出品の最上位です。
        </p>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 傷・ステッカー・付属品の扱いを業者ごとに比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            スーツケースやリモワの条件を公式サイトに書いている{conditions.length}社の記載です（{CHECKED}確認）。旅行で付く傷は査定の対象とする業者が多く、大きな破損は断る業者が多いという違いがあります。
          </p>
          <QuoteTable rows={conditions} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 宅配で送る前に大きさを測る</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          スーツケースは、宅配買取の大きさの上限を超えることがあります。車輪と持ち手を含めた外寸を測り、業者の上限と比べてください。宅配の可否や大きさの上限を公式サイトで確認できた{shipping.length}社を挙げます（{CHECKED}確認）。
        </p>
        <QuoteTable rows={shipping} />
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">4. 査定に出す前の準備</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="card-lux p-7">
                <h3 className="text-base text-ink mb-3">{s.title}</h3>
                <p className="text-[0.86rem] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">5. このページで条件を確認した買取業者（{dealers.length}社）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          買取方法・手数料・確認日は、各業者のレビューに載せています。
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
          {dealers.map((r) => (
            <a key={r.slug} href={`/reviews/${r.slug}/`} className="card-lux p-5 block">
              <h3 className="text-base text-ink mb-1">{r.name}</h3>
              <p className="text-[0.8rem] leading-relaxed text-ink-soft">
                {r.company} ／ {r.methods.join("・")}
              </p>
            </a>
          ))}
        </div>
      </section>
    </GuideShell>
  );
}
