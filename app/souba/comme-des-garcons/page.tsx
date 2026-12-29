import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "コムデギャルソンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "コムデギャルソンのオム プリュス・ジュンヤ ワタナベのジャケット・ジャケット・プレイ・財布について、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する3社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/comme-des-garcons/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "コムデギャルソン", item: `${SITE_URL}/souba/comme-des-garcons/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221c.json・build_kwexp_1221c.py
const rows = [
  {
    "category": "オム プリュス",
    "count": "300件（直近90日）",
    "avg": "25,788円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b3a5e0a5c7a5aea5e3a5eba5bda5f320a5aaa5e0a5d7a5eaa5e5a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B3%E3%83%A0%E3%83%87%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%20%E3%82%AA%E3%83%A0%E3%83%97%E3%83%AA%E3%83%A5%E3%82%B9/0/",
    "max": "653,000円",
    "maxNote": "1994-95年秋冬 ウール縮絨ブルゾン サイズM（中古・単品出品）。落札日2026年10月25日"
  },
  {
    "category": "ジュンヤ ワタナベのジャケット",
    "count": "27件（直近30日）",
    "avg": "32,025円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b8a5e5a5f3a5e4a5efa5bfa5caa5d920a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B8%E3%83%A5%E3%83%B3%E3%83%A4%E3%83%AF%E3%82%BF%E3%83%8A%E3%83%99%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "308,000円",
    "maxNote": "ジュンヤ ワタナベ マン×ステューシー プリントレザージャケット サイズS（新品・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年9月13日"
  },
  {
    "category": "ジャケット",
    "count": "283件（直近30日）",
    "avg": "26,887円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b3a5e0a5c7a5aea5e3a5eba5bda5f320a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B3%E3%83%A0%E3%83%87%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "375,100円",
    "maxNote": "ルイスレザーとのコラボ ライダースジャケット AD2020（中古・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年7月25日"
  },
  {
    "category": "プレイ",
    "count": "222件（直近90日）",
    "avg": "6,324円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b3a5e0a5c7a5aea5e3a5eba5bda5f320504c4159/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B3%E3%83%A0%E3%83%87%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%20PLAY/0/",
    "max": "58,000円",
    "maxNote": "プレイ 2026年秋冬 キルティングジャケット サイズL（新品・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月2日"
  },
  {
    "category": "財布",
    "count": "26件（直近30日）",
    "avg": "5,678円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b3a5e0a5c7a5aea5e3a5eba5bda5f320bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B3%E3%83%A0%E3%83%87%E3%82%AE%E3%83%A3%E3%83%AB%E3%82%BD%E3%83%B3%20%E8%B2%A1%E5%B8%83/0/",
    "max": "62,800円",
    "maxNote": "コムデギャルソン・シャツ×シュプリーム ウォレット（新品・単品出品）。落札日2026年9月12日"
  }
];

export default function CommeDesGarconsSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "コムデギャルソン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — COMME des GARÇONS</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            コムデギャルソンの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。コムデギャルソンは、ジュンヤ ワタナベのジャケットの平均が最も高く、プレイと財布の平均は6,000円前後でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">コムデギャルソンの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">コムデギャルソンの買取を公式に案内している3社を見る</a></p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">ライン・品目別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いライン・品目により直近30日または90日です。取得日はいずれも2026年12月21日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>ライン・品目</th>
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
              <span className="font-bold text-ink">ラインや品目によって、平均が5倍以上違います。</span>
              平均落札価格は、ジュンヤ ワタナベのジャケット32,025円（直近30日27件）、ジャケット26,887円（同283件）、オム プリュス25,788円（直近90日300件）、プレイ6,324円（同222件）、財布5,678円（直近30日26件）でした。オム プリュスとプレイは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">最高値は、年代の古い品とコラボ品です。</span>
              オム プリュスの653,000円は1994-95年秋冬の品、ジャケットの375,100円はルイスレザーとのコラボ品でした。通常の品は平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">ワンピースは掲載していません。</span>
              ワンピースも調べましたが、1件で100万円を超える落札がある一方、直近90日143件の平均は19,629円で、価格の幅が大きすぎるため掲載を見送りました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              ジャケットの行には、オム プリュスやジュンヤ ワタナベの品も含まれています。プレイの行には、別のラインの品が混ざっていました。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="comme-des-garcons" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ライン名（オム プリュス・ジュンヤ ワタナベ・プレイなど）・AD表記（AD2020 のような年）・シーズン・品番・サイズ・素材が書かれています。服の内側のタグでライン名とAD表記を確かめておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/margiela/" className="btn-line">メゾンマルジェラの実売相場データ</a>
          <a href="/souba/vivienne-westwood/" className="btn-line">ヴィヴィアンウエストウッドの実売相場データ</a>
          <a href="/souba/supreme/" className="btn-line">シュプリームの実売相場データ</a>
          <a href="/souba/ralph-lauren/" className="btn-line">ラルフローレンの実売相場データ</a>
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
