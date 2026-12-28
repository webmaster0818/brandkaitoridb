import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ロイヤルコペンハーゲンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "ロイヤルコペンハーゲンのフローラダニカ・カップ＆ソーサー・ブルーフルーテッドなどについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/royal-copenhagen/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "ロイヤルコペンハーゲン", item: `${SITE_URL}/souba/royal-copenhagen/` },
  ],
};

// 実売データ（取得日2026年12月29日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・品目違い・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1229.json・build_kwexp_1229.py
const rows = [
  {
    "category": "フローラダニカ",
    "count": "188件",
    "avg": "112,310円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB%E3%82%B3%E3%83%9A%E3%83%B3%E3%83%8F%E3%83%BC%E3%82%B2%E3%83%B3%20%E3%83%95%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%80%E3%83%8B%E3%82%AB%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "1,161,380円",
    "maxNote": "両耳付きのワイングラスクーラー（出品名にアンティークと表記）。落札日2026年12月21日"
  },
  {
    "category": "カップ＆ソーサー全体",
    "count": "1,145件",
    "avg": "14,013円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB%E3%82%B3%E3%83%9A%E3%83%B3%E3%83%8F%E3%83%BC%E3%82%B2%E3%83%B3%20%E3%82%AB%E3%83%83%E3%83%97%26%E3%82%BD%E3%83%BC%E3%82%B5%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "280,800円",
    "maxNote": "フローラダニカのティーカップ＆ソーサー（出品名に1級品と表記）。落札日2026年12月4日"
  },
  {
    "category": "ブルーフルーテッド",
    "count": "1,650件",
    "avg": "13,326円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB%E3%82%B3%E3%83%9A%E3%83%B3%E3%83%8F%E3%83%BC%E3%82%B2%E3%83%B3%20%E3%83%96%E3%83%AB%E3%83%BC%E3%83%95%E3%83%AB%E3%83%BC%E3%83%86%E3%83%83%E3%83%89%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "212,000円",
    "maxNote": "フルレースのセンターピース 35cm。落札日2026年9月13日"
  },
  {
    "category": "フィギュリン（置物）",
    "count": "442件",
    "avg": "11,980円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB%E3%82%B3%E3%83%9A%E3%83%B3%E3%83%8F%E3%83%BC%E3%82%B2%E3%83%B3%20%E3%83%95%E3%82%A3%E3%82%AE%E3%83%A5%E3%83%AA%E3%83%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "152,788円",
    "maxNote": "シロハヤブサの大型作品 高さ40.4cm（出品名に作者のサイン入りと表記）。落札日2026年12月6日"
  },
  {
    "category": "イヤープレート",
    "count": "1,301件",
    "avg": "3,850円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%AD%E3%82%A4%E3%83%A4%E3%83%AB%E3%82%B3%E3%83%9A%E3%83%B3%E3%83%8F%E3%83%BC%E3%82%B2%E3%83%B3%20%E3%82%A4%E3%83%A4%E3%83%BC%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "69,700円",
    "maxNote": "1945年「平和的なモチーフ」。落札日2026年10月19日"
  }
];

// 各社公式サイトを2026年12月29日に取得。「」内は原文（機械照合済み）
const quotes = [
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/",
    "source": "ロイヤルコペンハーゲンの買取ページ",
    "items": [
      "二級品：「裏面のバックスタンプの三本の波線の上に、薄いスクラッチ（細かい傷）をつけて識別されます。」",
      "二級品の価格：「中古市場でも価格はやや控えめになるのが一般的です。」",
      "イヤープレート：「流通量の少ない1969年以前のイヤープレートは、特に高く評価される傾向にあります。」",
      "傷の修理：「ヒビや欠け、剥げなどを見つけても、ご自分での修復は避けてください。」"
    ]
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "source": "ロイヤルコペンハーゲンの買取ページ",
    "items": [
      "製造年：「どのアルファベットの上や下に点（・）があるかによって、正確な製造年（1935年以降）が特定できる」",
      "客数の不足：「不揃いな状態であっても、コレクション・美術観賞用資産としての需要（食品衛生上の観点を考慮した用途）に基づき、減額の度合いをおたからやで精査します。」"
    ]
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "source": "ロイヤルコペンハーゲンの買取ページ",
    "items": [
      "中古品：「ロイヤルコペンハーゲンのアイテムであれば、もちろん中古品でもお買取り可能です」",
      "カケ・ヒビ：カケがある品とヒビがある品は「買取をお断りしています。」",
      "箱・シール：「箱やシールの有無で「新品」と「中古品」の判断基準にもなりますので、査定額に影響する場合が多くございます。」"
    ]
  }
];

export default function RoyalCopenhagenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "ロイヤルコペンハーゲン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — ROYAL COPENHAGEN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ロイヤルコペンハーゲンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。ロイヤルコペンハーゲンは、フローラダニカの平均が112,310円、ブルーフルーテッドが13,326円、イヤープレートが3,850円でした。査定に出す前の「相場の物差し」としてお使いください。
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
              <span className="font-bold text-ink">イヤープレートは、作られた年で価格が大きく変わります。</span>
              平均は3,850円（1,301件）ですが、1点の最高は69,700円でした。上位50件のうち27件の出品名には、1910〜1940年代の年号が書かれています。皿に描かれた年号を、最初に確かめてください。
            </p>
            <p>
              <span className="font-bold text-ink">ブルーフルーテッドの上位は、フルレースが中心です。</span>
              上位50件のうち30件の出品名に「フルレース」とありました。縁に透かし彫りのないプレインの品は、平均より低い場合があります。
            </p>
            <p>
              <span className="font-bold text-ink">フローラダニカは、ほかのシリーズと分けて考えてください。</span>
              平均は112,310円で、カップ＆ソーサー全体（14,013円）との差は大きく開いています。カップ＆ソーサーの行の最高値も、フローラダニカの品でした。
            </p>
            <p>
              <span className="font-bold text-ink">花瓶は、花瓶ではない品が多く混ざるため掲載していません。</span>
              「花瓶」で検索した落札価格の上位には、ワインクーラーやプレート、カップが含まれていました。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「ロイヤルコペンハーゲン」とシリーズ名または品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">ロイヤルコペンハーゲンの欠け・箱なしの扱い（3社の公式記載）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトのレビュー掲載社のうち、ロイヤルコペンハーゲン専用の買取ページがある3社の記載です（2026年12月29日確認）。ティファナは、カケやヒビのある品を買い取らないとしています。買取の可否と金額は、品物を見たうえで各社が決めます。
        </p>
        <QuoteTable rows={quotes} />
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            裏面の王冠マークと、3本の青い波線を撮影してください。高く売れるドットコムは、波線の上の薄い削り傷を二級品の印だと説明しています。イヤープレートは、年号の入った表面と裏面の両方を撮り、箱とスタンドが残っていれば一緒に出します。複数枚ある場合は、年号の一覧を作っておくと査定を頼みやすくなります。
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
          <a href="/souba/noritake/" className="btn-line">ノリタケの実売相場データ</a>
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
