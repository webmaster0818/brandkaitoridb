import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ラルフローレンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ラルフローレンのポロベア・RRL デニムジャケット・ニット・ジャケット・ポロシャツについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する3社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/ralph-lauren/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ラルフローレン", item: `${SITE_URL}/souba/ralph-lauren/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221c.json・build_kwexp_1221c.py
const rows = [
  {
    "category": "ポロベア",
    "count": "188件（直近30日）",
    "avg": "8,428円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e9a5eba5d5a5eda1bca5eca5f320a5dda5eda5d9a5a2/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A9%E3%83%AB%E3%83%95%E3%83%AD%E3%83%BC%E3%83%AC%E3%83%B3%20%E3%83%9D%E3%83%AD%E3%83%99%E3%82%A2/0/",
    "max": "73,000円",
    "maxNote": "パープルレーベル カシミヤ100% ポロベアのニット（中古・単品出品）。これを上回る出品は、シュタイフとのコラボのぬいぐるみとフリマ出品のため除外。落札日2026年10月4日"
  },
  {
    "category": "RRL デニムジャケット",
    "count": "20件（直近30日）",
    "avg": "45,602円",
    "aucfanUrl": "https://aucfan.com/intro/q-~52524c20a5c7a5cba5e0a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/RRL%20%E3%83%87%E3%83%8B%E3%83%A0%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "198,000円",
    "maxNote": "RRL 1stタイプ デニムジャケット サイズM（世界100着限定と表記・新品・単品出品）。これを上回る出品は、デニムジャケットとジーンズのセットのため除外。落札日2026年9月11日"
  },
  {
    "category": "ニット",
    "count": "1,453件（直近30日）",
    "avg": "4,723円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e9a5eba5d5a5eda1bca5eca5f320a5cba5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A9%E3%83%AB%E3%83%95%E3%83%AD%E3%83%BC%E3%83%AC%E3%83%B3%20%E3%83%8B%E3%83%83%E3%83%88/0/",
    "max": "235,990円",
    "maxNote": "RRL ショールカラーカーディガン サイズM（中古・単品出品）。落札日2026年11月7日"
  },
  {
    "category": "ジャケット",
    "count": "1,146件（直近30日）",
    "avg": "10,043円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e9a5eba5d5a5eda1bca5eca5f320a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A9%E3%83%AB%E3%83%95%E3%83%AD%E3%83%BC%E3%83%AC%E3%83%B3%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "353,000円",
    "maxNote": "RRL スエードジャケット S〜M相当（中古・単品出品）。落札日2026年12月6日"
  },
  {
    "category": "ポロシャツ",
    "count": "347件（直近30日）",
    "avg": "3,787円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e9a5eba5d5a5eda1bca5eca5f320a5dda5eda5b7a5e3a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A9%E3%83%AB%E3%83%95%E3%83%AD%E3%83%BC%E3%83%AC%E3%83%B3%20%E3%83%9D%E3%83%AD%E3%82%B7%E3%83%A3%E3%83%84/0/",
    "max": "40,000円",
    "maxNote": "パープルレーベル コットンピケ ポロシャツ サイズL（新品・単品出品）。これを上回る出品は、すべてまとめ売りのため除外。落札日2026年8月11日"
  }
];

export default function RalphLaurenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ラルフローレン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — RALPH LAUREN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ラルフローレンの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ラルフローレンは、RRL（ダブルアールエル）のデニムジャケットの平均が最も高く、落札件数はニットが最多でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ラルフローレンの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／{r.max === "—" ? "単品の最高は確認できず" : `単品の最高 ${r.max}`}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ラルフローレンの買取を公式に案内している3社を見る</a></p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月21日です。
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
              <span className="font-bold text-ink">同じラルフローレンでも、ラインで平均が大きく違います。</span>
              直近30日の平均落札価格は、RRLのデニムジャケット45,602円（20件）、ジャケット10,043円（1,146件）、ポロベア8,428円（188件）、ニット4,723円（1,453件）、ポロシャツ3,787円（347件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">ニットとジャケットの最高値もRRLでした。</span>
              ニットの235,990円、ジャケットの353,000円は、いずれもRRLの品です。ポロ ラルフローレンの品を売る場合は、最高値ではなく平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">ポロシャツはまとめ売りが多い品目です。</span>
              ポロシャツの落札価格の上位は、24点や45点などのまとめ売りがほとんどでした。平均にもまとめ売りが含まれている可能性があり、1枚あたりの価格は平均より低くなることがあります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ラルフローレン」と品目名（RRLは「RRL」「デニムジャケット」）を含む落札をまとめたもので、子供服や別の品目が混ざる場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="ralph-lauren" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ライン名（RRL・パープルレーベル・ポロカントリーなど）・商品名・サイズ・年代・新品かどうかが書かれています。首元のタグでライン名を確かめ、購入時のタグや付属品があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。服に特有の買取条件と、服を取り扱う業者は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服・古着の買取ガイド</a>でまとめています。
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
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
          <a href="/souba/comme-des-garcons/" className="btn-line">コムデギャルソンの実売相場データ</a>
          <a href="/souba/foxey/" className="btn-line">フォクシーの実売相場データ</a>
          <a href="/souba/canada-goose/" className="btn-line">カナダグースの実売相場データ</a>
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
