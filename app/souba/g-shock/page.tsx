import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Gショックの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "GショックのMR-G・フロッグマン・フルメタル・マッドマスター・MTG・レンジマン・GA-2100・DW-5600について、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/g-shock/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "Gショック", item: `${SITE_URL}/souba/g-shock/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226a〜d.json・build_kwexp_1226.py
const rows = [
  {
    "category": "MR-G",
    "count": "155件（直近30日）",
    "avg": "109,871円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af204d522d47/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20MR-G/0/",
    "max": "1,340,000円",
    "maxNote": "MR-G フロッグマン MRG-BF1000EB-1AJR 世界限定800本（出品名に新品未使用と表記・単品出品）。落札日2026年7月18日"
  },
  {
    "category": "フロッグマン",
    "count": "252件（直近30日）",
    "avg": "41,198円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af20a5d5a5eda5c3a5b0a5dea5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20%E3%83%95%E3%83%AD%E3%83%83%E3%82%B0%E3%83%9E%E3%83%B3/0/",
    "max": "1,340,000円",
    "maxNote": "MR-G フロッグマン MRG-BF1000EB-1AJR 世界限定800本（出品名に新品未使用と表記・単品出品）。MR-Gの行と同じ落札。落札日2026年7月18日"
  },
  {
    "category": "フルメタル",
    "count": "146件（直近30日）",
    "avg": "35,798円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af20a5d5a5eba5e1a5bfa5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20%E3%83%95%E3%83%AB%E3%83%A1%E3%82%BF%E3%83%AB/0/",
    "max": "353,222円",
    "maxNote": "MR-G MRG-B2100D-2AJR 八角形ベゼル（単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年11月4日"
  },
  {
    "category": "マッドマスター",
    "count": "64件（直近30日）",
    "avg": "31,590円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af20a5dea5c3a5c9a5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20%E3%83%9E%E3%83%83%E3%83%89%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "171,000円",
    "maxNote": "GWG-1000MH マハリシとのコラボ 替えベルト・ベゼル付き（単品出品）。落札日2026年7月26日"
  },
  {
    "category": "MTG",
    "count": "278件（直近30日）",
    "avg": "28,871円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af204d5447/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20MTG/0/",
    "max": "199,999円",
    "maxNote": "MTG-B2000PH-2AJR ブルーフェニックス（出品名に新品・未使用品と表記・単品出品）。これを上回る出品は、まとめ売り・フリマ出品のため除外。落札日2026年8月23日"
  },
  {
    "category": "レンジマン",
    "count": "41件（直近30日）",
    "avg": "28,074円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af20a5eca5f3a5b8a5dea5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20%E3%83%AC%E3%83%B3%E3%82%B8%E3%83%9E%E3%83%B3/0/",
    "max": "96,000円",
    "maxNote": "GW-9401KJ-3JR（出品名に未着用・美品と表記・単品出品）。これを上回る出品は、フリマ出品のため除外。落札日2026年7月23日"
  },
  {
    "category": "GA-2100",
    "count": "181件（直近30日）",
    "avg": "8,037円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af2047412d32313030/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20GA-2100/0/",
    "max": "108,900円",
    "maxNote": "GA-2100MNG-7AJR ホワイト タグ付き（出品名に新品と表記・単品出品）。落札日2026年10月29日"
  },
  {
    "category": "DW-5600",
    "count": "598件（直近30日）",
    "avg": "6,657円",
    "aucfanUrl": "https://aucfan.com/intro/q-~47a5b7a5e7a5c3a5af2044572d35363030/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/G%E3%82%B7%E3%83%A7%E3%83%83%E3%82%AF%20DW-5600/0/",
    "max": "156,000円",
    "maxNote": "DW-5600C-1V 691 スクリューバック（単品出品）。これを上回る出品は、まとめ売り・別の型番の品のため除外。落札日2026年7月15日"
  }
];

export default function GShockSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "Gショック" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — G-SHOCK</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            Gショックの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。カシオのGショックは、MR-Gの平均が約11万円、フロッグマンが約4万1,000円、DW-5600が約6,700円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">モデル別の実売データ（8項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い直近30日です。取得日はいずれも2026年12月26日です。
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
              <span className="font-bold text-ink">モデルによって、平均に10倍以上の差があります。</span>
              直近30日の平均落札価格は、MR-G 109,871円（155件）、フロッグマン41,198円（252件）、フルメタル35,798円（146件）、マッドマスター31,590円（64件）、MTG 28,871円（278件）、レンジマン28,074円（41件）、GA-2100 8,037円（181件）、DW-5600 6,657円（598件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">フロッグマンとフルメタルの上位には、MR-Gが含まれます。</span>
              落札価格の上位20件のうち、フロッグマンは16件、フルメタルは9件の出品名にMR-GまたはMRGと書かれていました。MR-Gではない品の目安は、上位の価格ではなく平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">GA-2100の上位は、同じシリーズの品に集中しています。</span>
              上位20件のうち17件は、「MANGA THEME」シリーズの品（GA-2100MNG など）でした。通常モデルの目安は、最高値から離れて見る必要があります。
            </p>
            <p>
              <span className="font-bold text-ink">DW-5600の上位には、「DW-5600C」が多く入っています。</span>
              上位20件のうち8件は、出品名にDW-5600Cと書かれていました。一方で6件はまとめ売りで、最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">MTGは、フリマ出品が上位に多くあります。</span>
              上位20件のうち12件がフリマ出品でした。最高値からは除いているため、これより高く売れている例もあります。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「Gショック」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「G-SHOCK」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、型番（MRG-BF1000EB・GW-9401KJ・GA-2100MNG のような表記）・限定やコラボの名前・箱やタグの有無が書かれています。型番は裏蓋や保証書で確かめておくと、実売データとの照合がしやすくなります。ソーラー充電の不良や、ベゼル・ベルトの交換歴がある場合は、書き出しておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。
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
          <a href="/souba/seiko/" className="btn-line">セイコーの実売相場データ</a>
          <a href="/souba/hamilton/" className="btn-line">ハミルトンの実売相場データ</a>
          <a href="/souba/tag-heuer/" className="btn-line">タグホイヤーの実売相場データ</a>
          <a href="/souba/gaga-milano/" className="btn-line">ガガミラノの実売相場データ</a>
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
