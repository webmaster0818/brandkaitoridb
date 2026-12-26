import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ルミノックスの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ルミノックスのクオーツ全体・3000・3050・ネイビーシールズについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/luminox/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ルミノックス", item: `${SITE_URL}/souba/luminox/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226i〜k.json・build_kwexp_1226c.py
const rows = [
  {
    "category": "クオーツ全体",
    "count": "33件（直近30日）",
    "avg": "17,962円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eba5dfa5cea5c3a5afa5b920a5afa5aaa1bca5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AB%E3%83%9F%E3%83%8E%E3%83%83%E3%82%AF%E3%82%B9%20%E3%82%AF%E3%82%AA%E3%83%BC%E3%83%84/0/",
    "max": "114,400円",
    "maxNote": "F-22 ラプター クロノグラフ クオーツ（出品名に新品未使用と表記・単品出品）。落札日2026年10月2日"
  },
  {
    "category": "3000",
    "count": "25件（直近30日）",
    "avg": "15,079円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eba5dfa5cea5c3a5afa5b92033303030/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AB%E3%83%9F%E3%83%8E%E3%83%83%E3%82%AF%E3%82%B9%203000/0/",
    "max": "54,800円",
    "maxNote": "XS.3001.EVO.BO.S 専用ケース付き（単品出品）。落札日2026年9月9日"
  },
  {
    "category": "3050",
    "count": "40件（直近30日）",
    "avg": "15,507円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eba5dfa5cea5c3a5afa5b92033303530/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AB%E3%83%9F%E3%83%8E%E3%83%83%E3%82%AF%E3%82%B9%203050/0/",
    "max": "51,800円",
    "maxNote": "3050シリーズ 3051 ブラック ホワイト（単品出品）。落札日2026年10月18日"
  },
  {
    "category": "ネイビーシールズ",
    "count": "162件（直近90日）",
    "avg": "14,953円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eba5dfa5cea5c3a5afa5b920a5cda5a4a5d3a1bca5b7a1bca5eba5ba/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AB%E3%83%9F%E3%83%8E%E3%83%83%E3%82%AF%E3%82%B9%20%E3%83%8D%E3%82%A4%E3%83%93%E3%83%BC%E3%82%B7%E3%83%BC%E3%83%AB%E3%82%BA/0/",
    "max": "67,800円",
    "maxNote": "XS.3254.CB NAVY SEAL RSC（単品出品）。落札日2026年6月30日"
  }
];

export default function LuminoxSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ルミノックス" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — LUMINOX</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ルミノックスの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ルミノックスは、クオーツ全体の平均が約1万8,000円で、3000シリーズ・3050シリーズ・ネイビーシールズは1万5,000円前後でした。査定に出す前の「相場の物差し」としてお使いください。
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
              <span className="font-bold text-ink">平均は1万5,000円〜1万8,000円ほどです。</span>
              平均落札価格は、クオーツ全体17,962円（直近30日33件）、3050シリーズ15,507円（直近30日40件）、3000シリーズ15,079円（直近30日25件）、ネイビーシールズ14,953円（直近90日162件）でした。件数が多くないため、数件の落札で平均が動きやすい点に注意してください。
            </p>
            <p>
              <span className="font-bold text-ink">クオーツ全体の上位は、F-22 ラプターやミルスペックです。</span>
              落札価格の上位20件のうち4件は、出品名にF-22 ラプターまたはミルスペックと書かれた品でした。通常モデルの目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">シリーズの行どうしで、同じ品が重なっています。</span>
              3000・3050シリーズの品は、ネイビーシールズの行にも数えられている場合があります。
            </p>
            <p>
              <span className="font-bold text-ink">8800シリーズと3500シリーズは、件数が少ないため掲載していません。</span>
              直近30日の落札は、8800シリーズが7件、3500シリーズが8件でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ルミノックス」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「LUMINOX」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ番号（3050・3001 のような番号）・型番（XS.3001.EVO.BO.S のような表記）・ケースや替えベルトの有無が書かれています。型番は裏蓋で確かめておくと、実売データとの照合がしやすくなります。電池切れの場合は、その旨を書き添えてください。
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
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
          <a href="/souba/casio/" className="btn-line">カシオの実売相場データ</a>
          <a href="/souba/corum/" className="btn-line">コルムの実売相場データ</a>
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
