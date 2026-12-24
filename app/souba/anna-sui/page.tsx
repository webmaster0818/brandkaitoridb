import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アナスイの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アナスイの財布・バッグ・ワンピースについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/anna-sui/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アナスイ", item: `${SITE_URL}/souba/anna-sui/` },
  ],
};

// 実売データ（取得日2026年12月25日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1225b.json・build_kwexp_1225b.py
const rows = [
  {
    "category": "財布",
    "count": "58件（直近30日）",
    "avg": "4,634円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5caa5b9a5a420bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8A%E3%82%B9%E3%82%A4%20%E8%B2%A1%E5%B8%83/0/",
    "max": "29,500円",
    "maxNote": "ムーンスター がま口の長財布（単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月9日"
  },
  {
    "category": "バッグ",
    "count": "55件（直近30日）",
    "avg": "3,998円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5caa5b9a5a420a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8A%E3%82%B9%E3%82%A4%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "24,800円",
    "maxNote": "フクロウのミニバッグ 牛革 パープル（出品名に新品未使用と表記・単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年8月12日"
  },
  {
    "category": "ワンピース",
    "count": "44件（直近90日）",
    "avg": "3,139円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5caa5b9a5a420a5efa5f3a5d4a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8A%E3%82%B9%E3%82%A4%20%E3%83%AF%E3%83%B3%E3%83%94%E3%83%BC%E3%82%B9/0/",
    "max": "13,000円",
    "maxNote": "アメリカ製 コットンシルクのノースリーブワンピース グリーン系 サイズ4（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年8月22日"
  }
];

export default function AnnaSuiSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アナスイ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ANNA SUI</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アナスイの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アナスイは、財布の平均が約4,600円、バッグが約4,000円、ワンピースが約3,100円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（3項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月25日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月25日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は3,100円〜4,600円ほどです。</span>
              平均落札価格は、財布4,634円（直近30日58件）、バッグ3,998円（直近30日55件）、ワンピース3,139円（直近90日44件）でした。ワンピースだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">財布の上位は、新品や未使用と書かれた品が中心です。</span>
              落札価格の上位20件のうち10件は、出品名に新品または未使用と書かれていました。使った財布の目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">ワンピースには、子供服のアナスイミニが多く含まれます。</span>
              上位20件のうち12件は、子供服ラインのアナスイミニの品でした。大人用のワンピースだけの平均ではないため、出典ページでサイズ表記を確かめてください。
            </p>
            <p>
              <span className="font-bold text-ink">バッグと財布の上位には、まとめ売りがあります。</span>
              上位20件のうち、バッグと財布はそれぞれ8件が、ほかのブランドを含むまとめ売りなどの出品でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">腕時計とニットは掲載していません。</span>
              腕時計は、上位20件のほとんどがほかのブランドとのまとめ売りでした。ニットは直近30日の落札が5件でした。いずれも目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「アナスイ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名（ムーンスター・ローズガーデン・ディディオンなど）・形（がま口・ラウンドファスナー）・素材・コラボ相手の名前が書かれています。財布は、内側の型押しやカード入れの汚れ、がま口の開閉を確かめておくと状態を説明しやすくなります。子供服は、洗濯表示のタグでサイズ（120〜160など）と記名の有無も見ておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。財布に特有の買取条件は<a href="/guide/wallet/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド財布の売り方ガイド</a>、バッグは<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>、アナスイミニなどの子供服は<a href="/guide/kids/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド子供服の買取ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/wallet/" className="btn-gold">ブランド財布の売り方ガイドを読む</a>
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
          <a href="/souba/vivienne-westwood/" className="btn-line">ヴィヴィアン・ウエストウッドの実売相場データ</a>
          <a href="/souba/kate-spade/" className="btn-line">ケイト・スペードの実売相場データ</a>
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
          <a href="/souba/tommy-hilfiger/" className="btn-line">トミーヒルフィガーの実売相場データ</a>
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
