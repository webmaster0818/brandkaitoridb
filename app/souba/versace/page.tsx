import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ヴェルサーチの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ヴェルサーチのジャケット・腕時計・ネックレス・バッグ・シャツ・サングラスについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/versace/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ヴェルサーチ", item: `${SITE_URL}/souba/versace/` },
  ],
};

// 実売データ（取得日2026年12月25日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1225a・c.json・build_kwexp_1225.py
const rows = [
  {
    "category": "ジャケット",
    "count": "81件（直近30日）",
    "avg": "21,413円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "121,000円",
    "maxNote": "ラムスキンのライダースジャケット サイズ46 ブラック（出品名に極美品と表記・単品出品）。落札日2026年12月7日"
  },
  {
    "category": "腕時計",
    "count": "131件（直近30日）",
    "avg": "18,960円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120cfd3bbfeb7d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E8%85%95%E6%99%82%E8%A8%88/0/",
    "max": "100,000円",
    "maxNote": "ドミナス クロノグラフ 青文字盤 トノー 箱・ギャランティカード付き（出品名に稼働と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年8月22日"
  },
  {
    "category": "ネックレス",
    "count": "67件（直近90日）",
    "avg": "11,483円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120a5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "59,500円",
    "maxNote": "メデューサのラインストーン付きペンダントネックレス ゴールド（単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年9月21日"
  },
  {
    "category": "バッグ",
    "count": "112件（直近30日）",
    "avg": "9,678円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "108,900円",
    "maxNote": "バロッコ ラ メデューサ スモールトート 2WAY 1005861 2025年製（出品名に極美品と表記・単品出品）。落札日2026年7月5日"
  },
  {
    "category": "シャツ",
    "count": "56件（直近30日）",
    "avg": "6,340円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120a5b7a5e3a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E3%82%B7%E3%83%A3%E3%83%84/0/",
    "max": "82,500円",
    "maxNote": "ジャンニ・ヴェルサーチ 1990年代 MIAMI 総柄シルクシャツ サイズ52（単品出品）。落札日2026年10月8日"
  },
  {
    "category": "サングラス",
    "count": "230件（直近90日）",
    "avg": "5,997円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a7a5eba5b5a1bca5c120a5b5a5f3a5b0a5e9a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A7%E3%83%AB%E3%82%B5%E3%83%BC%E3%83%81%20%E3%82%B5%E3%83%B3%E3%82%B0%E3%83%A9%E3%82%B9/0/",
    "max": "44,800円",
    "maxNote": "メデューサ ラインストーン MOD.413/H（出品名に美品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年7月16日"
  }
];

export default function VersaceSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ヴェルサーチ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — VERSACE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ヴェルサーチの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ヴェルサーチ（ヴェルサーチェ）は、ジャケットの平均が約2万1,000円、腕時計が約1万9,000円、サングラスが約6,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（6項目）</h2>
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
              <span className="font-bold text-ink">平均は6,000円〜2万1,000円ほどです。</span>
              平均落札価格は、ジャケット21,413円（直近30日81件）、腕時計18,960円（直近30日131件）、ネックレス11,483円（直近90日67件）、バッグ9,678円（直近30日112件）、シャツ6,340円（直近30日56件）、サングラス5,997円（直近90日230件）でした。ネックレスとサングラスは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">ジャケットとサングラスの上位には、まとめ売りが多くあります。</span>
              落札価格の上位20件のうち、ジャケットは8件、サングラスは9件がまとめ売りでした。サングラスには、ほかのブランドとのまとめ売りも含まれます。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">シャツは、ジャンニ・ヴェルサーチの品が上位に入ります。</span>
              上位20件のうち10件は、出品名にジャンニ（GIANNI）と書かれていました。シルクの品も11件あります。タグの表記と素材を確かめて、同じ条件の落札と比べてください。
            </p>
            <p>
              <span className="font-bold text-ink">ネックレスの上位は、メデューサのモチーフがほとんどです。</span>
              上位20件のうち17件は、出品名にメデューサと書かれた品でした。
            </p>
            <p>
              <span className="font-bold text-ink">食器とTシャツは、件数が少ないため掲載していません。</span>
              直近30日の落札は、食器が1件、Tシャツが16件でした。目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ヴェルサーチ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「ヴェルサーチェ」「ベルサーチ」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ラインの表記（GIANNI VERSACE・VERSACE など）・サイズ（46〜52）・素材（シルク・ラムスキンなど）・型番が書かれています。衣類は内側のタグ、サングラスはつるの内側の型番を確かめておくと、実売データとの照合がしやすくなります。腕時計は、動くかどうかと、箱・ギャランティカード・余りコマの有無も書き出しておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。服に特有の買取条件と、服を取り扱う業者は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服・古着の買取ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。腕時計は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>、ネックレスは<a href="/guide/jewelry/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ジュエリーの売り方ガイド</a>も参考になります。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/clothes/" className="btn-gold">ブランド服の売り方ガイドを読む</a>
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
          <a href="/souba/armani/" className="btn-line">アルマーニの実売相場データ</a>
          <a href="/souba/valentino/" className="btn-line">ヴァレンティノの実売相場データ</a>
          <a href="/souba/ray-ban/" className="btn-line">レイバンの実売相場データ</a>
          <a href="/souba/marni/" className="btn-line">マルニの実売相場データ</a>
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
