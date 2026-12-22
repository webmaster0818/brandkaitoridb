import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ミュウミュウの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ミュウミュウのバッグ全体・マテラッセ・サングラス・パンプスについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/miu-miu/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ミュウミュウ", item: `${SITE_URL}/souba/miu-miu/` },
  ],
};

// 実売データ（取得日2026年12月23日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1223b・d・e.json・build_kwexp_1223b.py
const rows = [
  {
    "category": "バッグ全体",
    "count": "146件（直近30日）",
    "avg": "35,951円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5e5a5a6a5dfa5e5a5a620a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%A5%E3%82%A6%E3%83%9F%E3%83%A5%E3%82%A6%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "290,000円",
    "maxNote": "レザー ハンドバッグ ブラウン パドロック付き（単品出品）。落札日2026年12月8日"
  },
  {
    "category": "マテラッセ",
    "count": "65件（直近30日）",
    "avg": "25,957円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5e5a5a6a5dfa5e5a5a620a5dea5c6a5e9a5c3a5bb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%A5%E3%82%A6%E3%83%9F%E3%83%A5%E3%82%A6%20%E3%83%9E%E3%83%86%E3%83%A9%E3%83%83%E3%82%BB/0/",
    "max": "205,700円",
    "maxNote": "アルカディ マテラッセ ハンドバッグ ブラック（中古・単品出品）。落札日2026年10月22日"
  },
  {
    "category": "サングラス",
    "count": "54件（直近90日）",
    "avg": "12,355円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5e5a5a6a5dfa5e5a5a620a5b5a5f3a5b0a5e9a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%A5%E3%82%A6%E3%83%9F%E3%83%A5%E3%82%A6%20%E3%82%B5%E3%83%B3%E3%82%B0%E3%83%A9%E3%82%B9/0/",
    "max": "55,660円",
    "maxNote": "ハーフリムのサングラス 2024年秋冬（出品名にレンズ小傷と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年8月17日"
  },
  {
    "category": "パンプス",
    "count": "73件（直近90日）",
    "avg": "8,520円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5e5a5a6a5dfa5e5a5a620a5d1a5f3a5d7a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%A5%E3%82%A6%E3%83%9F%E3%83%A5%E3%82%A6%20%E3%83%91%E3%83%B3%E3%83%97%E3%82%B9/0/",
    "max": "68,910円",
    "maxNote": "メリージェーン フラットパンプス チェーンストラップ サイズ38（単品出品）。落札日2026年6月27日"
  }
];

export default function MiuMiuSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ミュウミュウ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MIU MIU</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ミュウミュウの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ミュウミュウは、バッグ全体の平均が約3万6,000円、マテラッセが約2万6,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">ライン・品目別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いライン・品目により直近30日または90日です。取得日はいずれも2026年12月23日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月23日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は8,500円〜3万6,000円ほどです。</span>
              平均落札価格は、バッグ全体35,951円（直近30日146件）、マテラッセ25,957円（直近30日65件）、サングラス12,355円（直近90日54件）、パンプス8,520円（直近90日73件）でした。サングラスとパンプスは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">バッグの上位は、20万円台が並びます。</span>
              バッグ全体の落札価格の上位9件は、いずれも20万円以上でした。出品名には、ボー・アルカディ・アイビー・ヴィヴァンなどのモデル名が書かれています。マテラッセのバッグは「バッグ全体」にも含まれています。
            </p>
            <p>
              <span className="font-bold text-ink">財布は掲載していません。</span>
              落札価格の上位20件のうち14件がまとめ売りだったため、1点の目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">サングラスとパンプスの上位にも、まとめ売りがあります。</span>
              最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ミュウミュウ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（アルカディ・ボーなど）・品番（5BB173 のような番号）・素材・色・状態が書かれています。バッグの内側やギャランティカードで品番を確かめ、ストラップや保存袋があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。バッグに特有の買取条件と、バッグを取り扱う業者は<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/bag/" className="btn-gold">バッグの売り方ガイドを読む</a>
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
          <a href="/souba/jimmy-choo/" className="btn-line">ジミーチュウの実売相場データ</a>
          <a href="/souba/mina-perhonen/" className="btn-line">ミナペルホネンの実売相場データ</a>
          <a href="/souba/valextra/" className="btn-line">ヴァレクストラの実売相場データ</a>
          <a href="/souba/prada/" className="btn-line">プラダの実売相場データ</a>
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
