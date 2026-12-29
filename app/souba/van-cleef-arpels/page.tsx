import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import BrandDealers from "../../components/BrandDealers";

export const metadata: Metadata = {
  title: "ヴァンクリーフ&アーペルの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ヴァンクリーフ&アーペルのアルハンブラ ネックレス・アルハンブラ ブレスレット・ピアス・リング・フリヴォルについて、オークションで売買が成立した価格を集計。平均落札価格・最高値を出典つきで公開し、買取を公式に案内する4社の条件も比較します。",
  alternates: { canonical: `${SITE_URL}/souba/van-cleef-arpels/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ヴァンクリーフ&アーペル", item: `${SITE_URL}/souba/van-cleef-arpels/` },
  ],
};

// 実売データ（取得日2026年12月3日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1203.json・sel_kwexp_1203.json
const rows = [
  {
    "category": "アルハンブラ ネックレス",
    "count": "80件（直近90日）",
    "avg": "287,707円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5f3a5afa5eaa1bca5d520a5a2a5eba5cfa5f3a5d6a5e920a5cda5c3a5afa5eca5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%95%20%E3%82%A2%E3%83%AB%E3%83%8F%E3%83%B3%E3%83%96%E3%83%A9%20%E3%83%8D%E3%83%83%E3%82%AF%E3%83%AC%E3%82%B9/0/",
    "max": "2,554,400円",
    "maxNote": "ヴィンテージアルハンブラ ロングネックレス 20モチーフ VCARF48800（K18WG・マザーオブパール・中古・単品出品）。落札日2026年9月22日"
  },
  {
    "category": "アルハンブラ ブレスレット",
    "count": "9件（直近30日）",
    "avg": "119,896円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5f3a5afa5eaa1bca5d520a5a2a5eba5cfa5f3a5d6a5e920a5d6a5eca5b9a5eca5c3a5c8/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%95%20%E3%82%A2%E3%83%AB%E3%83%8F%E3%83%B3%E3%83%96%E3%83%A9%20%E3%83%96%E3%83%AC%E3%82%B9%E3%83%AC%E3%83%83%E3%83%88/0/",
    "max": "890,600円",
    "maxNote": "ヴィンテージアルハンブラ 5モチーフ ブレスレット（中古・単品出品）。落札日2026年8月18日"
  },
  {
    "category": "ピアス",
    "count": "50件（直近90日）",
    "avg": "152,129円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5f3a5afa5eaa1bca5d520a5d4a5a2a5b9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%95%20%E3%83%94%E3%82%A2%E3%82%B9/0/",
    "max": "1,360,600円",
    "maxNote": "マジックアルハンブラ 2モチーフ ピアス（中古・単品出品）。これを上回る出品はフリマ出品のため除外。落札日2026年8月29日"
  },
  {
    "category": "リング",
    "count": "14件（直近30日）",
    "avg": "225,749円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5f3a5afa5eaa1bca5d520a5eaa5f3a5b0/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%95%20%E3%83%AA%E3%83%B3%E3%82%B0/0/",
    "max": "1,287,000円",
    "maxNote": "ソクラテス アントレレドアリング（K18YG・ダイヤ・中古・単品出品）。これを上回る出品はピアスのフリマ出品のため除外。落札日2026年6月10日"
  },
  {
    "category": "フリヴォル",
    "count": "1件（直近30日）",
    "avg": "—",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5f4a5a1a5f3a5afa5eaa1bca5d520a5d5a5eaa5f4a5a9a5eb/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%B4%E3%82%A1%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%95%20%E3%83%95%E3%83%AA%E3%83%B4%E3%82%A9%E3%83%AB/0/",
    "max": "611,000円",
    "maxNote": "フリヴォル ミニ ピアス VCARP7SD00（中古・単品出品）。これを上回る出品はフリマ出品のため除外。落札日2026年8月28日"
  }
];

export default function VanCleefArpelsSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ヴァンクリーフ&アーペル" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — VAN CLEEF &amp; ARPELS</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ヴァンクリーフ＆アーペルの買取相場の目安（実売データ）
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ヴァンクリーフ&アーペルは、アルハンブラのネックレスの平均が最も高く、単品の最高値もモチーフ数の多いロングネックレスの255万円台でした。査定に出す前の「相場の物差し」としてお使いください。
          </p>
          <div className="mt-8 max-w-3xl border border-line bg-ivory-deep px-5 py-4">
            <p className="font-bold text-ink mb-2">ヴァンクリーフ＆アーペルの買取相場の目安（要点）</p>
            <ul className="space-y-1 text-[0.9rem] leading-relaxed text-ink-soft">
              {rows.map((r) => (
                <li key={r.category}>
                  {r.category}：{r.avg === "—" ? "平均落札価格の集計なし" : `平均落札価格 ${r.avg}`}／単品の最高 {r.max}{r.count === "—" ? "" : `・${r.count}`}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.8rem] text-muted">下の表と同じ数値です（出典・取得日は表の注記を参照）。買取査定額は実売より低くなるのが一般的です。</p>
            <p className="mt-2 text-[0.9rem]"><a href="#dealers" className="text-gold underline underline-offset-2">ヴァンクリーフ&amp;アーペルの買取を公式に案内している4社を見る</a></p>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">品目別の実売データ</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          落札件数・平均落札価格はオークファン（aucfan.com）の落札相場ページに表示されている集計値、最高落札価格はYahoo!オークションの落札相場を落札価格の高い順に確認した単品出品の最上位です（まとめ売り・他ブランド品・部品のみの出品・フリマ出品は除外）。集計期間はオークファンの表示に従い品目により直近30日または90日です。取得日はいずれも2026年12月3日です。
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
            ※出典：オークファン（aucfan.com）各キーワードの落札相場ページ、およびYahoo!オークション落札相場（落札価格順）。取得日：2026年12月3日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">平均が最も高いのはアルハンブラのネックレスです。</span>
              直近90日の平均落札価格は287,707円（80件）でした。リングは225,749円（直近30日14件）、ピアスは152,129円（直近90日50件）、アルハンブラのブレスレットは119,896円（直近30日9件）で、集計期間が品目により違います。
            </p>
            <p>
              <span className="font-bold text-ink">同じアルハンブラでも、シリーズとモチーフ数で価格が大きく変わります。</span>
              ネックレスの最高値2,554,400円は20モチーフ、ブレスレットの最高値890,600円は5モチーフの品です。落札一覧の上位には、ヴィンテージ・マジック・スウィートなど、シリーズ名の異なる品が並んでいます。手元の品がどれに当たるかを確認してから見比べてください。
            </p>
            <p>
              <span className="font-bold text-ink">フリヴォルは平均値を掲載していません。</span>
              直近30日の落札が1件のみで、オークファンの集計ページの平均落札価格が0円と表示されていたため、表では「—」としています。単品の最高値はミニ ピアスの611,000円です。
            </p>
          </div>
        </div>
      </section>

      {/* 買取を案内している業者 */}
      <BrandDealers slug="van-cleef-arpels" />

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・モチーフ数・石の種類・地金（K18YG・K18WG・K18PG）・型番（VCARで始まる番号）が書かれています。保証書に記載された型番と購入日、箱や修理の記録をそろえておくと、実売データとの照合がしやすくなります。リングはサイズも控えてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。ジュエリーを取り扱う業者は<a href="/ranking/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">業者の一覧比較表</a>の取扱ジャンル欄で確認できます。
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/guide/houhou/" className="btn-gold">買取方法の選び方を読む</a>
          <a href="/ranking/" className="btn-line">買取業者の比較を見る</a>
        </div>
      </section>

      {/* 同時期に公開したブランド */}
      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">同じ方法で集計したブランド</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          2026年11月から12月に同じ方法で集計したブランドの一部です。全ブランドの一覧は実売相場ハブにまとめています。
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/souba/moncler/" className="btn-line">モンクレールの実売相場データ</a>
          <a href="/souba/chopard/" className="btn-line">ショパールの実売相場データ</a>
          <a href="/souba/franck-muller/" className="btn-line">フランクミュラーの実売相場データ</a>
          <a href="/souba/tudor/" className="btn-line">チュードルの実売相場データ</a>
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
