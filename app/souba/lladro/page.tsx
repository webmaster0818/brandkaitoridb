import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "リヤドロの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "リヤドロの馬・猫・花と少女などについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/lladro/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "リヤドロ", item: `${SITE_URL}/souba/lladro/` },
  ],
};

// 実売データ（取得日2026年12月28日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1228b_lladro.json・build_kwexp_1228.py
const rows = [
  {
    "category": "馬",
    "count": "50件",
    "avg": "33,423円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E9%A6%AC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "145,200円",
    "maxNote": "「プロムナード」少女と馬 高さ33cm 世界限定1000体・箱付き。落札日2026年8月31日"
  },
  {
    "category": "猫",
    "count": "80件",
    "avg": "16,341円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E7%8C%AB%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "299,335円",
    "maxNote": "1879「夢の架け橋」女性3人と猫の大型作品 箱付き。落札日2026年10月22日"
  },
  {
    "category": "花と少女",
    "count": "231件",
    "avg": "14,233円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E8%8A%B1%20%E5%B0%91%E5%A5%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "241,510円",
    "maxNote": "No.8250「花と少女 ロマンティックな朝」。落札日2026年12月13日"
  },
  {
    "category": "バレリーナ",
    "count": "50件",
    "avg": "14,255円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E3%83%90%E3%83%AC%E3%83%AA%E3%83%BC%E3%83%8A%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "49,800円",
    "maxNote": "「座るバレリーナ」箱付き（出品名に美品と表記）。落札日2026年12月17日"
  },
  {
    "category": "犬",
    "count": "203件",
    "avg": "12,506円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E7%8A%AC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "77,000円",
    "maxNote": "「犬と少年たち」40cm（出品名に絶版と表記）。落札日2026年7月21日"
  },
  {
    "category": "天使",
    "count": "197件",
    "avg": "9,907円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A4%E3%83%89%E3%83%AD%20%E5%A4%A9%E4%BD%BF%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "277,200円",
    "maxNote": "「幸せの魔法」天使のクリスマスツリー 世界限定2000体の大型作品。落札日2026年11月30日"
  }
];

export default function LladroSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "リヤドロ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — LLADRO</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            リヤドロの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。リヤドロは、馬をモチーフにした作品の平均が33,423円、猫が16,341円、天使が9,907円でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="note-box mt-8 max-w-3xl">
            <p className="font-bold text-ink mb-1">実売価格は買取査定額とは異なります</p>
            <p>
              実売価格（オークション等の売買成立額）は買取査定額とは異なります。買取店の査定は、業者の利益や販売コストが差し引かれるため、実売より低くなるのが一般的です。掲載レンジは状態・真贋・付属品の有無で大きく変わる幅の参考であり、査定額を保証するものではありません。
            </p>
          </div>
        </div>
      </section>

      {/* 実売データテーブル */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">モチーフ別の実売データ（6項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数と平均落札価格は、Yahoo!オークションの落札一覧に表示される「180日間の落札相場」の値です。最高落札価格は、同じ一覧を落札価格の高い順に確認し、複数点の出品・他ブランドの品・フリマ出品を除いた最上位です。取得日はいずれも2026年12月28日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>モチーフ</th>
                <th>落札件数（180日間）</th>
                <th>平均落札価格</th>
                <th>最高落札価格（1点）</th>
                <th>出典</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.category}>
                  <td className="font-bold text-ink">{r.category}</td>
                  <td>{r.count}</td>
                  <td>{r.avg}</td>
                  <td>{r.max}</td>
                  <td className="whitespace-nowrap">
                    <a
                      href={r.yahooUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold underline underline-offset-2"
                    >
                      ヤフオク
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 space-y-1 text-[0.8rem] text-muted">
          {rows.map((r) => (
            <li key={r.category}>
              ※{r.category}の最高落札価格の内訳：{r.maxNote}。
            </li>
          ))}
          <li>
            ※出典：Yahoo!オークション落札相場（各キーワードの落札一覧）。取得日：2026年12月28日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">大型の作品が、平均を引き上げています。</span>
              馬の平均は33,423円ですが、180日間の件数は50件です。高さ33cmや54cmの大きな作品が上位にあり、小さな置物の目安としては高めに出ています。
            </p>
            <p>
              <span className="font-bold text-ink">猫の行の最高値は、猫が主役の作品ではありません。</span>
              299,335円の「夢の架け橋」は、女性3人の大型作品に猫が添えられたものです。猫だけの小さな作品は、平均と比べて判断してください。
            </p>
            <p>
              <span className="font-bold text-ink">天使は件数が多く、最高値と平均の差が大きい品目です。</span>
              最高は277,200円ですが、平均は9,907円（197件）でした。クリスマスツリーの大型限定作品が最高値になっています。
            </p>
            <p>
              <span className="font-bold text-ink">雛人形・花嫁・聖母は、件数が少ないため掲載していません。</span>
              180日間の件数は、雛人形が9件、花嫁が8件、聖母が3件でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「リヤドロ」と品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、作品番号・作品名・高さ・箱と証明書の有無が書かれています。作品番号は底面で確かめられる場合があります。指先や花びらなどの細い部分を確かめ、欠けや接着の跡を見つけたら、撮影して先に伝えてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。使用済み・箱なし・欠けの扱いは<a href="/guide/tableware/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド食器の買取ガイド</a>で5社を比べています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/tableware/" className="btn-gold">ブランド食器の買取ガイドを読む</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/baccarat/" className="btn-line">バカラの実売相場データ</a>
          <a href="/souba/wedgwood/" className="btn-line">ウェッジウッドの実売相場データ</a>
          <a href="/souba/herend/" className="btn-line">ヘレンドの実売相場データ</a>
        </div>
      </section>

      {/* 計測方法 */}
      <section className="bg-ivory-deep border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-6">相場データの計測方法</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            当サイトの相場データは「実売価格の収集 → データのクリーニング → レンジとして公開」の3ステップで作成し、数値には必ず出典と取得日を添えます。詳しい方針は実売相場ハブでご確認ください。
          </p>
          <a href="/souba/" className="btn-line">実売相場データの作り方を見る</a>
        </div>
      </section>
    </main>
  );
}
