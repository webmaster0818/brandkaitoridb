import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { SCARF_SOUBA } from "../../lib/scarfSouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ブランドスカーフの買取ガイド｜エルメスのカレなどの実売相場とシミ・タグなしの扱い",
  description:
    "エルメスのカレ90、ルイ・ヴィトン、シャネル、グッチ、ディオールのスカーフの実売相場と、シミ・シワ・タグなし・箱なしの扱いを買取業者3社の公式サイトの記載で比べました。まとめて売る前の分け方も整理しています。",
  alternates: { canonical: `${SITE_URL}/guide/scarf/` },
};

const CHECKED = "2026年12月25日";
const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

const conditions = [
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "シミ・ほつれ：「シルクのほつれや軽度のシミがあっても、人気柄や希少モデルであれば買取対象になります。」",
      "箱・タグなし：「スカーフ本体があれば査定可能です。」。専用の箱やタグ、レシートがあると「査定額がプラスになる場合があります」と案内",
      "クリーニングは無理にせず、そのままの状態で出すよう案内",
    ],
    source: "エルメスのスカーフの買取ページ",
  },
  {
    name: "コメ兵",
    href: "/reviews/komehyo/",
    items: [
      "シワ・箱なし：「細かなシワがある」状態や「箱やタグがない」場合も、査定に出せると案内",
      "衣類の回答では「「シミ・汚れ・破れ」などがある品物」に値段を付けられないと記載",
      "「クリーニングまでは不要ですが、えり・袖の汚れ、シミがとれていると高額査定に繋がります。」",
    ],
    source: "エルメスのスカーフの買取ページ",
  },
  {
    name: "ティファナ",
    href: "/reviews/tifana/",
    items: [
      "シミ・ツレ：「ブランドによっては多少のツレやシミなどがあっても需要がございます」",
      "タグなし：「タグ無しのスカーフもお買取します！」。ただしブランドによる",
      "ノーブランドのスカーフも対象",
    ],
    source: "スカーフの買取ページ",
  },
];

const steps = [
  {
    title: "ブランドと柄で分ける",
    body: "エルメスのように1枚ずつ値段が付きやすいものと、数枚まとめて売られることの多いものを分けます。柄の名前は、エルメスでは生地に入っていることがあります。読み取れたら書き出しておくと、同じ柄の落札を探しやすくなります。",
  },
  {
    title: "明るい場所で全面を見る",
    body: "広げて、シミ・ツレ・虫食い・色あせを確認します。首に当たる中央部分と角は汚れが出やすい箇所です。見つけたら無理に洗わず、写真を撮って査定のときに伝えてください。",
  },
  {
    title: "タグは切らずに残す",
    body: "ティファナは、素材や洗濯表示、代理店名が書かれたタグを、付いた状態で売るよう案内しています。外してしまったタグが残っていれば、箱やレシートと一緒に用意しておきます。",
  },
];

const faqs = [
  {
    q: "シミのあるスカーフも売れますか？",
    a: "ブランドと柄、シミの程度によります。おたからやは、軽度のシミがあるエルメスのスカーフも、人気柄や希少モデルなら買取の対象になると記載しています。ティファナも、ブランドによっては多少のシミがあっても買い取ると案内しています。コメ兵は、衣類の回答でシミ・汚れ・破れなどがある品物には値段を付けられないとしています（2026年12月25日確認）。",
  },
  {
    q: "査定の前にクリーニングに出すほうがよいですか？",
    a: "おたからやは無理にクリーニングをしないよう案内し、コメ兵もクリーニングまでは不要としています。シルクは水や摩擦で風合いが変わりやすいため、自宅で洗わず、気になる汚れは査定のときに相談するのが安全です。",
  },
  {
    q: "箱やタグがなくても売れますか？",
    a: "おたからやとコメ兵は、箱やタグがないエルメスのスカーフも査定に出せると案内しています。ティファナも、ブランドによってはタグの取れたスカーフを買い取ると記載しています。箱やレシートが残っていれば、一緒に出してください。",
  },
  {
    q: "表の落札価格は買取価格と同じですか？",
    a: "違います。表はオークションで売買が成立した価格です。業者の買取価格は、ここから販売の費用や利益を差し引いて決まるため、落札価格より低くなるのが一般的です。提示された金額を判断するための目安として使ってください。",
  },
];

export default function ScarfGuidePage() {
  return (
    <GuideShell
      path="/guide/scarf/"
      eyebrow="GUIDE — SCARF"
      crumb="ブランドスカーフを売る実務"
      title="ブランドスカーフの買取ガイド"
      lead="ブランドスカーフは、エルメスのカレのように1枚で値段が付くものと、まとめて売られることの多いものに分かれます。5ブランドの実売相場と、シミやタグなしの扱いを業者の公式サイトの記載で並べました。"
      faqs={faqs}
      related={[
        { href: "/souba/hermes/", label: "エルメスの実売相場データを見る", primary: true },
        { href: "/guide/eyewear/", label: "メガネ・サングラスを売る実務を読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. ブランドスカーフの実売相場（{SCARF_SOUBA.length}ブランド）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格の集計です。平均落札価格は、エルメスのカレ90が18,103円、ディオールのミッツァ（細いリボン型のスカーフ）が4,633円でした。
        </p>
        <ItemSoubaTable rows={SCARF_SOUBA} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">エルメスのカレ90は、柄で価格が変わります。</span>
            平均は約1万8,000円ですが、最高値は未使用のカレ90の210,000円で、10倍以上の開きがあります。フリマ出品では、これより高い落札もありました。<a href="/souba/hermes/" className={L}>エルメスの相場ページ</a>の「スカーフ（カレ）」は、カシミヤの大判なども含む別の時期の集計なので、数値が異なります。
          </p>
          <p>
            <span className="font-bold text-ink">ルイ・ヴィトンの行には、スカーフ以外の品も混ざっています。</span>
            上位20件のうち5件は、スカーフ付きのバッグや衣類でした。シャネルの上位20件にも、スカーフリングが4件あります。どちらも、スカーフだけの平均とは差が出ている可能性があります。
          </p>
          <p>
            <span className="font-bold text-ink">ディオールのミッツァは、件数が多くありません。</span>
            直近30日の落札は21件でした。目安の幅を広めに見てください。
          </p>
          <p>
            <span className="font-bold text-ink">エルメスのツイリーは掲載していません。</span>
            上位20件のうち10件が、ツイリー付きのバッグや「ガーデンツイリー」という名前のバッグで、スカーフの目安にならないと判断しました。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. まとめて売られることの多いブランド</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">
            セリーヌ・バーバリー・フェンディ・フェラガモのスカーフも同じ方法で調べましたが、落札価格の上位20件のうち18〜20件が、ほかのブランドやハンカチを含むまとめ売りでした。1枚の目安にならないため、平均は掲載していません。こうしたスカーフは1枚ずつ値段が付きにくいことがあるので、バッグや服などほかの品と一緒に査定に出し、内訳を聞いておくと納得しやすくなります。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. シミ・シワ・タグなしの扱いを比べる</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          スカーフの条件を公式サイトに書いている{conditions.length}社の記載です（{CHECKED}確認）。箱やタグがなくても査定に出せる点は共通していますが、シミへの書き方は分かれます。
        </p>
        <QuoteTable rows={conditions} />
        <p className="max-w-3xl mt-6 text-[0.84rem] leading-relaxed text-ink-soft">
          おたからやとコメ兵の記載は、エルメスのスカーフのページのものです。ほかのブランドでも同じ扱いになるかは、申込み前に確認してください。ティファナの宅配買取は、2026年12月20日の確認時点で一時停止中です。
        </p>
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
