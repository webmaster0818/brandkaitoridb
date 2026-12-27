import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "IWCの実売相場データ｜買取相場の目安【2026年11月】",
  description:
    "IWCのポルトギーゼ・パイロットウォッチ・ポートフィノ・インジュニアについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、IWCの買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/iwc/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "IWC", item: `${SITE_URL}/souba/iwc/` },
  ],
};

// 実売データ（取得日2026年11月30日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1130.json・sel_kwexp_1130.json
const rows = [
  {
    "category": "ポルトギーゼ",
    "count": "15件（直近30日）",
    "avg": "288,157円",
    "aucfanUrl": "https://aucfan.com/intro/q-~49574320a5dda5eba5c8a5aea1bca5bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/IWC%20%E3%83%9D%E3%83%AB%E3%83%88%E3%82%AE%E3%83%BC%E3%82%BC/0/",
    "max": "898,000円",
    "maxNote": "ヨットクラブ・クロノグラフ IW390502（本体は極美品、ベルトにダメージ有の記載・単品出品）。落札日2026年6月28日"
  },
  {
    "category": "パイロットウォッチ",
    "count": "15件（直近30日）",
    "avg": "414,854円",
    "aucfanUrl": "https://aucfan.com/intro/q-~49574320a5d1a5a4a5eda5c3a5c8a5a6a5a9a5c3a5c1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/IWC%20%E3%83%91%E3%82%A4%E3%83%AD%E3%83%83%E3%83%88%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81/0/",
    "max": "990,000円",
    "maxNote": "パイロット・ウォッチ・クロノグラフ ブルーエンジェルス IW389109（新品・単品出品）。落札日2026年9月17日"
  },
  {
    "category": "ポートフィノ",
    "count": "21件（直近30日）",
    "avg": "140,931円",
    "aucfanUrl": "https://aucfan.com/intro/q-~49574320a5dda1bca5c8a5d5a5a3a5ce/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/IWC%20%E3%83%9D%E3%83%BC%E3%83%88%E3%83%95%E3%82%A3%E3%83%8E/0/",
    "max": "598,000円",
    "maxNote": "ポートフィノ・ハンドワインド8デイズ（稼働品・付属品完備・単品出品）。落札日2026年9月17日"
  },
  {
    "category": "インジュニア",
    "count": "1件（直近30日）",
    "avg": "—",
    "aucfanUrl": "https://aucfan.com/intro/q-~49574320a5a4a5f3a5b8a5e5a5cba5a2/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/IWC%20%E3%82%A4%E3%83%B3%E3%82%B8%E3%83%A5%E3%83%8B%E3%82%A2/0/",
    "max": "681,780円",
    "maxNote": "インジュニア スプリットセコンドクロノグラフ IW386501（保証書付き・単品出品）。落札日2026年7月22日"
  }
];

export default function IwcSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "IWC" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — IWC</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            IWCの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。IWCはポートフィノの落札件数が最も多く、単品の最高値はパイロットウォッチの新品（99万円）でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">IWCの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">IWCの買取を公式に案内している4社を見る</a></p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年11月30日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>モデル</th>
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年11月30日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">落札件数が多いのはポートフィノです。</span>
              直近30日の落札はポートフィノ21件・ポルトギーゼ15件・パイロットウォッチ15件で、インジュニアは1件でした。件数が少ないモデルは、同じ期間の平均値が相場の目安になりにくい点にご注意ください。
            </p>
            <p>
              <span className="font-bold text-ink">平均が最も高いのはパイロットウォッチです。</span>
              平均落札価格はパイロットウォッチ414,854円、ポルトギーゼ288,157円、ポートフィノ140,931円の順でした。単品の最高値も、新品のブルーエンジェルス（IW389109）が990,000円で最上位です。
            </p>
            <p>
              <span className="font-bold text-ink">インジュニアは平均値が表示されませんでした。</span>
              直近30日の落札が1件のみで、オークファンの集計ページに平均落札価格が表示されませんでした。表では「—」としています。単品の最高値はスプリットセコンドクロノグラフ（IW386501）の681,780円です。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="iwc" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位を見ると、同じモデルでも型番（IW390502・IW389109など）・新品か中古か・保証書や箱の有無で価格が分かれています。保証書・箱・余りコマを先に探し、ケース裏または保証書の型番を控えておくと、実売データとの照合がしやすくなります。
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
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ時期に集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月30日に同じ方法で集計した時計ブランドです。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/breitling/" className="btn-line">ブライトリングの実売相場データ</a>
          <a href="/souba/panerai/" className="btn-line">パネライの実売相場データ</a>
          <a href="/souba/chopard/" className="btn-line">ショパールの実売相場データ</a>
          <a href="/souba/franck-muller/" className="btn-line">フランクミュラーの実売相場データ</a>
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
