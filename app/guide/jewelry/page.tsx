import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import { JEWELRY_SOUBA } from "../../lib/jewelrySouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";

export const metadata: Metadata = {
  title: "ブランドジュエリーの買取相場の目安と売り方｜指輪・ネックレスの実売データ",
  description:
    "カルティエ・ティファニー・ブルガリ・ヴァンクリーフ&アーペル・クロムハーツ・ヴィヴィアンウエストウッドの指輪やネックレスの落札データと、壊れた品・片方だけのピアス・貴金属だけの宅配など、買取業者の公式サイトで確認した条件をまとめました。",
  alternates: { canonical: `${SITE_URL}/guide/jewelry/` },
};

const readings = [
  {
    title: "同じネックレスでも平均は大きく違う",
    body: "ネックレスの平均落札価格は、ヴァンクリーフ&アーペルのアルハンブラが287,707円、カルティエが72,965円、ティファニーが36,621円、ヴィヴィアンウエストウッドが8,079円でした。品目ではなく、ブランドとシリーズの単位で相場を見てください。",
  },
  {
    title: "平均と最高落札価格の差が大きい",
    body: "クロムハーツのネックレスは平均53,158円に対し、最高は22K（金）の品で1,998,000円でした。同じブランドの同じ品目でも、素材が変わると価格の水準が変わります。手元の品の刻印（K18・Pt950・SV925など）を先に確認し、近い素材の落札例と比べます。",
  },
  {
    title: "件数の少ない品目は目安にしにくい",
    body: "アルハンブラのブレスレットは9件、ヴァンクリーフ&アーペルのリングは14件の集計です。1件の高額落札で平均が動くため、金額は幅で考えてください。",
  },
];

const conditions = [
  {
    slug: "housekihiroba",
    title: "壊れた品・片方だけのピアス",
    body: "宝石広場は、ブランド・ノーブランドを問わず、切れたチェーンやネックレス、片方しかないピアス、壊れたジュエリーも査定すると案内しています。品物によっては買い取れないこともあるとしています。",
    link: "宝石広場のレビュー",
  },
  {
    slug: "brandcollect",
    title: "切れたネックレス・歪んだリング",
    body: "ブランドコレクトは宅配買取のページで「切れたネックレスや歪んだリングなども買取可能です。」と記載しています。宅配は1点から申し込め、品物ごとに売るか返却するかを選べます。",
    link: "ブランドコレクトのレビュー",
  },
  {
    slug: "maruka",
    title: "貴金属だけを宅配で送る場合",
    body: "マルカの宅配買取は査定・送料・キャンセル料が無料ですが、貴金属だけで依頼すると、宅配キット代金1,000円・振込手数料550円・送料が査定結果から差し引かれます。",
    link: "マルカのレビュー",
  },
];

const faqs = [
  {
    q: "鑑定書や箱がないブランドジュエリーも売れますか？",
    a: "買い取ると案内している業者があります。当サイトで公式サイトの記載を照合した業者の中には、宝石の鑑定書や鑑別書がなくても買い取ると答えている会社があります。箱や保証書が残っている場合は、品物と一緒に出してください。",
  },
  {
    q: "落札価格と買取の査定額は同じですか？",
    a: "同じではありません。表の金額はオークションで売買が成立した価格です。買取業者の査定額は、販売にかかる費用と利益を差し引いた金額になるため、落札価格より低くなるのが一般的です。",
  },
  {
    q: "宅配で送る前に確認することは何ですか？",
    a: "補償の上限額、査定額を断ったときの返送料、回答の期限の3点です。宝石広場は、30万円以上の品物に保険を付ける場合は自分で手続きをすることがあると案内しています。条件は業者によって違うため、申込み前に公式サイトで確認してください。",
  },
];

export default function JewelryGuidePage() {
  const dealers = REVIEWS.filter((r) => r.genres.some((g) => /ジュエリー|宝石/.test(g)));
  const brands = new Set(JEWELRY_SOUBA.map((r) => r.brand)).size;

  return (
    <GuideShell
      path="/guide/jewelry/"
      eyebrow="GUIDE — JEWELRY"
      crumb="ブランドジュエリーを売る実務"
      title="ブランドジュエリーの買取相場の目安と売り方"
      lead="指輪・ネックレス・ブレスレットの価格は、ブランドとシリーズ、素材で大きく変わります。当サイトが公開しているブランド別の落札データをひとつの表にまとめ、壊れた品や片方だけのピアスの扱いなど、買取業者の公式サイトで確認した条件を整理しました。"
      faqs={faqs}
      related={[
        { href: "/ranking/", label: "買取業者の比較表を見る", primary: true },
        { href: "/guide/antique-jewelry/", label: "アンティークジュエリーの買取ガイドを読む" },
        { href: "/guide/no-box/", label: "箱なし・付属品なしで売る実務を読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">
          1. ブランドジュエリーの落札データ（{brands}ブランド・{JEWELRY_SOUBA.length}品目）
        </h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          各ブランドの実売相場ページに掲載している集計を転記したものです（数値・取得日は各ページと同一）。ブランド名から内訳を確認できます。落札価格は買取の査定額とは異なります。
        </p>
        <ItemSoubaTable rows={JEWELRY_SOUBA} />
        <div className="note-box mt-8 max-w-3xl">
          集計期間には直近30日と直近90日のものがあり、取得日も2026年8月から12月まで分かれています。期間の違う品目どうしで落札件数を比べないでください。最高落札価格の「—」は、取得した時点で集計ページに表示がなかった品目です。
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">2. 落札データの読み方</h2>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl">
            {readings.map((f) => (
              <div key={f.title} className="card-lux p-7">
                <h3 className="text-base text-ink mb-3">{f.title}</h3>
                <p className="text-[0.86rem] leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 壊れた品・貴金属だけの品の扱い（公式サイトの記載）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          ジュエリーに特有の条件を、3社の公式サイトで2026年12月20日に確認しました。
        </p>
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl">
          {conditions.map((c) => (
            <div key={c.slug} className="card-lux p-7">
              <h3 className="text-base text-ink mb-3">{c.title}</h3>
              <p className="text-[0.86rem] leading-relaxed text-ink-soft mb-4">{c.body}</p>
              <a href={`/reviews/${c.slug}/`} className="text-[0.85rem] text-gold font-bold underline">
                {c.link}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">4. ジュエリー・宝石を公式に取り扱う買取業者（{dealers.length}社）</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            当サイトの業者レビュー{REVIEWS.length}社のうち、主な取扱ジャンルにジュエリーか宝石を挙げている業者です。受付を一時停止している買取方法がある場合は、各レビューに記載しています。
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
        </div>
      </section>
    </GuideShell>
  );
}
