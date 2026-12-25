import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { EYEWEAR_SOUBA } from "../../lib/eyewearSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ブランドメガネ・サングラスの買取ガイド｜実売相場と度入り・フチなしの扱い",
  description:
    "カルティエ・クロムハーツ・フォーナインズなどのメガネとサングラス12項目の実売相場と、度入りレンズ・フチなし・定価1万円以下・ケースなしの扱いを、買取業者4社の公式サイトの記載で比べました。",
  alternates: { canonical: `${SITE_URL}/guide/eyewear/` },
};

const CHECKED = "2026年12月25日";
const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

const conditions = [
  {
    name: "買取大吉",
    href: "/reviews/kaitori-daikichi/",
    items: [
      "度入り：「レンズに度が入っていても問題ありません。」",
      "ケースなし：「箱やケース・メガネ拭きといった付属品がなくても問題ありません。」",
      "買取できない可能性があるもの：「新品定価が1万円以下のメガネ」「中古品の縁なしメガネ」「レンズを取り外せないメガネ」「製品型番の特定が難しいメガネ」",
    ],
    source: "メガネの買取のコラム",
  },
  {
    name: "大黒屋",
    href: "/reviews/daikokuya/",
    items: [
      "買取できない商品：「定価1万円以下のフレーム」「中古のツーポイント(フチなし)フレーム」「レンズの取り外しができないモデル」「商品の特定が困難なモデル」",
      "ケースなし：「もちろん付属品が無いお品物も大歓迎です。」",
      "「数百円〜数千円クラスのメガネフレームのお買取はできません。」",
    ],
    source: "メガネフレームの買取ページ",
  },
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "度入り：「レンズに度が入っているかどうか自体は査定額に影響しません」。傷の多いレンズは、外してフレームだけにするとよいと案内",
      "素材：「フレームにチタンや金など価値のある素材が使われていれば、ノンブランドでも査定額が付く」ことがあると説明",
      "減額対象：フレームやレンズの傷、塗装の剥がれ・変色、形の歪み",
    ],
    source: "メガネの買取のコラム",
  },
  {
    name: "ティファナ",
    href: "/reviews/tifana/",
    items: [
      "度入り：「度入りサングラスもお買取します！」。眼鏡も対象",
      "ケースなし：「付属品がなくてもお買取できます！」",
      "「多少の歪み」「多少のキズ」「多少のサビ」があるブランドのサングラスも対象",
    ],
    source: "サングラスの買取ページ",
  },
];

const steps = [
  {
    title: "つるの内側の表示を写す",
    body: "ブランド名・型番・カラー番号・サイズ（55□20-144 のような表記）は、多くがつるの内側に書かれています。買取大吉と大黒屋は、型番や商品を特定しにくいものを買取の難しいものに挙げています。表示が読めるうちに写真を撮っておいてください。",
  },
  {
    title: "金の刻印を探す",
    body: "750・K18・K14 などの刻印があれば、金を使ったフレームの可能性があります。カルティエのメガネで落札価格の上位に並ぶのも、18金の表記がある品です。刻印があるときは、メガネとしての査定に加えて、金としての評価も聞いてください。",
  },
  {
    title: "ケースと書類をそろえる",
    body: "ケースがなくても受け付ける業者は多いものの、おたからやと大黒屋は、付属品がそろっているほうが査定に有利だと案内しています。ケース・クロス・保証書・購入時の箱を集め、レンズの指紋やほこりを拭き取ってから査定に出します。",
  },
];

const faqs = [
  {
    q: "度入りのレンズが入ったままでも売れますか？",
    a: "買取大吉は「レンズに度が入っていても問題ありません。」、おたからやは「レンズに度が入っているかどうか自体は査定額に影響しません」と記載しています。ティファナも度入りのサングラスを買取の対象にしています（いずれも2026年12月25日確認）。",
  },
  {
    q: "フチなし（リムレス）のメガネは売れますか？",
    a: "業者によって扱いが違います。買取大吉は中古の縁なしメガネを、大黒屋は中古のツーポイント（フチなし）フレームを、買取の難しいものに挙げています。一方で、オークションではカルティエやクロムハーツのリムレスが高く落札されています。ブランド名と型番を伝えて、受け付けてもらえるかを先に確認してください。",
  },
  {
    q: "量販店で買った安いメガネも売れますか？",
    a: "難しいと考えておくのが安全です。買取大吉と大黒屋は、新品の定価が1万円以下のメガネを買取の難しいものに挙げています。おたからやも、量販店のメガネは値段が付かないか、対象外になることがあると説明しています。",
  },
  {
    q: "表の落札価格は買取価格と同じですか？",
    a: "違います。表はオークションで売買が成立した価格です。業者の買取価格は、ここから販売の費用や利益を差し引いて決まるため、落札価格より低くなるのが一般的です。提示された金額を判断するための目安として使ってください。",
  },
];

export default function EyewearGuidePage() {
  return (
    <GuideShell
      path="/guide/eyewear/"
      eyebrow="GUIDE — EYEWEAR"
      crumb="メガネ・サングラスを売る実務"
      title="ブランドメガネ・サングラスの買取ガイド"
      lead="ブランドのメガネやサングラスは、度入りでも売れることがあります。ただし、フチなしのフレームや定価の安いものを受け付けない業者もあります。12項目の実売相場と、業者が公式サイトに書いている条件を並べました。"
      faqs={faqs}
      related={[
        { href: "/souba/ray-ban/", label: "レイバンの実売相場データを見る", primary: true },
        { href: "/guide/scarf/", label: "ブランドスカーフを売る実務を読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. メガネ・サングラスの実売相場（{EYEWEAR_SOUBA.length}項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格の集計です。平均落札価格は、ヴェルサーチのサングラスの5,997円からクロムハーツのサングラスの80,497円まで、ブランドで大きな差があります。レイバンはモデル別の数値を<a href="/souba/ray-ban/" className={L}>レイバンの相場ページ</a>に載せています。
        </p>
        <ItemSoubaTable rows={EYEWEAR_SOUBA} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">カルティエは、金とウッドの品が価格を引き上げています。</span>
            カルティエのメガネの落札価格の上位20件のうち7件は出品名に750・K18など金の表記があり、11件はウッドテンプルなど木を使った品でした。メッキや樹脂のフレームは、平均より低くなることがあります。
          </p>
          <p>
            <span className="font-bold text-ink">メガネとサングラスの行には、同じ品が入っていることがあります。</span>
            出品名に「メガネ サングラス」と両方の語を書いた品が多いためです。メガネは直近30日、サングラスは直近90日と、集計期間も違います。
          </p>
          <p>
            <span className="font-bold text-ink">金子眼鏡の行には、メガネの引換券が混ざっています。</span>
            上位20件のうち6件が引換券でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。シャネルのサングラスは件数の表示がちょうど300件のため、実際の件数はこれより多い可能性があります。
          </p>
          <p>
            <span className="font-bold text-ink">グッチ・プラダ・ディオールなどのサングラスは掲載していません。</span>
            落札価格の上位がほかのブランドとのまとめ売りに偏っていて、1本の目安にならないと判断しました。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 度入り・フチなし・ケースなしの扱いを比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            メガネやサングラスの条件を公式サイトに書いている{conditions.length}社の記載です（{CHECKED}確認）。度入りやケースなしに触れている業者は、いずれも受け付けると書いています。違いが出るのは、フチなしのフレームと定価の安いメガネです。
          </p>
          <QuoteTable rows={conditions} />
          <p className="max-w-3xl mt-6 text-[0.84rem] leading-relaxed text-ink-soft">
            ティファナの宅配買取は受付を再開していて、取扱アイテムに「サングラス」があります（2026年12月25日確認）。このほか、<a href="/reviews/brandcollect/" className={L}>ブランドコレクト</a>と<a href="/reviews/rinkan/" className={L}>RINKAN</a>も、公式サイトの取扱品目にアイウェアや眼鏡を挙げています。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. フチなしのメガネは、出す先を選ぶ</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            買取大吉と大黒屋は、中古のフチなしメガネを買取の難しいものに挙げています。ところがオークションでは、カルティエのメガネの上位20件のうち7件、クロムハーツのメガネの上位20件のうち5件が、出品名にリムレスと書かれた品でした。
          </p>
          <p>
            フチなしだから値段が付かない、とは限りません。断られたときは、同じブランドを扱う別の業者にも聞いてみてください。金の刻印がある場合は、<a href="/guide/jewelry/" className={L}>ブランドジュエリーの売り方ガイド</a>で紹介しているような、貴金属を扱う業者に相談する方法もあります。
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
