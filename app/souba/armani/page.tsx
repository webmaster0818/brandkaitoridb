import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アルマーニの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アルマーニのスーツ・ジャケット・腕時計・バッグについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/armani/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アルマーニ", item: `${SITE_URL}/souba/armani/` },
  ],
};

// 実売データ（取得日2026年12月6日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1206c.json・build_kwexp_1206c.py
const rows = [
  {
    "category": "スーツ",
    "count": "165件（直近30日）",
    "avg": "21,271円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5eba5dea1bca5cb20a5b9a1bca5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%BC%E3%83%8B%20%E3%82%B9%E3%83%BC%E3%83%84/0/",
    "max": "165,000円",
    "maxNote": "ジョルジオ アルマーニ 3ピーススーツ（美品・単品出品）。これを上回る出品は複数点のまとめ売りのため除外。落札日2026年8月15日"
  },
  {
    "category": "ジャケット",
    "count": "794件（直近30日）",
    "avg": "12,566円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5eba5dea1bca5cb20a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%BC%E3%83%8B%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "259,900円",
    "maxNote": "ジョルジオ アルマーニ シアリング ムートンジャケット（中古・単品出品）。落札日2026年7月3日"
  },
  {
    "category": "腕時計",
    "count": "334件（直近30日）",
    "avg": "3,617円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a8a5f3a5dda5eaa5aaa5a2a5eba5dea1bca5cb20cfd3bbfeb7d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A8%E3%83%B3%E3%83%9D%E3%83%AA%E3%82%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%BC%E3%83%8B%20%E8%85%95%E6%99%82%E8%A8%88/0/",
    "max": "—",
    "maxNote": "落札価格の上位20件がいずれも複数点のまとめ売りかフリマ出品で、単品出品を確認できなかったため掲載していません"
  },
  {
    "category": "バッグ",
    "count": "141件（直近30日）",
    "avg": "6,138円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5eba5dea1bca5cb20a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%BC%E3%83%8B%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "157,769円",
    "maxNote": "ジョルジオ アルマーニ クロコダイル セカンドバッグ（未使用・単品出品）。落札日2026年9月21日"
  }
];

export default function ArmaniSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アルマーニ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ARMANI</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アルマーニの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アルマーニは、スーツの平均が最も高く、落札件数が最も多いのはジャケットでした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月6日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月6日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均が最も高いのはスーツ、件数が最も多いのはジャケットです。</span>
              直近30日の平均落札価格は、スーツ21,271円（165件）、ジャケット12,566円（794件）、バッグ6,138円（141件）、腕時計3,617円（334件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計には、アルマーニの複数のラインが含まれます。</span>
              スーツ・ジャケット・バッグは出品名に「アルマーニ」を含む落札、腕時計は「エンポリオアルマーニ 腕時計」を含む落札の集計です。ジョルジオ アルマーニとエンポリオ アルマーニなど、ラインの違う品が同じ集計に含まれています。単品の最高値は、スーツ・ジャケット・バッグともジョルジオ アルマーニの品でした。
            </p>
            <p>
              <span className="font-bold text-ink">腕時計は単品の最高値を掲載していません。</span>
              腕時計の落札価格の上位20件は、いずれも複数点のまとめ売りかフリマ出品でした。平均3,617円とあわせて見てください。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ライン名（ジョルジオ アルマーニ・エンポリオ アルマーニなど）・素材・サイズ（46・48・50など）・シーズンが書かれています。服の内側のタグに記載されたライン名・サイズ・素材を控えておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
          <a href="/souba/ferragamo/" className="btn-line">フェラガモの実売相場データ</a>
          <a href="/souba/berluti/" className="btn-line">ベルルッティの実売相場データ</a>
          <a href="/souba/valentino/" className="btn-line">ヴァレンティノの実売相場データ</a>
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
