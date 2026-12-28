import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "バカラの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "バカラのアルクール・マッセナ・ローハンなどについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/baccarat/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "バカラ", item: `${SITE_URL}/souba/baccarat/` },
  ],
};

// 実売データ（取得日2026年12月28日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1228b_baccarat.json・build_kwexp_1228.py
const rows = [
  {
    "category": "アルクール",
    "count": "411件",
    "avg": "14,769円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AB%E3%83%A9%20%E3%82%A2%E3%83%AB%E3%82%AF%E3%83%BC%E3%83%AB%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "70,500円",
    "maxNote": "バラスターベース（花瓶）高さ31.2cm。落札日2026年8月14日"
  },
  {
    "category": "マッセナ",
    "count": "287件",
    "avg": "12,519円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AB%E3%83%A9%20%E3%83%9E%E3%83%83%E3%82%BB%E3%83%8A%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "30,000円",
    "maxNote": "デキャンタ 箱入り（出品名に未使用と表記）。落札日2026年10月28日"
  },
  {
    "category": "ローハン",
    "count": "298件",
    "avg": "13,223円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AB%E3%83%A9%20%E3%83%AD%E3%83%BC%E3%83%8F%E3%83%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "45,650円",
    "maxNote": "赤被せのデキャンタ（出品名にオールドバカラと表記）。落札日2026年7月20日"
  },
  {
    "category": "ロックグラス全体",
    "count": "2,687件",
    "avg": "6,597円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AB%E3%83%A9%20%E3%83%AD%E3%83%83%E3%82%AF%E3%82%B0%E3%83%A9%E3%82%B9%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "145,000円",
    "maxNote": "クロムハーツとのコラボ クロスのロックグラス（出品名に美品と表記）。落札日2026年11月19日"
  },
  {
    "category": "花瓶（ベース）",
    "count": "439件",
    "avg": "23,167円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AB%E3%83%A9%20%E3%83%99%E3%83%BC%E3%82%B9%20%E8%8A%B1%E7%93%B6%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "301,000円",
    "maxNote": "セリメーヌ フラワーベース 高さ約37cm。落札日2026年7月9日"
  }
];

// 各社公式サイトを2026年12月28日に取得。「」内は原文（機械照合済み）
const quotes = [
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "source": "バカラの買取ページ",
    "items": [
      "中古品：「バカラのアイテムであれば、もちろん中古品でもお買取り可能です」",
      "空き瓶：「ブランデーなどの『瓶』に使用されている物は”空き瓶”であってもお買取りが可能です。」",
      "箱・シール：「箱やシールの有無で「新品」と「中古品」の判断基準にもなりますので、査定額に影響する場合が多くございます。」"
    ]
  }
];

export default function BaccaratSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "バカラ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — BACCARAT</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            バカラの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。バカラは、花瓶の平均が23,167円、アルクールが14,769円、ロックグラス全体が6,597円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">シリーズ・品目別の実売データ（5項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数と平均落札価格は、Yahoo!オークションの落札一覧に表示される「180日間の落札相場」の値です。最高落札価格は、同じ一覧を落札価格の高い順に確認し、複数点の出品・他ブランドの品・フリマ出品を除いた最上位です。取得日はいずれも2026年12月28日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>シリーズ・品目</th>
                <th>落札件数（180日間）</th>
                <th>平均落札価格</th>
                <th>最高落札価格（1点）</th>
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
            ※出典：Yahoo!オークション落札相場（各キーワードの落札一覧）。取得日：2026年12月28日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">いちばん件数が多いロックグラスは、平均が最も低い品目です。</span>
              ロックグラス全体の平均は6,597円（2,687件）で、アルクールの半分以下でした。シリーズ名が分かる品は、「バカラ グラス」ではなくシリーズ名で相場を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">マッセナとローハンの上位は、複数客の出品が大半です。</span>
              落札価格の上位50件のうち、マッセナは43件、ローハンは34件の出品名に、ペアや6客など複数の点数が書かれていました。平均は1客の価格ではなく、1回の落札の価格として読んでください。
            </p>
            <p>
              <span className="font-bold text-ink">デキャンタは、お酒の出品が混ざるため掲載していません。</span>
              「バカラ デキャンタ」で検索した上位50件のうち23件の出品名には、ルイ13世などのブランデーの名前がありました（空き瓶を含む）。未開栓の酒類と空のデキャンタでは価格が違い、平均が目安になりません。
            </p>
            <p>
              <span className="font-bold text-ink">花瓶の行には、ほかのブランドの品が一部含まれます。</span>
              上位50件のうち2件の出品名に、ラリックやマイセンの名前がありました。バカラの花瓶だけの平均とは、多少の差があります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「バカラ」と品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">バカラについて買取業者が公式に案内している内容</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトのレビュー掲載社のうち、公式サイトにバカラの扱いを書いている業者の記載です（2026年12月28日確認）。買取の可否と金額は、品物を見たうえで各社が決めます。
        </p>
        <QuoteTable rows={quotes} />
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・色・高さ・客数・赤い箱の有無が書かれています。底面の刻印を撮影し、口の部分に小さな欠けがないかを確かめておくと、査定時の行き違いを防げます。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。使用済み・箱なし・欠けの扱いは<a href="/guide/tableware/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド食器の買取ガイド</a>で5社を比べています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/tableware/" className="btn-gold">ブランド食器の買取ガイドを読む</a>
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
          <a href="/souba/wedgwood/" className="btn-line">ウェッジウッドの実売相場データ</a>
          <a href="/souba/herend/" className="btn-line">ヘレンドの実売相場データ</a>
          <a href="/souba/lladro/" className="btn-line">リヤドロの実売相場データ</a>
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
