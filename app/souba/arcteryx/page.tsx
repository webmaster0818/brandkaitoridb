import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アークテリクスの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アークテリクスのベータ・アルファ・アトム・ヴェイランス・マンティス（バックパック）・アロー22（バックパック）について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/arcteryx/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アークテリクス", item: `${SITE_URL}/souba/arcteryx/` },
  ],
};

// 実売データ（取得日2026年12月21日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1221c.json・build_kwexp_1222.py
const rows = [
  {
    "category": "ベータ",
    "count": "79件（直近30日）",
    "avg": "38,044円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5d9a1bca5bf/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%83%99%E3%83%BC%E3%82%BF/0/",
    "max": "147,003円",
    "maxNote": "Beta Insulated Jacket サイズM（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年10月28日"
  },
  {
    "category": "アルファ",
    "count": "73件（直近30日）",
    "avg": "37,547円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5a2a5eba5d5a5a1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1/0/",
    "max": "243,000円",
    "maxNote": "LEAF Alpha LT Jacket マルチカム柄 サイズS（出品名にカナダ製と表記・単品出品）。落札日2026年10月29日"
  },
  {
    "category": "アトム",
    "count": "71件（直近30日）",
    "avg": "32,967円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5a2a5c8a5e0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%82%A2%E3%83%88%E3%83%A0/0/",
    "max": "90,000円",
    "maxNote": "BEAMS別注 Atom AR Hoody サイズM（出品名に極美品と表記・単品出品）。同額の出品はフリマ出品のため除外。落札日2026年11月8日"
  },
  {
    "category": "ヴェイランス",
    "count": "44件（直近90日）",
    "avg": "24,803円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5f4a5a7a5a4a5e9a5f3a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%83%B4%E3%82%A7%E3%82%A4%E3%83%A9%E3%83%B3%E3%82%B9/0/",
    "max": "165,660円",
    "maxNote": "VEILANCE ダウンジャケット サイズM ブラック（中古・単品出品）。落札日2026年12月5日"
  },
  {
    "category": "マンティス（バックパック）",
    "count": "109件（直近90日）",
    "avg": "12,840円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5dea5f3a5c6a5a3a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%83%9E%E3%83%B3%E3%83%86%E3%82%A3%E3%82%B9/0/",
    "max": "93,500円",
    "maxNote": "BEAMS別注 Mantis 26 バックパック（単品出品）。落札日2026年7月19日"
  },
  {
    "category": "アロー22（バックパック）",
    "count": "20件（直近30日）",
    "avg": "7,517円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a1bca5afa5c6a5eaa5afa5b920a5a2a5eda1bc3232/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%BC%E3%82%AF%E3%83%86%E3%83%AA%E3%82%AF%E3%82%B9%20%E3%82%A2%E3%83%AD%E3%83%BC22/0/",
    "max": "33,550円",
    "maxNote": "BEAMS別注 ARRO 22 ブラック（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年11月20日"
  }
];

export default function ArcteryxSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アークテリクス" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ARC'TERYX</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アークテリクスの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アークテリクスは、ジャケットのベータとアルファの平均が3万円台後半で最も高く、バックパックは1万円前後でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（6項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いモデルにより直近30日または90日です。取得日はいずれも2026年12月21日です。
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
              <span className="font-bold text-ink">ジャケットは3万円台、バックパックは1万円前後です。</span>
              平均落札価格は、ベータ38,044円（直近30日79件）、アルファ37,547円（同73件）、アトム32,967円（同71件）、ヴェイランス24,803円（直近90日44件）、マンティス12,840円（直近90日109件）、アロー22 7,517円（直近30日20件）でした。ヴェイランスとマンティスは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">最高値の上位には、別注品と軍・法執行機関向けのラインが並びます。</span>
              アルファの243,000円はLEAF（軍・法執行機関向けのライン）の品、アトム・マンティス・アロー22の最高値はBEAMS別注の品でした。通常の品は平均を目安にしてください。
            </p>
            <p>
              <span className="font-bold text-ink">アトムの集計には、ヴェイランスの品が混ざっています。</span>
              アトムの落札価格の上位に、ヴェイランスのバッグやダウンジャケットが含まれていました。平均はその分高く出ている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「アークテリクス」とモデル名（ヴェイランスは「ヴェイランス」）を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、モデル名と種類（AR・SV・LT・Hoody など）・サイズ・色・別注の有無・国内正規品かどうかが書かれています。内側のタグでモデル名を確かめ、購入時のタグや付属品があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/the-north-face/" className="btn-line">ザ・ノース・フェイスの実売相場データ</a>
          <a href="/souba/canada-goose/" className="btn-line">カナダグースの実売相場データ</a>
          <a href="/souba/moncler/" className="btn-line">モンクレールの実売相場データ</a>
          <a href="/souba/supreme/" className="btn-line">シュプリームの実売相場データ</a>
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
