import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "シュプリームの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "シュプリームのパーカー・Tシャツ・キャップについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/supreme/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "シュプリーム", item: `${SITE_URL}/souba/supreme/` },
  ],
};

// 実売データ（取得日2026年12月11日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1211.json・build_kwexp_1211.py
const rows = [
  {
    "category": "パーカー",
    "count": "155件（直近30日）",
    "avg": "23,679円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5e5a5d7a5eaa1bca5e020a5d1a1bca5aba1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%A5%E3%83%97%E3%83%AA%E3%83%BC%E3%83%A0%20%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/0/",
    "max": "329,670円",
    "maxNote": "ルイ・ヴィトンとのコラボ 17AW ボックスロゴ パーカー（単品出品）。通常のパーカーの目安にはなりません。落札日2026年9月5日"
  },
  {
    "category": "Tシャツ",
    "count": "135件（直近30日）",
    "avg": "6,642円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5e5a5d7a5eaa1bca5e02054a5b7a5e3a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%A5%E3%83%97%E3%83%AA%E3%83%BC%E3%83%A0%20T%E3%82%B7%E3%83%A3%E3%83%84/0/",
    "max": "179,876円",
    "maxNote": "ルイ・ヴィトンとのコラボ ボックスロゴ Tシャツ（新品・単品出品）。これを上回る出品は、シュプリームと関係のない別ブランドの品のため除外。落札日2026年8月30日"
  },
  {
    "category": "キャップ",
    "count": "167件（直近30日）",
    "avg": "10,384円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5e5a5d7a5eaa1bca5e020a5ada5e3a5c3a5d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%A5%E3%83%97%E3%83%AA%E3%83%BC%E3%83%A0%20%E3%82%AD%E3%83%A3%E3%83%83%E3%83%97/0/",
    "max": "148,000円",
    "maxNote": "ルイ・ヴィトンとのコラボ 17AW 5パネルキャップ（未使用・単品出品）。これを上回る出品は、車のホイールキャップ（帽子ではない品）のため除外。落札日2026年12月8日"
  }
];

export default function SupremeSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "シュプリーム" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — SUPREME</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            シュプリームの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。シュプリームは、パーカーの平均が最も高く、直近30日の落札件数が最も多いのはキャップでした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月11日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月11日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均が最も高いのはパーカーです。</span>
              直近30日の平均落札価格は、パーカー23,679円（155件）、キャップ10,384円（167件）、Tシャツ6,642円（135件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">単品の最高値は、ルイ・ヴィトンとのコラボ品です。</span>
              パーカー・Tシャツ・キャップの最高値は、いずれも2017年秋冬のルイ・ヴィトンとのコラボ品でした。パーカーの最高値329,670円は平均の約14倍で、通常の品の目安にはなりません。
            </p>
            <p>
              <span className="font-bold text-ink">バッグは掲載していません。</span>
              バッグの集計（直近30日77件・平均13,400円）には、グッチの「GGスプリーム」（キャンバスの名前）の品が含まれていました。シュプリームのバッグだけの平均として読めないため、掲載していません。キャップの集計にも、帽子ではない品（車のホイールキャップ）が含まれています。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シーズン（17AW・25SS など）・モデル名（ボックスロゴなど）・コラボ相手・サイズ・新品かどうかが書かれています。タグに記載されたサイズと、購入した店舗やシーズンが分かる記録を控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。衣類を取り扱う業者は<a href="/ranking/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">業者の一覧比較表</a>の取扱ジャンル欄で確認できます。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/ranking/" className="btn-gold">買取業者の一覧比較表を見る</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/the-north-face/" className="btn-line">ノースフェイスの実売相場データ</a>
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
          <a href="/souba/louis-vuitton/" className="btn-line">ルイ・ヴィトンの実売相場データ</a>
          <a href="/souba/vivienne-westwood/" className="btn-line">ヴィヴィアンウエストウッドの実売相場データ</a>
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
