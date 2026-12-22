import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ミナペルホネンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ミナペルホネンのコート・ワンピース・スカート・バッグについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/mina-perhonen/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ミナペルホネン", item: `${SITE_URL}/souba/mina-perhonen/` },
  ],
};

// 実売データ（取得日2026年12月23日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1223b・d・e.json・build_kwexp_1223b.py
const rows = [
  {
    "category": "コート",
    "count": "25件（直近30日）",
    "avg": "73,297円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5caa5daa5eba5dba5cda5f320a5b3a1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%8A%E3%83%9A%E3%83%AB%E3%83%9B%E3%83%8D%E3%83%B3%20%E3%82%B3%E3%83%BC%E3%83%88/0/",
    "max": "453,799円",
    "maxNote": "forest tile コート サイズ38 グレー×イエロー（単品出品）。落札日2026年11月14日"
  },
  {
    "category": "ワンピース",
    "count": "140件（直近90日）",
    "avg": "66,573円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5caa5daa5eba5dba5cda5f320a5efa5f3a5d4a1bca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%8A%E3%83%9A%E3%83%AB%E3%83%9B%E3%83%8D%E3%83%B3%20%E3%83%AF%E3%83%B3%E3%83%94%E3%83%BC%E3%82%B9/0/",
    "max": "321,200円",
    "maxNote": "wind flower 刺しゅうワンピース サイズ36 ブラック（単品出品）。落札日2026年9月20日"
  },
  {
    "category": "スカート",
    "count": "32件（直近30日）",
    "avg": "44,824円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5caa5daa5eba5dba5cda5f320a5b9a5aba1bca5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%8A%E3%83%9A%E3%83%AB%E3%83%9B%E3%83%8D%E3%83%B3%20%E3%82%B9%E3%82%AB%E3%83%BC%E3%83%88/0/",
    "max": "322,300円",
    "maxNote": "chum シルク刺しゅうのAラインスカート サイズ36 グリーン（単品出品）。落札日2026年11月17日"
  },
  {
    "category": "バッグ",
    "count": "88件（直近30日）",
    "avg": "15,822円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5dfa5caa5daa5eba5dba5cda5f320a5d0a5c3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9F%E3%83%8A%E3%83%9A%E3%83%AB%E3%83%9B%E3%83%8D%E3%83%B3%20%E3%83%90%E3%83%83%E3%82%B0/0/",
    "max": "98,890円",
    "maxNote": "tori bag（トリバッグ）aas9253 レザー ネイビー（単品出品）。これを上回る出品は、2点セット・セット出品・フリマ出品のため除外。落札日2026年12月21日"
  }
];

export default function MinaPerhonenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ミナペルホネン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MINA PERHONEN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ミナペルホネンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ミナペルホネンは、コートの平均が約7万3,000円、ワンピースが約6万7,000円で、バッグは約1万6,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月23日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月23日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均は1万6,000円〜7万3,000円ほどです。</span>
              平均落札価格は、コート73,297円（直近30日25件）、ワンピース66,573円（直近90日140件）、スカート44,824円（直近30日32件）、バッグ15,822円（直近30日88件）でした。ワンピースは集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">出品名には、テキスタイルの名前が入っています。</span>
              落札価格の上位には、tambourine（タンバリン）、tarte（タルト）、forest tile、Rosas など、柄や刺しゅうの名前を書いた品が並びます。同じ品目でも柄によって価格が変わるため、名前が分かる場合は出典ページで同じ柄の落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">コートとスカートは、落札件数が多くありません。</span>
              直近30日の落札は、コートが25件、スカートが32件でした。数件の高額な落札で平均が動くため、目安の幅を広めに見てください。
            </p>
            <p>
              <span className="font-bold text-ink">バッグの上位には、ポーターとのコラボ品やセット出品が含まれます。</span>
              2点セットやセット出品は最高値から除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「ミナペルホネン」と品目名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、テキスタイルの名前（tambourine・tarte など）・品番（aas3918s のような番号）・サイズ・素材・定価が書かれています。内側のタグで品番とサイズを確かめ、柄の名前が分かる購入時のタグがあれば一緒に用意しておくと、実売データとの照合がしやすくなります。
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
          <a href="/souba/jil-sander/" className="btn-line">ジルサンダーの実売相場データ</a>
          <a href="/souba/miu-miu/" className="btn-line">ミュウミュウの実売相場データ</a>
          <a href="/souba/issey-miyake/" className="btn-line">イッセイミヤケの実売相場データ</a>
          <a href="/souba/foxey/" className="btn-line">フォクシーの実売相場データ</a>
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
