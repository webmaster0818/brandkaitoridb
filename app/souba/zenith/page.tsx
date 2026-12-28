import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ゼニスの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ゼニスのエルプリメロ・デファイ・クロノマスターについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、ゼニスの買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/zenith/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ゼニス", item: `${SITE_URL}/souba/zenith/` },
  ],
};

// 実売データ（取得日2026年12月6日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1206c.json・build_kwexp_1206c.py
const rows = [
  {
    "category": "エルプリメロ",
    "count": "9件（直近30日）",
    "avg": "413,400円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5cba5b920a5a8a5eba5d7a5eaa5e1a5ed/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%8B%E3%82%B9%20%E3%82%A8%E3%83%AB%E3%83%97%E3%83%AA%E3%83%A1%E3%83%AD/0/",
    "max": "1,097,800円",
    "maxNote": "デファイ エル・プリメロ21 95.9000.9004/78.M9000（中古・単品出品）。デファイの行と同じ出品です。落札日2026年11月20日"
  },
  {
    "category": "デファイ",
    "count": "3件（直近30日）",
    "avg": "442,830円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5cba5b920a5c7a5d5a5a1a5a4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%8B%E3%82%B9%20%E3%83%87%E3%83%95%E3%82%A1%E3%82%A4/0/",
    "max": "1,097,800円",
    "maxNote": "デファイ エル・プリメロ21 95.9000.9004/78.M9000（中古・単品出品）。エルプリメロの行と同じ出品です。落札日2026年11月20日"
  },
  {
    "category": "クロノマスター",
    "count": "8件（直近30日）",
    "avg": "338,799円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5cba5b920a5afa5eda5cea5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%8B%E3%82%B9%20%E3%82%AF%E3%83%AD%E3%83%8E%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "993,000円",
    "maxNote": "クロノマスター エル・プリメロ スポーツ 03.3100.3600/69.C823（中古・箱・保証書付き・単品出品）。落札日2026年10月27日"
  }
];

export default function ZenithSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ゼニス" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ZENITH</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ゼニスの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ゼニスは、モデル名で集計した3つの行がいずれも平均30万円を超え、単品の最高値はデファイ エル・プリメロ21の1,097,800円でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ゼニスの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。3つの行は集計が重なる出品を含みます。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ゼニスの買取を公式に案内している4社を見る</a></p>
          </div>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月6日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>品目</th>
                <th>落札件数（集計期間）</th>
                <th>平均落札価格</th>
                <th>最高落札価格（単品）</th>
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
                      href={r.aucfanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold underline underline-offset-2"
                    >
                      オークファン
                    </a>
                    {" / "}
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月6日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">どのモデルも落札件数が少なく、平均が動きやすい集計です。</span>
              直近30日の平均落札価格は、デファイ442,830円（3件）、エルプリメロ413,400円（9件）、クロノマスター338,799円（8件）でした。1件の価格で平均が大きく変わるため、幅を持たせて見てください。
            </p>
            <p>
              <span className="font-bold text-ink">3つの行の集計は重なっています。</span>
              ゼニスのモデル名には「デファイ エル・プリメロ」「クロノマスター エル・プリメロ」のように複数の名前を含むものがあり、同じ出品が複数の行に数えられています。エルプリメロとデファイの単品の最高値は同じ出品です。
            </p>
            <p>
              <span className="font-bold text-ink">最高値は、平均の約2.7倍です。</span>
              エルプリメロの最高値1,097,800円は平均413,400円の約2.7倍です。上位の出品は、型番・素材（チタニウム・ステンレス・ゴールド）・箱と保証書の有無で価格が分かれています。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="zenith" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名・型番（03.2040.4061 のような番号）・素材・文字盤の色・箱と保証書の有無が書かれています。ケース裏や保証書に記載された型番を控え、オーバーホールの記録があれば一緒に探しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。時計を扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/watch/" className="btn-gold">時計の売り方ガイドを読む</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/tudor/" className="btn-line">チュードルの実売相場データ</a>
          <a href="/souba/iwc/" className="btn-line">IWCの実売相場データ</a>
          <a href="/souba/breitling/" className="btn-line">ブライトリングの実売相場データ</a>
          <a href="/souba/panerai/" className="btn-line">パネライの実売相場データ</a>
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
