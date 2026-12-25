import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "セイコーの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "セイコーのアストロン・プロスペックス・クレドール・プレザージュ・キングセイコー・ブライツ・ロードマチックについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/seiko/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "セイコー", item: `${SITE_URL}/souba/seiko/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226a〜d.json・build_kwexp_1226.py
const rows = [
  {
    "category": "アストロン",
    "count": "368件（直近30日）",
    "avg": "59,697円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5a2a5b9a5c8a5eda5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%82%A2%E3%82%B9%E3%83%88%E3%83%AD%E3%83%B3/0/",
    "max": "1,001,100円",
    "maxNote": "ヒストリカルコレクション クォーツアストロン SCQZ002 K18イエローゴールド 500本限定（単品出品）。落札日2026年10月25日"
  },
  {
    "category": "プロスペックス",
    "count": "300件（直近90日）",
    "avg": "58,375円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5d7a5eda5b9a5daa5c3a5afa5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%83%97%E3%83%AD%E3%82%B9%E3%83%9A%E3%83%83%E3%82%AF%E3%82%B9/0/",
    "max": "805,000円",
    "maxNote": "マリーンマスター SBDX067 60周年記念モデル（単品出品）。落札日2026年7月18日"
  },
  {
    "category": "クレドール",
    "count": "1,383件（直近30日）",
    "avg": "43,059円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5afa5eca5c9a1bca5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%82%AF%E3%83%AC%E3%83%89%E3%83%BC%E3%83%AB/0/",
    "max": "5,200,000円",
    "maxNote": "ノード GBBY999 手巻き 桜・七宝文字盤 15本限定（出品名に中古美品と表記・単品出品）。落札日2026年7月3日"
  },
  {
    "category": "プレザージュ",
    "count": "120件（直近30日）",
    "avg": "40,856円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5d7a5eca5b6a1bca5b8a5e5/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%83%97%E3%83%AC%E3%82%B6%E3%83%BC%E3%82%B8%E3%83%A5/0/",
    "max": "500,000円",
    "maxNote": "天空の城ラピュタ 限定モデル SARX087 世界限定1200本 付属品完備（出品名に美品と表記・単品出品）。落札日2026年9月6日"
  },
  {
    "category": "キングセイコー",
    "count": "1,210件（直近30日）",
    "avg": "37,413円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5ada5f3a5b0a5bba5a4a5b3a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%82%AD%E3%83%B3%E3%82%B0%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC/0/",
    "max": "560,000円",
    "maxNote": "バナック PEANUTS 75周年限定 SDKV011（単品出品）。これを上回る出品は、別シリーズ（キングクォーツ）の品・フリマ出品のため除外。落札日2026年12月3日"
  },
  {
    "category": "ブライツ",
    "count": "269件（直近30日）",
    "avg": "24,533円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5d6a5e9a5a4a5c4/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%83%96%E3%83%A9%E3%82%A4%E3%83%84/0/",
    "max": "424,600円",
    "maxNote": "ブライツ アナンタ SAEA001 クロノグラフ スプリングドライブ 箱・保証書付き（単品出品）。落札日2026年12月15日"
  },
  {
    "category": "ロードマチック",
    "count": "1,261件（直近30日）",
    "avg": "13,439円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5bba5a4a5b3a1bc20a5eda1bca5c9a5dea5c1a5c3a5af/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BB%E3%82%A4%E3%82%B3%E3%83%BC%20%E3%83%AD%E3%83%BC%E3%83%89%E3%83%9E%E3%83%81%E3%83%83%E3%82%AF/0/",
    "max": "451,000円",
    "maxNote": "ロードマチック スペシャル 5216-7010 モルフォ蝶文字盤 1974年製（出品名にオーバーホール済と表記・単品出品）。落札日2026年9月12日"
  }
];

export default function SeikoSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "セイコー" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — SEIKO</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            セイコーの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。セイコーは、アストロンとプロスペックスの平均が約6万円、キングセイコーが約3万7,000円、ロードマチックが約1万3,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">シリーズ別の実売データ（7項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従いシリーズにより直近30日または90日です。取得日はいずれも2026年12月26日です。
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
              <span className="font-bold text-ink">平均は1万3,000円〜6万円ほどです。</span>
              平均落札価格は、アストロン59,697円（直近30日368件）、プロスペックス58,375円（直近90日300件）、クレドール43,059円（直近30日1,383件）、プレザージュ40,856円（直近30日120件）、キングセイコー37,413円（直近30日1,210件）、ブライツ24,533円（直近30日269件）、ロードマチック13,439円（直近30日1,261件）でした。プロスペックスだけ集計期間が90日です。
            </p>
            <p>
              <span className="font-bold text-ink">クレドールは、素材で価格が大きく変わります。</span>
              落札価格の上位20件のうち14件は、出品名に18K・WG・YG・950など金やプラチナを示す表記がありました。平均は約4万3,000円なので、金無垢ではない品は最高値を目安にしないでください。
            </p>
            <p>
              <span className="font-bold text-ink">プレザージュの上位は、同じコラボ品に集中しています。</span>
              上位20件のうち15件は、「TRADMAN’S BONSAI」とのコラボ品でした。通常モデルの目安は、平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">キングセイコーの上位は、限定品やバナックが目立ちます。</span>
              上位20件のうち8件は、出品名にバナック（VANAC）、10件は限定または記念と書かれていました。古い品と新しい品が同じ行にまとまっているため、出典ページで同じ型番の落札を探してください。
            </p>
            <p>
              <span className="font-bold text-ink">ロードマチックは、まとめ売りが上位に入っています。</span>
              上位20件のうち6件は、出品名にモルフォ蝶と書かれた文字盤の品でした。このほかに、複数本をまとめた出品もあります。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「セイコー」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「SEIKO」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・型番（SBDX067・SDKV011 のような番号）・裏蓋の番号（5216-7010 のような番号）・箱や保証書の有無が書かれています。古い品は型番が分からないことがあるため、裏蓋の番号を控えておくと、実売データとの照合がしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。グランドセイコーは、<a href="/souba/grand-seiko/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">グランドセイコーの実売相場データ</a>に分けて掲載しています。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/grand-seiko/" className="btn-line">グランドセイコーの実売相場データ</a>
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
          <a href="/souba/longines/" className="btn-line">ロンジンの実売相場データ</a>
          <a href="/souba/hamilton/" className="btn-line">ハミルトンの実売相場データ</a>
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
