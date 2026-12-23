import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アンテプリマの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アンテプリマのワイヤーバッグ・スタンダード・ショルダーバッグ・トートバッグ・バッグ全体について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/anteprima/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アンテプリマ", item: `${SITE_URL}/souba/anteprima/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224a〜d.json・build_kwexp_1224.py
const rows = [
  {
    "category": "ワイヤーバッグ",
    "count": "177件（直近30日）",
    "avg": "5,786円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5f3a5c6a5d7a5eaa5de20a5efa5a4a5e4a1bca5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%B3%E3%83%86%E3%83%97%E3%83%AA%E3%83%9E%20%E3%83%AF%E3%82%A4%E3%83%A4%E3%83%BC%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "100,000円",
    "maxNote": "ワイヤーバッグ くまのプーさんとのコラボ品（出品名に新品・未使用品と表記・単品出品）。落札日2026年11月6日"
  },
  {
    "category": "スタンダード",
    "count": "51件（直近90日）",
    "avg": "11,792円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5f3a5c6a5d7a5eaa5de20a5b9a5bfa5f3a5c0a1bca5c9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%B3%E3%83%86%E3%83%97%E3%83%AA%E3%83%9E%20%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%80%E3%83%BC%E3%83%89/0/",
    "max": "48,000円",
    "maxNote": "スタンダード II ワイヤーバッグ 黒（出品名に未使用品と表記・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年11月5日"
  },
  {
    "category": "ショルダーバッグ",
    "count": "49件（直近30日）",
    "avg": "10,317円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5f3a5c6a5d7a5eaa5de20a5b7a5e7a5eba5c0a1bca5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%B3%E3%83%86%E3%83%97%E3%83%AA%E3%83%9E%20%E3%82%B7%E3%83%A7%E3%83%AB%E3%83%80%E3%83%BC%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "77,100円",
    "maxNote": "ショルダーバッグ PB24FP14G9（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年8月17日"
  },
  {
    "category": "トートバッグ",
    "count": "90件（直近30日）",
    "avg": "4,797円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5f3a5c6a5d7a5eaa5de20a5c8a1bca5c8a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%B3%E3%83%86%E3%83%97%E3%83%AA%E3%83%9E%20%E3%83%88%E3%83%BC%E3%83%88%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "75,000円",
    "maxNote": "スヌーピーとのコラボ ワイヤートートバッグ 2022年限定 ピンクシルバー（出品名に未使用と表記・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年12月2日"
  },
  {
    "category": "バッグ全体",
    "count": "321件（直近30日）",
    "avg": "4,986円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5f3a5c6a5d7a5eaa5de20a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%B3%E3%83%86%E3%83%97%E3%83%AA%E3%83%9E%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "100,000円",
    "maxNote": "ワイヤーバッグの行と同じ品（くまのプーさんとのコラボ品・単品出品）。落札日2026年11月6日"
  }
];

export default function AnteprimaSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アンテプリマ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ANTEPRIMA</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アンテプリマの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アンテプリマは、ワイヤーバッグの平均が約5,800円、出品名に「スタンダード」を含む品が約1万2,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">ライン・品目別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いライン・品目により直近30日または90日です。取得日はいずれも2026年12月24日です。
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
              <span className="font-bold text-ink">平均は4,800円〜1万2,000円ほどです。</span>
              平均落札価格は、スタンダード11,792円（直近90日51件）、ショルダーバッグ10,317円（直近30日49件）、ワイヤーバッグ5,786円（直近30日177件）、バッグ全体4,986円（直近30日321件）、トートバッグ4,797円（直近30日90件）でした。スタンダードだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">ワイヤーバッグとトートバッグの最高値は、コラボ品の価格です。</span>
              ワイヤーバッグの最高値はくまのプーさん、トートバッグの最高値はスヌーピーとのコラボ品でした。ファミリアやポケモンとのコラボ品も上位にあります。通常のモデルの目安にはなりません。
            </p>
            <p>
              <span className="font-bold text-ink">上位にはフリマ出品が多く含まれます。</span>
              スタンダードは、落札価格の上位20件のうち16件がフリマ出品でした。最高値からは除いているため、同じモデルがこれより高く売れている例もあります。
            </p>
            <p>
              <span className="font-bold text-ink">ルッケットは、件数が少ないため掲載していません。</span>
              直近30日の落札は7件でした。数件の落札で平均が大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「アンテプリマ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（スタンダード・ルッケット・ボクシー・コンフェットなど）・大きさ（スモール・ミディアムなど）・色・品番（PB25FPM0LY のような番号）が書かれています。モデル名と大きさを確かめ、チャーム・ポーチ・保存袋があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。バッグに特有の買取条件と、バッグを取り扱う業者は<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/agnes-b/" className="btn-line">アニエスベーの実売相場データ</a>
          <a href="/souba/zero-halliburton/" className="btn-line">ゼロハリバートンの実売相場データ</a>
          <a href="/souba/longchamp/" className="btn-line">ロンシャンの実売相場データ</a>
          <a href="/souba/il-bisonte/" className="btn-line">イルビゾンテの実売相場データ</a>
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
