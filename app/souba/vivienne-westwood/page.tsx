import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ヴィヴィアンウエストウッドの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ヴィヴィアンウエストウッドのバッグ・財布・ネックレス・リングについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、ヴィヴィアン・ウエストウッドの買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/vivienne-westwood/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ヴィヴィアンウエストウッド", item: `${SITE_URL}/souba/vivienne-westwood/` },
  ],
};

// 実売データ（取得日2026年12月6日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1206c.json・build_kwexp_1206c.py
const rows = [
  {
    "category": "バッグ",
    "count": "133件（直近30日）",
    "avg": "12,842円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a3a5f4a5a3a5a2a5f3a5a6a5a8a5b9a5c8a5a6a5c3a5c920a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A3%E3%82%A2%E3%83%B3%E3%82%A6%E3%82%A8%E3%82%B9%E3%83%88%E3%82%A6%E3%83%83%E3%83%89%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "100,000円",
    "maxNote": "ショルダーバッグ（単品出品）。落札日2026年8月23日"
  },
  {
    "category": "財布",
    "count": "272件（直近30日）",
    "avg": "7,277円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a3a5f4a5a3a5a2a5f3a5a6a5a8a5b9a5c8a5a6a5c3a5c920bae2c9db/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A3%E3%82%A2%E3%83%B3%E3%82%A6%E3%82%A8%E3%82%B9%E3%83%88%E3%82%A6%E3%83%83%E3%83%89%20%E8%B2%A1%E5%B8%83/0/",
    "max": "36,000円",
    "maxNote": "がま口 二つ折り財布（新品未使用・単品出品）。これを上回る出品は、複数ブランドのまとめ売りとフリマ出品のため除外。落札日2026年9月29日"
  },
  {
    "category": "ネックレス",
    "count": "300件（直近90日）",
    "avg": "8,079円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a3a5f4a5a3a5a2a5f3a5a6a5a8a5b9a5c8a5a6a5c3a5c920a5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A3%E3%82%A2%E3%83%B3%E3%82%A6%E3%82%A8%E3%82%B9%E3%83%88%E3%82%A6%E3%83%83%E3%83%89%20%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "324,500円",
    "maxNote": "プラチナオーブライター ネックレス（限定品・単品出品）。落札日2026年10月21日"
  },
  {
    "category": "リング",
    "count": "56件（直近30日）",
    "avg": "18,615円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a3a5f4a5a3a5a2a5f3a5a6a5a8a5b9a5c8a5a6a5c3a5c920a5eaa5f3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A3%E3%82%A2%E3%83%B3%E3%82%A6%E3%82%A8%E3%82%B9%E3%83%88%E3%82%A6%E3%83%83%E3%83%89%20%E3%83%AA%E3%83%B3%E3%82%B0/0/",
    "max": "119,800円",
    "maxNote": "1980年代 ハンドメイド アーマーリング（単品出品）。落札日2026年11月21日"
  }
];

// 宅配買取の対応業者（reviews.ts の公式確認済みデータから抽出）
// 宅配を一時停止中・買取サイトがメンテナンス中の業者は除く。再開を確認したら外す
const TAKUHAI_PAUSED = ["reclo"];
const takuhai = REVIEWS.filter(
  (r) =>
    r.methods.includes("宅配") &&
    !TAKUHAI_PAUSED.includes(r.slug) &&
    r.genres.some((g) => /服|衣料|衣類|アパレル|古着/.test(g)) &&
    r.genres.some((g) => /アクセサリー|ジュエリー|宝飾/.test(g))
);

export default function VivienneWestwoodSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ヴィヴィアンウエストウッド" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — VIVIENNE WESTWOOD</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ヴィヴィアン・ウエストウッドの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ヴィヴィアンウエストウッドは、リングの平均が最も高く、直近30日の落札件数が最も多いのは財布でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ヴィヴィアン・ウエストウッドの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ヴィヴィアン・ウエストウッドの買取を公式に案内している4社を見る</a></p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月6日です。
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
              <span className="font-bold text-ink">平均が最も高いのはリングです。</span>
              直近30日の平均落札価格は、リング18,615円（56件）、バッグ12,842円（133件）、財布7,277円（272件）でした。ネックレスは直近90日の集計で8,079円（300件）と、集計期間が他の品目と違います。
            </p>
            <p>
              <span className="font-bold text-ink">財布は、落札価格の上位をまとめ売りが占めています。</span>
              財布の落札価格の上位は複数ブランドのまとめ売りが多く、単品の最高値は36,000円（新品未使用）でした。平均7,277円とあわせて見てください。
            </p>
            <p>
              <span className="font-bold text-ink">ネックレスの最高値は、限定品の1件です。</span>
              ネックレスの最高値324,500円は平均の約40倍で、限定品のオーブライター ネックレスの1件です。一般的なオーブ ネックレスの目安にはなりません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="vivienne-westwood" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（オーブ・アーマーリングなど）・素材（シルバー・ゴールドメッキ）・年代・限定品かどうかが書かれています。保存袋・箱・ギャランティーカードと、リングはサイズ（号数）を控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。アクセサリー・ジュエリーを取り扱う業者は<a href="/ranking/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">業者の一覧比較表</a>の取扱ジャンル欄で確認できます。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/ranking/" className="btn-gold">買取業者の一覧比較表を見る</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 宅配買取に対応している業者 */}
      <section id="takuhai" className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">ヴィヴィアン・ウエストウッドを宅配買取で売るときの業者選び</h2>
        <p className="max-w-3xl text-[0.92rem] leading-loose text-ink-soft mb-6">
          当サイトの業者レビュー{REVIEWS.length}社のうち、公式サイトで宅配買取の案内があり、洋服とアクセサリー・ジュエリーの両方を取扱ジャンルに挙げているのは次の{takuhai.length}社です（宅配を一時停止している業者などは除いています）。バッグ・財布・アクセサリー・洋服を1箱にまとめて送りたいときの候補になります。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[640px]">
            <thead>
              <tr>
                <th>業者</th>
                <th>対応する買取方法</th>
                <th>主な取扱ジャンル（公式の記載）</th>
                <th>公式の確認日</th>
              </tr>
            </thead>
            <tbody>
              {takuhai.map((r) => (
                <tr key={r.slug}>
                  <td className="font-bold">
                    <a href={`/reviews/${r.slug}/`} className="text-gold underline underline-offset-2">{r.name}</a>
                  </td>
                  <td>{["宅配", "出張", "店頭"].filter((m) => r.methods.includes(m)).join("・")}</td>
                  <td>{r.genres.join("、")}</td>
                  <td className="whitespace-nowrap">{r.confirmedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-[0.85rem] leading-relaxed text-muted">
          ※取扱ジャンルでの抽出です。各社がヴィヴィアン・ウエストウッドを買取対象にしているかは、当サイトでは1社ずつ確認していません。申し込み前に公式サイトの取扱ブランドをご確認ください。
        </p>
        <p className="mt-4 max-w-3xl text-[0.92rem] leading-loose text-ink-soft">
          送料・査定料・返送料の扱いは業者によって例外があります。金額に納得できず返送を頼む場合の送料は、各業者のレビューで確認してから送ってください。宅配・出張・店頭の違いは<a href="/guide/houhou/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">買取方法の比較ガイド</a>にまとめています。
        </p>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/valentino/" className="btn-line">ヴァレンティノの実売相場データ</a>
          <a href="/souba/chloe/" className="btn-line">クロエの実売相場データ</a>
          <a href="/souba/chrome-hearts/" className="btn-line">クロムハーツの実売相場データ</a>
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
