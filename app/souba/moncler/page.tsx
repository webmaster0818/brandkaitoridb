import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "モンクレールの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "モンクレールのダウンジャケット・ダウンコート・ダウンベスト・マヤ・カーディガンについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/moncler/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "モンクレール", item: `${SITE_URL}/souba/moncler/` },
  ],
};

// 実売データ（取得日2026年12月3日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1203.json・sel_kwexp_1203.json
const rows = [
  {
    "category": "ダウンジャケット",
    "count": "812件（直近30日）",
    "avg": "58,880円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e2a5f3a5afa5eca1bca5eb20a5c0a5a6a5f3a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A2%E3%83%B3%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%20%E3%83%80%E3%82%A6%E3%83%B3%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "438,900円",
    "maxNote": "GEBROULAZ ラムスキン フーデッド ダウンジャケット（サイズ4・新品同様・単品出品）。これに次ぐ42万円の出品は2着セットのため除外。落札日2026年6月24日"
  },
  {
    "category": "ダウンコート",
    "count": "151件（直近30日）",
    "avg": "63,694円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e2a5f3a5afa5eca1bca5eb20a5c0a5a6a5f3a5b3a1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A2%E3%83%B3%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%20%E3%83%80%E3%82%A6%E3%83%B3%E3%82%B3%E3%83%BC%E3%83%88/0/",
    "max": "263,100円",
    "maxNote": "APHROTI ダウンコート（中古・単品出品）。落札日2026年9月14日"
  },
  {
    "category": "ダウンベスト",
    "count": "127件（直近30日）",
    "avg": "43,651円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e2a5f3a5afa5eca1bca5eb20a5c0a5a6a5f3a5d9a5b9a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A2%E3%83%B3%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%20%E3%83%80%E3%82%A6%E3%83%B3%E3%83%99%E3%82%B9%E3%83%88/0/",
    "max": "180,600円",
    "maxNote": "BUTOR ダウンベスト（中古・単品出品）。これを上回る出品は、ダウンジャケットとの兼用品とフリマ出品のため除外。落札日2026年9月24日"
  },
  {
    "category": "マヤ",
    "count": "39件（直近30日）",
    "avg": "111,409円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e2a5f3a5afa5eca1bca5eb20a5dea5e4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A2%E3%83%B3%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%20%E3%83%9E%E3%83%A4/0/",
    "max": "228,000円",
    "maxNote": "MAYA サイズ4 ホワイト（新品・国内正規品・単品出品）。落札日2026年10月9日"
  },
  {
    "category": "カーディガン",
    "count": "35件（直近30日）",
    "avg": "46,008円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5e2a5f3a5afa5eca1bca5eb20a5aba1bca5c7a5a3a5aca5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%A2%E3%83%B3%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%20%E3%82%AB%E3%83%BC%E3%83%87%E3%82%A3%E3%82%AC%E3%83%B3/0/",
    "max": "130,000円",
    "maxNote": "Moncler x Mercedes-Benz by NIGO スウェットカーディガン（新品・単品出品）。これを上回る出品は、ダウンコートとフリマ出品のため除外。落札日2026年9月2日"
  }
];

export default function MonclerSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "モンクレール" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MONCLER</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            モンクレールの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。モンクレールはダウンジャケットの落札件数が最も多く、平均が最も高いのはモデル名で集計したマヤでした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">モンクレールの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月3日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月3日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">マヤの平均は、ダウンジャケット全体の約1.9倍です。</span>
              直近30日の平均落札価格は、マヤ111,409円（39件）に対し、ダウンジャケット全体は58,880円（812件）でした。ダウンジャケット全体は年式や状態を問わない集計のため、モデル名が分かる品は、モデル名の集計と見比べると参考になります。
            </p>
            <p>
              <span className="font-bold text-ink">品目では、コート・ジャケット・カーディガン・ベストの順でした。</span>
              平均落札価格はダウンコート63,694円、ダウンジャケット58,880円、カーディガン46,008円、ダウンベスト43,651円です。ダウンベストとカーディガンは、ダウンジャケットとの兼用品や切り替えの品も同じ検索語に含まれます。
            </p>
            <p>
              <span className="font-bold text-ink">単品の最高値は、革や素材の違うモデルに偏っています。</span>
              ダウンジャケットの最高値438,900円はラムスキンのモデルで、平均の約7.5倍です。最高値は特定のモデル・状態で成立した1件であり、一般的な品の目安にはなりません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名・サイズ・購入した年とシーズン・国内正規品かどうか・タグの有無が書かれています。内側のタグに記載された型番とサイズ、購入時のレシートや紙タグを先に探しておくと、実売データとの照合がしやすくなります。クリーニングをした品は、その時期も控えておくと状態の説明に役立ちます。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。衣類を取り扱う業者は<a href="/ranking/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">業者の一覧比較表</a>の取扱ジャンル欄で確認できます。
          </p>
          <p>
            ダウン以外も含めたブランド服の売り方と、各社の公式サイトに記載された衣類の取扱条件は<a href="/guide/clothes/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド服の買取ガイド</a>にまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/houhou/" className="btn-gold">買取方法の選び方を読む</a>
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
          <a href="/souba/van-cleef-arpels/" className="btn-line">ヴァンクリーフ&アーペルの実売相場データ</a>
          <a href="/souba/burberry/" className="btn-line">バーバリーの実売相場データ</a>
          <a href="/souba/coach/" className="btn-line">コーチの実売相場データ</a>
          <a href="/souba/ferragamo/" className="btn-line">フェラガモの実売相場データ</a>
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
