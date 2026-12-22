import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ヴァレクストラの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ヴァレクストラのバッグ・財布全体・長財布について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/valextra/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ヴァレクストラ", item: `${SITE_URL}/souba/valextra/` },
  ],
};

// 実売データ（取得日2026年12月23日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1223b・d・e.json・build_kwexp_1223b.py
const rows = [
  {
    "category": "バッグ",
    "count": "34件（直近30日）",
    "avg": "39,433円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5eca5afa5b9a5c8a5e920a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%AC%E3%82%AF%E3%82%B9%E3%83%88%E3%83%A9%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "439,780円",
    "maxNote": "2ハンドル ミラノバッグ ラージ ホワイト（単品出品）。落札日2026年9月15日"
  },
  {
    "category": "財布全体",
    "count": "32件（直近30日）",
    "avg": "13,073円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5eca5afa5b9a5c8a5e920bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%AC%E3%82%AF%E3%82%B9%E3%83%88%E3%83%A9%20%E8%B2%A1%E5%B8%83/0/",
    "max": "99,000円",
    "maxNote": "イジィデ チェーンウォレット 長財布 グレー系（出品名に新品同様と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月1日"
  },
  {
    "category": "長財布",
    "count": "15件（直近30日）",
    "avg": "13,442円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5eca5afa5b9a5c8a5e920c4b9bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%AC%E3%82%AF%E3%82%B9%E3%83%88%E3%83%A9%20%E9%95%B7%E8%B2%A1%E5%B8%83/0/",
    "max": "99,000円",
    "maxNote": "財布の行と同じ品（イジィデ チェーンウォレット 長財布 グレー系・単品出品）。落札日2026年12月1日"
  }
];

export default function ValextraSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ヴァレクストラ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — VALEXTRA</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ヴァレクストラの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ヴァレクストラは、バッグの平均が約3万9,000円、財布は1万3,000円台でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月23日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月23日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は1万3,000円〜3万9,000円ほどです。</span>
              直近30日の平均落札価格は、バッグ39,433円（34件）、財布全体13,073円（32件）、長財布13,442円（15件）でした。長財布の品は「財布全体」にも含まれています。
            </p>
            <p>
              <span className="font-bold text-ink">バッグは、モデルによって価格が大きく変わります。</span>
              バッグの落札価格の上位9件は、いずれも23万円以上で、イジィデとミラノバッグが中心でした。最高値は平均の約11倍です。モデル名を確かめたうえで、同じモデルの落札を出典ページで探してください。
            </p>
            <p>
              <span className="font-bold text-ink">イジィデ・名刺入れなどは、件数が少ないため掲載していません。</span>
              直近30日の落札は、イジィデが6件、名刺入れが2件、トートバッグが4件、ショルダーバッグが8件でした。平均が数件の落札で大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">長財布は、参考程度に見てください。</span>
              直近30日の落札が15件と少なめです。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ヴァレクストラ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（イジィデ・ミラノ・ボクシィなど）・大きさ（マイクロ・ミニ・ミディアムなど）・色・素材・付属品が書かれています。モデル名と大きさを確かめ、保存袋・箱・ショルダーストラップがあれば一緒に用意しておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/miu-miu/" className="btn-line">ミュウミュウの実売相場データ</a>
          <a href="/souba/jimmy-choo/" className="btn-line">ジミーチュウの実売相場データ</a>
          <a href="/souba/jil-sander/" className="btn-line">ジルサンダーの実売相場データ</a>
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
