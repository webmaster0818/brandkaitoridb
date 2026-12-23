import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ダンヒルの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ダンヒルのライター・ビジネスバッグ・バッグ全体・長財布・セカンドバッグについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/dunhill/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ダンヒル", item: `${SITE_URL}/souba/dunhill/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224b・e〜h.json・build_kwexp_1224b.py
const rows = [
  {
    "category": "ライター",
    "count": "2,957件（直近30日）",
    "avg": "13,140円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c0a5f3a5d2a5eb20a5e9a5a4a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%80%E3%83%B3%E3%83%92%E3%83%AB%20%E3%83%A9%E3%82%A4%E3%82%BF%E3%83%BC/0/",
    "max": "693,000円",
    "maxNote": "アウタージャケット 18K クロコ型押しのガスライター 総重量103.64g（単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月7日"
  },
  {
    "category": "ビジネスバッグ",
    "count": "62件（直近30日）",
    "avg": "7,587円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c0a5f3a5d2a5eb20a5d3a5b8a5cda5b9a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%80%E3%83%B3%E3%83%92%E3%83%AB%20%E3%83%93%E3%82%B8%E3%83%8D%E3%82%B9%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "71,500円",
    "maxNote": "カドガン 2WAYブリーフケース グレー（出品名に新品同様と表記・単品出品）。落札日2026年12月9日"
  },
  {
    "category": "バッグ全体",
    "count": "352件（直近30日）",
    "avg": "5,940円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c0a5f3a5d2a5eb20a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%80%E3%83%B3%E3%83%92%E3%83%AB%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "133,000円",
    "maxNote": "GTロックバック トップハンドルバッグ ブラック（単品出品）。落札日2026年8月23日"
  },
  {
    "category": "長財布",
    "count": "128件（直近30日）",
    "avg": "5,179円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c0a5f3a5d2a5eb20c4b9bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%80%E3%83%B3%E3%83%92%E3%83%AB%20%E9%95%B7%E8%B2%A1%E5%B8%83/0/",
    "max": "67,650円",
    "maxNote": "1893ハーネス 長財布 DU23R2515GN-251（単品出品）。落札日2026年10月16日"
  },
  {
    "category": "セカンドバッグ",
    "count": "99件（直近30日）",
    "avg": "2,788円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c0a5f3a5d2a5eb20a5bba5aba5f3a5c9a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%80%E3%83%B3%E3%83%92%E3%83%AB%20%E3%82%BB%E3%82%AB%E3%83%B3%E3%83%89%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "75,900円",
    "maxNote": "シボ革のセカンドバッグ ブラック（出品名に未使用と表記・単品出品）。落札日2026年11月6日"
  }
];

export default function DunhillSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ダンヒル" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — DUNHILL</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ダンヒルの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ダンヒルは、ライターの平均が約1万3,000円、ビジネスバッグが約7,600円で、セカンドバッグは2,000円台でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月24日です。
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
              <span className="font-bold text-ink">平均は2,800円〜1万3,000円ほどです。</span>
              直近30日の平均落札価格は、ライター13,140円（2,957件）、ビジネスバッグ7,587円（62件）、バッグ全体5,940円（352件）、長財布5,179円（128件）、セカンドバッグ2,788円（99件）でした。ビジネスバッグとセカンドバッグの品は「バッグ全体」にも含まれる場合があります。
            </p>
            <p>
              <span className="font-bold text-ink">ライターの高値は、金製の品です。</span>
              ライターの落札価格の上位20件のうち12件は、出品名に18Kや9Kなどの金の刻印・金無垢の表記がありました。金の重さが価格に影響するとみられるため、金属の種類が分からない品と比べないようにしてください。
            </p>
            <p>
              <span className="font-bold text-ink">ライターの平均には、まとめ売りも含まれます。</span>
              28点〜125点などのまとめ売りが上位にありました。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">バッグは、シリーズによって価格が大きく変わります。</span>
              バッグ全体の最高値は平均の約22倍です。上位には1893ハーネスやカドガンといったシリーズ名が並ぶため、シリーズ名を確かめて同じ品の落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">財布全体・腕時計・カフス・万年筆・パイプ・ジャケットは掲載していません。</span>
              財布・腕時計・カフス・万年筆・パイプは、落札価格の上位にほかのブランドを含むまとめ売りが多く、1点の目安になりません。ジャケットは「アウタージャケット」というライターが集計に混ざっていました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ダンヒル」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            ライターは、底や内側の刻印（18K・750・925 など）と、着火するかどうかを確かめておいてください。実売データの出品名にも、刻印・総重量・着火の確認が書かれています。バッグと財布は、シリーズ名（1893ハーネス・カドガン・サイドカーなど）と品番を確かめておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。バッグに特有の買取条件は<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>、財布は<a href="/guide/wallet/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド財布の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/zero-halliburton/" className="btn-line">ゼロハリバートンの実売相場データ</a>
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
          <a href="/souba/ferragamo/" className="btn-line">フェラガモの実売相場データ</a>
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
