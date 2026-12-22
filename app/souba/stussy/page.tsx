import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ステューシーの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ステューシーのジャケット・Tシャツ・パーカー・キャップについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/stussy/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ステューシー", item: `${SITE_URL}/souba/stussy/` },
  ],
};

// 実売データ（取得日2026年12月23日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1223a〜c.json・build_kwexp_1223.py
const rows = [
  {
    "category": "ジャケット",
    "count": "152件（直近30日）",
    "avg": "16,696円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5c6a5e5a1bca5b7a1bc20a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%83%86%E3%83%A5%E3%83%BC%E3%82%B7%E3%83%BC%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "580,000円",
    "maxNote": "カーハートのデトロイトジャケット 刺繍ロゴ（出品名に1990年代と表記・単品出品）。落札日2026年9月1日"
  },
  {
    "category": "Tシャツ",
    "count": "253件（直近30日）",
    "avg": "6,500円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5c6a5e5a1bca5b7a1bc2054a5b7a5e3a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%83%86%E3%83%A5%E3%83%BC%E3%82%B7%E3%83%BC%20T%E3%82%B7%E3%83%A3%E3%83%84/0/",
    "max": "350,000円",
    "maxNote": "オールドステューシー TOYODA Tシャツ サイズL（出品名に1980年代と表記・単品出品）。落札日2026年8月8日"
  },
  {
    "category": "パーカー",
    "count": "143件（直近30日）",
    "avg": "6,399円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5c6a5e5a1bca5b7a1bc20a5d1a1bca5aba1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%83%86%E3%83%A5%E3%83%BC%E3%82%B7%E3%83%BC%20%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/0/",
    "max": "78,300円",
    "maxNote": "オールドステューシー 黒タグ スウェットパーカー（出品名に1980年代・USA製と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年9月9日"
  },
  {
    "category": "キャップ",
    "count": "108件（直近30日）",
    "avg": "3,943円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b9a5c6a5e5a1bca5b7a1bc20a5ada5e3a5c3a5d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B9%E3%83%86%E3%83%A5%E3%83%BC%E3%82%B7%E3%83%BC%20%E3%82%AD%E3%83%A3%E3%83%83%E3%83%97/0/",
    "max": "99,800円",
    "maxNote": "1980年代と表記されたキャップ（単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月10日"
  }
];

export default function StussySoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ステューシー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — STUSSY</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ステューシーの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ステューシーは、平均は3,000円台〜1万円台ですが、1980〜1990年代の古い品に10万円を超える落札がありました。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ（4項目）</h2>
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
              <span className="font-bold text-ink">平均は3,900円〜1万7,000円ほどです。</span>
              直近30日の平均落札価格は、ジャケット16,696円（152件）、Tシャツ6,500円（253件）、パーカー6,399円（143件）、キャップ3,943円（108件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">年代によって価格が大きく変わります。</span>
              落札価格の上位には、出品名に「OLD STUSSY」「80s」「90s」と書かれた古い品が多く並びます。最高値は平均の約12〜54倍でした。近年の品は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">ジャケットの上位には、コラボ品が含まれます。</span>
              ジャケットの上位には、カーハートやジュンヤ ワタナベ マンなど、ほかのブランドとのコラボ品が並んでいました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ステューシー」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、タグの色（黒タグ・紺タグ・白タグなど）・年代・製造国（USA製など）・プリントの柄・サイズが書かれています。首元や内側のタグの色と製造国を確かめ、写真に残しておくと、実売データとの照合がしやすくなります。古いタグの品は、古着の取り扱いがある業者にも査定を依頼してください。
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
          <a href="/souba/abercrombie/" className="btn-line">アバクロの実売相場データ</a>
          <a href="/souba/supreme/" className="btn-line">シュプリームの実売相場データ</a>
          <a href="/souba/the-north-face/" className="btn-line">ザ・ノース・フェイスの実売相場データ</a>
          <a href="/souba/hysteric-glamour/" className="btn-line">ヒステリックグラマーの実売相場データ</a>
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
