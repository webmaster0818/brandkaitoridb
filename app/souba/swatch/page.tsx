import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "スウォッチの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "スウォッチのブランパンとのコラボ・ムーンスウォッチ・オメガとのコラボ全体・クロノグラフについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/swatch/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "スウォッチ", item: `${SITE_URL}/souba/swatch/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226c・e・g〜i.json・build_kwexp_1226b.py
const rows = [
  {
    "category": "ブランパンとのコラボ",
    "count": "28件（直近30日）",
    "avg": "34,653円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5a6a5a9a5c3a5c120a5d6a5e9a5f3a5d1a5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81%20%E3%83%96%E3%83%A9%E3%83%B3%E3%83%91%E3%83%B3/0/",
    "max": "65,000円",
    "maxNote": "Fifty Fathoms Ocean of Storms（出品名に新品未使用と表記・単品出品）。これを上回る出品は、ブランパン単独のアンティーク時計のため除外。落札日2026年7月27日"
  },
  {
    "category": "ムーンスウォッチ",
    "count": "49件（直近30日）",
    "avg": "33,732円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5a6a5a9a5c3a5c120a5e0a1bca5f3a5b9a5a6a5a9a5c3a5c1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81%20%E3%83%A0%E3%83%BC%E3%83%B3%E3%82%B9%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81/0/",
    "max": "118,000円",
    "maxNote": "ミッション トゥ アースフェイズ ムーンシャインゴールド スヌーピー SO33W701L（単品出品）。落札日2026年11月2日"
  },
  {
    "category": "オメガとのコラボ全体",
    "count": "371件（直近30日）",
    "avg": "23,614円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5a6a5a9a5c3a5c120a5aaa5e1a5ac/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81%20%E3%82%AA%E3%83%A1%E3%82%AC/0/",
    "max": "1,081,000円",
    "maxNote": "Mission To The Moon 1969 SSX01B700 世界限定1,969本（出品名に新品未使用と表記・単品出品）。落札日2026年9月5日"
  },
  {
    "category": "クロノグラフ",
    "count": "248件（直近30日）",
    "avg": "5,052円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5a6a5a9a5c3a5c120a5afa5eda5cea5b0a5e9a5d5/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81%20%E3%82%AF%E3%83%AD%E3%83%8E%E3%82%B0%E3%83%A9%E3%83%95/0/",
    "max": "81,000円",
    "maxNote": "オメガとのコラボ スヌーピー MISSION TO EARTHPHASE（出品名に新品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月5日"
  }
];

export default function SwatchSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "スウォッチ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — SWATCH</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            スウォッチの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。スウォッチは、ブランパンとのコラボの平均が約3万5,000円、ムーンスウォッチが約3万4,000円で、クロノグラフは約5,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月26日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月26日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">高く売れているのは、コラボモデルです。</span>
              直近30日の平均落札価格は、ブランパンとのコラボが34,653円（28件）、ムーンスウォッチが33,732円（49件）、オメガとのコラボ全体が23,614円（371件）、クロノグラフが5,052円（248件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">ムーンスウォッチの上位は、「ムーンシャインゴールド」の品に偏っています。</span>
              落札価格の上位20件のうち19件は、出品名にムーンシャインゴールドまたはアースフェイズと書かれた品でした。通常モデルの目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">クロノグラフの上位にも、オメガとのコラボが並びます。</span>
              上位20件のうち13件は、出品名にオメガと書かれていました。コラボではないスウォッチの目安は、最高値から大きく離れます。
            </p>
            <p>
              <span className="font-bold text-ink">オメガの行には、ほかのブランドとのまとめ売りが含まれます。</span>
              数百本単位で出品された時計のまとめ売りにも、「オメガ」「スウォッチ」の両方が書かれているためです。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">キース・ヘリングのコラボは、件数が少ないため掲載していません。</span>
              直近30日の落札は4件でした。数件の落札で平均が大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「スウォッチ」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「Swatch」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、コラボ相手・モデル名（MISSION TO EARTHPHASE など）・型番（SO33W701 のような番号）・未使用かどうかが書かれています。箱と保証書があれば、型番の写った面を撮っておいてください。電池が切れている場合は、その旨を書き添えると説明が一度で済みます。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。古い時計や懐中時計は、<a href="/guide/antique-watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">アンティーク時計・懐中時計の買取ガイド</a>に、動かない品の扱いをまとめています。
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
          同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/omega/" className="btn-line">オメガの実売相場データ</a>
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
          <a href="/souba/citizen/" className="btn-line">シチズンの実売相場データ</a>
          <a href="/souba/hamilton/" className="btn-line">ハミルトンの実売相場データ</a>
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
