import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "フランクミュラーの実売相場データ｜買取相場の目安【2026年11月】",
  description:
    "フランクミュラーのトノウカーベックス・ロングアイランド・ヴァンガードについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する3社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/franck-muller/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "フランクミュラー", item: `${SITE_URL}/souba/franck-muller/` },
  ],
};

// 実売データ（取得日2026年11月30日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1130.json・sel_kwexp_1130.json
const rows = [
  {
    "category": "トノウカーベックス",
    "count": "13件（直近90日）",
    "avg": "201,132円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d5a5e9a5f3a5afa5dfa5e5a5e9a1bc20a5c8a5cea5a6a5aba1bca5d9a5c3a5afa5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%95%E3%83%A9%E3%83%B3%E3%82%AF%E3%83%9F%E3%83%A5%E3%83%A9%E3%83%BC%20%E3%83%88%E3%83%8E%E3%82%A6%E3%82%AB%E3%83%BC%E3%83%99%E3%83%83%E3%82%AF%E3%82%B9/0/",
    "max": "714,600円",
    "maxNote": "トノウカーベックス 7502QZ（ホワイトゴールド・クォーツ・単品出品）。落札日2026年8月20日"
  },
  {
    "category": "ロングアイランド",
    "count": "38件（直近90日）",
    "avg": "225,407円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d5a5e9a5f3a5afa5dfa5e5a5e9a1bc20a5eda5f3a5b0a5a2a5a4a5e9a5f3a5c9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%95%E3%83%A9%E3%83%B3%E3%82%AF%E3%83%9F%E3%83%A5%E3%83%A9%E3%83%BC%20%E3%83%AD%E3%83%B3%E3%82%B0%E3%82%A2%E3%82%A4%E3%83%A9%E3%83%B3%E3%83%89/0/",
    "max": "988,900円",
    "maxNote": "ロングアイランド 1300 シークレットアワーズ II（オーバーホール済み・保存箱・保証書付き・単品出品）。落札日2026年8月19日"
  },
  {
    "category": "ヴァンガード",
    "count": "9件（直近90日）",
    "avg": "226,033円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d5a5e9a5f3a5afa5dfa5e5a5e9a1bc20a5f4a5a1a5f3a5aca1bca5c9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%95%E3%83%A9%E3%83%B3%E3%82%AF%E3%83%9F%E3%83%A5%E3%83%A9%E3%83%BC%20%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AC%E3%83%BC%E3%83%89/0/",
    "max": "1,109,900円",
    "maxNote": "ヴァンガード ドラゴン（フルダイヤ・自動巻き・保存箱・保証書付き・単品出品）。落札日2026年6月14日"
  }
];

export default function FranckMullerSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "フランクミュラー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — FRANCK MULLER</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            フランクミュラーの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。フランクミュラーはロングアイランドの落札件数が最も多く、単品の最高値はフルダイヤのヴァンガード（110万9千円）でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">フランクミュラーの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">フランクミュラーの買取を公式に案内している3社を見る</a></p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近90日です。取得日はいずれも2026年11月30日です。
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
              <span className="font-bold text-ink">件数が最も多いのはロングアイランドです。</span>
              直近90日の落札はロングアイランド38件・トノウカーベックス13件・ヴァンガード9件でした。3モデルの平均は201,132円〜226,033円でほぼ同じ水準に並んでいます。
            </p>
            <p>
              <span className="font-bold text-ink">最高値はダイヤを使ったモデルでした。</span>
              単品の最上位はヴァンガードのフルダイヤ「ドラゴン」の1,109,900円です。同モデルの平均226,033円の約5倍で、ダイヤの有無が価格を大きく左右していることが読み取れます。
            </p>
            <p>
              <span className="font-bold text-ink">定番の2モデルは単品で70万〜98万円台が上限でした。</span>
              ロングアイランドの最上位は1300 シークレットアワーズ II（オーバーホール済み）の988,900円、トノウカーベックスの最上位はホワイトゴールドの7502QZの714,600円でした。いずれも保存箱・保証書つきの出品です。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="franck-muller" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位を見ると、素材（ステンレス・ホワイトゴールド）とダイヤの有無、オーバーホール済みかどうかで価格が分かれています。アフターダイヤ（純正でない後付けのダイヤ）は出品説明で区別されているため、保証書・箱と一緒に、購入時の仕様が分かる書類を探しておくと照合がしやすくなります。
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
          <a href="/souba/iwc/" className="btn-line">IWCの実売相場データ</a>
          <a href="/souba/breitling/" className="btn-line">ブライトリングの実売相場データ</a>
          <a href="/souba/panerai/" className="btn-line">パネライの実売相場データ</a>
          <a href="/souba/chopard/" className="btn-line">ショパールの実売相場データ</a>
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
