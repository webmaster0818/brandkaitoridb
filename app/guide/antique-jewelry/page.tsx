import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { ANTIQUE_JEWELRY_SOUBA } from "../../lib/antiqueJewelrySouba";
import GuideShell from "../../components/GuideShell";
import ItemSoubaTable from "../../components/ItemSoubaTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "アンティークジュエリーの買取ガイド｜カメオ・珊瑚・帯留めの実売相場",
  description:
    "アンティークのリングやブローチ、カメオ、帯留めの実売相場と、古いデザイン・壊れた品・鑑別書なしの扱いを、買取業者3社の公式サイトの記載で比べました。洗ってはいけない素材など、査定前の注意も整理しています。",
  alternates: { canonical: `${SITE_URL}/guide/antique-jewelry/` },
};

const CHECKED = "2026年12月27日";
const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

const conditions = [
  {
    name: "買取大吉",
    href: "/reviews/kaitori-daikichi/",
    items: [
      "古い品：「貴金属・ジュエリーに属するお品物ですので購入時期などは気にせずにお持込みください。」",
      "壊れた品：「こわれてしまったリングだけでなく、切れてしまったネックレスや片方を紛失してしまったイヤリングなど、状態に関係なく査定・買取いたします。」",
      "鑑定書・鑑別書なし：「実際のお品物を拝見できれば査定は可能です。」",
    ],
    source: "宝石・ジュエリーの買取ページ",
  },
  {
    name: "おたからや",
    href: "/reviews/otakaraya/",
    items: [
      "古い和装小物：珊瑚の帯留めやかんざし、羽織紐について「喜んで査定を承ります。」",
      "鑑定書なし：「鑑定書や購入時のケースが無くてもお買取り可能でございます。」",
      "汚れ：「洗浄などはせずそのままの状態でお持ち込みください。」",
    ],
    source: "珊瑚の買取ページ（珊瑚についての記載）",
  },
  {
    name: "コメ兵",
    href: "/reviews/komehyo/",
    items: [
      "古い品・壊れた品：古いデザイン、切れた状態、片方だけのイヤリングやピアス、宝石が取れた状態を相談できる例に挙げている",
      "値段：「使用に問題のない状態であればお値段がつくことがほとんどです。」",
      "鑑定書・鑑別書：「その宝石の価値が認められた証明になるので査定の際に有利に働くケースもあります。」",
    ],
    source: "ジュエリーの買取ページ",
  },
];

const steps = [
  {
    title: "洗わずに、状態を書き留める",
    body: "黒ずみや汚れは、そのままにしておきます。石のぐらつき、欠け、留め具の壊れなど、気づいた点を書き留めてください。外れた石や部品は、小さな袋に分けて一緒に出します。",
  },
  {
    title: "刻印と裏側を写真に撮る",
    body: "K18・750・Pt・925 などの刻印のほか、作家やメーカーの印が裏側や留め具に入っていることがあります。読めない印も、撮っておけば査定のときに見せられます。刻印がない品も、素材を自分で決めつけずに見てもらいましょう。",
  },
  {
    title: "箱と由来の手がかりを集める",
    body: "鑑別書や購入時の箱、領収書があれば、品物に添えます。いつごろ、だれから受け継いだ品か分かる場合は、メモにしておくと説明しやすくなります。",
  },
];

const faqs = [
  {
    q: "鑑別書がないアンティークジュエリーも売れますか？",
    a: "売れる場合があります。買取大吉は、鑑定書や鑑別書がなくても、実物を見られれば査定できると案内しています。おたからやも、珊瑚の製品は鑑定書がなくても買い取れると記載しています（いずれも2026年12月27日確認）。書類が残っている場合は、一緒に出してください。",
  },
  {
    q: "黒ずんだブローチは、磨いてから査定に出すほうがよいですか？",
    a: "磨かずに出すのが無難です。おたからやは、珊瑚は酸や熱、洗剤に弱く、強くこすると艶が失われて評価を下げる原因になると説明しています。素材が分からない品ほど、手を加えずに見てもらってください。",
  },
  {
    q: "壊れたカメオや、石が取れた指輪も査定してもらえますか？",
    a: "相談できる業者があります。買取大吉は、壊れたリングや切れたネックレスも状態に関係なく査定・買取すると案内しています。コメ兵は、宝石が取れた状態を相談できる例に挙げています。カメオだけについての記載は確認できていないため、申込みの前に写真を見せて聞いてください。",
  },
  {
    q: "イニシャルや日付の刻印があると、査定額は下がりますか？",
    a: "下がることがあります。買取大吉は、珊瑚のリングについて、日付などの刻印があっても買い取れるものの、イニシャルなどの個人情報が入っている場合は査定額が下がる傾向にあると答えています（2026年12月27日確認）。",
  },
];

export default function AntiqueJewelryGuidePage() {
  return (
    <GuideShell
      path="/guide/antique-jewelry/"
      eyebrow="GUIDE — ANTIQUE JEWELRY"
      crumb="アンティークジュエリーを売る実務"
      title="アンティークジュエリーの買取ガイド"
      lead="祖母から受け継いだブローチや古い帯留めは、鑑別書がなくても、壊れていても相談できる業者があります。4項目の実売相場と、公式サイトに書かれている条件を並べました。汚れを落とす前に、素材の注意も確かめてください。"
      faqs={faqs}
      related={[
        { href: "/guide/jewelry/", label: "ブランドジュエリーを売る実務を読む", primary: true },
        { href: "/guide/antique-watch/", label: "アンティーク時計の買取ガイドを読む" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. アンティークジュエリーの実売相場（{ANTIQUE_JEWELRY_SOUBA.length}項目）</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          オークションで売買が成立した価格の集計です。出品名に含まれる語でまとめているため、実際の製造年代を確かめたものではありません。カメオの行には、新しい品も含まれます。
        </p>
        <ItemSoubaTable rows={ANTIQUE_JEWELRY_SOUBA} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">リングとブローチの平均は、1万円前後です。</span>
            リングは9,325円、ブローチは10,963円でした。最高値はエルメスとミキモトの品なので、ブランド名のない品の目安にはなりません。
          </p>
          <p>
            <span className="font-bold text-ink">カメオの上位は、金の表記がある品が中心です。</span>
            落札価格の上位20件のうち17件は、出品名にK18や750など金を示す表記がありました。平均は19,082円です。枠が金かどうかを、先に刻印で確かめてください。
          </p>
          <p>
            <span className="font-bold text-ink">帯留めは、石と金具の素材で価格が変わります。</span>
            上位20件のうち5件は、出品名に翡翠と書かれた品でした。出品名にK18など金の表記がある品も8件ありました。
          </p>
          <p>
            <span className="font-bold text-ink">ブローチの行には、まとめ売りが多く含まれます。</span>
            上位20件のうち11件は、2点以上をまとめた出品でした。最高値からは除いていますが、平均の集計には含まれている可能性があります。
          </p>
          <p>
            <span className="font-bold text-ink">「アンティーク調」と書かれた品も混ざっています。</span>
            出品名にアンティーク調やアンティーク風と書かれた品も、同じ集計に入ります。当サイトは、集計に含まれる個々の出品の内訳をすべては確認していません。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 古い品・壊れた品・鑑別書なしの扱いを比べる</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            古いジュエリーを売るときに関わる条件を、{conditions.length}社の公式サイトから抜き出しました（{CHECKED}確認）。コメ兵の「使用に問題のない状態であれば」のように、値段が付く条件を添えている業者もあります。
          </p>
          <QuoteTable rows={conditions} />
          <p className="max-w-3xl mt-4 text-[0.78rem] leading-relaxed text-ink-soft">
            出典：<a href="https://www.kaitori-daikichi.jp/list/jewelry/" target="_blank" rel="noopener noreferrer" className={L}>買取大吉 宝石・ジュエリー買取</a>、<a href="https://www.kaitori-daikichi.jp/list/jewelry/coral/" target="_blank" rel="noopener noreferrer" className={L}>買取大吉 サンゴ買取</a>、<a href="https://www.otakaraya.jp/antique/coral/" target="_blank" rel="noopener noreferrer" className={L}>おたからや 珊瑚買取</a>、<a href="https://komehyo.jp/kaitori/jewelry/" target="_blank" rel="noopener noreferrer" className={L}>コメ兵 ジュエリー買取</a>（いずれも{CHECKED}確認）
          </p>
          <p className="max-w-3xl mt-8 text-[0.9rem] leading-relaxed text-ink-soft">
            片方だけのピアスや切れたチェーンは、<a href="/guide/jewelry/" className={L}>ブランドジュエリーの売り方ガイド</a>でも、ほかの業者の条件を紹介しています。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 汚れていても、洗わずに出す</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            古いジュエリーは、見た目で素材が分からないことがあります。とくに気をつけたいのが珊瑚です。おたからやは、珊瑚は酸や熱、洗剤に弱く、強くこするだけでも艶が失われるとして、洗わずに持ち込むよう案内しています。
          </p>
          <p>
            珊瑚には、天然の細いひびや小さな穴が見られる品もあります。おたからやは、「ヒ」と呼ばれるひびや虫食いのある珊瑚も査定するとしています。傷だと思い込んで処分する前に、そのまま見てもらってください。
          </p>
          <p>
            傷や汚れのある品を扱う業者は、<a href="/guide/damaged/" className={L}>傷・汚れのあるブランド品の買取</a>で比べています。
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
