import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "マイセンの実売相場データ｜買取相場の目安【2026年12月】",
  description:
    "マイセンの花瓶・人形（フィギュリン）・カップ＆ソーサーなどについて、オークションで売買が成立した価格を集計。180日間の落札件数・平均落札価格・1点の最高値を出典・取得日とともに公開します。",
  alternates: { canonical: `${SITE_URL}/souba/meissen/` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場", item: `${SITE_URL}/souba/` },
    { "@type": "ListItem", position: 3, name: "マイセン", item: `${SITE_URL}/souba/meissen/` },
  ],
};

// 実売データ（取得日2026年12月29日）
// 件数・平均＝Yahoo!オークション落札一覧の「180日間の落札相場」の表示値（「セット」「まとめ」を除く条件で検索）
// 最高＝落札価格の高い順に確認した1点の出品の最上位（複数点・他ブランド・品目違い・フリマ出品は除外）
// 生データ: ~/.openclaw/workspace/souba-collect/collect_kwexp_1229.json・build_kwexp_1229.py
const rows = [
  {
    "category": "花瓶",
    "count": "314件",
    "avg": "60,731円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E8%8A%B1%E7%93%B6%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "455,000円",
    "maxNote": "「真夏の夜の夢」のフラワーベース。落札日2026年11月13日"
  },
  {
    "category": "人形（フィギュリン）",
    "count": "280件",
    "avg": "52,425円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E4%BA%BA%E5%BD%A2%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "508,365円",
    "maxNote": "「オリンピアの勝者」高さ41cm（出品名に20世紀初頭と表記）。落札日2026年9月1日"
  },
  {
    "category": "カップ＆ソーサー全体",
    "count": "994件",
    "avg": "28,995円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E3%82%AB%E3%83%83%E3%83%97%26%E3%82%BD%E3%83%BC%E3%82%B5%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "660,001円",
    "maxNote": "FFブルーメ 花と昆虫の金彩（出品名に未使用と表記）。落札日2026年12月8日"
  },
  {
    "category": "プレート全体",
    "count": "925件",
    "avg": "17,863円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "320,600円",
    "maxNote": "アラビアンナイトのオーバルプレート。落札日2026年9月30日"
  },
  {
    "category": "ブルーオニオン",
    "count": "461件",
    "avg": "15,400円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E3%83%96%E3%83%AB%E3%83%BC%E3%82%AA%E3%83%8B%E3%82%AA%E3%83%B3%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "200,420円",
    "maxNote": "ブルーオニオンのカップを持つ子供の人形。落札日2026年11月29日"
  },
  {
    "category": "波の戯れ",
    "count": "268件",
    "avg": "7,321円",
    "yahooUrl": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%9E%E3%82%A4%E3%82%BB%E3%83%B3%20%E6%B3%A2%E3%81%AE%E6%88%AF%E3%82%8C%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81/0/",
    "max": "40,000円",
    "maxNote": "ホワイトのティーポット（出品名に未使用と表記）。落札日2026年8月1日"
  }
];

// 各社公式サイトを2026年12月29日に取得。「」内は原文（機械照合済み）
const quotes = [
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/",
    "source": "マイセンの買取ページ",
    "items": [
      "欠け・ひび：「状態による影響はありますが、欠けやニュウ、貫入のある品でも査定可能です。」",
      "箱・保証書：「共箱や保証書がなくても買取いたします。」",
      "価格の幅：「マイセンは同じシリーズでも制作年代や絵付けの手間、状態、付属品の有無によって金額の幅が大きいブランドです。」"
    ]
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "source": "マイセンの買取ページ",
    "items": [
      "双剣マークの削り傷（スクラッチ）：「コレクション価値に直結するため、おたからやで傷の有無を精査します。」",
      "客数の不足：「マイセンのような高級セット仕様の製品は、客数が揃っていることで最大の価値を発揮する」",
      "波の戯れ：「箱が無くとも、おたからやでその実需価値を精査し査定します。」"
    ]
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "source": "マイセンの買取ページ",
    "items": [
      "中古品：「マイセンのアイテムであれば、もちろん中古品でもお買取り可能です」",
      "カケ・ヒビ：カケがある品とヒビがある品は「買取をお断りしています。」",
      "箱・シール：「箱やシールの有無で「新品」と「中古品」の判断基準にもなりますので、査定額に影響する場合が多くございます。」"
    ]
  }
];

export default function MeissenSoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[{ label: "実売相場", href: "/souba/" }, { label: "マイセン" }]}
          />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — MEISSEN</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            マイセンの実売相場データ
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            業者の広告に載る「参考買取価格」ではなく、オークションで売買が成立した価格だけを集計しました。マイセンは、花瓶の平均が60,731円、カップ＆ソーサー全体が28,995円、ブルーオニオンが15,400円でした。査定に出す前の「相場の物差し」としてお使いください。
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
              <span className="font-bold text-ink">平均を引き上げているのは、絵付けの細かい上位シリーズです。</span>
              プレートの上位50件のうち12件はアラビアンナイト、カップ＆ソーサーの上位50件のうち14件は真夏の夜の夢かアラビアンナイトでした。花柄や白磁の定番品は、「全体」の平均ではなくシリーズ名の行と比べてください。
            </p>
            <p>
              <span className="font-bold text-ink">ブルーオニオンと波の戯れは、食器の中では平均が低めです。</span>
              ブルーオニオンは15,400円、波の戯れは7,321円でした。波の戯れは、上位50件のうち28件の出品名に複数の点数が書かれており、1客の価格はさらに低くなります。
            </p>
            <p>
              <span className="font-bold text-ink">ブルーオニオンの最高値は、食器ではなく人形です。</span>
              ブルーオニオン柄のカップを持つ子供の人形が、集計に含まれています。食器やランプの1点の落札は、これより低い価格でした。
            </p>
            <p>
              <span className="font-bold text-ink">花瓶とカップ＆ソーサーの最高値からは、品目の違う出品を除きました。</span>
              花瓶では陶板画とティーキャディ（茶葉入れ）、カップ＆ソーサーではティーポットが上位にありました。平均と件数には、これらの出品も含まれています。花瓶には、ガレやドームなど他社の作品も一部含まれます。
            </p>
            <p>
              <span className="font-bold text-ink">集計は出品名に含まれる語でまとめたものです。</span>
              「マイセン」とシリーズ名または品目名を含み、「セット」「まとめ」を含まない出品を集計しています。欠けのある品、未使用品、フリマ形式の出品も同じ行に入ります。当サイトは、集計に含まれる個々の出品をすべては確認していません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">マイセンの欠け・箱なしの扱い（3社の公式記載）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトのレビュー掲載社のうち、マイセン専用の買取ページがある3社の記載です（2026年12月29日確認）。欠けやひびのある品は、高く売れるドットコムが査定可能とする一方、ティファナは買い取らないとしています。買取の可否と金額は、品物を見たうえで各社が決めます。
        </p>
        <QuoteTable rows={quotes} />
      </section>

      {/* 売る前の準備 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">売却前に準備しておきたい事項</h2>
        <div className="max-w-3xl space-y-4 text-[0.92rem] leading-loose text-ink-soft">
          <p>
            最初に、裏面の双剣マークを撮影してください。双剣マークの底部にある水平な削り傷（スクラッチ）は、検品で二級品とされた印だと、おたからやが説明しています。削り傷の有無が分かる写真と、シリーズ名・高さ・客数を添えると、写真査定での行き違いを防げます。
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
          <a href="/souba/royal-copenhagen/" className="btn-line">ロイヤルコペンハーゲンの実売相場データ</a>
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
