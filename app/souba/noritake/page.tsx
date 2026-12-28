import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ノリタケの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ノリタケのダイヤモンドコレクション・オールドノリタケ・ティーポットなどについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/noritake/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ノリタケ", item: `${SITE_URL}/souba/noritake/` },
  ],
};

// 実売データ（取得日2026年12月29日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・品目違い・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1229.json・build_kwexp_1229.py
const rows = [
  {
    "category": "ダイヤモンドコレクション",
    "count": "168件",
    "avg": "10,410円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20%E3%83%80%E3%82%A4%E3%83%A4%E3%83%A2%E3%83%B3%E3%83%89%E3%82%B3%E3%83%AC%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "41,500円",
    "maxNote": "リミテッドエディションのティーポット。落札日2026年7月23日"
  },
  {
    "category": "オールドノリタケ",
    "count": "333件",
    "avg": "6,953円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%89%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "66,100円",
    "maxNote": "紅葉文様の電笠（出品名に戦前と表記）。落札日2026年12月7日"
  },
  {
    "category": "ティーポット全体",
    "count": "164件",
    "avg": "6,473円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20%E3%83%86%E3%82%A3%E3%83%BC%E3%83%9D%E3%83%83%E3%83%88%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "168,000円",
    "maxNote": "100周年記念 花柄のティーポット。落札日2026年7月24日"
  },
  {
    "category": "プレート全体",
    "count": "1,030件",
    "avg": "4,244円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "55,000円",
    "maxNote": "フランク・ロイド・ライト 帝国ホテルのキャバレットプレート（出品名に1960年と表記）。直筆サイン入りの皿1点（400,000円）は、サインの価値が含まれるため除外。落札日2026年8月8日"
  },
  {
    "category": "カップ＆ソーサー全体",
    "count": "1,464件",
    "avg": "4,011円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%8E%E3%83%AA%E3%82%BF%E3%82%B1%20%E3%82%AB%E3%83%83%E3%83%97%26%E3%82%BD%E3%83%BC%E3%82%B5%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "50,000円",
    "maxNote": "オールドノリタケ 婦人画の金彩。落札日2026年9月2日"
  }
];

// 各社公式サイトを2026年12月29日に取得。「」内は原文（機械照合済み）
const quotes = [
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/",
    "source": "ノリタケの買取ページ",
    "items": [
      "未使用品の箱：「特に未使用の食器は必ず箱が必要となり、箱がない場合は中古の美品の買取価格になります。」",
      "年代：「ノリタケは年代によって30種類以上のバックプリントがあり」"
    ]
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "source": "ノリタケの買取ページ",
    "items": [
      "専用の箱：「これが欠品しているコンディションは減額の対象となる」",
      "金彩の擦れ：「金の残存度をおたからやで客観的に確認します。」",
      "ダイヤモンドコレクション：「現在は生産終了（廃盤）で希少なため、おたからやで高額査定します。」"
    ]
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "source": "ノリタケの買取ページ",
    "items": [
      "元箱がない品：「使用済で元箱が無い品でもお買取りしていますので1点からでもお売り下さい。」",
      "オールドノリタケ：「評価はシリーズ、アイテムにより様々ですが、バックスタンプで年代を確認する事が出来ます。」",
      "カケ・ヒビ：カケがある品とヒビがある品は「買取をお断りしています。」"
    ]
  }
];

export default function NoritakeSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ノリタケ" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — NORITAKE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ノリタケの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ノリタケは、ダイヤモンドコレクションの平均が10,410円、オールドノリタケが6,953円、カップ＆ソーサー全体が4,011円でした。査定に出す前の「相場の物差し」としてお使いください。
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
          落札件数と平均落札価格は、Yahoo!オークションの落札一覧に表示される「180日間の落札相場」の値です。最高落札価格は、同じ一覧を落札価格の高い順に確認し、複数点の出品・他ブランドの品・品目の違う出品・フリマ出品を除いた最上位です。取得日はいずれも2026年12月29日です。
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
            ※出典：Yahoo!オークション落札相場（各キーワードの落札一覧）。取得日：2026年12月29日。
          </li>
        </ul>
      </section>

      {/* データの読み方 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">このデータの読み方</h2>
          <div className="max-w-3xl space-y-5 text-[0.92rem] leading-loose text-ink-soft">
            <p>
              <span className="font-bold text-ink">1回の落札の平均で、1客の価格ではありません。</span>
              カップ＆ソーサーの上位50件のうち38件、ダイヤモンドコレクションの上位50件のうち35件の出品名に、6客など複数の点数が書かれていました。5客や6客をまとめた価格が、平均に含まれています。
            </p>
            <p>
              <span className="font-bold text-ink">少ない枚数を1点ずつ売ると、送料の割合が大きくなります。</span>
              プレートの平均は4,244円（1,030件）、カップ＆ソーサーは4,011円（1,464件）でした。同じ柄をそろえて、まとめて査定に出す方法が向いています。
            </p>
            <p>
              <span className="font-bold text-ink">オールドノリタケは、食器以外の品も含みます。</span>
              落札価格の上位には、電笠（ランプシェード）や置物、飾り皿がありました。現行品の食器とは分けて、裏印の写真で年代を相談してください。
            </p>
            <p>
              <span className="font-bold text-ink">花瓶は、他社の品が多く混ざるため掲載していません。</span>
              「花瓶」で検索した上位50件のうち16件は、出品名の先頭などにヘレンドやマイセンといった別の窯の名前がありました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「ノリタケ」とシリーズ名または品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">ノリタケの欠け・箱なしの扱い（3社の公式記載）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトのレビュー掲載社のうち、ノリタケ専用の買取ページがある3社の記載です（2026年12月29日確認）。箱がない品の扱いは、業者によって違います。ティファナは、カケやヒビのある品を買い取らないとしています。買取の可否と金額は、品物を見たうえで各社が決めます。
        </p>
        <QuoteTable rows={quotes} />
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            裏印（バックスタンプ）と、縁の金彩を撮影してください。未使用の贈答品は、箱を捨てずに一緒に出します。高く売れるドットコムは、未使用でも箱がなければ中古の美品の価格になると案内しています。柄の名前や型番が裏面や箱にあれば、メモを添えてください。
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
          <a href="/souba/meissen/" className="btn-line">マイセンの実売相場データ</a>
          <a href="/souba/royal-copenhagen/" className="btn-line">ロイヤルコペンハーゲンの実売相場データ</a>
          <a href="/souba/wedgwood/" className="btn-line">ウェッジウッドの実売相場データ</a>
          <a href="/souba/herend/" className="btn-line">ヘレンドの実売相場データ</a>
          <a href="/souba/baccarat/" className="btn-line">バカラの実売相場データ</a>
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
