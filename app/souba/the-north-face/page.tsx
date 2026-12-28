import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ノースフェイスの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ノースフェイスのヌプシ・バルトロ・マウンテンライトジャケット・リュックについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、ザ・ノース・フェイスの買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/the-north-face/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ノースフェイス", item: `${SITE_URL}/souba/the-north-face/` },
  ],
};

// 実売データ（取得日2026年12月11日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1211.json・build_kwexp_1211.py
const rows = [
  {
    "category": "ヌプシ",
    "count": "755件（直近30日）",
    "avg": "8,494円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cea1bca5b9a5d5a5a7a5a4a5b920a5cca5d7a5b7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%BC%E3%82%B9%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9%20%E3%83%8C%E3%83%97%E3%82%B7/0/",
    "max": "216,700円",
    "maxNote": "シュプリームとのコラボ ラムスキン ヌプシジャケット（単品出品）。これを上回る出品はありません。通常のヌプシの目安にはなりません。落札日2026年10月24日"
  },
  {
    "category": "バルトロ",
    "count": "261件（直近30日）",
    "avg": "20,566円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cea1bca5b9a5d5a5a7a5a4a5b920a5d0a5eba5c8a5ed/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%BC%E3%82%B9%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9%20%E3%83%90%E3%83%AB%E3%83%88%E3%83%AD/0/",
    "max": "78,000円",
    "maxNote": "シュプリームとのコラボ STATUE PRINT バルトロ ダウンジャケット（未使用・タグ付き・単品出品）。これを上回る出品はフリマ出品のため除外。落札日2026年11月7日"
  },
  {
    "category": "マウンテンライトジャケット",
    "count": "87件（直近30日）",
    "avg": "18,716円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cea1bca5b9a5d5a5a7a5a4a5b920a5dea5a6a5f3a5c6a5f3a5e9a5a4a5c8a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%BC%E3%82%B9%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9%20%E3%83%9E%E3%82%A6%E3%83%B3%E3%83%86%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%88%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "56,000円",
    "maxNote": "マウンテンライトジャケット（単品出品）。落札日2026年12月9日"
  },
  {
    "category": "リュック",
    "count": "221件（直近30日）",
    "avg": "4,495円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5cea1bca5b9a5d5a5a7a5a4a5b920a5eaa5e5a5c3a5af/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%BC%E3%82%B9%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9%20%E3%83%AA%E3%83%A5%E3%83%83%E3%82%AF/0/",
    "max": "99,000円",
    "maxNote": "グッチとのコラボ バックパック 650288（中古・単品出品）。通常のリュックの目安にはなりません。落札日2026年11月18日"
  }
];

export default function TheNorthFaceSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ノースフェイス" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — THE NORTH FACE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ザ・ノース・フェイス（THE NORTH FACE）の買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ノースフェイスは、バルトロの平均が最も高く、直近30日の落札件数が最も多いのはヌプシでした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ノースフェイスの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ザ・ノース・フェイスの買取を公式に案内している4社を見る</a></p>
          </div>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月11日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月11日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均が最も高いのはバルトロ、件数が最も多いのはヌプシです。</span>
              直近30日の平均落札価格は、バルトロ20,566円（261件）、マウンテンライトジャケット18,716円（87件）、ヌプシ8,494円（755件）、リュック4,495円（221件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">単品の最高値は、コラボ品が占めています。</span>
              ヌプシ・バルトロの最高値はシュプリームとのコラボ品、リュックの最高値はグッチとのコラボ品です。コラボ品は通常のモデルと価格帯が大きく違うため、最高値は平均とあわせて見てください。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              オークファンの集計は出品名に「ノースフェイス」とモデル名・品目名を含む落札をまとめたもので、コラボ品や別モデルが含まれます。当サイトは集計に含まれる個々の出品の内訳を確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="the-north-face" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（ヌプシ・バルトロライトジャケットなど）・品番（ND92340・NP62550 のような番号）・サイズ・色・新品かどうかが書かれています。服の内側のタグに記載された品番とサイズを控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。衣類を取り扱う業者は<a href="/ranking/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">業者の一覧比較表</a>の取扱ジャンル欄で確認できます。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/ranking/" className="btn-gold">買取業者の一覧比較表を見る</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/supreme/" className="btn-line">シュプリームの実売相場データ</a>
          <a href="/souba/moncler/" className="btn-line">モンクレールの実売相場データ</a>
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
          <a href="/souba/armani/" className="btn-line">アルマーニの実売相場データ</a>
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
