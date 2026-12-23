import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "リアルマッコイズの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "リアルマッコイズのA-2・フライトジャケット全体・ブコ（BUCO）・デッキジャケット・スウェットについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/real-mccoys/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "リアルマッコイズ", item: `${SITE_URL}/souba/real-mccoys/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224b・e〜h.json・build_kwexp_1224b.py
const rows = [
  {
    "category": "A-2",
    "count": "54件（直近30日）",
    "avg": "72,189円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5a2a5eba5dea5c3a5b3a5a4a5ba20412d32/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A4%E3%82%BA%20A-2/0/",
    "max": "250,000円",
    "maxNote": "A-2 ZEMKES WOLFPACK バックペイント サイズ44（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年12月13日"
  },
  {
    "category": "フライトジャケット全体",
    "count": "79件（直近30日）",
    "avg": "53,417円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5a2a5eba5dea5c3a5b3a5a4a5ba20a5d5a5e9a5a4a5c8a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A4%E3%82%BA%20%E3%83%95%E3%83%A9%E3%82%A4%E3%83%88%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "250,000円",
    "maxNote": "A-1 レザージャケット ディアスキン（鹿革）MJ18002 サイズ40 ブラウン（単品出品）。これを上回る出品は、フリマ出品のため除外。同じ25万円の落札にA-2の行の品がある。落札日2026年12月21日"
  },
  {
    "category": "ブコ（BUCO）",
    "count": "53件（直近30日）",
    "avg": "47,153円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5a2a5eba5dea5c3a5b3a5a4a5ba204255434f/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A4%E3%82%BA%20BUCO/0/",
    "max": "286,001円",
    "maxNote": "BUCO J-24L ダブルライダースジャケット サイズ40（出品名に美品と表記・単品出品）。落札日2026年11月8日"
  },
  {
    "category": "デッキジャケット",
    "count": "28件（直近30日）",
    "avg": "40,821円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5a2a5eba5dea5c3a5b3a5a4a5ba20a5c7a5c3a5ada5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A4%E3%82%BA%20%E3%83%87%E3%83%83%E3%82%AD%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "89,200円",
    "maxNote": "N-1 デッキジャケット カーキ サイズ44（出品名に美品と表記・単品出品）。これを上回る出品は、別ブランドの品・フリマ出品のため除外。落札日2026年11月18日"
  },
  {
    "category": "スウェット",
    "count": "67件（直近30日）",
    "avg": "7,804円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eaa5a2a5eba5dea5c3a5b3a5a4a5ba20a5b9a5a6a5a7a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A4%E3%82%BA%20%E3%82%B9%E3%82%A6%E3%82%A7%E3%83%83%E3%83%88/0/",
    "max": "50,499円",
    "maxNote": "JOE McCOY スナップボタン スウェットシャツ サイズXL（出品名に美品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月13日"
  }
];

export default function RealMccoysSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "リアルマッコイズ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — THE REAL McCOY’S</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            リアルマッコイズの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。リアルマッコイズは、A-2の平均が約7万2,000円、フライトジャケット全体が約5万3,000円で、スウェットは約7,800円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル・品目別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月24日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>モデル・品目</th>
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
              <span className="font-bold text-ink">アウターの平均は、4万円〜7万2,000円ほどです。</span>
              直近30日の平均落札価格は、A-2が72,189円（54件）、フライトジャケット全体が53,417円（79件）、ブコが47,153円（53件）、デッキジャケットが40,821円（28件）、スウェットが7,804円（67件）でした。A-2の品は「フライトジャケット全体」にも含まれる場合があります。
            </p>
            <p>
              <span className="font-bold text-ink">フライトジャケットの上位は、A-2とムートンのB-3・B-6です。</span>
              落札価格の上位20件のうち、出品名にA-2と書かれた品が8件、B-3またはB-6と書かれた品が8件ありました。
            </p>
            <p>
              <span className="font-bold text-ink">ブコは、革のライダースが価格を引き上げています。</span>
              上位20件のうち16件は、出品名にJ-24またはJ-100と書かれたライダースジャケットでした。ブコの行には、Tシャツやスウェットなどの衣類も含まれるため、平均はライダースの目安より低くなります。
            </p>
            <p>
              <span className="font-bold text-ink">「旧」と書かれた品も、同じ行に含まれます。</span>
              A-2の上位20件のうち4件は、出品名に「旧マッコイ」「旧リアルマッコイズ」などと書かれていました。製造時期の違う品が1つの平均にまとまっているため、出典ページで同じ時期・同じモデルの落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">デッキジャケットの行には、別ブランドの品が混ざっています。</span>
              上位20件のうち3件は、フリーホイーラーズの品でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。落札件数も28件と多くありません。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「リアルマッコイズ」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名（A-2・B-3・N-1・J-24 など）・品番（MJ19103 のような番号）・サイズ・革の種類（ホースハイド・ディアスキンなど）・状態が書かれています。内側のラベルでモデル名とサイズを確かめておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/dsquared2/" className="btn-line">ディースクエアードの実売相場データ</a>
          <a href="/souba/arcteryx/" className="btn-line">アークテリクスの実売相場データ</a>
          <a href="/souba/the-north-face/" className="btn-line">ザ・ノース・フェイスの実売相場データ</a>
          <a href="/souba/alden/" className="btn-line">オールデンの実売相場データ</a>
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
