import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ヘレンドの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ヘレンドのフィギュリン（置物）・ヴィクトリア・ロスチャイルドバードなどについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/herend/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ヘレンド", item: `${SITE_URL}/souba/herend/` },
  ],
};

// 実売データ（取得日2026年12月28日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1228b_herend.json・build_kwexp_1228.py
const rows = [
  {
    "category": "フィギュリン（置物）",
    "count": "128件",
    "avg": "22,322円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%83%95%E3%82%A3%E3%82%AE%E3%83%A5%E3%83%AA%E3%83%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "144,000円",
    "maxNote": "象（ガネーシャ）のフィギュリン。落札日2026年9月14日"
  },
  {
    "category": "ヴィクトリア",
    "count": "150件",
    "avg": "15,202円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%83%B4%E3%82%A3%E3%82%AF%E3%83%88%E3%83%AA%E3%82%A2%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "68,000円",
    "maxNote": "ヴィクトリア・プラチナ パーティートレー（出品名に新品と表記）。落札日2026年7月25日"
  },
  {
    "category": "ロスチャイルドバード",
    "count": "80件",
    "avg": "14,745円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%83%AD%E3%82%B9%E3%83%81%E3%83%A3%E3%82%A4%E3%83%AB%E3%83%89%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "55,000円",
    "maxNote": "ティーポット（出品名に美品と表記）。落札日2026年7月4日"
  },
  {
    "category": "インドの華",
    "count": "90件",
    "avg": "12,011円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%82%A4%E3%83%B3%E3%83%89%E3%81%AE%E8%8F%AF%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "26,456円",
    "maxNote": "アポニーグリーンの深皿 専用箱付き（出品名に枚数の表記なし）。落札日2026年12月8日"
  },
  {
    "category": "アポニー",
    "count": "403件",
    "avg": "9,535円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%82%A2%E3%83%9D%E3%83%8B%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "43,307円",
    "maxNote": "アポニーブルーの鹿の置物 体長23cm（出品名に美品と表記）。落札日2026年12月25日"
  },
  {
    "category": "ウィーンの薔薇",
    "count": "170件",
    "avg": "8,020円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%98%E3%83%AC%E3%83%B3%E3%83%89%20%E3%82%A6%E3%82%A3%E3%83%BC%E3%83%B3%E3%81%AE%E8%96%94%E8%96%87%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "22,490円",
    "maxNote": "コーヒーポット（出品名に未使用と表記）。落札日2026年10月11日"
  }
];

// 各社公式サイトを2026年12月28日に取得。「」内は原文（機械照合済み）
const quotes = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "source": "食器の買取ページ",
    "items": [
      "人形の持ち手（マンダリン）：「指先などの細かい尖端部分にチップ（欠け）がないかをおたからやで精査し査定します。」"
    ]
  }
];

export default function HerendSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ヘレンド" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — HEREND</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ヘレンドの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ヘレンドは、フィギュリンの平均が22,322円、ヴィクトリアが15,202円、ウィーンの薔薇が8,020円でした。査定に出す前の「相場の物差し」としてお使いください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">シリーズ・品目別の実売データ（6項目）</h2>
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
              <span className="font-bold text-ink">食器より置物のほうが、平均は高くなっています。</span>
              フィギュリンの平均22,322円に対して、食器のシリーズは8,020円〜15,202円でした。フィギュリンの行には、マイセンの置物も一部含まれています。
            </p>
            <p>
              <span className="font-bold text-ink">アポニーの上位は、約半分が複数点の出品です。</span>
              上位50件のうち24件の出品名に、6客や15点など複数の点数が書かれていました。平均は1客の価格ではなく、1回の落札の価格として読んでください。
            </p>
            <p>
              <span className="font-bold text-ink">「インドの華」と「アポニー」の行は、一部が重なります。</span>
              インドの華の上位50件のうち18件は、出品名に「アポニー」とも書かれていました。両方の行に数えられている品があります。
            </p>
            <p>
              <span className="font-bold text-ink">件数の少ないシリーズは、平均が動きやすくなります。</span>
              ロスチャイルドバードは80件、インドの華は90件でした。数点の高額な落札で平均が変わるため、幅を持って見てください。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「ヘレンド」と品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">ヘレンドについて買取業者が公式に案内している内容</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトのレビュー掲載社のうち、公式サイトにヘレンドの扱いを書いている業者の記載です（2026年12月28日確認）。買取の可否と金額は、品物を見たうえで各社が決めます。
        </p>
        <QuoteTable rows={quotes} />
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            実売データの上位の出品名には、シリーズ名・色・裏面の記号（VBO や AF のような表記）・客数・箱の有無が書かれています。ヘレンドは花飾りや人形の持ち手など細い部分が多いため、指先や花びらの欠けを確かめて、見つけた場所を撮影しておいてください。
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
          <a href="/souba/baccarat/" className="btn-line">バカラの実売相場データ</a>
          <a href="/souba/wedgwood/" className="btn-line">ウェッジウッドの実売相場データ</a>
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
