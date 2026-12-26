import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "イルビゾンテの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "イルビゾンテの財布・トートバッグ・ショルダーバッグについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/il-bisonte/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "イルビゾンテ", item: `${SITE_URL}/souba/il-bisonte/` },
  ],
};

// 実売データ（取得日2026年12月22日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1222b.json・_1222c.json・build_kwexp_1222b.py
const rows = [
  {
    "category": "財布",
    "count": "86件（直近30日）",
    "avg": "5,684円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a4a5eba5d3a5bea5f3a5c620bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A4%E3%83%AB%E3%83%93%E3%82%BE%E3%83%B3%E3%83%86%20%E8%B2%A1%E5%B8%83/0/",
    "max": "40,000円",
    "maxNote": "長財布 ターコイズ クロコ型押し（新品・袋付き・単品出品）。これを上回る出品は、まとめ売りとフリマ出品のため除外。落札日2026年9月3日"
  },
  {
    "category": "トートバッグ",
    "count": "28件（直近30日）",
    "avg": "7,257円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a4a5eba5d3a5bea5f3a5c620a5c8a1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A4%E3%83%AB%E3%83%93%E3%82%BE%E3%83%B3%E3%83%86%20%E3%83%88%E3%83%BC%E3%83%88/0/",
    "max": "36,306円",
    "maxNote": "ロゴ型押し ヌバックレザー トートバッグ ブラック（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年9月15日"
  },
  {
    "category": "ショルダーバッグ",
    "count": "71件（直近30日）",
    "avg": "6,898円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a4a5eba5d3a5bea5f3a5c620a5b7a5e7a5eba5c0a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A4%E3%83%AB%E3%83%93%E3%82%BE%E3%83%B3%E3%83%86%20%E3%82%B7%E3%83%A7%E3%83%AB%E3%83%80%E3%83%BC/0/",
    "max": "32,989円",
    "maxNote": "キャンディリュック（L）3WAY ショルダーバッグ（出品名に未使用品と表記・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年10月12日"
  }
];

export default function IlBisonteSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "イルビゾンテ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — IL BISONTE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            イルビゾンテの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。イルビゾンテは、どの品目も平均は5,000〜7,000円台でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">イルビゾンテの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／{r.max === "—" ? "単品の最高は確認できず" : `単品の最高 ${r.max}`}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（3項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月22日です。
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
              <span className="font-bold text-ink">平均は5,000〜7,000円台です。</span>
              直近30日の平均落札価格は、トートバッグ7,257円（28件）、ショルダーバッグ6,898円（71件）、財布5,684円（86件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">財布の上位は、まとめ売りが中心です。</span>
              財布の落札価格の上位は、数十〜200点超のまとめ売りと、フリマ出品の新品でした。最高値の欄からはどちらも除いています。
            </p>
            <p>
              <span className="font-bold text-ink">キーケースとリュックは掲載していません。</span>
              キーケースは落札価格の上位がまとめ売りとセットの出品ばかりで、リュックは直近30日の落札が2件だったため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「イルビゾンテ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、品番（A2478・a2786 のような番号）・革の種類・色・保存袋の有無が書かれています。内側の刻印やタグで品番を確かめ、保存袋があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
          <a href="/souba/kate-spade/" className="btn-line">ケイト・スペードの実売相場データ</a>
          <a href="/souba/longchamp/" className="btn-line">ロンシャンの実売相場データ</a>
          <a href="/souba/diesel/" className="btn-line">ディーゼルの実売相場データ</a>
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
