import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ミキモトの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ミキモトのパールネックレス・イヤリング・ピアス・指輪・ブローチについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する3社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/mikimoto/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ミキモト", item: `${SITE_URL}/souba/mikimoto/` },
  ],
};

// 実売データ（取得日2026年12月22日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1222b.json・_1222c.json・build_kwexp_1222b.py
const rows = [
  {
    "category": "パールネックレス",
    "count": "234件（直近90日）",
    "avg": "35,927円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5ada5e2a5c820a5d1a1bca5eba5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%82%AD%E3%83%A2%E3%83%88%20%E3%83%91%E3%83%BC%E3%83%AB%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "562,578円",
    "maxNote": "アコヤ真珠 ロングネックレス 8〜8.5mm 76cm K18WG（単品出品）。これを上回る出品は、ピアスとのセットのため除外。落札日2026年9月19日"
  },
  {
    "category": "イヤリング",
    "count": "68件（直近30日）",
    "avg": "32,075円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5ada5e2a5c820a5a4a5e4a5eaa5f3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%82%AD%E3%83%A2%E3%83%88%20%E3%82%A4%E3%83%A4%E3%83%AA%E3%83%B3%E3%82%B0/0/",
    "max": "1,650,000円",
    "maxNote": "ダイヤモンド一粒石のイヤリング K18WG（鑑定書付き・中古・単品出品）。落札日2026年8月18日"
  },
  {
    "category": "ピアス",
    "count": "53件（直近90日）",
    "avg": "74,678円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5ada5e2a5c820a5d4a5a2a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%82%AD%E3%83%A2%E3%83%88%20%E3%83%94%E3%82%A2%E3%82%B9/0/",
    "max": "360,600円",
    "maxNote": "Mコレクション ピアス 7.6mm（単品出品）。これを上回る出品は、ネックレスとのセットのため除外。落札日2026年8月10日"
  },
  {
    "category": "指輪",
    "count": "23件（直近30日）",
    "avg": "47,602円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5ada5e2a5c820bbd8ced8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%82%AD%E3%83%A2%E3%83%88%20%E6%8C%87%E8%BC%AA/0/",
    "max": "407,400円",
    "maxNote": "レ ペタル ドゥ ギンザ ダイヤモンドリング D0.39ct 11号 K18PG（単品出品）。落札日2026年10月20日"
  },
  {
    "category": "ブローチ",
    "count": "124件（直近30日）",
    "avg": "30,885円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5ada5e2a5c820a5d6a5eda1bca5c1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%82%AD%E3%83%A2%E3%83%88%20%E3%83%96%E3%83%AD%E3%83%BC%E3%83%81/0/",
    "max": "480,000円",
    "maxNote": "フラワー バロックパール デマントイドガーネット・ダイヤモンド K18WG ブローチ（中古・単品出品）。落札日2026年7月18日"
  }
];

export default function MikimotoSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ミキモト" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MIKIMOTO</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ミキモトの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ミキモトは、ピアスの平均が7万円台で最も高く、ほかの品目は3万〜4万円台でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ミキモトの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／{r.max === "—" ? "単品の最高は確認できず" : `単品の最高 ${r.max}`}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ミキモトの買取を公式に案内している3社を見る</a></p>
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月22日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月22日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は3万〜7万円台です。</span>
              平均落札価格は、ピアス74,678円（直近90日53件）、指輪47,602円（直近30日23件）、パールネックレス35,927円（直近90日234件）、イヤリング32,075円（直近30日68件）、ブローチ30,885円（直近30日124件）でした。ピアスとパールネックレスは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">イヤリングとピアスの集計には、ネックレスとのセットが含まれます。</span>
              落札価格の上位に、ネックレスとイヤリング・ピアスのセットが多く含まれていました。平均はその分高く出ている可能性があります。最高値の欄からは、セットの出品を除いています。
            </p>
            <p>
              <span className="font-bold text-ink">指輪は「指輪」の語で集計しました。</span>
              「リング」の語で集計するとイヤリングの出品が混ざるため、「指輪」の語で集計しています。それでも上位にタサキなど別のブランドの品が含まれていました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ミキモト」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="mikimoto" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、真珠の種類（アコヤ・南洋・黒蝶）・珠の大きさ（7.0〜7.5mm のような表記）・ネックレスの長さ・地金（K18・Pt など）・刻印が書かれています。留め具や裏側の刻印と珠の大きさを確かめ、箱やダイヤモンドの鑑定書があれば一緒に用意しておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。ジュエリーに特有の買取条件と、ジュエリーを取り扱う業者は<a href="/guide/jewelry/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ジュエリーの売り方ガイド</a>でまとめています。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/jewelry/" className="btn-gold">ジュエリーの売り方ガイドを読む</a>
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
          <a href="/souba/tiffany/" className="btn-line">ティファニーの実売相場データ</a>
          <a href="/souba/van-cleef-arpels/" className="btn-line">ヴァンクリーフ＆アーペルの実売相場データ</a>
          <a href="/souba/issey-miyake/" className="btn-line">イッセイミヤケの実売相場データ</a>
          <a href="/souba/longchamp/" className="btn-line">ロンシャンの実売相場データ</a>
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
