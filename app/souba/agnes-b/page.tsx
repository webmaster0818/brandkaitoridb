import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アニエスベーの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アニエスベーのジャケット・コート・カーディガン・ニットについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/agnes-b/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アニエスベー", item: `${SITE_URL}/souba/agnes-b/` },
  ],
};

// 実売データ（取得日2026年12月24日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1224a〜d.json・build_kwexp_1224.py
const rows = [
  {
    "category": "ジャケット",
    "count": "65件（直近30日）",
    "avg": "8,227円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5cba5a8a5b9a5d9a1bc20a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8B%E3%82%A8%E3%82%B9%E3%83%99%E3%83%BC%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "104,800円",
    "maxNote": "アニエスベー オムのレザージャケット（ブルゾン）黒 1990年代（出品名に美品と表記・単品出品）。落札日2026年10月3日"
  },
  {
    "category": "コート",
    "count": "42件（直近30日）",
    "avg": "5,832円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5cba5a8a5b9a5d9a1bc20a5b3a1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8B%E3%82%A8%E3%82%B9%E3%83%99%E3%83%BC%20%E3%82%B3%E3%83%BC%E3%83%88/0/",
    "max": "35,910円",
    "maxNote": "agnes b. SPECIAL のフランス製レザーコート サイズ3 ブラック（単品出品）。落札日2026年8月10日"
  },
  {
    "category": "カーディガン",
    "count": "42件（直近30日）",
    "avg": "4,898円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5cba5a8a5b9a5d9a1bc20a5aba1bca5c7a5a3a5aca5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8B%E3%82%A8%E3%82%B9%E3%83%99%E3%83%BC%20%E3%82%AB%E3%83%BC%E3%83%87%E3%82%A3%E3%82%AC%E3%83%B3/0/",
    "max": "25,400円",
    "maxNote": "カーディガン サイズ3 ブラック レディース（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年10月5日"
  },
  {
    "category": "ニット",
    "count": "52件（直近30日）",
    "avg": "3,830円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5cba5a8a5b9a5d9a1bc20a5cba5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%83%8B%E3%82%A8%E3%82%B9%E3%83%99%E3%83%BC%20%E3%83%8B%E3%83%83%E3%83%88/0/",
    "max": "18,000円",
    "maxNote": "アニエスベー オムのファー ニットジャケット フランス製（単品出品）。これを上回る出品は、まとめ売りのため除外。落札日2026年12月19日"
  }
];

export default function AgnesBSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アニエスベー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — AGNES B.</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アニエスベーの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アニエスベーは、ジャケットの平均が約8,200円、コートが約5,800円で、カーディガンとニットは5,000円を下回りました。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月24日です。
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
              <span className="font-bold text-ink">平均は3,800円〜8,200円ほどです。</span>
              直近30日の平均落札価格は、ジャケット8,227円（65件）、コート5,832円（42件）、カーディガン4,898円（42件）、ニット3,830円（52件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">高値がつくのは、レザージャケットです。</span>
              ジャケットの落札価格の上位20件のうち16件は、出品名にレザーや羊革と書かれた品でした。平均はほかの素材のジャケットを含む数値なので、レザーの品は出典ページで同じ形の落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">オム（homme）やフランス製と書かれた品が、上位に目立ちます。</span>
              出品名には、1990年代の品・フランス製・黒タグといった表記が並びます。タグの表記を確かめてから照合してください。
            </p>
            <p>
              <span className="font-bold text-ink">バッグ・財布・腕時計は掲載していません。</span>
              落札価格の上位が、ほかのブランドを含むまとめ売りで占められていました。1点の目安にならないと判断しました（2026年12月23日に確認）。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「アニエスベー」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ライン（オム・スペシャルなど）・製造国・素材・サイズ（1・2・3 や 36・38 のような表記）が書かれています。内側のタグでこの4つを確かめておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/mackintosh/" className="btn-line">マッキントッシュの実売相場データ</a>
          <a href="/souba/anteprima/" className="btn-line">アンテプリマの実売相場データ</a>
          <a href="/souba/jil-sander/" className="btn-line">ジルサンダーの実売相場データ</a>
          <a href="/souba/comme-des-garcons/" className="btn-line">コムデギャルソンの実売相場データ</a>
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
