import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "アガットの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "アガットのネックレス・K10（10金）の品全体・リング・ピアスについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/agete/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "アガット", item: `${SITE_URL}/souba/agete/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226c・e・g〜i.json・build_kwexp_1226b.py
const rows = [
  {
    "category": "ネックレス",
    "count": "88件（直近90日）",
    "avg": "27,760円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5aca5c3a5c820a5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%82%AC%E3%83%83%E3%83%88%20%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "89,800円",
    "maxNote": "agete CLASSIC Xmas限定ダイヤモンドネックレス エメラルドカット K18 専用箱付き（単品出品）。これを上回る出品は、チャームのセット・まとめ売り・フリマ出品のため除外。落札日2026年12月2日"
  },
  {
    "category": "K10（10金）の品全体",
    "count": "57件（直近30日）",
    "avg": "23,862円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5aca5c3a5c8204b3130/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%82%AC%E3%83%83%E3%83%88%20K10/0/",
    "max": "64,000円",
    "maxNote": "K10ダイヤモンドネックレス（出品名に新品未使用と表記・単品出品）。これを上回る出品は、チャームのセット・フリマ出品のため除外。落札日2026年10月24日"
  },
  {
    "category": "リング",
    "count": "39件（直近30日）",
    "avg": "18,850円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5aca5c3a5c820a5eaa5f3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%82%AC%E3%83%83%E3%83%88%20%E3%83%AA%E3%83%B3%E3%82%B0/0/",
    "max": "72,600円",
    "maxNote": "2008年クリスマス限定リング 11号 透かし・ダイヤ（単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年9月20日"
  },
  {
    "category": "ピアス",
    "count": "61件（直近90日）",
    "avg": "16,301円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5a2a5aca5c3a5c820a5d4a5a2a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%A2%E3%82%AC%E3%83%83%E3%83%88%20%E3%83%94%E3%82%A2%E3%82%B9/0/",
    "max": "38,900円",
    "maxNote": "K18YG ダイヤ7石のバーピアス（単品出品）。これを上回る出品は、チャームとのセット・別の品目・フリマ出品のため除外。落札日2026年11月21日"
  }
];

export default function AgeteSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "アガット" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — AGETE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            アガットの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。アガットは、ネックレスの平均が約2万8,000円、リングが約1万9,000円、ピアスが約1万6,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月26日です。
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
              <span className="font-bold text-ink">平均は1万6,000円〜2万8,000円ほどです。</span>
              平均落札価格は、ネックレス27,760円（直近90日88件）、K10の品全体23,862円（直近30日57件）、リング18,850円（直近30日39件）、ピアス16,301円（直近90日61件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">ネックレスの上位は、18金の品が目立ちます。</span>
              落札価格の上位20件のうち11件は、出品名にK18などの18金の表記がありました。K10の表記がある品は6件です。
            </p>
            <p>
              <span className="font-bold text-ink">上位の品名には、クリスマス限定やagete CLASSICが見られます。</span>
              上位20件のうち4件は、出品名にagete CLASSICと書かれた品でした。箱やカードから発売年が分かる場合は、査定のときに伝えてください。
            </p>
            <p>
              <span className="font-bold text-ink">K10の行には、腕時計も含まれます。</span>
              出品名に「K10」と書かれた品をまとめているため、ネックレスやリングのほかに、10金ケースのジュエリーウォッチも入っています。
            </p>
            <p>
              <span className="font-bold text-ink">リングの行には、大量のまとめ売りが混ざっています。</span>
              総重量約626gや約698gの指輪のまとめ売りが、上位に入っていました。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">ブレスレットと腕時計は、件数が少ないため掲載していません。</span>
              直近30日の落札は、ブレスレットが12件、腕時計が23件でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「アガット」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「agete」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、素材の刻印（K18・K10・SV925 など）・石の種類とカラット数・リングの号数・限定品の発売年が書かれています。刻印はとても小さいため、明るい場所で拡大して写真を撮っておいてください。チェーンとチャームを別々に買った場合は、組み合わせも伝えてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。ジュエリーに特有の買取条件と、ジュエリーを取り扱う業者は<a href="/guide/jewelry/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ジュエリーの売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/star-jewelry/" className="btn-line">スタージュエリーの実売相場データ</a>
          <a href="/souba/tiffany/" className="btn-line">ティファニーの実売相場データ</a>
          <a href="/souba/mikimoto/" className="btn-line">ミキモトの実売相場データ</a>
          <a href="/souba/anna-sui/" className="btn-line">アナスイの実売相場データ</a>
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
