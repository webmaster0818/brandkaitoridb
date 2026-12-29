import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ベルルッティの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ベルルッティの財布・バッグ・靴・ベルトについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する3社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/berluti/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ベルルッティ", item: `${SITE_URL}/souba/berluti/` },
  ],
};

// 実売データ（取得日2026年12月6日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1206.json・collect_kwexp_1206b.json・build_kwexp_1206.py
const rows = [
  {
    "category": "財布",
    "count": "41件（直近30日）",
    "avg": "48,810円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d9a5eba5eba5c3a5c6a5a320bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%99%E3%83%AB%E3%83%AB%E3%83%83%E3%83%86%E3%82%A3%20%E8%B2%A1%E5%B8%83/0/",
    "max": "500,000円",
    "maxNote": "イタウバ ロングジップ アリゲーター（中古・単品出品）。落札日2026年7月3日"
  },
  {
    "category": "バッグ",
    "count": "59件（直近30日）",
    "avg": "127,687円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d9a5eba5eba5c3a5c6a5a320a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%99%E3%83%AB%E3%83%AB%E3%83%83%E3%83%86%E3%82%A3%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "839,300円",
    "maxNote": "アンジュール ミニ 2WAY クロコダイル（中古・単品出品）。落札日2026年11月14日"
  },
  {
    "category": "靴",
    "count": "29件（直近30日）",
    "avg": "32,912円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d9a5eba5eba5c3a5c6a5a320b7a4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%99%E3%83%AB%E3%83%AB%E3%83%83%E3%83%86%E3%82%A3%20%E9%9D%B4/0/",
    "max": "440,000円",
    "maxNote": "アレッサンドロ アリゲーターレザー シューズ（中古・単品出品）。落札日2026年9月3日"
  },
  {
    "category": "ベルト",
    "count": "9件（直近30日）",
    "avg": "46,862円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d9a5eba5eba5c3a5c6a5a320a5d9a5eba5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%99%E3%83%AB%E3%83%AB%E3%83%83%E3%83%86%E3%82%A3%20%E3%83%99%E3%83%AB%E3%83%88/0/",
    "max": "329,890円",
    "maxNote": "オルガ ゴールデンパティーヌ スクリットレザー ベルト（新品・単品出品）。落札日2026年10月31日"
  }
];

export default function BerlutiSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ベルルッティ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — BERLUTI</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ベルルッティの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ベルルッティは、バッグの平均が最も高く、落札件数もバッグが最も多い結果でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ベルルッティの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ベルルッティの買取を公式に案内している3社を見る</a></p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月6日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月6日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均が最も高いのはバッグです。</span>
              直近30日の平均落札価格は、バッグ127,687円（59件）、財布48,810円（41件）、ベルト46,862円（9件）、靴32,912円（29件）でした。ベルトは9件と少なく、1件の価格で平均が大きく動きます。
            </p>
            <p>
              <span className="font-bold text-ink">単品の最高値は、アリゲーターなどの素材の品に偏っています。</span>
              財布・バッグ・靴の最高値は、いずれもアリゲーターやクロコダイルの品です。カーフレザーの品が中心の平均とは別物として見てください。
            </p>
            <p>
              <span className="font-bold text-ink">靴は平均と最高値の差が最も大きい品目です。</span>
              靴の平均32,912円に対し、最高値は440,000円で約13倍です。落札一覧の上位には、特注品やパティーヌの色を指定した品が並んでいます。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="berluti" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名・素材（カーフ・スクリットレザー・アリゲーター）・パティーヌの色・サイズ・購入時の価格が書かれています。保存袋・箱・購入時の書類と、靴はサイズ表記を控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。バッグを取り扱う業者は<a href="/guide/bag/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">バッグの売り方ガイド</a>でまとめています。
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
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
          <a href="/souba/chloe/" className="btn-line">クロエの実売相場データ</a>
          <a href="/souba/givenchy/" className="btn-line">ジバンシィの実売相場データ</a>
          <a href="/souba/kate-spade/" className="btn-line">ケイトスペードの実売相場データ</a>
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
