import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ハミルトンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ハミルトンのクロノグラフ全体・ベンチュラ・カーキ・ジャズマスター・アードモアについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/hamilton/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ハミルトン", item: `${SITE_URL}/souba/hamilton/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226a〜d.json・build_kwexp_1226.py
const rows = [
  {
    "category": "クロノグラフ全体",
    "count": "71件（直近30日）",
    "avg": "49,865円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cfa5dfa5eba5c8a5f320a5afa5eda5cea5b0a5e9a5d5/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8F%E3%83%9F%E3%83%AB%E3%83%88%E3%83%B3%20%E3%82%AF%E3%83%AD%E3%83%8E%E3%82%B0%E3%83%A9%E3%83%95/0/",
    "max": "263,780円",
    "maxNote": "カーキ アビエーション テイクオフ H76786733 自動巻き 箱・保証書付き（出品名に極美品と表記・単品出品）。これを上回る出品は、別ブランドの品のため除外。落札日2026年9月22日"
  },
  {
    "category": "ベンチュラ",
    "count": "173件（直近90日）",
    "avg": "47,590円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cfa5dfa5eba5c8a5f320a5d9a5f3a5c1a5e5a5e9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8F%E3%83%9F%E3%83%AB%E3%83%88%E3%83%B3%20%E3%83%99%E3%83%B3%E3%83%81%E3%83%A5%E3%83%A9/0/",
    "max": "249,800円",
    "maxNote": "ベンチュラ スケルトン オート 46mm H24625330 ブラック（単品出品）。落札日2026年12月3日"
  },
  {
    "category": "カーキ",
    "count": "310件（直近30日）",
    "avg": "39,529円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cfa5dfa5eba5c8a5f320a5aba1bca5ad/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8F%E3%83%9F%E3%83%AB%E3%83%88%E3%83%B3%20%E3%82%AB%E3%83%BC%E3%82%AD/0/",
    "max": "799,800円",
    "maxNote": "カーキ フィールド オートクロノ バイオハザード レクイエムのコラボ 世界限定2000個（単品出品）。落札日2026年9月3日"
  },
  {
    "category": "ジャズマスター",
    "count": "195件（直近30日）",
    "avg": "35,530円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cfa5dfa5eba5c8a5f320a5b8a5e3a5baa5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8F%E3%83%9F%E3%83%AB%E3%83%88%E3%83%B3%20%E3%82%B8%E3%83%A3%E3%82%BA%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "173,800円",
    "maxNote": "ジャズマスター 自動巻き 25石 シルバー文字盤 箱・保証書付き（単品出品）。これを上回る出品は、別シリーズ（フリントリッジ）の品のため除外。落札日2026年11月3日"
  },
  {
    "category": "アードモア",
    "count": "34件（直近30日）",
    "avg": "19,875円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cfa5dfa5eba5c8a5f320a5a2a1bca5c9a5e2a5a2/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8F%E3%83%9F%E3%83%AB%E3%83%88%E3%83%B3%20%E3%82%A2%E3%83%BC%E3%83%89%E3%83%A2%E3%82%A2/0/",
    "max": "50,000円",
    "maxNote": "アメリカンクラシック アードモア レディース H11221150 クオーツ（単品出品）。落札日2026年11月28日"
  }
];

export default function HamiltonSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ハミルトン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — HAMILTON</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ハミルトンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ハミルトンは、ベンチュラの平均が約4万8,000円、カーキが約4万円、ジャズマスターが約3万6,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いモデルにより直近30日または90日です。取得日はいずれも2026年12月26日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>モデル</th>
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
              <span className="font-bold text-ink">平均は2万円〜5万円ほどです。</span>
              平均落札価格は、クロノグラフ全体49,865円（直近30日71件）、ベンチュラ47,590円（直近90日173件）、カーキ39,529円（直近30日310件）、ジャズマスター35,530円（直近30日195件）、アードモア19,875円（直近30日34件）でした。ベンチュラだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">カーキの上位は、限定品やコラボ品が目立ちます。</span>
              落札価格の上位20件のうち8件は、出品名に限定と書かれた品でした。うち4件はエンジニアドガーメンツとのコラボ品です。通常モデルの目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">クロノグラフ全体の行には、ほかの行の品も含まれます。</span>
              カーキやジャズマスターのクロノグラフも、この行に数えられている場合があります。また上位20件のうち3件は、ほかのブランドを主体とする出品でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">ジャズマスターの行には、カーキの品が混ざっています。</span>
              上位20件のうち5件は、出品名にカーキ（KHAKI）と書かれた品でした。モデル名を並べた出品名があるためです。
            </p>
            <p>
              <span className="font-bold text-ink">パンユーロは、件数が少ないため掲載していません。</span>
              直近30日の落札は3件でした。数件の落札で平均が大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ハミルトン」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名（カーキ・ベンチュラなど）・型番（H70405130 のような番号）・ケースの大きさ・自動巻きかクオーツかが書かれています。型番は裏蓋や保証書で確かめておくと、実売データとの照合がしやすくなります。箱・保証書・替えベルトがあれば、一緒に用意しておいてください。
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
          <a href="/souba/longines/" className="btn-line">ロンジンの実売相場データ</a>
          <a href="/souba/seiko/" className="btn-line">セイコーの実売相場データ</a>
          <a href="/souba/tag-heuer/" className="btn-line">タグホイヤーの実売相場データ</a>
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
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
