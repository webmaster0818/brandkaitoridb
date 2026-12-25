import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "シチズンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "シチズンのカンパノラ・ザ・シチズン・クロノマスター・プロマスター・アテッサ・エクシード・クロスシーについて、オークションで売買が成立した価格を集計。落札件数・平均落札価格・単品の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/citizen/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "シチズン", item: `${SITE_URL}/souba/citizen/` },
  ],
};

// 実売データ（取得日2026年12月26日）
// 件数・平均＝オークファン落札相場ページの表示値（集計期間は同ページの表記に従う。表示が無いものは「—」）
// 最高＝Yahoo!オークション落札相場を落札価格の高い順に確認した単品出品の最上位（まとめ売り・他ブランド・部品のみ・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1226c・e・g〜i.json・build_kwexp_1226b.py
const rows = [
  {
    "category": "カンパノラ",
    "count": "74件（直近90日）",
    "avg": "118,912円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5aba5f3a5d1a5cea5e9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%AB%E3%83%B3%E3%83%91%E3%83%8E%E3%83%A9/0/",
    "max": "514,800円",
    "maxNote": "メカニカルコレクション 暈響 Y513-T026338 自動巻き（単品出品）。落札日2026年9月5日"
  },
  {
    "category": "ザ・シチズン",
    "count": "32件（直近30日）",
    "avg": "97,945円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5b6a1a6a5b7a5c1a5baa5f3/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%B6%E3%83%BB%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3/0/",
    "max": "605,000円",
    "maxNote": "メカニカル NC0200-81L スモールセコンド 自動巻き 箱・保証書付き（単品出品）。落札日2026年11月14日"
  },
  {
    "category": "クロノマスター",
    "count": "34件（直近30日）",
    "avg": "41,126円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5afa5eda5cea5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%AF%E3%83%AD%E3%83%8E%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "221,650円",
    "maxNote": "ザ・シチズン エコ・ドライブ限定モデル ブラックイーグル AQ4054-01E（出品名にやや傷や汚れありと表記・単品出品）。落札日2026年8月7日"
  },
  {
    "category": "プロマスター",
    "count": "446件（直近30日）",
    "avg": "22,773円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5d7a5eda5dea5b9a5bfa1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%83%97%E3%83%AD%E3%83%9E%E3%82%B9%E3%82%BF%E3%83%BC/0/",
    "max": "568,000円",
    "maxNote": "アンフィビアン C900-Q01890 チタン（単品出品）。落札日2026年11月14日"
  },
  {
    "category": "アテッサ",
    "count": "981件（直近30日）",
    "avg": "12,354円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5a2a5c6a5c3a5b5/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%A2%E3%83%86%E3%83%83%E3%82%B5/0/",
    "max": "314,380円",
    "maxNote": "CC4057-60E 100周年記念 1900本限定 箱・保証書付き（単品出品）。落札日2026年11月28日"
  },
  {
    "category": "エクシード",
    "count": "300件（直近90日）",
    "avg": "10,541円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5a8a5afa5b7a1bca5c9/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%A8%E3%82%AF%E3%82%B7%E3%83%BC%E3%83%89/0/",
    "max": "584,320円",
    "maxNote": "H434-T008364 18K ブラック文字盤 ソーラー（単品出品）。落札日2026年9月6日"
  },
  {
    "category": "クロスシー",
    "count": "494件（直近30日）",
    "avg": "9,925円",
    "aucfanUrl": "https://aucfan.com/intro/q-~a5b7a5c1a5baa5f320a5afa5eda5b9a5b7a1bc/",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%B7%E3%83%81%E3%82%BA%E3%83%B3%20%E3%82%AF%E3%83%AD%E3%82%B9%E3%82%B7%E3%83%BC/0/",
    "max": "134,800円",
    "maxNote": "ES9504-68E 世界限定1400本（単品出品）。落札日2026年12月22日"
  }
];

export default function CitizenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "シチズン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — CITIZEN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            シチズンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。シチズンは、カンパノラの平均が約11万9,000円、ザ・シチズンが約9万8,000円で、アテッサは約1万2,000円でした。査定に出す前の「相場の物差し」としてお使いください。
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
              <span className="font-bold text-ink">シリーズによって、平均に10倍以上の差があります。</span>
              平均落札価格は、カンパノラ118,912円（直近90日74件）、ザ・シチズン97,945円（直近30日32件）、クロノマスター41,126円（直近30日34件）、プロマスター22,773円（直近30日446件）、アテッサ12,354円（直近30日981件）、エクシード10,541円（直近90日300件）、クロスシー9,925円（直近30日494件）でした。
            </p>
            <p>
              <span className="font-bold text-ink">エクシードの上位は、18金の品がほとんどです。</span>
              落札価格の上位20件のうち17件は、出品名に18Kや金無垢の表記がありました。平均は約1万円なので、金ではない品は最高値を目安にしないでください。また、件数の表示がちょうど300件のため、実際の件数はこれより多い可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">アテッサの上位は、GPS衛星電波時計です。</span>
              上位20件すべてが、CC4から始まる型番かGPS衛星電波時計と書かれた品でした。電波時計やソーラーだけのモデルは、平均を見てください。
            </p>
            <p>
              <span className="font-bold text-ink">クロノマスターには、新旧の品が混ざっています。</span>
              出品名に手巻きと書かれた古いクロノマスターと、「ザ・シチズン」の中のクロノマスターが、同じ行に入っています。上位20件のうち8件は、出品名にザ・シチズンと書かれていました。
            </p>
            <p>
              <span className="font-bold text-ink">クロスシーの行には、まとめ売りが含まれます。</span>
              上位20件のうち8件は、複数の時計のまとめ売りやジャンク品でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。
            </p>
            <p>
              <span className="font-bold text-ink">シリーズエイトは、件数が少ないため掲載していません。</span>
              直近30日の落札は8件でした。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              出品名に「シチズン」とモデル名を含む落札をまとめたもので、1つの出品が複数の行に数えられている場合があります。「CITIZEN」とだけ書かれた出品は、含まれていない場合があります。当サイトは集計に含まれる個々の出品の内訳をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・型番（CC4057-60E のような番号）・裏蓋の番号（F950-0029S07 のような番号）・限定本数・箱や保証書の有無が書かれています。型番が分からないときは、裏蓋の番号を控えておくと、実売データとの照合がしやすくなります。ソーラーの充電不良がある場合は、書き出しておいてください。
          </p>
          <p>
            そのうえで、1社で即決せず複数の業者に相見積もりを取り、提示額を上の実売レンジと見比べるのが基本です。付属品や動作の確認など、時計に特有の準備と、時計を取り扱う業者は<a href="/guide/watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">時計の売り方ガイド</a>でまとめています。写真で目安の金額を聞きたい場合は<a href="/guide/line-satei/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">ブランド品のLINE査定</a>もご覧ください。古い時計や懐中時計は、<a href="/guide/antique-watch/" className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">アンティーク時計・懐中時計の買取ガイド</a>に、動かない品の扱いをまとめています。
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
          <a href="/souba/g-shock/" className="btn-line">Gショックの実売相場データ</a>
          <a href="/souba/grand-seiko/" className="btn-line">グランドセイコーの実売相場データ</a>
          <a href="/souba/swatch/" className="btn-line">スウォッチの実売相場データ</a>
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
