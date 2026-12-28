import type { Metadata } from "next";
import { SOUBA_SUMMARY } from "../lib/soubaSummary";
import { SITE_URL } from "../lib/site";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ブランド相場一覧｜105ブランドの買取相場の目安と落札実績",
  description:
    "ブランド相場の一覧。ルイ・ヴィトン、エルメス、シャネル、ロレックスなど105ブランド（バッグ・財布・時計・ジュエリー・衣類など）の買取相場の目安を、実際に落札された価格をもとに掲載しています。データの集め方も公開しています。",
  alternates: { canonical: `${SITE_URL}/souba/` },
};

const method = [
  {
    step: "01",
    title: "実売価格の収集",
    body: "業者が掲げる「参考買取価格」ではなく、実際に売買が成立した価格のみを収集対象とします。収集にあたっては出典・収集期間・取得日を記録します。",
  },
  {
    step: "02",
    title: "データのクリーニング",
    body: "型番・状態の表記ゆれや、明らかな異常値（真贋不明・部品取りなど通常の売買と条件が異なる取引）を除外し、同じ条件同士で比較できる形に整えます。",
  },
  {
    step: "03",
    title: "レンジとして公開",
    body: "1点の事例を「相場」と呼ぶことはせず、件数・平均・最高値をレンジとして公開します。数値には必ず出典と取得日を添えます。",
  },
];

const brands2 = [
  { name: "ディオール", slug: "dior" },
  { name: "フェンディ", slug: "fendi" },
  { name: "ボッテガ・ヴェネタ", slug: "bottega-veneta" },
  { name: "ロエベ", slug: "loewe" },
  { name: "サンローラン", slug: "saint-laurent" },
  { name: "バレンシアガ", slug: "balenciaga" },
  { name: "ゴヤール", slug: "goyard" },
  { name: "ブルガリ", slug: "bvlgari" },
  { name: "タグホイヤー", slug: "tag-heuer" },
  { name: "グランドセイコー", slug: "grand-seiko" },
];

const brands3 = [
  { name: "バーバリー", slug: "burberry" },
  { name: "コーチ", slug: "coach" },
  { name: "フェラガモ", slug: "ferragamo" },
];

const brands4 = [
  { name: "IWC", slug: "iwc" },
  { name: "ブライトリング", slug: "breitling" },
  { name: "パネライ", slug: "panerai" },
  { name: "ショパール", slug: "chopard" },
  { name: "フランクミュラー", slug: "franck-muller" },
  { name: "チュードル", slug: "tudor" },
];

const brands5 = [
  { name: "モンクレール", slug: "moncler" },
  { name: "ヴァンクリーフ&アーペル", slug: "van-cleef-arpels" },
];

const brands6 = [
  { name: "クロムハーツ", slug: "chrome-hearts" },
  { name: "ベルルッティ", slug: "berluti" },
  { name: "クロエ", slug: "chloe" },
  { name: "ジバンシィ", slug: "givenchy" },
  { name: "ケイトスペード", slug: "kate-spade" },
];

const brands7 = [
  { name: "ヴィヴィアンウエストウッド", slug: "vivienne-westwood" },
  { name: "ヴァレンティノ", slug: "valentino" },
  { name: "アルマーニ", slug: "armani" },
  { name: "ゼニス", slug: "zenith" },
];

const brands8 = [
  { name: "ノースフェイス", slug: "the-north-face" },
  { name: "シュプリーム", slug: "supreme" },
];

const brands9 = [
  { name: "カナダグース", slug: "canada-goose" },
  { name: "リモワ", slug: "rimowa" },
];

const brands10 = [
  { name: "ラルフローレン", slug: "ralph-lauren" },
  { name: "レイバン", slug: "ray-ban" },
  { name: "コムデギャルソン", slug: "comme-des-garcons" },
  { name: "メゾンマルジェラ", slug: "margiela" },
  { name: "フォクシー", slug: "foxey" },
];

const brands11 = [
  { name: "アークテリクス", slug: "arcteryx" },
  { name: "ヨウジヤマモト", slug: "yohji-yamamoto" },
  { name: "ヒステリックグラマー", slug: "hysteric-glamour" },
  { name: "オールデン", slug: "alden" },
];

const brands12 = [
  { name: "ミキモト", slug: "mikimoto" },
  { name: "イッセイミヤケ", slug: "issey-miyake" },
  { name: "イルビゾンテ", slug: "il-bisonte" },
  { name: "ロンシャン", slug: "longchamp" },
  { name: "ディーゼル", slug: "diesel" },
];

const brands13 = [
  { name: "アバクロ", slug: "abercrombie" },
  { name: "レオナール", slug: "leonard" },
  { name: "マックスマーラ", slug: "max-mara" },
  { name: "ステラマッカートニー", slug: "stella-mccartney" },
  { name: "ステューシー", slug: "stussy" },
];

const brands14 = [
  { name: "ミナペルホネン", slug: "mina-perhonen" },
  { name: "ヴァレクストラ", slug: "valextra" },
  { name: "ジミーチュウ", slug: "jimmy-choo" },
  { name: "ジルサンダー", slug: "jil-sander" },
  { name: "ミュウミュウ", slug: "miu-miu" },
];

const brands15 = [
  { name: "アニエスベー", slug: "agnes-b" },
  { name: "アンテプリマ", slug: "anteprima" },
  { name: "マッキントッシュ", slug: "mackintosh" },
  { name: "ゼロハリバートン", slug: "zero-halliburton" },
];

const brands16 = [
  { name: "ディースクエアード", slug: "dsquared2" },
  { name: "リアルマッコイズ", slug: "real-mccoys" },
  { name: "セオリー", slug: "theory" },
  { name: "プリーツプリーズ", slug: "pleats-please" },
  { name: "ダンヒル", slug: "dunhill" },
];

const brands17 = [
  { name: "アンダーカバー", slug: "undercover" },
  { name: "テンダーロイン", slug: "tenderloin" },
  { name: "マルニ", slug: "marni" },
  { name: "ヴェルサーチ", slug: "versace" },
  { name: "ラコステ", slug: "lacoste" },
];

const brands18 = [
  { name: "トミーヒルフィガー", slug: "tommy-hilfiger" },
  { name: "アナスイ", slug: "anna-sui" },
];

const brands19 = [
  { name: "Gショック", slug: "g-shock" },
  { name: "ハミルトン", slug: "hamilton" },
  { name: "ガガミラノ", slug: "gaga-milano" },
  { name: "セイコー", slug: "seiko" },
  { name: "ロンジン", slug: "longines" },
];
const brands20 = [
  { name: "スウォッチ", slug: "swatch" },
  { name: "スタージュエリー", slug: "star-jewelry" },
  { name: "シチズン", slug: "citizen" },
  { name: "アガット", slug: "agete" },
];
const brands21 = [
  { slug: "casio", name: "カシオ" },
  { slug: "orient", name: "オリエント" },
  { slug: "rado", name: "ラドー" },
  { slug: "luminox", name: "ルミノックス" },
  { slug: "corum", name: "コルム" },
];

const brands22 = [
  { slug: "baccarat", name: "バカラ" },
  { slug: "wedgwood", name: "ウェッジウッド" },
  { slug: "herend", name: "ヘレンド" },
  { slug: "lladro", name: "リヤドロ" },
];

const brands23 = [
  { slug: "meissen", name: "マイセン" },
  { slug: "royal-copenhagen", name: "ロイヤルコペンハーゲン" },
  { slug: "noritake", name: "ノリタケ" },
];

const brands = [
  { name: "エルメス", slug: "hermes" },
  { name: "ルイヴィトン", slug: "louis-vuitton" },
  { name: "シャネル", slug: "chanel" },
  { name: "ロレックス", slug: "rolex" },
  { name: "オメガ", slug: "omega" },
  { name: "グッチ", slug: "gucci" },
  { name: "プラダ", slug: "prada" },
  { name: "セリーヌ", slug: "celine" },
  { name: "ティファニー", slug: "tiffany" },
  { name: "カルティエ", slug: "cartier" },
];

export default function SoubaPage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs items={[{ label: "実売相場" }]} />
          <p className="eyebrow mt-8 mb-4">MARKET DATA</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ブランド相場一覧（105ブランドの実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            当サイトの相場データは、業者の広告に載る「参考買取価格」ではなく、実際に売買が成立した価格だけを集計して作ります。第1弾10ブランド（2026年8月）に続き、第2弾10ブランド（2026年9月）、第3弾3ブランド・時計6ブランド・第5弾2ブランド・第6弾5ブランド・第7弾4ブランド・第8弾2ブランド・第9弾2ブランド・第10弾5ブランド・第11弾4ブランド・第12弾5ブランド・第13弾5ブランド・第14弾5ブランド・第15弾4ブランド・第16弾5ブランド・第17弾5ブランド・第18弾2ブランド・第19弾5ブランド・第20弾4ブランド・第21弾5ブランド・第22弾4ブランド・第23弾3ブランド（2026年11〜12月）を追加し、計105ブランドの実売データ（出典・取得日付き）を公開中です。データは定期的に再確認し、更新日を明記します。
          </p>
        </div>
      </section>

      {/* 計測方法 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-10">相場データの作り方</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {method.map((m) => (
            <div key={m.step} className="flex gap-5">
              <span className="serif text-3xl text-gold-soft leading-none">{m.step}</span>
              <div>
                <h3 className="text-base text-ink mb-2">{m.title}</h3>
                <p className="text-[0.86rem] leading-relaxed text-ink-soft">{m.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="note-box mt-10 max-w-3xl">
          <p className="font-bold text-ink mb-1">実売価格は買取価格そのものではありません</p>
          <p>
            実売価格は「市場でその品物がいくらで取引されたか」を示す物差しであり、買取業者の査定額はここから業者の利益や販売コストを差し引いた金額になります。実売レンジは「査定額が妥当かどうかを判断する基準」としてお使いください。
          </p>
        </div>
      </section>

      {/* 公開予定ブランド */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">第1弾の10ブランド（2026年8月取得）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            取引件数が多く相場の物差しとして需要の高い10ブランドです。数値は出典ページとの照合が完了したものだけを掲載しています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第2弾の10ブランド（2026年9月取得）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            バッグ主体の7ブランドに、ジュエリーと時計の3ブランドを加えました。第1弾と同じく、オークファンの集計値とYahoo!オークションの落札一覧を照合し、まとめ売り・他ブランド品を除いた単品の最高値だけを掲載しています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands2.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第3弾の3ブランド（2026年11月取得）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            コート・マフラー・バッグ・財布・靴の取引が多い3ブランドです。第1弾・第2弾と同じ方法で集計し、単品の最高値を特定できなかったカテゴリは「—」と表示しています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands3.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第4弾の6ブランド（2026年11〜12月取得・時計）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            時計6ブランドを、モデル（コレクション）別に集計しました。第1弾〜第3弾と同じ方法で、オークファンの集計値とYahoo!オークションの落札一覧を照合し、まとめ売り・他ブランド品・部品のみの出品・フリマ出品を除いた単品の最高値だけを掲載しています。集計値が表示されないモデルは「—」としています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands4.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第5弾の2ブランド（2026年12月取得・衣類とジュエリー）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            モンクレールとヴァンクリーフ&アーペルを、第1弾〜第4弾と同じ方法で品目別に集計しました。平均落札価格が得られない品目は「—」としています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands5.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第6弾の5ブランド（2026年12月取得・バッグ・財布・アクセサリー）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            クロムハーツ・ベルルッティ・クロエ・ジバンシィ・ケイトスペードを、第1弾〜第5弾と同じ方法で品目別に集計しました。単品の出品を確認できなかった品目の最高落札価格は「—」としています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands6.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第7弾の4ブランド（2026年12月取得・バッグ・衣類・アクセサリー・時計）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ヴィヴィアンウエストウッド・ヴァレンティノ・アルマーニ・ゼニスを、第1弾〜第6弾と同じ方法で品目別に集計しました。単品の出品を確認できなかった品目の最高落札価格は「—」としています。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands7.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第8弾の2ブランド（2026年12月取得・衣類・バッグ・帽子）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ノースフェイス・シュプリームを、第1弾〜第7弾と同じ方法で品目別に集計しました。集計に別ブランドの品が混ざり平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands8.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第9弾の2ブランド（2026年12月取得・ダウン・スーツケース）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            カナダグース・リモワを、第1弾〜第8弾と同じ方法でモデル別に集計しました。落札件数が少なく平均が目安にならないモデルは掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands9.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第10弾の5ブランド（2026年12月取得・衣類・サングラス）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ラルフローレン・レイバン・コムデギャルソン・メゾンマルジェラ・フォクシーを、第1弾〜第9弾と同じ方法で品目・モデル別に集計しました。落札件数が少ない項目や、価格の幅が大きすぎて平均が目安にならない項目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl">
            {brands10.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第11弾の4ブランド（2026年12月取得・アウトドア・衣類・靴）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            アークテリクス・ヨウジヤマモト・ヒステリックグラマー・オールデンを、第1弾〜第10弾と同じ方法で品目・モデル別に集計しました。落札上位がまとめ売りばかりで平均が目安にならないブランドは掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands11.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第12弾の5ブランド（2026年12月取得・ジュエリー・衣類・バッグ）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ミキモト・イッセイミヤケ・イルビゾンテ・ロンシャン・ディーゼルを、第1弾〜第11弾と同じ方法で品目・ライン別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands12.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第13弾の5ブランド（2026年12月取得・衣類・バッグ）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            アバクロ・レオナール・マックスマーラ・ステラマッカートニー・ステューシーを、第1弾〜第12弾と同じ方法で品目・ライン別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands13.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第14弾の5ブランド（2026年12月取得・衣類・バッグ・靴）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ミナペルホネン・ヴァレクストラ・ジミーチュウ・ジルサンダー・ミュウミュウを、第1弾〜第13弾と同じ方法で品目・ライン別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands14.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第15弾の4ブランド（2026年12月取得・衣類・バッグ・スーツケース）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            アニエスベー・アンテプリマ・マッキントッシュ・ゼロハリバートンを、第1弾〜第14弾と同じ方法で品目・ライン別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands15.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第16弾の5ブランド（2026年12月取得・衣類・ライター・革小物）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            ディースクエアード・リアルマッコイズ・セオリー・プリーツプリーズ・ダンヒルを、第1弾〜第15弾と同じ方法で品目・モデル別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands16.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第17弾の5ブランド（2026年12月取得・衣類・バッグ・アクセサリー）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            アンダーカバー・テンダーロイン・マルニ・ヴェルサーチ・ラコステを、第1弾〜第16弾と同じ方法で品目・モデル別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands17.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第18弾の2ブランド（2026年12月取得・衣類・財布・バッグ）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            トミーヒルフィガー・アナスイを、第1弾〜第17弾と同じ方法で品目・モデル別に集計しました。落札上位がまとめ売りばかりで平均が目安にならない品目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands18.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第19弾の5ブランド（2026年12月取得・時計）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            Gショック・ハミルトン・ガガミラノ・セイコー・ロンジンを、第1弾〜第18弾と同じ方法でモデル・シリーズ別に集計しました。落札件数が少なく平均が目安にならないモデルは掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands19.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第20弾の4ブランド（2026年12月取得・時計とジュエリー）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            スウォッチ・スタージュエリー・シチズン・アガットを、第1弾〜第19弾と同じ方法でモデル・シリーズ・品目別に集計しました。落札件数が少なく平均が目安にならない項目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands20.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第21弾の5ブランド（2026年12月取得・時計）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            カシオ・オリエント・ラドー・ルミノックス・コルムを、第1弾〜第20弾と同じ方法でモデル・シリーズ・品目別に集計しました。落札件数が少なく平均が目安にならない項目は掲載していません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands21.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第22弾の4ブランド（2026年12月取得・食器・陶磁器）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            バカラ・ウェッジウッド・ヘレンド・リヤドロを、シリーズ・モチーフ別に集計しました。この4ブランドの件数と平均は、Yahoo!オークションの落札一覧に表示される180日間の値です。集計期間が違うため、ほかのブランドの件数とは単純に比べられません。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands22.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
          <h2 className="rule-gold text-2xl text-ink mt-14 mb-4">第23弾の3ブランド（2026年12月取得・食器）</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            マイセン・ロイヤルコペンハーゲン・ノリタケを、シリーズ・品目別に集計しました。件数と平均は第22弾と同じく、Yahoo!オークションの落札一覧に表示される180日間の値です。
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 max-w-4xl">
            {brands23.map((b) => (
              <li key={b.slug} className="flex items-baseline gap-2.5 text-[0.92rem] text-ink-soft">
                <span className="text-gold text-[0.7rem] shrink-0">◆</span>
                <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                  {b.name}の実売相場データ
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* 105ブランドの一覧表 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">105ブランドの最高落札価格一覧</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-6">
          各ブランドページに掲載している実売データのうち、<strong>単品で最も高かった落札価格</strong>を1行ずつまとめました。
          まとめ売り・他ブランド品の混在・フリマ出品を除いた単品出品だけを対象にしています。
          件数・平均落札価格・出典リンクはブランドごとのページに掲載しています。
          <strong>落札価格は買取査定額ではありません</strong>。査定額はここから業者の利益や販売コストを差し引いた金額になります。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[0.9rem]">
            <thead>
              <tr className="bg-ivory-deep">
                <th className="border border-line px-3 py-2 text-left">ブランド</th>
                <th className="border border-line px-3 py-2 text-left">最高だった品目</th>
                <th className="border border-line px-3 py-2 text-left whitespace-nowrap">単品最高落札価格</th>
                <th className="border border-line px-3 py-2 text-left whitespace-nowrap">取得日</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {SOUBA_SUMMARY.map((b) => (
                <tr key={b.slug}>
                  <td className="border border-line px-3 py-2">
                    <a href={`/souba/${b.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">{b.name}</a>
                    <span className="block text-xs text-muted">{b.cats.join("・")}</span>
                  </td>
                  <td className="border border-line px-3 py-2">{b.topCat}</td>
                  <td className="border border-line px-3 py-2 whitespace-nowrap">{b.topMax}</td>
                  <td className="border border-line px-3 py-2 whitespace-nowrap">{b.fetchedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {/* 検証ポリシー導線 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <div className="max-w-3xl">
          <h2 className="rule-gold text-2xl text-ink mb-6">数値の裏付けについて</h2>
          <p className="text-[0.92rem] leading-relaxed text-ink-soft mb-8">
            当サイトが「どのようなデータを使い、どのような場合に数値を掲載しないか」は検証ポリシーとして明文化しています。相場データを読む前に一度ご覧ください。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/verification-policy/" className="btn-gold">検証ポリシーを読む</a>
            <a href="/guide/" className="btn-line">売り方ガイドを読む</a>
          </div>
        </div>
      </section>
    </main>
  );
}
