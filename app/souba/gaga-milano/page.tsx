import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ガガミラノの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ガガミラノのマヌアーレ48・マヌアーレ全体・マヌアーレ40について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/gaga-milano/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ガガミラノ", item: `${SITE_URL}/souba/gaga-milano/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226a〜d.json・build_kwexp_1226.py
const rows = [
  {
    "category": "マヌアーレ48",
    "count": "73件（直近30日）",
    "avg": "19,509円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aca5aca5dfa5e9a5ce20a5dea5cca5a2a1bca5ec3438/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AC%E3%82%AC%E3%83%9F%E3%83%A9%E3%83%8E%20%E3%83%9E%E3%83%8C%E3%82%A2%E3%83%BC%E3%83%AC48/0/",
    "max": "96,000円",
    "maxNote": "マヌアーレ 48mm 手巻き 出品名に純正ダイヤ・純正ベルトと表記（単品出品）。落札日2026年9月10日"
  },
  {
    "category": "マヌアーレ全体",
    "count": "187件（直近30日）",
    "avg": "14,994円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aca5aca5dfa5e9a5ce20a5dea5cca5a2a1bca5ec/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AC%E3%82%AC%E3%83%9F%E3%83%A9%E3%83%8E%20%E3%83%9E%E3%83%8C%E3%82%A2%E3%83%BC%E3%83%AC/0/",
    "max": "96,000円",
    "maxNote": "マヌアーレ 48mm 手巻き 出品名に純正ダイヤ・純正ベルトと表記（単品出品）。マヌアーレ48の行と同じ落札。落札日2026年9月10日"
  },
  {
    "category": "マヌアーレ40",
    "count": "45件（直近30日）",
    "avg": "9,461円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aca5aca5dfa5e9a5ce20a5dea5cca5a2a1bca5ec3430/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AC%E3%82%AC%E3%83%9F%E3%83%A9%E3%83%8E%20%E3%83%9E%E3%83%8C%E3%82%A2%E3%83%BC%E3%83%AC40/0/",
    "max": "21,800円",
    "maxNote": "マヌアーレ40 5021 ピンクゴールド ブルーシェル文字盤 クオーツ（出品名に美品と表記・単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年11月20日"
  }
];

export default function GagaMilanoSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ガガミラノ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — GaGa MILANO</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ガガミラノの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ガガミラノは、マヌアーレ48の平均が約2万円、マヌアーレ全体が約1万5,000円、マヌアーレ40が約9,500円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（3項目）</h2>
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
              <span className="font-bold text-ink">ケースの大きさで、平均が2倍ほど違います。</span>
              直近30日の平均落札価格は、マヌアーレ48が19,509円（73件）、マヌアーレ全体が14,994円（187件）、マヌアーレ40が9,461円（45件）でした。マヌアーレ全体には、48や40の品も含まれます。
            </p>
            <p>
              <span className="font-bold text-ink">マヌアーレの上位は、48mmの品がほとんどです。</span>
              マヌアーレ全体の落札価格の上位20件のうち18件は、出品名に48と書かれた品でした。40mmなど小さいケースの品は、マヌアーレ40の行と見比べてください。
            </p>
            <p>
              <span className="font-bold text-ink">スケルトンや限定モデルが、上位に入っています。</span>
              マヌアーレ48の上位20件のうち7件は、出品名にスケルトン、6件は限定と書かれていました。
            </p>
            <p>
              <span className="font-bold text-ink">クロノやナポレオーネは、件数が少ないため掲載していません。</span>
              直近30日の落札は、クロノが11件、ナポレオーネが13件、マヌアーレ46が13件でした。数件の落札で平均が大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ガガミラノ」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「マニュアーレ」と書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ケースの大きさ（48mm・40mm）・型番（5310・5021 のような番号）・手巻きかクオーツか・動くかどうかが書かれています。型番は裏蓋や保証書で確かめておくと、実売データとの照合がしやすくなります。限定モデルは、限定番号の写真も撮っておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
          <a href="/souba/hamilton/" className="btn-line">ハミルトンの実売相場データ</a>
          <a href="/souba/franck-muller/" className="btn-line">フランクミュラーの実売相場データ</a>
          <a href="/souba/longines/" className="btn-line">ロンジンの実売相場データ</a>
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
