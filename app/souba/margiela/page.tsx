import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "メゾンマルジェラの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "メゾンマルジェラの5AC（バッグ）・ジャケット・ニット・財布について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/margiela/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "メゾンマルジェラ", item: `${SITE_URL}/souba/margiela/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221c.json・build_kwexp_1221c.py
const rows = [
  {
    "category": "5AC（バッグ）",
    "count": "18件（直近30日）",
    "avg": "55,815円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5b8a5a7a5e920354143/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%82%B8%E3%82%A7%E3%83%A9%205AC/0/",
    "max": "395,100円",
    "maxNote": "5AC ソフト XL レザーバッグ（中古・単品出品）。落札日2026年7月4日"
  },
  {
    "category": "ジャケット",
    "count": "44件（直近30日）",
    "avg": "54,780円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5b8a5a7a5e920a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%82%B8%E3%82%A7%E3%83%A9%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "551,364円",
    "maxNote": "マルタン マルジェラ 1997年春夏 ダブルブレストジャケット（中古・単品出品）。落札日2026年9月21日"
  },
  {
    "category": "ニット",
    "count": "71件（直近30日）",
    "avg": "36,048円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5b8a5a7a5e920a5cba5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%82%B8%E3%82%A7%E3%83%A9%20%E3%83%8B%E3%83%83%E3%83%88/0/",
    "max": "330,000円",
    "maxNote": "マルタン マルジェラ アーティザナル 再構築ニット（1990年代と表記・中古・単品出品）。これを上回る出品は、エルメスの品のため除外。落札日2026年6月27日"
  },
  {
    "category": "財布",
    "count": "71件（直近30日）",
    "avg": "18,829円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5b8a5a7a5e920bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%82%B8%E3%82%A7%E3%83%A9%20%E8%B2%A1%E5%B8%83/0/",
    "max": "89,650円",
    "maxNote": "ジップアラウンド長財布 SA1UI0030（新品・単品出品）。これを上回る出品は、まとめ売りとフリマ出品のため除外。落札日2026年10月26日"
  }
];

export default function MargielaSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "メゾンマルジェラ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MAISON MARGIELA</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            メゾンマルジェラの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。マルジェラは、平均が最も高いのはバッグの5AC、次いでジャケットでした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月21日です。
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
              <span className="font-bold text-ink">5ACとジャケットの平均は5万円台です。</span>
              直近30日の平均落札価格は、5AC 55,815円（18件）、ジャケット54,780円（44件）、ニット36,048円（71件）、財布18,829円（71件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">ニットとジャケットには、エルメスの品が混ざっています。</span>
              デザイナーのマルタン・マルジェラがエルメスを手がけた時期の品が「マルジェラ期」と書かれて出品されており、落札価格の上位に複数ありました。平均はその分高く出ている可能性があります。最高値の欄からは、エルメスの品を除いています。
            </p>
            <p>
              <span className="font-bold text-ink">最高値は、初期の品と限られた品です。</span>
              ジャケットの551,364円は1997年春夏の品、ニットの330,000円は1990年代と書かれたアーティザナルの品でした。現行品は平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">足袋ブーツとジャーマントレーナーは掲載していません。</span>
              どちらも調べましたが、直近30日の落札がそれぞれ4件と3件しかなく、相場の目安にならないため掲載を見送りました。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、商品名・品番（S56WG0082・SA1UI0030 のような番号）・シーズン・サイズ・色が書かれています。出品名には「11」「14」「22」のような番号が添えられていることもあります。内側のタグの番号と品番を確かめておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。服に特有の買取条件と、服を取り扱う業者は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服・古着の買取ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/clothes/" className="btn-gold">ブランド服の売り方ガイドを読む</a>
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
          <a href="/souba/comme-des-garcons/" className="btn-line">コムデギャルソンの実売相場データ</a>
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
          <a href="/souba/balenciaga/" className="btn-line">バレンシアガの実売相場データ</a>
          <a href="/souba/ray-ban/" className="btn-line">レイバンの実売相場データ</a>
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
