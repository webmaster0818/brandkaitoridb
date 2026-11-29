import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ロレックスの実売相場データ｜型番・年式（世代）別の買取相場の目安【2026年9月取得】",
  description:
    "ロレックスのデイトナ・サブマリーナ・デイトジャスト・エクスプローラーについて、オークションで実際に売買が成立した価格を集計。落札件数・平均落札価格・最高値を出典とともに公開し、サブマリーナ デイトは3世代（16610・116610・126610）の単品最高値を比べます。",
  alternates: { canonical: `${SITE_URL}/souba/rolex/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ロレックス", item: `${SITE_URL}/souba/rolex/` },
  ],
};

// 実売データ（取得日2026年8月17日）
// 件数・平均＝オークファン落札相場ページの表示値（デイトナ・サブマリーナは同ページの集計期間が直近90日表記）
// 最高＝Yahoo!オークション落札相場（過去120日）の落札価格順で確認した単品出品の最上位
const rows = [
  {
    category: "デイトナ",
    count: "272件（直近90日）",
    avg: "151,437円",
    max: "7,200,000円",
    maxNote: "コスモグラフ デイトナ（美品・単品出品）",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920a5c7a5a4a5c8a5ca/",
    yahooUrl:
      "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20%E3%83%87%E3%82%A4%E3%83%88%E3%83%8A/0/",
  },
  {
    category: "サブマリーナ",
    count: "300件（直近90日）",
    avg: "67,221円",
    max: "4,280,000円",
    maxNote: "Ref.16618（18K無垢・単品出品）",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920a5b5a5d6a5dea5eaa1bca5ca/",
    yahooUrl:
      "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20%E3%82%B5%E3%83%96%E3%83%9E%E3%83%AA%E3%83%BC%E3%83%8A/0/",
  },
  {
    category: "デイトジャスト",
    count: "543件（直近30日）",
    avg: "236,916円",
    max: "2,775,850円",
    maxNote:
      "Ref.16018（中古・単品出品）。これを上回る落札（3,100,000円）は2本ペアセットのため除外",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920a5c7a5a4a5c8a5b8a5e3a5b9a5c8/",
    yahooUrl:
      "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20%E3%83%87%E3%82%A4%E3%83%88%E3%82%B8%E3%83%A3%E3%82%B9%E3%83%88/0/",
  },
  {
    category: "エクスプローラー",
    count: "68件（直近30日）",
    avg: "356,733円",
    max: "4,000,000円",
    maxNote: "エクスプローラーII Ref.1655（ヴィンテージ・単品出品）",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920a5a8a5afa5b9a5d7a5eda1bca5e9a1bc/",
    yahooUrl:
      "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20%E3%82%A8%E3%82%AF%E3%82%B9%E3%83%97%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%BC/0/",
  },
];

// 型番・サイズ別の実売データ（取得日2026年9月21日・P1追補）
// 件数・平均＝オークファン落札相場ページの表示値／最高＝Yahoo!オークション落札一覧を落札価格順に確認した単品出品の最上位（まとめ売り・フリマ出品・関連小物は除外）
const modelRows = [
  {
    category: "デイトナ 116500",
    count: "4件（直近30日）",
    avg: "345,000円",
    max: "3,197,700円",
    maxNote: "デイトナ 116500LN（中古・単品出品）。これに続く落札はカスタム品・社外補修品を含むため注記。直近30日の落札は4件。落札日2026年7月21日",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920313136353030/",
    yahooUrl: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20116500/0/",
  },
  {
    category: "サブマリーナ 126610",
    count: "1件（直近30日）",
    avg: "2,034,546円",
    max: "2,238,000円",
    maxNote: "サブマリーナ デイト 126610LN ランダム番（中古・単品出品）。直近30日の落札は1件のため平均は同一個体。落札日2026年9月17日",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920313236363130/",
    yahooUrl: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20126610/0/",
  },
  {
    category: "サブマリーナ 116610",
    count: "6件（直近30日）",
    avg: "332,898円",
    max: "1,978,000円",
    maxNote: "サブマリーナ デイト 116610LN 箱・保証書付き（中古・美品・単品出品）。落札日2026年7月27日",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b920313136363130/",
    yahooUrl: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%20116610/0/",
  },
  {
    category: "サブマリーナ 16610",
    count: "44件（直近30日）",
    avg: "187,503円",
    max: "2,201,100円",
    maxNote: "サブマリーナ 16610LV グリーンベゼル M番（中古・単品出品）。ノーマルの16610は1,734,600円（E番・中古）。落札日2026年7月5日",
    aucfanUrl: "https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b9203136363130/",
    yahooUrl: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%2016610/0/",
  },
];

export default function RolexSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ロレックス" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ROLEX</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ロレックスの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで実際に売買が成立した価格だけを集計しました。ロレックスはモデル系統（デイトナ・サブマリーナなど）とリファレンス番号で相場が決まる世界です。ここではモデル系統別のレンジを公開します。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル系統別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値（集計期間は各行に記載）、最高落札価格はYahoo!オークションの落札相場（過去120日）を落札価格の高い順に確認した単品出品の最上位です。取得日はいずれも2026年8月17日です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[760px]">
            <thead>
              <tr>
                <th>モデル系統</th>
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（過去120日）。取得日：2026年8月17日。
          </li>
        </ul>
      </section>


      {/* 型番・サイズ別（P1・2026-09-21追補） */}
      <section className="bg-ivory-deep border-y border-line" id="models">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">型番・サイズ別の実売データ — 買取相場の目安</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            主要リファレンス別に集計しました。件数は各1〜44件と少なく（現行リファレンスは中古流通自体が薄い）、平均値は少数の落札で動きます。116500LNは純正品か社外補修品・カスタム品かで100万円以上の差があり、出品タイトルの記載を必ず確認してください。16610はグリーンベゼル（16610LV）が220万円、ノーマルが173万円台と、同じリファレンスでもベゼル色で価格帯が分かれます。
            取得日はいずれも2026年9月21日です。
          </p>
          <div className="overflow-x-auto">
            <table className="table-lux min-w-[760px]">
              <thead>
                <tr>
                  <th>型番・サイズ</th>
                  <th>落札件数（集計期間）</th>
                  <th>平均落札価格</th>
                  <th>最高落札価格（単品）</th>
                  <th>出典</th>
                </tr>
              </thead>
              <tbody>
                {modelRows.map((r) => (
                  <tr key={r.category}>
                    <td className="font-bold text-ink">{r.category}</td>
                    <td>{r.count}</td>
                    <td>{r.avg}</td>
                    <td>{r.max}</td>
                    <td className="whitespace-nowrap">
                      <a href={r.aucfanUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">オークファン</a>
                      {" / "}
                      <a href={r.yahooUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">ヤフオク</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-1 text-[0.8rem] text-muted">
            {modelRows.map((r) => (
              <li key={r.category}>※{r.category}の最高落札価格の内訳：{r.maxNote}。</li>
            ))}
            <li>※型番・サイズのキーワード集計には、関連する小物・パーツ・状態不良品も含まれます。平均値は「状態の良い本体の相場」ではなく、最高値は素材・状態の特殊例を含みます。買取査定額は実売より低くなるのが一般的です。</li>
          </ul>
          <div className="mt-10 border border-line bg-white/60 p-6" id="nenshiki">
            <h3 className="text-lg text-ink mb-3">年式（世代）で相場はどう変わるか — サブマリーナ デイトの3世代比較</h3>
            <p className="text-[0.9rem] leading-relaxed text-ink-soft mb-4">
              ロレックスの「年式」は、同じモデルでもリファレンス（型番）の世代と、出品タイトルに書かれるシリアルの記号（「M番」「E番」「ランダム番」など）で表されます。上の表のうち、サブマリーナ デイトは3世代の落札がそろっているため、単品の最高落札価格を並べました（取得日2026年9月21日・Yahoo!オークションの落札一覧で確認）。
            </p>
            <div className="overflow-x-auto">
              <table className="table-lux min-w-[560px]">
                <thead>
                  <tr><th>世代（型番）</th><th>出品タイトルの年式表記</th><th>単品の最高落札価格</th><th>落札日</th></tr>
                </thead>
                <tbody>
                  <tr><td>16610（ノーマル）</td><td>E番</td><td>1,734,600円</td><td>未記録</td></tr>
                  <tr><td>16610LV（グリーンベゼル）</td><td>M番</td><td>2,201,100円</td><td>2026年7月5日</td></tr>
                  <tr><td>116610LN</td><td>記載なし（箱・保証書付き・美品）</td><td>1,978,000円</td><td>2026年7月27日</td></tr>
                  <tr><td>126610LN</td><td>ランダム番</td><td>2,238,000円</td><td>2026年9月17日</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-1 text-[0.85rem] leading-relaxed text-ink-soft">
              <li>・新しい世代ほど高いとは限りません。旧世代の16610でも、ベゼル色の違う16610LVは116610LNを上回っています。</li>
              <li>・同じ世代の中では、箱・保証書の有無と状態（「美品」などの記載）で価格が分かれます。年式だけで相場は決まりません。</li>
              <li>・各世代とも単品の落札は1件ずつの比較です。件数が少ないため、目安として読んでください。</li>
            </ul>
            <h3 className="text-lg text-ink mt-10 mb-3">旧型番（ヴィンテージ）の落札例 — 20年以上前のリファレンス</h3>
            <p className="text-[0.9rem] leading-relaxed text-ink-soft mb-4">
              「何十年前のロレックスはいくらで売れるか」を確かめるため、旧型番4つ（出品タイトルに書かれた製造年は1960〜80年代）の落札実績を集めました（取得日2026年11月30日・オークファン集計とYahoo!オークションの落札一覧で確認）。
            </p>
            <div className="overflow-x-auto">
              <table className="table-lux min-w-[760px]">
                <thead>
                  <tr><th>型番（モデル）</th><th>落札件数（集計期間）</th><th>平均落札価格</th><th>単品の最高落札価格</th><th>落札日</th><th>出典</th></tr>
                </thead>
                <tbody>
                  <tr><td>5513（サブマリーナ（ノンデイト））</td><td>22件（直近30日）</td><td>17,767円</td><td>2,010,345円</td><td>2026年10月7日</td><td className="whitespace-nowrap"><a href="https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b92035353133/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">オークファン</a>{" / "}<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%205513/0/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">ヤフオク</a></td></tr>
                  <tr><td>1675（GMTマスター）</td><td>38件（直近30日）</td><td>117,495円</td><td>1,872,200円</td><td>2026年10月11日</td><td className="whitespace-nowrap"><a href="https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b92031363735/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">オークファン</a>{" / "}<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%201675/0/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">ヤフオク</a></td></tr>
                  <tr><td>1016（エクスプローラーI）</td><td>44件（直近30日）</td><td>24,989円</td><td>—</td><td>—</td><td className="whitespace-nowrap"><a href="https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b92031303136/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">オークファン</a>{" / "}<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%201016/0/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">ヤフオク</a></td></tr>
                  <tr><td>6694（オイスターデイト プレシジョン）</td><td>79件（直近30日）</td><td>178,836円</td><td>693,000円</td><td>2026年11月12日</td><td className="whitespace-nowrap"><a href="https://aucfan.com/intro/q-~a5eda5eca5c3a5afa5b92036363934/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">オークファン</a>{" / "}<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%83%AC%E3%83%83%E3%82%AF%E3%82%B9%206694/0/" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">ヤフオク</a></td></tr>
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-1 text-[0.85rem] leading-relaxed text-ink-soft">
              <li>・5513：出品タイトルに「初期メーターファースト」と記載のある特殊例。</li>
              <li>・1675：「ジャンク」と記載のある出品（1,910,705円）を除いた単品の最高値。</li>
              <li>・1016：落札上位は文字盤・ブレスなどの純正パーツや他の型番で、本体単品の落札を確認できなかった。</li>
              <li>・平均落札価格は型番のキーワード集計で、純正パーツ・空箱・社外品などの周辺出品を含みます。本体の相場は平均より大きく上側です。</li>
              <li>・旧型番は文字盤・針・ブレスなどが純正かどうか、オーバーホール歴で価格が大きく変わります。最高値は特殊例として読み、買取査定額は実売より低くなるのが一般的です。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均値は「動作良好な本体の相場」ではありません。</span>
              キーワード集計のため、純正パーツ（リューズ・ベルト等）・空箱・ジャンク品・社外品といった安値の周辺出品も多く含まれます。特にデイトナ・サブマリーナの平均が本体相場よりかなり低く見えるのはこのためで、正規の本体はレンジの大きく上側が目安になります。
            </p>
            <p>
              <span className="font-bold text-ink">高値側はリファレンス次第です。</span>
              最高落札価格はヴィンテージの希少リファレンスや金無垢モデルが中心です。同じ「サブマリーナ」でも、リファレンス番号・年式・ブレスの仕様で価格は桁違いに変わります。
            </p>
            <p>
              <span className="font-bold text-ink">集計元・期間が変わると平均も動きます。</span>
              例えばデイトナは、上表のオークファン集計（直近90日・272件）では平均151,437円ですが、Yahoo!オークション公式の過去120日集計（約867件）では平均110,044円と表示されています（取得日2026年8月17日）。査定額と比べるときは、出典リンク先で同じリファレンス・近い状態の落札例まで確認するのが確実です。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            ロレックスは箱・ギャランティカード（保証書）・余りコマ・タグなどの付属品の有無が査定の条件を大きく左右します。特にギャランティカードは重要ですので、事前にご用意ください。リファレンス番号（ブレスの12時側に刻印）とシリアル番号を控えておくと、実売データとの照合もしやすくなります。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/" className="btn-gold">売り方ガイドを読む</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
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
