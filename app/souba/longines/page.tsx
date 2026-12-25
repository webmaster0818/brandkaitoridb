import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ロンジンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ロンジンのドルチェヴィータ・アドミラル・コンクエスト・フラッグシップについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/longines/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ロンジン", item: `${SITE_URL}/souba/longines/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226a〜d.json・build_kwexp_1226.py
const rows = [
  {
    "category": "ドルチェヴィータ",
    "count": "49件（直近30日）",
    "avg": "52,277円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eda5f3a5b8a5f320a5c9a5eba5c1a5a7a5f4a5a3a1bca5bf/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%B3%E3%82%B8%E3%83%B3%20%E3%83%89%E3%83%AB%E3%83%81%E3%82%A7%E3%83%B4%E3%82%A3%E3%83%BC%E3%82%BF/0/",
    "max": "308,000円",
    "maxNote": "K18イエローゴールド ダイヤベゼル L5.166.7 クオーツ 社外ベルト（単品出品）。落札日2026年10月21日"
  },
  {
    "category": "アドミラル",
    "count": "77件（直近30日）",
    "avg": "48,916円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eda5f3a5b8a5f320a5a2a5c9a5dfa5e9a5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%B3%E3%82%B8%E3%83%B3%20%E3%82%A2%E3%83%89%E3%83%9F%E3%83%A9%E3%83%AB/0/",
    "max": "250,000円",
    "maxNote": "アドミラル ファイブスター ダイバー 自動巻き（出品名にオーバーホール済と表記・単品出品）。落札日2026年8月2日"
  },
  {
    "category": "コンクエスト",
    "count": "318件（直近30日）",
    "avg": "29,421円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eda5f3a5b8a5f320a5b3a5f3a5afa5a8a5b9a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%B3%E3%82%B8%E3%83%B3%20%E3%82%B3%E3%83%B3%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88/0/",
    "max": "1,632,600円",
    "maxNote": "コンクエスト イエローゴールド クオーツ（単品出品）。落札日2026年8月7日"
  },
  {
    "category": "フラッグシップ",
    "count": "184件（直近30日）",
    "avg": "15,768円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5eda5f3a5b8a5f320a5d5a5e9a5c3a5b0a5b7a5c3a5d7/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%B3%E3%82%B8%E3%83%B3%20%E3%83%95%E3%83%A9%E3%83%83%E3%82%B0%E3%82%B7%E3%83%83%E3%83%97/0/",
    "max": "287,800円",
    "maxNote": "18K無垢 手巻き Cal.5602（出品名に動作品と表記・単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年7月29日"
  }
];

export default function LonginesSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ロンジン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — LONGINES</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ロンジンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ロンジンは、ドルチェヴィータの平均が約5万2,000円、アドミラルが約4万9,000円、コンクエストが約2万9,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月26日です。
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
              <span className="font-bold text-ink">平均は1万6,000円〜5万2,000円ほどです。</span>
              直近30日の平均落札価格は、ドルチェヴィータ52,277円（49件）、アドミラル48,916円（77件）、コンクエスト29,421円（318件）、フラッグシップ15,768円（184件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">コンクエストの上位は、ハイドロコンクエストが中心です。</span>
              落札価格の上位20件のうち14件は、ダイバーズウォッチの「ハイドロコンクエスト」でした。ハイドロコンクエストだけの落札は直近30日で16件と少ないため、1つの行としては掲載していません。
            </p>
            <p>
              <span className="font-bold text-ink">金の品が、最高値を引き上げています。</span>
              コンクエスト・ドルチェヴィータ・フラッグシップの最高値は、いずれも金の品でした。ステンレスの品の目安は、最高値ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">アドミラルは、「ファイブスター」が目立ちます。</span>
              上位20件のうち6件は、出品名にファイブスター（FIVE STAR）と書かれた品でした。
            </p>
            <p>
              <span className="font-bold text-ink">マスターコレクションやスピリットは、件数が少ないため掲載していません。</span>
              直近30日の落札は、マスターコレクションが8件、スピリットとレジェンドダイバーが3件ずつでした。数件の落札で平均が大きく動くため、目安にならないと判断しました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ロンジン」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・型番（L3.779.4・L5.673.4 のような番号）・素材・自動巻きかクオーツか・箱や保証書の有無が書かれています。Lから始まる番号を裏蓋や保証書で確かめておくと、実売データとの照合がしやすくなります。オーバーホールの記録があれば、一緒に用意しておいてください。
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
          <a href="/souba/hamilton/" className="btn-line">ハミルトンの実売相場データ</a>
          <a href="/souba/seiko/" className="btn-line">セイコーの実売相場データ</a>
          <a href="/souba/omega/" className="btn-line">オメガの実売相場データ</a>
          <a href="/souba/gaga-milano/" className="btn-line">ガガミラノの実売相場データ</a>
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
