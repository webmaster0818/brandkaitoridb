import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import { CLOTHES_SOUBA } from "../../lib/clothesSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";

export const metadata: Metadata = {
  title: "ブランド服・古着の買取ガイド｜12品目の実売相場と業者ごとの買取条件",
  description:
    "モンクレール・バーバリー・ノースフェイスなどブランド服12品目の実売相場と、タグなし・シミ・定価・ネーム刺繍の扱いを買取業者の公式サイトで比較。宅配買取の返答期限など、送る前の確認点もまとめました。",
  alternates: { canonical: `${SITE_URL}/guide/clothes/` },
};

const CHECKED = "2026年12月19日";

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
    name: "フクウロ",
    href: "/reviews/fukuuro/",
    items: [
      "1点ずつ値段が付かないもの：「定価5000円以下の商品」「ブランドタグ、品質タグ、洗濯表記タグがない商品」",
      "虫食いは「固くお断りしています」。破れや襟汚れ・脇シミは「大きな減額対象」",
      "「昔のデザインのアイテムでも高価買取が可能です」",
    ],
    source: "買取基準のページ",
  },
  {
    name: "うるココ",
    href: "/reviews/urucoco/",
    items: [
      "買取NG：「虫食いや穴があるもの」「ブランドタグがないもの」「品質表示タグ（素材・洗濯表示）のないもの」「においが強く付着したもの」",
      "相談できるもの：「ネーム刺繍あり」「裾詰め、丈直し」「季節外れのもの」",
    ],
    source: "ブランド服の買取ページ",
  },
  {
    name: "ブランドゥール",
    href: "/reviews/brandoule/",
    items: [
      "「定価が3000円以下のアイテムはお買取が難しくなっております」",
      "「ブランドタグ、品質表示タグがはずされている」「大きな穴、複数個所の虫食いがある」ものは買取不可",
      "「発売から5年以上経過してしまったお品物」やセール対象品は、買取できないケースがある",
    ],
    source: "買取できないもののページ",
  },
  {
    name: "ティファナ",
    href: "/reviews/tifana/",
    items: [
      "買取できない状態：「タグがないもの」「動物・タバコの臭い」",
      "出張・店頭はノーブランドの洋服も対象。宅配買取は対象ブランドの洋服のみ（2026年12月25日確認）",
    ],
    source: "買取できないもの・洋服買取・宅配買取の各ページ",
  },
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "「汚れ・シワ」「タグが取れている」「糸のほつれ」がある状態でも買取可能と案内",
      "「ブランド名や素材タグがない場合でも、デザインや縫製・ボタン刻印などから真贋・ブランド特定を行います。」",
    ],
    source: "アパレル買取のページ",
  },
];

const deadlines = [
  {
    name: "フクウロ",
    href: "/reviews/fukuuro/",
    items: [
      "査定結果の通知の翌日から4日を過ぎると「お買い取りにご了承いただいたものと見なし」、以後は返却できない",
      "まとめて査定された品物は、一部だけの返却ができない",
    ],
    source: "宅配買取の利用規約",
  },
  {
    name: "うるココ",
    href: "/reviews/urucoco/",
    items: [
      "最終の連絡から2週間（14日）返答がないと「お品の所有権の放棄とみなします」",
      "金額は「ひとまとめでの買取金額のご提示」になり、単品の金額を答えられない場合がある",
    ],
    source: "宅配買取の利用規約",
  },
];

const steps = [
  {
    title: "タグと定価で分ける",
    body: "ブランドタグと品質表示タグが両方付いている服を先に選びます。定価3,000円以下・5,000円以下を目安に、値段が付きにくいとする業者があるため、安価な服は別にしておくと査定の内訳が分かりやすくなります。",
  },
  {
    title: "襟・脇・裾と虫食いを見る",
    body: "各社の買取不可条件に共通して挙がるのが、シミ・におい・穴・虫食いです。明るい場所で襟ぐり、脇、ひざ、裾を確認し、写真を撮ってから申し込むと、送る前の相談がしやすくなります。",
  },
  {
    title: "季節より状態を優先する",
    body: "フクウロ・うるココ・ティファナは季節外れの服も受け付けると記載しています。一方、カインドオルは「新しいシーズンの商品ほど値段がつきやすくなっております。」と案内しています。着ないと決めた服は、次のシーズンまで保管して傷める前に査定へ出すほうが安全です。",
  },
];

const faqs = [
  {
    q: "タグを切ってしまったブランド服は売れますか？",
    a: "業者によって扱いが分かれます。フクウロ・うるココ・ブランドゥール・ティファナは、タグがない服を買取の難しいものに挙げています。おたからやは、タグが取れている服も査定の対象で、縫製やボタンの刻印などからブランドを特定すると案内しています。タグのない服は、対応を明記している業者に先に相談してください。",
  },
  {
    q: "ネーム刺繍の入ったスーツやジャケットは売れますか？",
    a: "フクウロとうるココは、ネーム入りの服も相談・買取の対象と記載しています。カインドオルは「ネーム刺繍が入ったジャケット・スーツ」を買取できないものに挙げています（2026年11月3日確認）。申込み前に刺繍の有無を伝えてください。",
  },
  {
    q: "クリーニングに出してから売るほうがよいですか？",
    a: "うるココは、持込買取のよくある質問で「とくにクリーニングに出さなくても、綺麗な状態であれば大丈夫です。」と回答しています。クリーニング代が査定額の差を上回ることもあるため、ほこりや毛玉を取り、においを抜く程度の手入れをしてから査定に出し、必要かどうかを業者に確認するのが現実的です。",
  },
  {
    q: "表の落札価格は買取価格と同じですか？",
    a: "違います。表はオークションで売買が成立した価格です。業者の買取価格は、ここから販売の費用や利益を差し引いて決まるため、落札価格より低くなるのが一般的です。提示された金額を判断するための目安として使ってください。",
  },
];

export default function ClothesGuidePage() {
  const dealers = REVIEWS.filter((r) => r.genres.some((g) => /服|衣|アパレル|古着/.test(g)));
  return (
    <GuideShell
      path="/guide/clothes/"
      eyebrow="GUIDE — CLOTHES"
      crumb="ブランド服・古着を売る実務"
      title="ブランド服・古着の買取ガイド"
      lead="ブランド服は、同じブランドでもダウンとTシャツで実売価格が大きく変わります。また、タグの有無や定価など、バッグにはない買取条件があります。12品目の実売相場と、業者が公式サイトに書いている条件を並べました。"
      faqs={faqs}
      related={[
        { href: "/guide/kids/", label: "ブランド子供服を売る実務を読む", primary: true },
        { href: "/guide/not-accepted/", label: "買取不可になるものを確認する" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. ブランド服の実売相場（5ブランド・{CLOTHES_SOUBA.length}品目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトの実売相場ページから、服の品目だけを集めた表です。数値と取得日は各ページと同じです。平均落札価格は、シュプリームのTシャツの6,642円からモンクレールのダウンコートの63,694円まで約10倍の開きがあります。最高落札価格にはコラボ品など特殊なものが含まれるため、目安には平均を使ってください。
        </p>
        <ItemSoubaTable rows={CLOTHES_SOUBA} />
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 服の買取条件を業者ごとに比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            服の条件を公式サイトに具体的に書いている{conditions.length}社の記載です（{CHECKED}確認）。違いが大きいのは、タグのない服と定価の低い服の扱いです。
          </p>
          <QuoteTable rows={conditions} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 宅配で送る前に返答期限を確認する</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          服は点数が多く、宅配買取が使いやすい品目です。ただし、査定結果に返答しないまま期限を過ぎると、品物が戻らない場合があります。規約で期限を確認できた2社を挙げます（{CHECKED}確認）。
        </p>
        <QuoteTable rows={deadlines} />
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
        <h2 className="rule-gold text-2xl text-ink mb-4">5. 服を取り扱う買取業者（{dealers.length}社）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトの業者レビューのうち、公式サイトの取扱品目に服・衣料・アパレルの記載を確認できた業者です。確認日と手数料は各レビューに載せています。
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
