import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "オリエントの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "オリエントのオリエントスター・自動巻き全体・キングダイバー・グランプリについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/orient/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "オリエント", item: `${SITE_URL}/souba/orient/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226i〜k.json・build_kwexp_1226c.py
const rows = [
  {
    "category": "オリエントスター",
    "count": "355件（直近30日）",
    "avg": "35,371円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa5eaa5a8a5f3a5c8a5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%AA%E3%82%A8%E3%83%B3%E3%83%88%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "336,600円",
    "maxNote": "オリエントスター コンテンポラリー RK-BX0007B（単品出品）。落札日2026年12月20日"
  },
  {
    "category": "自動巻き全体",
    "count": "550件（直近30日）",
    "avg": "31,474円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa5eaa5a8a5f3a5c820bcabc6b0b4aca4ad/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%AA%E3%82%A8%E3%83%B3%E3%83%88%20%E8%87%AA%E5%8B%95%E5%B7%BB%E3%81%8D/0/",
    "max": "336,600円",
    "maxNote": "オリエントスターの行と同じ品（コンテンポラリー RK-BX0007B・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月20日"
  },
  {
    "category": "キングダイバー",
    "count": "35件（直近30日）",
    "avg": "28,588円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa5eaa5a8a5f3a5c820a5ada5f3a5b0a5c0a5a4a5d0a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%AA%E3%82%A8%E3%83%B3%E3%83%88%20%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%80%E3%82%A4%E3%83%90%E3%83%BC/0/",
    "max": "180,000円",
    "maxNote": "AAA DELUXE キングダイバー1000 27石（出品名にオーバーホール済と表記・単品出品）。落札日2026年12月17日"
  },
  {
    "category": "グランプリ",
    "count": "81件（直近90日）",
    "avg": "20,857円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa5eaa5a8a5f3a5c820a5b0a5e9a5f3a5d7a5ea/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%AA%E3%82%A8%E3%83%B3%E3%83%88%20%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%97%E3%83%AA/0/",
    "max": "198,000円",
    "maxNote": "グランプリオリエント 手巻き 25石 ヴィンテージ（単品出品）。落札日2026年9月17日"
  }
];

export default function OrientSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "オリエント" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ORIENT</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            オリエントの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。オリエントは、オリエントスターの平均が約3万5,000円、自動巻き全体が約3万1,000円、キングダイバーが約2万9,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">シリーズ別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いシリーズにより直近30日または90日です。取得日はいずれも2026年12月26日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>シリーズ</th>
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
              <span className="font-bold text-ink">平均は2万1,000円〜3万5,000円ほどです。</span>
              平均落札価格は、オリエントスター35,371円（直近30日355件）、自動巻き全体31,474円（直近30日550件）、キングダイバー28,588円（直近30日35件）、グランプリ20,857円（直近90日81件）でした。グランプリだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">自動巻き全体の行には、まとめ売りが多く含まれます。</span>
              落札価格の上位20件のうち13件は、複数本のまとめ売りでした。最高値からは除いていますが、平均の集計には含まれている可能性があります。また8件は、出品名にオリエントスターと書かれた品でした。
            </p>
            <p>
              <span className="font-bold text-ink">キングダイバーとグランプリは、古い品が中心です。</span>
              キングダイバーの上位20件のうち5件は「キングダイバー1000」、グランプリの上位20件のうち6件は出品名に1960年代やヴィンテージと書かれていました。オーバーホールの有無で価格が変わりやすいため、記録があれば一緒に伝えてください。
            </p>
            <p>
              <span className="font-bold text-ink">ワールドダイバーは、件数が出ないため掲載していません。</span>
              集計ページに件数と平均の表示がありませんでした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「オリエント」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「ORIENT」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名（オリエントスター・ロイヤルオリエントなど）・型番（RK-BX0007B のような番号）・石数（25石・27石）・オーバーホールの有無が書かれています。古い品は裏蓋の番号を控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/watch/" className="btn-gold">時計の売り方ガイドを読む</a>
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
          <a href="/souba/seiko/" className="btn-line">セイコーの実売相場データ</a>
          <a href="/souba/citizen/" className="btn-line">シチズンの実売相場データ</a>
          <a href="/souba/casio/" className="btn-line">カシオの実売相場データ</a>
          <a href="/souba/rado/" className="btn-line">ラドーの実売相場データ</a>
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
