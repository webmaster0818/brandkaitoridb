import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ディースクエアードの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ディースクエアードのジャケット・デニム・キャップについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/dsquared2/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ディースクエアード", item: `${SITE_URL}/souba/dsquared2/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224b・e〜h.json・build_kwexp_1224b.py
const rows = [
  {
    "category": "ジャケット",
    "count": "38件（直近30日）",
    "avg": "17,887円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c7a5a3a1bca5b9a5afa5a8a5a2a1bca5c920a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%87%E3%82%A3%E3%83%BC%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%E3%83%BC%E3%83%89%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "88,000円",
    "maxNote": "ダブルファー ボンバー ダウンジャケット ブラック（単品出品）。落札日2026年11月5日"
  },
  {
    "category": "デニム",
    "count": "168件（直近30日）",
    "avg": "9,778円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c7a5a3a1bca5b9a5afa5a8a5a2a1bca5c920a5c7a5cba5e0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%87%E3%82%A3%E3%83%BC%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%E3%83%BC%E3%83%89%20%E3%83%87%E3%83%8B%E3%83%A0/0/",
    "max": "168,150円",
    "maxNote": "ダメージ＆ウォッシュ加工のストレッチデニム サイズ48 イタリア製（出品名に新品と表記・単品出品）。落札日2026年11月15日"
  },
  {
    "category": "キャップ",
    "count": "41件（直近30日）",
    "avg": "3,197円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c7a5a3a1bca5b9a5afa5a8a5a2a1bca5c920a5ada5e3a5c3a5d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%87%E3%82%A3%E3%83%BC%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%E3%83%BC%E3%83%89%20%E3%82%AD%E3%83%A3%E3%83%83%E3%83%97/0/",
    "max": "19,900円",
    "maxNote": "ロゴ ベースボールキャップ ブラック（出品名に未使用と表記・単品出品）。落札日2026年9月30日"
  }
];

export default function Dsquared2SoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ディースクエアード" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — DSQUARED2</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ディースクエアードの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ディースクエアードは、ジャケットの平均が約1万8,000円、デニムが約9,800円、キャップは3,000円台でした。査定に出す前の「相場の物差し」としてお使いください。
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
              <span className="font-bold text-ink">平均は3,200円〜1万8,000円ほどです。</span>
              直近30日の平均落札価格は、ジャケット17,887円（38件）、デニム9,778円（168件）、キャップ3,197円（41件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">デニムの上位は、新品や未使用と書かれた品が中心です。</span>
              デニムの落札価格の上位20件のうち16件は、出品名に新品または未使用と書かれていました。着用した品の目安は、最高値よりも平均のほうが近くなります。
            </p>
            <p>
              <span className="font-bold text-ink">デニムの行には、デニムジャケットも含まれます。</span>
              出品名に「デニム」を含む落札をまとめているため、パンツだけの平均ではありません。
            </p>
            <p>
              <span className="font-bold text-ink">ジャケットの上位は、レザーとダウンが目立ちます。</span>
              落札価格の上位20件のうち11件は、出品名にレザー・羊革・ダウンのいずれかが書かれた品でした。
            </p>
            <p>
              <span className="font-bold text-ink">Tシャツとスニーカーは、件数が少ないため掲載していません。</span>
              直近30日の落札は、Tシャツが18件、スニーカーが19件でした。平均が数件の落札で動きやすいため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ディースクエアード」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（スケーター・クールガイなど）・品番（S74LB1441 のような番号）・サイズ（46・48 のような表記）・シーズン・タグの有無が書かれています。内側のタグで品番とサイズを確かめ、購入時の下げ札があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。服に特有の買取条件と、服を取り扱う業者は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服・古着の買取ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/diesel/" className="btn-line">ディーゼルの実売相場データ</a>
          <a href="/souba/real-mccoys/" className="btn-line">リアルマッコイズの実売相場データ</a>
          <a href="/souba/theory/" className="btn-line">セオリーの実売相場データ</a>
          <a href="/souba/dunhill/" className="btn-line">ダンヒルの実売相場データ</a>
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
