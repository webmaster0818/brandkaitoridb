import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "リモワの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "リモワのトパーズ・エッセンシャル・クラシックフライト・サルサ・サルサエアーについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/rimowa/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "リモワ", item: `${SITE_URL}/souba/rimowa/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221.json・build_kwexp_1221.py
const rows = [
  {
    "category": "トパーズ",
    "count": "248件（直近90日）",
    "avg": "85,584円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5e2a5ef20a5c8a5d1a1bca5ba/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A2%E3%83%AF%20%E3%83%88%E3%83%91%E3%83%BC%E3%82%BA/0/",
    "max": "558,000円",
    "maxNote": "シュプリームとのコラボ トパーズ マルチウィール 45L（国内正規店のレシート付き・単品出品）。通常のトパーズの目安にはなりません。落札日2026年12月12日"
  },
  {
    "category": "エッセンシャル",
    "count": "19件（直近30日）",
    "avg": "104,644円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5e2a5ef20a5a8a5c3a5bba5f3a5b7a5e3a5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A2%E3%83%AF%20%E3%82%A8%E3%83%83%E3%82%BB%E3%83%B3%E3%82%B7%E3%83%A3%E3%83%AB/0/",
    "max": "185,000円",
    "maxNote": "エッセンシャル トランクプラス 101L（2024年製・中古・単品出品）。これを上回る出品はフリマ出品のため除外。落札日2026年12月4日"
  },
  {
    "category": "クラシックフライト",
    "count": "17件（直近30日）",
    "avg": "70,061円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5e2a5ef20a5afa5e9a5b7a5c3a5afa5d5a5e9a5a4a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A2%E3%83%AF%20%E3%82%AF%E3%83%A9%E3%82%B7%E3%83%83%E3%82%AF%E3%83%95%E3%83%A9%E3%82%A4%E3%83%88/0/",
    "max": "185,000円",
    "maxNote": "クラシックフライト 76L 香港限定（出品名に「Michael Wong」の表記・中古・単品出品）。これを上回る出品は、別モデルの品とフリマ出品のため除外。落札日2026年11月28日"
  },
  {
    "category": "サルサ",
    "count": "112件（直近30日）",
    "avg": "26,818円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5e2a5ef20a5b5a5eba5b5/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A2%E3%83%AF%20%E3%82%B5%E3%83%AB%E3%82%B5/0/",
    "max": "179,500円",
    "maxNote": "サルサデラックス 32L 限定色（中古・単品出品）。これを上回る出品は、フリマ出品と2点セットのため除外。落札日2026年12月14日"
  },
  {
    "category": "サルサエアー",
    "count": "10件（直近30日）",
    "avg": "27,251円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5e2a5ef20a5b5a5eba5b5a5a8a5a2a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%83%A2%E3%83%AF%20%E3%82%B5%E3%83%AB%E3%82%B5%E3%82%A8%E3%82%A2%E3%83%BC/0/",
    "max": "90,000円",
    "maxNote": "サルサエアー 22L インカゴールド（新品・単品出品）。これを上回る出品はフリマ出品のため除外。落札日2026年10月11日"
  }
];

export default function RimowaSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "リモワ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — RIMOWA</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            リモワの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。リモワは、平均が最も高いのはエッセンシャル、落札件数が最も多いのはトパーズ（直近90日）でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（5モデル）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いモデルにより直近30日または90日です。取得日はいずれも2026年12月21日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月21日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">同じリモワでも、シリーズで平均が約4倍違います。</span>
              平均落札価格は、エッセンシャル104,644円（直近30日19件）、トパーズ85,584円（直近90日248件）、クラシックフライト70,061円（直近30日17件）、サルサエアー27,251円（同10件）、サルサ26,818円（同112件）でした。トパーズだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">最高値はコラボ品や限定品です。</span>
              トパーズの最高値558,000円はシュプリームとのコラボ品で、平均の約6.5倍です。クラシックフライトの最高値185,000円も、香港限定の品でした。通常のモデルは平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">シリーズ名が分からないと比べられません。</span>
              見た目が似ていてもシリーズで価格が変わるため、先にシリーズ名と容量を確かめてください。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              1つの出品名に複数のシリーズ名が書かれていることがあり、別のシリーズの品が集計に混ざる場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・容量（L）・型番（「971.73」のような数字）・車輪の数・色・製造国・生涯保証の対象かどうかが書かれています。購入時の書類で型番とシリーズ名を確かめ、保証書・レシート・付属品を一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。傷・付属品の扱いや宅配で送れる大きさなど、業者ごとの条件は<a href="/guide/suitcase/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">スーツケースの売り方ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/suitcase/" className="btn-gold">スーツケースの売り方ガイドを読む</a>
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
          <a href="/souba/canada-goose/" className="btn-line">カナダグースの実売相場データ</a>
          <a href="/souba/louis-vuitton/" className="btn-line">ルイ・ヴィトンの実売相場データ</a>
          <a href="/souba/dior/" className="btn-line">ディオールの実売相場データ</a>
          <a href="/souba/supreme/" className="btn-line">シュプリームの実売相場データ</a>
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
