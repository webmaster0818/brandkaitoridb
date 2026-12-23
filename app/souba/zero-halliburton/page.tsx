import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ゼロハリバートンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ゼロハリバートンのスーツケース・キャリーケース・アタッシュケース・ビジネスバッグについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/zero-halliburton/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ゼロハリバートン", item: `${SITE_URL}/souba/zero-halliburton/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224a〜d.json・build_kwexp_1224.py
const rows = [
  {
    "category": "スーツケース",
    "count": "62件（直近90日）",
    "avg": "19,366円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5eda5cfa5eaa5d0a1bca5c8a5f320a5b9a1bca5c4a5b1a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%AD%E3%83%8F%E3%83%AA%E3%83%90%E3%83%BC%E3%83%88%E3%83%B3%20%E3%82%B9%E3%83%BC%E3%83%84%E3%82%B1%E3%83%BC%E3%82%B9/0/",
    "max": "122,000円",
    "maxNote": "アルミ製スーツケース シルバー（出品名に新品・未使用と表記・単品出品）。これを上回る出品は、別ブランドの品のため除外。落札日2026年10月18日"
  },
  {
    "category": "キャリーケース",
    "count": "48件（直近90日）",
    "avg": "10,265円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5eda5cfa5eaa5d0a1bca5c8a5f320a5ada5e3a5eaa1bca5b1a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%AD%E3%83%8F%E3%83%AA%E3%83%90%E3%83%BC%E3%83%88%E3%83%B3%20%E3%82%AD%E3%83%A3%E3%83%AA%E3%83%BC%E3%82%B1%E3%83%BC%E3%82%B9/0/",
    "max": "85,980円",
    "maxNote": "ジオ（ZR-Geo）トロリー 19インチ 31L ブラック（出品名に美品と表記・単品出品）。これを上回る出品は、別ブランドの品・フリマ出品のため除外。落札日2026年11月28日"
  },
  {
    "category": "アタッシュケース",
    "count": "173件（直近90日）",
    "avg": "7,559円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5eda5cfa5eaa5d0a1bca5c8a5f320a5a2a5bfa5c3a5b7a5e5a5b1a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%AD%E3%83%8F%E3%83%AA%E3%83%90%E3%83%BC%E3%83%88%E3%83%B3%20%E3%82%A2%E3%82%BF%E3%83%83%E3%82%B7%E3%83%A5%E3%82%B1%E3%83%BC%E3%82%B9/0/",
    "max": "71,245円",
    "maxNote": "カーボンのアタッシュケース ステルス（単品出品）。これを上回る出品は、キャリーケース・フリマ出品のため除外。落札日2026年10月16日"
  },
  {
    "category": "ビジネスバッグ",
    "count": "17件（直近30日）",
    "avg": "6,459円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bca5eda5cfa5eaa5d0a1bca5c8a5f320a5d3a5b8a5cda5b9a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%83%AD%E3%83%8F%E3%83%AA%E3%83%90%E3%83%BC%E3%83%88%E3%83%B3%20%E3%83%93%E3%82%B8%E3%83%8D%E3%82%B9%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "50,000円",
    "maxNote": "P3-SI プレミアム アタッシュケース シルバー（出品名に未使用と表記・単品出品）。落札日2026年11月19日"
  }
];

export default function ZeroHalliburtonSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ゼロハリバートン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ZERO HALLIBURTON</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ゼロハリバートンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ゼロハリバートンは、スーツケースの平均が約1万9,000円、アタッシュケースは約7,600円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月24日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月24日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は6,500円〜1万9,000円ほどです。</span>
              平均落札価格は、スーツケース19,366円（直近90日62件）、キャリーケース10,265円（直近90日48件）、アタッシュケース7,559円（直近90日173件）、ビジネスバッグ6,459円（直近30日17件）でした。ビジネスバッグだけ集計期間が30日です。
            </p>
            <p>
              <span className="font-bold text-ink">スーツケースとキャリーケースは、呼び方の違いです。</span>
              1つの出品名に両方の語が入っていることが多く、同じ品が2つの行に数えられています。平均の差は、品物の種類の差とは限りません。
            </p>
            <p>
              <span className="font-bold text-ink">上位は、アルミ製で未使用の品が目立ちます。</span>
              スーツケースの落札価格の上位には、出品名に新品や未使用と書かれたアルミ製の品が並んでいました。使用した品の目安は、平均のほうが近くなります。
            </p>
            <p>
              <span className="font-bold text-ink">アタッシュケースには、ノベルティや小型の品も含まれます。</span>
              出品名に懸賞品やミニと書かれた品が上位にありました。大きさと入手の経緯を確かめて照合してください。
            </p>
            <p>
              <span className="font-bold text-ink">ビジネスバッグは、参考程度に見てください。</span>
              直近30日の落札が17件と少なめです。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ゼロハリバートン」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名（ジオ アルミニウム・クラシック アルミニウムなど）・容量（31L など）・車輪の数・色・鍵の種類が書かれています。容量と車輪の数を確かめ、鍵の開け閉めができるかも見ておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。スーツケースに特有の買取条件と、スーツケースを取り扱う業者は<a href="/guide/suitcase/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランドスーツケースの売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/rimowa/" className="btn-line">リモワの実売相場データ</a>
          <a href="/souba/anteprima/" className="btn-line">アンテプリマの実売相場データ</a>
          <a href="/souba/mackintosh/" className="btn-line">マッキントッシュの実売相場データ</a>
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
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
