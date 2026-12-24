import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "トミーヒルフィガーの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "トミーヒルフィガーのダウンジャケット・ジャケット・ニット・スウェット・シャツについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/tommy-hilfiger/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "トミーヒルフィガー", item: `${SITE_URL}/souba/tommy-hilfiger/` },
  ],
};

// 実売データ（取得日2026年12月25日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1225b.json・build_kwexp_1225b.py
const rows = [
  {
    "category": "ダウンジャケット",
    "count": "129件（直近30日）",
    "avg": "5,210円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c8a5dfa1bca5d2a5eba5d5a5a3a5aca1bc20a5c0a5a6a5f3a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%88%E3%83%9F%E3%83%BC%E3%83%92%E3%83%AB%E3%83%95%E3%82%A3%E3%82%AC%E3%83%BC%20%E3%83%80%E3%82%A6%E3%83%B3%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "50,000円",
    "maxNote": "メルセデスAMG F1チームの2023年支給品 ハイブリッドダウンジャケット サイズS（出品名に非売品・未使用と表記・単品出品）。落札日2026年11月17日"
  },
  {
    "category": "ジャケット",
    "count": "502件（直近30日）",
    "avg": "5,082円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c8a5dfa1bca5d2a5eba5d5a5a3a5aca1bc20a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%88%E3%83%9F%E3%83%BC%E3%83%92%E3%83%AB%E3%83%95%E3%82%A3%E3%82%AC%E3%83%BC%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "60,500円",
    "maxNote": "フラグメント（FRGMT）とのコラボ デニムジャケット サイズL（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年10月19日"
  },
  {
    "category": "ニット",
    "count": "306件（直近30日）",
    "avg": "2,542円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c8a5dfa1bca5d2a5eba5d5a5a3a5aca1bc20a5cba5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%88%E3%83%9F%E3%83%BC%E3%83%92%E3%83%AB%E3%83%95%E3%82%A3%E3%82%AC%E3%83%BC%20%E3%83%8B%E3%83%83%E3%83%88/0/",
    "max": "24,420円",
    "maxNote": "カシミヤのクルーネックニット 白（出品名に新品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月20日"
  },
  {
    "category": "スウェット",
    "count": "130件（直近30日）",
    "avg": "1,881円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c8a5dfa1bca5d2a5eba5d5a5a3a5aca1bc20a5b9a5a6a5a7a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%88%E3%83%9F%E3%83%BC%E3%83%92%E3%83%AB%E3%83%95%E3%82%A3%E3%82%AC%E3%83%BC%20%E3%82%B9%E3%82%A6%E3%82%A7%E3%83%83%E3%83%88/0/",
    "max": "14,990円",
    "maxNote": "裏微起毛のスウェットパーカー サイズXL 紺（出品名に新品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年11月14日"
  },
  {
    "category": "シャツ",
    "count": "511件（直近30日）",
    "avg": "1,322円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5c8a5dfa1bca5d2a5eba5d5a5a3a5aca1bc20a5b7a5e3a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%88%E3%83%9F%E3%83%BC%E3%83%92%E3%83%AB%E3%83%95%E3%82%A3%E3%82%AC%E3%83%BC%20%E3%82%B7%E3%83%A3%E3%83%84/0/",
    "max": "38,900円",
    "maxNote": "1998年 フェラーリF1チーム支給品のピットシャツ（出品名に非売品と表記・単品出品）。これを上回る出品は、まとめ売り・フリマ出品・別ブランドの品のため除外。落札日2026年10月21日"
  }
];

export default function TommyHilfigerSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "トミーヒルフィガー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — TOMMY HILFIGER</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            トミーヒルフィガーの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。トミーヒルフィガーは、ダウンジャケットとジャケットの平均が約5,000円で、ニットは約2,500円、シャツは約1,300円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月25日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月25日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は1,300円〜5,200円ほどです。</span>
              直近30日の平均落札価格は、ダウンジャケット5,210円（129件）、ジャケット5,082円（502件）、ニット2,542円（306件）、スウェット1,881円（130件）、シャツ1,322円（511件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">ジャケットの高値は、F1チームの支給品とコラボ品が目立ちます。</span>
              落札価格の上位20件のうち7件は、メルセデスAMG・キャデラック・フェラーリなどのF1チームに関係する品、3件はフラグメント（FRGMT）とのコラボ品でした。一般に販売された品の目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">シャツの上位は、フラグメントとのコラボ品とまとめ売りです。</span>
              上位20件のうち6件が、フラグメントとのコラボ品でした。古着のまとめ売りも10件あります。1点ずつの目安としては、平均の1,322円のほうが近くなります。
            </p>
            <p>
              <span className="font-bold text-ink">スウェットの上位は、新品と書かれた品が中心です。</span>
              上位20件のうち13件は、出品名に新品または未使用と書かれていました。着用した品の目安は、平均より低くなることもあります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「トミーヒルフィガー」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。トミージーンズなどの別ラインが含まれる場合もあります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、サイズ（日本サイズとUSAサイズの両方）・素材（カシミヤ・ツイードなど）・タグの有無・コラボ相手の名前が書かれています。USAモデルは同じ表記でも日本サイズより大きいことがあるため、着丈と身幅を測っておくと説明しやすくなります。1点ごとの平均が高くないので、査定に出す前に、送料や手数料、受け付けている点数も確かめてください。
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
          <a href="/souba/ralph-lauren/" className="btn-line">ラルフローレンの実売相場データ</a>
          <a href="/souba/lacoste/" className="btn-line">ラコステの実売相場データ</a>
          <a href="/souba/abercrombie/" className="btn-line">アバクロの実売相場データ</a>
          <a href="/souba/anna-sui/" className="btn-line">アナスイの実売相場データ</a>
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
