import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "マルニの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "マルニのコート・バッグ・ニット・財布・ワンピースについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/marni/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "マルニ", item: `${SITE_URL}/souba/marni/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224f.json・build_kwexp_1225.py
const rows = [
  {
    "category": "コート",
    "count": "36件（直近30日）",
    "avg": "19,822円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5cb20a5b3a1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%83%8B%20%E3%82%B3%E3%83%BC%E3%83%88/0/",
    "max": "119,800円",
    "maxNote": "フォックスのロングコート ブラウン系（単品出品）。落札日2026年10月18日"
  },
  {
    "category": "バッグ",
    "count": "132件（直近30日）",
    "avg": "10,913円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5cb20a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%83%8B%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "96,800円",
    "maxNote": "ヴェニス UNI ショルダーバッグ 保存袋付き（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年11月29日"
  },
  {
    "category": "ニット",
    "count": "75件（直近30日）",
    "avg": "9,289円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5cb20a5cba5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%83%8B%20%E3%83%8B%E3%83%83%E3%83%88/0/",
    "max": "58,000円",
    "maxNote": "ダメージ加工のハイネックセーター 2024年秋冬 サイズ46 ピンク（単品出品）。これを上回る出品は、レザーコートのため除外。落札日2026年10月2日"
  },
  {
    "category": "財布",
    "count": "21件（直近30日）",
    "avg": "8,851円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5cb20bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%83%8B%20%E8%B2%A1%E5%B8%83/0/",
    "max": "46,500円",
    "maxNote": "ラウンドファスナー長財布 PFMOE11U11 2022年春夏（出品名に未使用と表記・単品出品）。落札日2026年7月28日"
  },
  {
    "category": "ワンピース",
    "count": "68件（直近90日）",
    "avg": "4,977円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dea5eba5cb20a5efa5f3a5d4a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%83%AB%E3%83%8B%20%E3%83%AF%E3%83%B3%E3%83%94%E3%83%BC%E3%82%B9/0/",
    "max": "34,900円",
    "maxNote": "ドットプリントのサテン マキシ丈ワンピース 2021年秋冬 サイズ42 ブラック（単品出品）。落札日2026年8月23日"
  }
];

export default function MarniSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "マルニ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MARNI</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            マルニの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。マルニは、コートの平均が約2万円、バッグが約1万1,000円、ワンピースが約5,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（5項目）</h2>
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
              <span className="font-bold text-ink">平均は5,000円〜2万円ほどです。</span>
              平均落札価格は、コート19,822円（直近30日36件）、バッグ10,913円（直近30日132件）、ニット9,289円（直近30日75件）、財布8,851円（直近30日21件）、ワンピース4,977円（直近90日68件）でした。ワンピースだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">バッグの上位には、ミュゼオが目立ちます。</span>
              落札価格の上位20件のうち6件は、出品名にミュゼオと書かれた品でした。モデル名が分かる場合は、出典ページで同じモデルの落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">ニットの上位は、ダメージ加工の品が多めです。</span>
              上位20件のうち8件は、出品名にダメージやクラッシュなどの加工が書かれていました。5件はコートの品で、ニットの平均にはコートの価格も含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">コートの行には、家具の落札が混ざっています。</span>
              上位20件のうち2件は、家具メーカー（マルニ木工）の椅子でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。落札件数も36件と多くありません。
            </p>
            <p>
              <span className="font-bold text-ink">財布は、件数が少なめです。</span>
              直近30日の落札は21件でした。上位20件のうち11件は、出品名に新品または未使用と書かれているため、使用した品の目安は最高値から離れて見てください。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「マルニ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（ミュゼオ・ヴェニス・トランクなど）・品番（SHMP0039U・PFMOE11U11 のような番号）・サイズ（38〜46）・シーズンが書かれています。バッグは内側のタグで品番を確かめ、保存袋やショルダーストラップがあれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。服に特有の買取条件と、服を取り扱う業者は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服・古着の買取ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。バッグは<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>、財布は<a href="/guide/wallet/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド財布の売り方ガイド</a>でまとめています。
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
          <a href="/souba/jil-sander/" className="btn-line">ジルサンダーの実売相場データ</a>
          <a href="/souba/mina-perhonen/" className="btn-line">ミナペルホネンの実売相場データ</a>
          <a href="/souba/max-mara/" className="btn-line">マックスマーラの実売相場データ</a>
          <a href="/souba/versace/" className="btn-line">ヴェルサーチの実売相場データ</a>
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
