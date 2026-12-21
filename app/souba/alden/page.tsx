import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "オールデンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "オールデンのコードバン・ローファー・Vチップ・チャッカブーツについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/alden/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "オールデン", item: `${SITE_URL}/souba/alden/` },
  ],
};

// 実売データ（取得日2026年12月22日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1222.json・build_kwexp_1222.py
const rows = [
  {
    "category": "コードバン",
    "count": "110件（直近30日）",
    "avg": "75,779円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa1bca5eba5c7a5f320a5b3a1bca5c9a5d0a5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%87%E3%83%B3%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%90%E3%83%B3/0/",
    "max": "287,990円",
    "maxNote": "13750C ラベロコードバン チャッカブーツ 8D（新品・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年12月14日"
  },
  {
    "category": "ローファー",
    "count": "38件（直近30日）",
    "avg": "48,939円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa1bca5eba5c7a5f320a5eda1bca5d5a5a1a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%87%E3%83%B3%20%E3%83%AD%E3%83%BC%E3%83%95%E3%82%A1%E3%83%BC/0/",
    "max": "220,000円",
    "maxNote": "99162 コードバン コインローファー 8.5D（未使用・単品出品）。落札日2026年8月16日"
  },
  {
    "category": "Vチップ",
    "count": "16件（直近30日）",
    "avg": "63,647円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa1bca5eba5c7a5f32056a5c1a5c3a5d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%87%E3%83%B3%20V%E3%83%81%E3%83%83%E3%83%97/0/",
    "max": "198,000円",
    "maxNote": "54321 コードバン Vチップ 7D（新品・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年8月22日"
  },
  {
    "category": "チャッカブーツ",
    "count": "30件（直近30日）",
    "avg": "68,798円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa1bca5eba5c7a5f320a5c1a5e3a5c3a5ab/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%87%E3%83%B3%20%E3%83%81%E3%83%A3%E3%83%83%E3%82%AB/0/",
    "max": "287,990円",
    "maxNote": "コードバンの行と同じ出品です（13750C ラベロコードバン 8D・新品・単品出品）。落札日2026年12月14日"
  }
];

export default function AldenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "オールデン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ALDEN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            オールデンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。オールデンは、コードバンの平均が最も高く、どのモデルも平均は5万円を超えていました。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">素材・モデル別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月22日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>素材・モデル</th>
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月22日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">どのモデルも平均は5万〜7万円台です。</span>
              直近30日の平均落札価格は、コードバン75,779円（110件）、チャッカブーツ68,798円（30件）、Vチップ63,647円（16件）、ローファー48,939円（38件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">Vチップとローファーは落札件数が少なめです。</span>
              Vチップは16件、ローファーは38件で、1件の高値や安値で平均が動きやすい点に注意してください。
            </p>
            <p>
              <span className="font-bold text-ink">最高値は、新品・未使用の品です。</span>
              4つの行の最高値は、いずれも出品名に新品・未使用と書かれた品でした。履いた品は平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              コードバンの行には、チャッカブーツ・ローファー・Vチップの品も含まれており、1つの出品が複数の行に数えられています。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、品番（99162・54321 のような番号）・ラスト（バリー・VAN・モディファイドなど）・サイズ（8.5D のような表記）・色・別注の有無・箱やシューツリーの有無が書かれています。靴の内側の表記で品番とサイズを確かめ、箱・シューツリー・保存袋を一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。靴に特有の買取条件と、靴を取り扱う業者は<a href="/guide/shoes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド靴の売り方ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/shoes/" className="btn-gold">ブランド靴の売り方ガイドを読む</a>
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
          <a href="/souba/berluti/" className="btn-line">ベルルッティの実売相場データ</a>
          <a href="/souba/ferragamo/" className="btn-line">フェラガモの実売相場データ</a>
          <a href="/souba/ralph-lauren/" className="btn-line">ラルフローレンの実売相場データ</a>
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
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
