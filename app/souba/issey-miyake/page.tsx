import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "イッセイミヤケの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "イッセイミヤケのバオバオ（BAO BAO）・オム プリッセ・ジャケット・ワンピースについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、イッセイミヤケの買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/issey-miyake/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "イッセイミヤケ", item: `${SITE_URL}/souba/issey-miyake/` },
  ],
};

// 実売データ（取得日2026年12月22日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1222b.json・_1222c.json・build_kwexp_1222b.py
const rows = [
  {
    "category": "バオバオ（BAO BAO）",
    "count": "49件（直近30日）",
    "avg": "16,513円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5d0a5aaa5d0a5aa20a5a4a5c3a5bba5a4a5dfa5e4a5b1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%90%E3%82%AA%E3%83%90%E3%82%AA%20%E3%82%A4%E3%83%83%E3%82%BB%E3%82%A4%E3%83%9F%E3%83%A4%E3%82%B1/0/",
    "max": "76,000円",
    "maxNote": "クリスタルマット 2WAY ハンドバッグ（出品名に未使用保管と表記・単品出品）。落札日2026年10月19日"
  },
  {
    "category": "オム プリッセ",
    "count": "36件（直近30日）",
    "avg": "25,944円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5aaa5e0a5d7a5eaa5c3a5bb20a5a4a5c3a5bba5a4a5dfa5e4a5b1/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AA%E3%83%A0%E3%83%97%E3%83%AA%E3%83%83%E3%82%BB%20%E3%82%A4%E3%83%83%E3%82%BB%E3%82%A4%E3%83%9F%E3%83%A4%E3%82%B1/0/",
    "max": "100,045円",
    "maxNote": "WOOL LIKE LIGHT プリーツコート（単品出品）。落札日2026年10月2日"
  },
  {
    "category": "ジャケット",
    "count": "140件（直近30日）",
    "avg": "15,522円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a4a5c3a5bba5a4a5dfa5e4a5b120a5b8a5e3a5b1a5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A4%E3%83%83%E3%82%BB%E3%82%A4%E3%83%9F%E3%83%A4%E3%82%B1%20%E3%82%B8%E3%83%A3%E3%82%B1%E3%83%83%E3%83%88/0/",
    "max": "176,660円",
    "maxNote": "1980年代の筆タグ 羊革レザージャケット サイズM（単品出品）。これを上回る出品は、A-POC ABLE（エイポック エイブル）の品で、いずれもフリマ出品のため除外。落札日2026年11月10日"
  },
  {
    "category": "ワンピース",
    "count": "202件（直近90日）",
    "avg": "22,853円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a4a5c3a5bba5a4a5dfa5e4a5b120a5efa5f3a5d4a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A4%E3%83%83%E3%82%BB%E3%82%A4%E3%83%9F%E3%83%A4%E3%82%B1%20%E3%83%AF%E3%83%B3%E3%83%94%E3%83%BC%E3%82%B9/0/",
    "max": "330,660円",
    "maxNote": "プリーツプリーズ ノースリーブワンピース サイズ3（単品出品）。落札日2026年10月27日"
  }
];

export default function IsseyMiyakeSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "イッセイミヤケ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ISSEY MIYAKE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            イッセイミヤケの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。イッセイミヤケは、オム プリッセの平均が最も高く、ほかの品目は1万円台〜2万円台でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">イッセイミヤケの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／{r.max === "—" ? "単品の最高は確認できず" : `単品の最高 ${r.max}`}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">イッセイミヤケの買取を公式に案内している4社を見る</a></p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目・ライン別の実売データ（4項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目・ラインにより直近30日または90日です。取得日はいずれも2026年12月22日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>品目・ライン</th>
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
              <span className="font-bold text-ink">平均は1万5,000〜2万6,000円ほどです。</span>
              平均落札価格は、オム プリッセ25,944円（直近30日36件）、ワンピース22,853円（直近90日202件）、バオバオ16,513円（直近30日49件）、ジャケット15,522円（直近30日140件）でした。ワンピースは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">ジャケットとワンピースの上位には、A-POC ABLE の新品が多く並びます。</span>
              ジャケットとワンピースの落札価格の上位は、A-POC ABLE（エイポック エイブル）の新品で、ほとんどがフリマ出品でした。最高値の欄からはフリマ出品を除いています。
            </p>
            <p>
              <span className="font-bold text-ink">ワンピースの集計には、まとめ売りが含まれます。</span>
              ワンピースの上位に、プリーツプリーズなどの衣類16〜19点のまとめ売りが含まれていました。1点あたりの価格は平均より低くなることがあります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「イッセイミヤケ」と品目名・ライン名を含む落札をまとめたもので、プリーツプリーズやA-POC ABLE などのラインも含まれます。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="issey-miyake" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、ライン名（オム プリッセ・プリーツプリーズ・バオバオなど）・品番（HP23JA170・PP97-JH072 のような番号）・シーズン・サイズ・色が書かれています。内側のタグで品番とサイズを確かめておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/yohji-yamamoto/" className="btn-line">ヨウジヤマモトの実売相場データ</a>
          <a href="/souba/comme-des-garcons/" className="btn-line">コムデギャルソンの実売相場データ</a>
          <a href="/souba/diesel/" className="btn-line">ディーゼルの実売相場データ</a>
          <a href="/souba/mikimoto/" className="btn-line">ミキモトの実売相場データ</a>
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
