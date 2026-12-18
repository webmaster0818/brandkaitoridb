import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { KIDS_SOUBA } from "../../lib/clothesSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";

export const metadata: Metadata = {
  title: "ブランド子供服の買取ガイド｜6ブランドの実売相場と記名・汚れの扱い",
  description:
    "モンクレール・バーバリー・ラルフローレン・ファミリア・ミキハウスなど6ブランドの子供服の実売相場と、記名・シミ・年数の扱いを買取業者の公式サイトで比較。まとめて売るときの注意点も整理しました。",
  alternates: { canonical: `${SITE_URL}/guide/kids/` },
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
    name: "キッズセカンズ",
    href: "https://kids.seconds.jp/buy/ng.html",
    external: true,
    items: [
      "「記名は、生地に直接記入でない限り、買取可能です」。タグへの記入は減額",
      "「販売から8年以上経過したもの」は買取できない。7年以内でも形が古いと判断されると不可",
      "宅配は「買取合計額の見込みが5,000円以上」が目安。「キャンセルなどでの返送料はお客様負担」",
    ],
    source: "買取できないもの・買取Q&A（子供服専門店）",
  },
  {
    name: "セカンドストリート",
    href: "https://help.2ndstreet.jp/",
    external: true,
    items: [
      "買取できないもの：「本体に直接名前の記載があるもの」「【使用済】靴下・肌着・下着類等」",
      "キッズ衣類の買取方法は店頭買取と宅配買取の2つ",
    ],
    source: "ヘルプ「買取ができないお品物：キッズ衣類」",
  },
  {
    name: "フクウロ",
    href: "/reviews/fukuuro/",
    items: [
      "「はい、子供服も買取対象です。」「はい、ネーム入りでも買取対象です。」",
      "ブランドやデザイン、状態によっては、1点ずつ値段が付かず、まとめての買取になる場合がある",
    ],
    source: "よくあるご質問",
  },
  {
    name: "うるココ",
    href: "/reviews/urucoco/",
    items: [
      "「買取OKなもの」にキッズを掲載。「制服、ユニフォーム」と「しみ、汚れのあるもの」は買取NG",
    ],
    source: "ブランド服の買取ページ",
  },
  {
    name: "ティファナ",
    href: "/reviews/tifana/",
    items: [
      "「ノーブランドの子供服もお買取りさせて頂いております。」。宅配はブランド服のみで、2026年12月19日時点では一時停止中",
      "ベビー用品やおもちゃも一緒に査定できると案内",
    ],
    source: "子供服買取・宅配買取の各ページ",
  },
  {
    name: "ブランドゥール",
    href: "/reviews/brandoule/",
    items: ["「ベビー用品」「制服/ユニフォーム/体操着」を「一切お買取ができないもの」に掲載"],
    source: "買取できないもののページ",
  },
];

const points = [
  {
    title: "小さいサイズは早めに出す",
    body: "子供服は着られる期間が短く、保管しているうちに年数がたちます。専門店には販売から8年以上の服を買い取らないところもあるため、サイズアウトした時点で査定に出すほうが選択肢が残ります。",
  },
  {
    title: "高いブランドは分けて査定に出す",
    body: "モンクレールのダウンのように単品で値段が付く服を、まとめ売りの中に混ぜると、1点ごとの金額が見えなくなります。単品の金額を出してもらえるかを先に確認してください。",
  },
  {
    title: "普段着はまとめて出す",
    body: "ファミリアとミキハウスは、落札価格の上位がまとめ売りで占められていました。状態のよい普段着は、サイズの近いものをそろえて出すと、買う側が選びやすくなります。",
  },
];

const faqs = [
  {
    q: "名前を書いた子供服は売れますか？",
    a: "どこに書いたかで扱いが変わります。キッズセカンズは、生地への直接の記入でなければ買取可能で、タグへの記入は減額としています。セカンドストリートは、本体に直接名前の記載があるものを買取できないとしています。フクウロはネーム入りも買取対象ですが、まとめての買取になる場合があります。",
  },
  {
    q: "食べこぼしのシミがある服は売れますか？",
    a: "キッズセカンズは「目立つ汚れ、シミがあるもの」、うるココは「しみ、汚れのあるもの」を買取できないものに挙げています。洗濯で落ちない汚れがある服は、状態のよい服と分けておくと査定が進めやすくなります。",
  },
  {
    q: "制服は買い取ってもらえますか？",
    a: "今回確認した業者では、うるココとブランドゥールが制服を買取できないものに挙げ、ティファナとフクウロも値段が付かないもの・買取できないものに制服を含めています。ブランド品の買取では対象外と考えてください。",
  },
];

export default function KidsGuidePage() {
  return (
    <GuideShell
      path="/guide/kids/"
      eyebrow="GUIDE — KIDS"
      crumb="ブランド子供服を売る実務"
      title="ブランド子供服の買取ガイド"
      lead="子供服は、ブランドと品目によって「1点で値段が付く服」と「まとめて売る服」に分かれます。6ブランドの実売相場と、記名・汚れ・年数について業者が公式サイトに書いている条件を整理しました。"
      faqs={faqs}
      related={[
        { href: "/guide/clothes/", label: "大人のブランド服・古着を売る実務を読む", primary: true },
        { href: "/guide/houhou/", label: "出張・宅配・店頭買取の違い" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. ブランド子供服の実売相場（{KIDS_SOUBA.length}ブランド）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格の集計です。件数と平均はオークファンの表示値、最高落札価格はYahoo!オークションの落札実績で確認した単品出品の最上位です（{CHECKED}取得）。集計期間は直近30日と90日が混ざっているため、件数どうしの比較には向きません。
        </p>
        <ItemSoubaTable rows={KIDS_SOUBA} />
        <div className="note-box mt-8 max-w-3xl">
          平均には、10点以上をまとめた出品や小物も含まれます。ファミリアとミキハウスは、単品1着の目安としては読めません。落札価格は売買の成立価格で、業者の買取価格はこれより低くなるのが一般的です。
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 記名・汚れ・年数の扱いを業者ごとに比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            子供服の条件を公式サイトに書いている{conditions.length}社の記載です（{CHECKED}確認）。当サイトでレビューを公開していない2社は、公式サイトにリンクしています。
          </p>
          <QuoteTable rows={conditions} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">3. 売り方を決めるときの考え方</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="card-lux p-7">
              <h3 className="text-base text-ink mb-3">{p.title}</h3>
              <p className="text-[0.86rem] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
    </GuideShell>
  );
}
