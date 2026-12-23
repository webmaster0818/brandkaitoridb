import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "チュードルの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "チュードルのブラックベイ・ペラゴス・レンジャー・ロイヤル・サブマリーナについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/tudor/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "チュードル", item: `${SITE_URL}/souba/tudor/` },
  ],
};

// 実売データ（取得日2026年12月1日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1201.json・sel_kwexp_1201.json
const rows = [
  {
    "category": "ブラックベイ",
    "count": "9件（直近30日）",
    "avg": "382,174円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c1a5e5a1bca5c9a5eb20a5d6a5e9a5c3a5afa5d9a5a4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89%E3%83%AB%20%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF%E3%83%99%E3%82%A4/0/",
    "max": "907,000円",
    "maxNote": "ブラックベイ54 79000 ラグーンブルー（ステンレススチール・中古・単品出品）。落札日2026年9月23日"
  },
  {
    "category": "ペラゴス",
    "count": "1件（直近90日）",
    "avg": "—",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c1a5e5a1bca5c9a5eb20a5daa5e9a5b4a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89%E3%83%AB%20%E3%83%9A%E3%83%A9%E3%82%B4%E3%82%B9/0/",
    "max": "520,000円",
    "maxNote": "ペラゴス39（自動巻き・中古・単品出品）。落札日2026年7月6日"
  },
  {
    "category": "レンジャー",
    "count": "12件（直近30日）",
    "avg": "107,490円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c1a5e5a1bca5c9a5eb20a5eca5f3a5b8a5e3a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89%E3%83%AB%20%E3%83%AC%E3%83%B3%E3%82%B8%E3%83%A3%E3%83%BC/0/",
    "max": "570,000円",
    "maxNote": "レンジャー 36mm デューンホワイト（美品・単品出品）。これを上回る同額の出品はフリマ出品のため除外。落札日2026年9月27日"
  },
  {
    "category": "ロイヤル",
    "count": "5件（直近30日）",
    "avg": "196,100円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c1a5e5a1bca5c9a5eb20a5eda5a4a5e4a5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89%E3%83%AB%20%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB/0/",
    "max": "510,600円",
    "maxNote": "チューダーロイヤル 2840D1A0-0003（新品・ステンレス・自動巻き・単品出品）。落札日2026年8月29日"
  },
  {
    "category": "サブマリーナ",
    "count": "173件（直近90日）",
    "avg": "114,560円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c1a5e5a1bca5c9a5eb20a5b5a5d6a5dea5eaa1bca5ca/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89%E3%83%AB%20%E3%82%B5%E3%83%96%E3%83%9E%E3%83%AA%E3%83%BC%E3%83%8A/0/",
    "max": "990,110円",
    "maxNote": "サブマリーナ 94110（黒文字盤・自動巻き・動作品・単品出品）。落札日2026年11月28日"
  }
];

export default function TudorSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "チュードル" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — TUDOR</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            チュードル（チューダー）の買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。チュードル（チューダー）はサブマリーナの落札件数が最も多く、単品の最高値も同モデルの94110（99万円）でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">チュードル（チューダー）の買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いモデルにより直近30日／90日です。取得日はいずれも2026年12月1日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月1日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">落札件数が最も多いのはサブマリーナです。</span>
              直近90日の落札は173件・平均114,560円でした。現行のブラックベイ（直近30日9件）・レンジャー（同12件）・ロイヤル（同5件）より取引が多く、集計期間が違う点に注意して比べてください。
            </p>
            <p>
              <span className="font-bold text-ink">平均が最も高いのはブラックベイです。</span>
              直近30日の平均落札価格はブラックベイ382,174円、ロイヤル196,100円、レンジャー107,490円の順でした。単品の最高値はブラックベイ54（79000）の907,000円で、同モデルの平均の約2.4倍です。
            </p>
            <p>
              <span className="font-bold text-ink">ペラゴスは平均値が表示されませんでした。</span>
              直近90日の落札が1件のみで、オークファンの集計ページに平均落札価格が表示されませんでした。表では「—」としています。単品の最高値はペラゴス39の520,000円です。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位を見ると、同じモデルでもケース径（36mm・39mm・41mmなど）・型番・新品か中古か・保証書や箱の有無で価格が分かれています。旧モデルのサブマリーナは型番（94110・79090・75190など）ごとに価格帯が違うため、ケース裏・保証書の型番を控え、オーバーホールの記録があれば一緒に探しておくと実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。時計を扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。
          </p>
          <p>
            腕時計を取扱ジャンルに挙げている業者のうち、<a href="/reviews/housekihiroba/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">宝石広場</a>と<a href="/reviews/daikokuya/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">大黒屋</a>は、当サイトのレビューで公式サイトに記載された買取方法・手数料を確認できます。動かない・壊れた時計の扱いは業者ごとに違うため、<a href="/guide/damaged/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">状態の悪いブランド品を売るときのガイド</a>で各社の記載を比べてください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/watch/" className="btn-gold">時計の売り方ガイドを読む</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計した時計ブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月30日・12月1日に同じ方法で集計した時計ブランドです。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/iwc/" className="btn-line">IWCの実売相場データ</a>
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
