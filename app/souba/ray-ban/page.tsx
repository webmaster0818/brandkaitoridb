import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "レイバンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "レイバンのウェイファーラー・アビエーター・クラブマスター・ラウンドメタル・ボシュロム（B＆L）製について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/ray-ban/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "レイバン", item: `${SITE_URL}/souba/ray-ban/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221c.json・build_kwexp_1221c.py
const rows = [
  {
    "category": "ウェイファーラー",
    "count": "303件（直近30日）",
    "avg": "7,586円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eca5a4a5d0a5f320a5a6a5a7a5a4a5d5a5a1a1bca5e9a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AC%E3%82%A4%E3%83%90%E3%83%B3%20%E3%82%A6%E3%82%A7%E3%82%A4%E3%83%95%E3%82%A1%E3%83%BC%E3%83%A9%E3%83%BC/0/",
    "max": "96,800円",
    "maxNote": "B&L（ボシュロム）USA製 ウェイファーラー 5022（中古・単品出品）。これを上回る出品は、2個セットのため除外。落札日2026年6月26日"
  },
  {
    "category": "アビエーター",
    "count": "204件（直近30日）",
    "avg": "14,439円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eca5a4a5d0a5f320a5a2a5d3a5a8a1bca5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AC%E3%82%A4%E3%83%90%E3%83%B3%20%E3%82%A2%E3%83%93%E3%82%A8%E3%83%BC%E3%82%BF%E3%83%BC/0/",
    "max": "344,300円",
    "maxNote": "B&L アビエーター（出品名に「GOLD 14K」の表記・中古・単品出品）。落札日2026年12月16日"
  },
  {
    "category": "クラブマスター",
    "count": "131件（直近30日）",
    "avg": "8,505円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eca5a4a5d0a5f320a5afa5e9a5d6a5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AC%E3%82%A4%E3%83%90%E3%83%B3%20%E3%82%AF%E3%83%A9%E3%83%96%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "35,500円",
    "maxNote": "メガクラブマスター RB0316S 調光レンズ（新品・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月1日"
  },
  {
    "category": "ラウンドメタル",
    "count": "35件（直近30日）",
    "avg": "6,477円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eca5a4a5d0a5f320a5e9a5a6a5f3a5c9a5e1a5bfa5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AC%E3%82%A4%E3%83%90%E3%83%B3%20%E3%83%A9%E3%82%A6%E3%83%B3%E3%83%89%E3%83%A1%E3%82%BF%E3%83%AB/0/",
    "max": "20,700円",
    "maxNote": "RB6465F 眼鏡フレーム（新品・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年9月8日"
  },
  {
    "category": "ボシュロム（B＆L）製",
    "count": "515件（直近30日）",
    "avg": "8,350円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eca5a4a5d0a5f320a5dca5b7a5e5a5eda5e0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AC%E3%82%A4%E3%83%90%E3%83%B3%20%E3%83%9C%E3%82%B7%E3%83%A5%E3%83%AD%E3%83%A0/0/",
    "max": "143,050円",
    "maxNote": "ザ・ジェネラル RB-50 50周年記念モデル（新品・単品出品）。これを上回る出品は、出品名からレイバンの品と判断できないため除外。落札日2026年10月11日"
  }
];

export default function RayBanSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "レイバン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — RAY-BAN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            レイバンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。レイバンは、平均が最も高いのはアビエーター、落札件数が最も多いのはボシュロム（B&amp;L）製と書かれた品でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月21日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月21日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">アビエーター以外の平均は6,000〜9,000円です。</span>
              直近30日の平均落札価格は、アビエーター14,439円（204件）、クラブマスター8,505円（131件）、ボシュロム製8,350円（515件）、ウェイファーラー7,586円（303件）、ラウンドメタル6,477円（35件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">アビエーターの平均は、高額な1件の影響を受けている可能性があります。</span>
              2026年12月16日に344,300円の落札がありました。この1件が集計に含まれている場合、204件の平均を約1,600円押し上げている計算です。
            </p>
            <p>
              <span className="font-bold text-ink">高値の品には、ボシュロム製が複数あります。</span>
              ウェイファーラーとアビエーターの最高値は、どちらも出品名にB&amp;L（ボシュロム）と書かれた品でした。一方、ボシュロム製全体の平均は8,350円で、ボシュロム製であれば高くなるとは限りません。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              1つの出品が複数の行に数えられている場合があります。ウェイファーラーには、スマートグラス「Ray-Ban Meta」も含まれていました。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名・型番（RB0316S のような番号）・レンズの色や調光の有無・サイズ・B&amp;L製かどうか・USA製かどうかが書かれています。テンプル（つる）の内側とレンズの刻印を確かめ、ケースや箱を一緒に用意しておくと、実売データとの照合がしやすくなります。度入りレンズに替えている場合は、査定の前に業者へ伝えてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。眼鏡・アイウェアを取扱品目に挙げている業者には<a href="/reviews/rinkan/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">RINKAN</a>や<a href="/reviews/brandcollect/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランドコレクト</a>があります。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/houhou/" className="btn-gold">出張・宅配・店頭買取の違いを読む</a>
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
          <a href="/souba/ralph-lauren/" className="btn-line">ラルフローレンの実売相場データ</a>
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
          <a href="/souba/margiela/" className="btn-line">メゾンマルジェラの実売相場データ</a>
          <a href="/souba/gucci/" className="btn-line">グッチの実売相場データ</a>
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
