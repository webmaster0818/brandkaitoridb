import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { ANTIQUE_WATCH_SOUBA } from "../../lib/antiqueWatchSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "アンティーク時計・懐中時計の買取ガイド｜動かない時計の扱いと実売相場",
  description:
    "アンティークの腕時計と懐中時計8項目の実売相場と、動かない・ガラス割れ・保証書なしの扱いを、買取業者5社の公式サイトの記載で比べました。修理に出す前に確かめたいことも整理しています。",
  alternates: { canonical: `${SITE_URL}/guide/antique-watch/` },
};

const CHECKED = "2026年12月26日";
const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

const conditions = [
  {
    name: "買取大吉",
    href: "/reviews/kaitori-daikichi/",
    items: [
      "動かない：「動かない時計や故障した時計でも、修理できる場合は買取対象になります。」",
      "難しくなる場合：「ムーブメント内部の損傷が激しい場合は、査定額が下がったり、買取が難しくなるケースも見受けられます。」",
      "付属品なし：「購入時の箱や保証書がなくても、腕時計本体のみで売却できることがあります。」",
    ],
    source: "古い腕時計の買取のコラム",
  },
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "動かない：不動品、針の折れ、リューズの欠損、部品だけの状態も買取の対象に挙げている",
      "針が動きにくい懐中時計：「無理に力を入れると部品を傷める場合があるため、現状のままお持ち込みいただく方が安全です。」",
      "修理：「アンティーク時計は部品を交換されてしまうことで、逆にアンティークとしての価値を大きく下げてしまう場合があります。」",
    ],
    source: "ウォルサムの買取ページ",
  },
  {
    name: "大黒屋",
    href: "/reviews/daikokuya/",
    items: [
      "動かない：「不動品のお品物でも、買取実績が多数ございますので、是非一度ご相談ください。」",
      "付属品なし：「ロレックスの箱や保証書といった付属品が無くても問題ございません。」",
      "修理：「製造当時のオリジナルパーツでないと、買取金額が下がる傾向にあります。」",
    ],
    source: "アンティークロレックスの買取ページ（ロレックスについての記載）",
  },
  {
    name: "コメ兵",
    href: "/reviews/komehyo/",
    items: [
      "動かない：「「ガラスが割れている」「長年放置して動かない」「全体に傷がある」といった状態でもご安心ください。」",
      "付属品なし：「一部のブランドや特定の品物を除き、基本的には買取り可能です。」",
    ],
    source: "時計の買取ページ（アンティークに限らない記載）",
  },
  {
    name: "ティファナ",
    href: "/reviews/tifana/",
    items: [
      "古い品：「古いアイテムでもヴィンテージ品として希少性の高さから思わぬ高額がつく可能性がございます」",
      "付属品なし：「付属品がないとお買取りが出来ない場合や評価が低くなる可能性もございます。」",
    ],
    source: "ウォルサムの買取ページ",
  },
];

const steps = [
  {
    title: "動かさずに状態を書き留める",
    body: "リューズが重い、針が動かないといった時計は、無理に巻いたり回したりしないでください。いつから動いていないか、ガラスや針に傷みがあるかを書き留めて、そのまま査定に出します。",
  },
  {
    title: "刻印と番号を写真に撮る",
    body: "K18・14K・SILVER などの刻印と、裏蓋や文字盤の文字を撮っておきます。裏蓋が固いときは、こじ開けずに業者へ任せてください。記念品や鉄道で使われた時計は、裏側の彫り文字も手がかりになります。",
  },
  {
    title: "書類と外した部品を集める",
    body: "保証書や箱のほか、修理の明細書や交換前の部品も一緒に出します。買取大吉は、オーバーホールや修理の明細書があれば、メンテナンスの履歴を伝えられると案内しています。懐中時計のチェーンも別にせず、そろえておいてください。",
  },
];

const faqs = [
  {
    q: "動かないアンティーク時計は、修理してから売るほうがよいですか？",
    a: "修理の前に、そのままの状態で査定を受けるのが無難です。買取大吉は、修理費用が買取価格の上昇分を上回る可能性があると説明しています。おたからやと大黒屋は、部品を交換すると価値や買取金額が下がる場合があると案内しています（いずれも2026年12月26日確認）。",
  },
  {
    q: "何年前の時計からアンティークと呼ばれますか？",
    a: "大黒屋は、アンティークは本来100年以上前に作られた品を指すものの、腕時計市場では主に1970年代以前の品がアンティークウォッチと呼ばれていると説明しています（2026年12月26日確認）。業者によって区切りが違うこともあるため、年代で迷う場合も相談してください。",
  },
  {
    q: "保証書や箱がない懐中時計も売れますか？",
    a: "売れる場合があります。おたからやは、保証書や箱などの付属品がない状態も買取の対象に挙げています。一方でティファナは、付属品がないと買取ができない場合や評価が低くなる可能性があると記載しています。業者によって扱いが違うため、付属品がないことを先に伝えて確認してください。",
  },
  {
    q: "表の落札価格は買取価格と同じですか？",
    a: "違います。表はオークションで売買が成立した価格です。業者の買取価格は、ここから販売の費用や利益を差し引いて決まるため、落札価格より低くなるのが一般的です。提示された金額を判断するための目安として使ってください。",
  },
];

export default function AntiqueWatchGuidePage() {
  return (
    <GuideShell
      path="/guide/antique-watch/"
      eyebrow="GUIDE — ANTIQUE WATCH"
      crumb="アンティーク時計・懐中時計を売る実務"
      title="アンティーク時計・懐中時計の買取ガイド"
      lead="古い腕時計や懐中時計は、動かなくても売れることがあります。急いで修理に出すと、かえって査定額が下がる場合もあります。8項目の実売相場と、業者が公式サイトに書いている条件を並べました。"
      faqs={faqs}
      related={[
        { href: "/guide/watch/", label: "時計の売り方ガイドを読む", primary: true },
        { href: "/guide/jewelry/", label: "ブランドジュエリーを売る実務を読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. アンティーク時計・懐中時計の実売相場（{ANTIQUE_WATCH_SOUBA.length}項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格の集計です。上の4行は、出品名に「アンティーク」「時計」とブランド名が書かれた品をまとめました。下の4行は懐中時計です。
        </p>
        <ItemSoubaTable rows={ANTIQUE_WATCH_SOUBA} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">懐中時計は、素材で平均が大きく変わります。</span>
            金無垢の平均は313,203円、銀無垢は15,341円でした。金無垢は直近30日で21件と少なく、数件の高額落札で平均が動きやすい点に注意してください。
          </p>
          <p>
            <span className="font-bold text-ink">ウォルサムの上位は、金の品が中心です。</span>
            落札価格の上位20件のうち15件は、出品名に18Kや14Kの表記がありました。平均は6,501円なので、金ではない品は最高値を目安にしないでください。
          </p>
          <p>
            <span className="font-bold text-ink">動かない金の懐中時計にも、高い値が付いています。</span>
            金無垢の懐中時計の上位20件のうち5件は、出品名に不動と書かれた品でした。そのうち1件は、18金のウォルサム（チェーン付き）が473,000円で落札されています。
          </p>
          <p>
            <span className="font-bold text-ink">セイコーの行には、まとめ売りが混ざっています。</span>
            上位20件には、数本から千本を超える時計のまとめ売りが含まれていました。最高値からは除いていますが、平均の集計には含まれている可能性があります。
          </p>
          <p>
            <span className="font-bold text-ink">掛け時計と置時計は掲載していません。</span>
            このページは、身に着ける時計と懐中時計だけを対象にしています。当サイトは、集計に含まれる個々の出品の内訳をすべては確認していません。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 動かない・付属品なしの扱いを比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            古い時計や動かない時計の条件を公式サイトに書いている{conditions.length}社の記載です（{CHECKED}確認）。動かない時計は、ティファナを除く4社が相談できると書いています。ティファナの当該ページでは、動かない時計についての記載を当サイトでは確認できていません。付属品がない場合の書き方には差があります。
          </p>
          <QuoteTable rows={conditions} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 修理や磨きは、査定のあとに考える</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            動くようにしてから売りたくなりますが、修理代の分だけ高く売れるとは限りません。買取大吉は「修理費用が買取価格の上昇分を上回る可能性がある」と説明しています。
          </p>
          <p>
            古い時計では、元の部品が残っているかどうかも評価に関わります。部品の交換で価値が下がる場合があると、おたからやと大黒屋がそろって案内しています。磨きも同じです。買取大吉は、研磨で形や仕上げが変わると評価を下げる場合があるとして、柔らかい布で軽い汚れを拭く程度にとどめるよう勧めています。
          </p>
          <p>
            壊れた品や傷んだ品を扱う業者は、<a href="/guide/damaged/" className={L}>傷・汚れのあるブランド品の買取</a>でも比べています。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">4. 査定に出す前の準備</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="card-lux p-7">
                <h3 className="text-base text-ink mb-3">{s.title}</h3>
                <p className="text-[0.86rem] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </GuideShell>
  );
}
