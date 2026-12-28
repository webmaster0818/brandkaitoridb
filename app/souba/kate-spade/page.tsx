import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ケイトスペードの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ケイトスペードのバッグ・財布・ショルダーバッグ・トートバッグについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、ケイト・スペードの買取を公式に案内する5社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/kate-spade/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ケイトスペード", item: `${SITE_URL}/souba/kate-spade/` },
  ],
};

// 実売データ（取得日2026年12月6日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1206.json・collect_kwexp_1206b.json・build_kwexp_1206.py
const rows = [
  {
    "category": "バッグ",
    "count": "464件（直近30日）",
    "avg": "4,453円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b1a5a4a5c8a5b9a5daa1bca5c920a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B1%E3%82%A4%E3%83%88%E3%82%B9%E3%83%9A%E3%83%BC%E3%83%89%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "—",
    "maxNote": "落札価格の上位20件がいずれも複数点のまとめ売りかフリマ出品で、単品出品を確認できなかったため掲載していません"
  },
  {
    "category": "財布",
    "count": "114件（直近30日）",
    "avg": "4,207円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b1a5a4a5c8a5b9a5daa1bca5c920bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B1%E3%82%A4%E3%83%88%E3%82%B9%E3%83%9A%E3%83%BC%E3%83%89%20%E8%B2%A1%E5%B8%83/0/",
    "max": "—",
    "maxNote": "落札価格の上位20件がいずれも複数点のまとめ売りで、単品出品を確認できなかったため掲載していません"
  },
  {
    "category": "ショルダーバッグ",
    "count": "169件（直近30日）",
    "avg": "3,185円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b1a5a4a5c8a5b9a5daa1bca5c920a5b7a5e7a5eba5c0a1bca5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B1%E3%82%A4%E3%83%88%E3%82%B9%E3%83%9A%E3%83%BC%E3%83%89%20%E3%82%B7%E3%83%A7%E3%83%AB%E3%83%80%E3%83%BC%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "33,660円",
    "maxNote": "エンベリッシュ 3Dブーケ トップハンドルバッグ（中古・単品出品）。これを上回る出品は、まとめ売りとフリマ出品のため除外。落札日2026年7月24日"
  },
  {
    "category": "トートバッグ",
    "count": "110件（直近30日）",
    "avg": "3,148円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b1a5a4a5c8a5b9a5daa1bca5c920a5c8a1bca5c8a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B1%E3%82%A4%E3%83%88%E3%82%B9%E3%83%9A%E3%83%BC%E3%83%89%20%E3%83%88%E3%83%BC%E3%83%88%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "25,600円",
    "maxNote": "ドゥー イット オール スペード フラワー ラージ トート（中古・単品出品）。これを上回る出品は、まとめ売りとフリマ出品のため除外。落札日2026年9月4日"
  }
];

export default function KateSpadeSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ケイトスペード" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — KATE SPADE NEW YORK</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ケイトスペードの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ケイトスペードは、どの品目も平均落札価格が5,000円を下回り、落札価格の上位は複数点のまとめ売りが多くを占めていました。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ケイトスペードの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：平均落札価格 {r.avg}／{r.max === "—" ? "単品の最高は確認できず" : `単品の最高 ${r.max}`}・{r.count}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。4つの行は集計が重なる出品を含みます。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ケイト・スペードの買取を公式に案内している5社を見る</a></p>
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
              <span className="font-bold text-ink">平均落札価格は、どの品目も3,000円台から4,000円台です。</span>
              直近30日の平均落札価格は、バッグ4,453円（464件）、財布4,207円（114件）、ショルダーバッグ3,185円（169件）、トートバッグ3,148円（110件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">落札価格の上位は、まとめ売りが多くを占めています。</span>
              バッグと財布は、落札価格の上位20件がいずれも複数点のまとめ売りかフリマ出品で、単品の最高値は掲載していません。ショルダーバッグとトートバッグの単品の最高値は、それぞれ33,660円・25,600円でした。
            </p>
            <p>
              <span className="font-bold text-ink">ショルダーバッグとトートバッグの集計は、バッグの集計と重なります。</span>
              オークファンの集計は出品名に含まれる語で分けているため、同じ出品が複数の品目に数えられている場合があります。品目の合計件数は、実際の出品数とは一致しません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="kate-spade" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・型番（PXRUなどで始まる番号）・色・素材が書かれています。内側のタグに記載された型番と、保存袋の有無を確認しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。バッグを取り扱う業者は<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>でまとめています。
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
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/chloe/" className="btn-line">クロエの実売相場データ</a>
          <a href="/souba/givenchy/" className="btn-line">ジバンシィの実売相場データ</a>
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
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
