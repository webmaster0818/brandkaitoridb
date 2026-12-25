import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "スタージュエリーの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "スタージュエリーのダイヤ入りの品全体・リング・ピアス・ネックレスについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/star-jewelry/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "スタージュエリー", item: `${SITE_URL}/souba/star-jewelry/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226c・e・g〜i.json・build_kwexp_1226b.py
const rows = [
  {
    "category": "ダイヤ入りの品全体",
    "count": "35件（直近30日）",
    "avg": "49,138円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5bfa1bca5b8a5e5a5a8a5eaa1bc20a5c0a5a4a5e4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%B8%E3%83%A5%E3%82%A8%E3%83%AA%E3%83%BC%20%E3%83%80%E3%82%A4%E3%83%A4/0/",
    "max": "137,200円",
    "maxNote": "ネックレスの行と同じ品（K18イエローゴールド 4スター ダイヤ0.04ct・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年10月31日"
  },
  {
    "category": "リング",
    "count": "37件（直近30日）",
    "avg": "41,503円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5bfa1bca5b8a5e5a5a8a5eaa1bc20a5eaa5f3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%B8%E3%83%A5%E3%82%A8%E3%83%AA%E3%83%BC%20%E3%83%AA%E3%83%B3%E3%82%B0/0/",
    "max": "153,600円",
    "maxNote": "ダイヤモンドリング 0.60ct（単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月25日"
  },
  {
    "category": "ピアス",
    "count": "32件（直近90日）",
    "avg": "35,515円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5bfa1bca5b8a5e5a5a8a5eaa1bc20a5d4a5a2a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%B8%E3%83%A5%E3%82%A8%E3%83%AA%E3%83%BC%20%E3%83%94%E3%82%A2%E3%82%B9/0/",
    "max": "165,840円",
    "maxNote": "ダイヤモンドピアス（単品出品）。落札日2026年11月26日"
  },
  {
    "category": "ネックレス",
    "count": "72件（直近90日）",
    "avg": "23,911円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5bfa1bca5b8a5e5a5a8a5eaa1bc20a5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%B8%E3%83%A5%E3%82%A8%E3%83%AA%E3%83%BC%20%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "137,200円",
    "maxNote": "K18イエローゴールド 4スターのネックレス ダイヤ0.04ct 36cm（単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年10月31日"
  }
];

export default function StarJewelrySoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "スタージュエリー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — STAR JEWELRY</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            スタージュエリーの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。スタージュエリーは、リングの平均が約4万2,000円、ピアスが約3万6,000円、ネックレスが約2万4,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月26日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月26日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は2万4,000円〜4万9,000円ほどです。</span>
              平均落札価格は、ダイヤ入りの品全体49,138円（直近30日35件）、リング41,503円（直近30日37件）、ピアス35,515円（直近90日32件）、ネックレス23,911円（直近90日72件）でした。件数が多くないため、数件の高額落札で平均が動きやすい点に注意してください。
            </p>
            <p>
              <span className="font-bold text-ink">ネックレスは、18金の品が上位の中心です。</span>
              落札価格の上位20件のうち14件は、出品名にK18などの18金の表記がありました。シルバーの品は、平均より低くなることがあります。
            </p>
            <p>
              <span className="font-bold text-ink">ダイヤ入りの行には、ほかの行の品も含まれます。</span>
              出品名に「ダイヤ」と書かれた品をまとめているため、ネックレスやリングの行と同じ落札が入っています。
            </p>
            <p>
              <span className="font-bold text-ink">リングとネックレスの行には、まとめ売りが混ざっています。</span>
              総重量約670gのシルバーアクセサリーのまとめ売りなどが、上位に入っていました。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">ブレスレットとプラチナは、件数が少ないため掲載していません。</span>
              ブレスレットは直近30日で2件、プラチナは直近90日で8件でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「スタージュエリー」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「STAR JEWELRY」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、素材の刻印（K18・K10・Pt950 など）・ダイヤのカラット数・モチーフやシリーズの名前（ムーンセッティング・ミステリアスハートなど）・リングの号数が書かれています。刻印はリングの内側や留め具の近くで確かめ、限定品は発売年の分かる箱やカードも一緒に用意しておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。ジュエリーに特有の買取条件と、ジュエリーを取り扱う業者は<a href="/guide/jewelry/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ジュエリーの売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/jewelry/" className="btn-gold">ジュエリーの売り方ガイドを読む</a>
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
          <a href="/souba/agete/" className="btn-line">アガットの実売相場データ</a>
          <a href="/souba/tiffany/" className="btn-line">ティファニーの実売相場データ</a>
          <a href="/souba/mikimoto/" className="btn-line">ミキモトの実売相場データ</a>
          <a href="/souba/vivienne-westwood/" className="btn-line">ヴィヴィアン・ウエストウッドの実売相場データ</a>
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
