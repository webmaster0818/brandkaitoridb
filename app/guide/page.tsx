import type { Metadata } from "next";
import { SITE_URL } from "../lib/site";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ブランド品の売り方ガイド",
  description:
    "ブランド品を初めて売る人のための実務ガイド。相場を知る、業者を絞る、相見積もりで決めるという全体の流れと、買取方法の違い・訪問購入のクーリングオフ・腕時計とバッグの品目別実務ガイドを案内します。",
  alternates: { canonical: `${SITE_URL}/guide/` },
};

const flow = [
  {
    step: "01",
    title: "相場を知る",
    body: "査定額が妥当かどうかを判断するには、先に「市場でいくらで売れているか」という物差しが必要です。売りたいブランドの実売レンジを確認しておきます。",
    href: "/souba/",
    cta: "実売相場データへ",
  },
  {
    step: "02",
    title: "業者を絞る",
    body: "出張・宅配・店頭のどの方法で売るかを決め、売りたい品物のジャンルを得意とする業者を2〜3社に絞ります。この段階ではまだ1社に決めません。",
    href: "/ranking/",
    cta: "業者比較へ",
  },
  {
    step: "03",
    title: "相見積もりで決める",
    body: "絞った業者に査定を依頼し、査定額と手数料を並べて比較します。その場での即決を求められても、比較が終わるまで返事を保留して構いません。",
    href: "/ranking/",
    cta: "比較の考え方へ",
  },
];

const guides = [
  {
    eyebrow: "METHOD",
    title: "出張・宅配・店頭買取の違い",
    body: "3つの買取方法の仕組みと向き不向きを比較表で整理。自分の状況に合う売り方を選ぶための基礎知識です。",
    href: "/guide/houhou/",
  },
  {
    eyebrow: "LAW",
    title: "訪問購入のクーリングオフ",
    body: "出張買取（訪問購入）には特定商取引法のルールがあります。契約解除できる期間と、勧誘時の注意点を解説します。",
    href: "/guide/cooling-off/",
  },
  {
    eyebrow: "LAW",
    title: "質屋と買取の違い",
    body: "質に入れてお金を借りる「質入れ」と、業者に売る「買取」を、質屋営業法と古物営業法の条文で比較。品物が戻るかどうかの違いを整理しました。",
    href: "/guide/shichiya/",
  },
  {
    eyebrow: "LINE",
    title: "ブランド品のLINE査定",
    body: "LINEで写真を送って査定できる業者を公式の記載から一覧にし、回答の金額の扱い、写真の撮り方、品物を送る前に確認する項目をまとめました。",
    href: "/guide/line-satei/",
  },
  {
    eyebrow: "LAW",
    title: "買取の本人確認書類",
    body: "買取で本人確認が求められる理由と、店頭・宅配それぞれの確認方法、1万円未満の例外を古物営業法と施行規則に沿って整理しました。",
    href: "/guide/honnin-kakunin/",
  },
  {
    eyebrow: "WATCH",
    title: "腕時計を高く売る実務",
    body: "付属品・リファレンス・動作状態など査定を左右する点と、実売相場データ、時計を公式に取り扱う業者への導線を1本にまとめました。",
    href: "/guide/watch/",
  },
  {
    eyebrow: "BAG",
    title: "バッグを高く売る実務",
    body: "付属品・刻印・状態の見方と、アイコンバッグの実売相場データ、バッグを公式に取り扱う業者への導線をまとめた実務ガイドです。",
    href: "/guide/bag/",
  },
  {
    eyebrow: "WALLET",
    title: "財布を高く売る実務",
    body: "13ブランドの財布の実売相場をひとつの表にまとめ、財布の査定で見られる点と、財布を公式に取り扱う業者を整理しました。",
    href: "/guide/wallet/",
  },
  {
    eyebrow: "SHOES",
    title: "靴・スニーカーを高く売る実務",
    body: "10ブランドの靴・スニーカーの実売相場と、ソール・箱・新品中古差など靴特有の査定ポイント、靴を公式に扱う業者をまとめました。",
    href: "/guide/shoes/",
  },
  {
    eyebrow: "JEWELRY",
    title: "ブランドジュエリーを売る実務",
    body: "カルティエ・ティファニーなど6ブランドの指輪・ネックレスの落札データと、壊れた品や片方だけのピアスの扱いを公式サイトの記載で整理しました。",
    href: "/guide/jewelry/",
  },
  {
    eyebrow: "CLOTHES",
    title: "ブランド服・古着を売る実務",
    body: "ダウン・コート・Tシャツなど12品目の実売相場と、タグ・シミ・定価など服に特有の買取条件を公式サイトの記載で比べました。宅配で送る前に見る返答期限もまとめています。",
    href: "/guide/clothes/",
  },
  {
    eyebrow: "KIDS",
    title: "ブランド子供服を売る実務",
    body: "モンクレール・バーバリー・ミキハウスなど6ブランドの子供服の実売相場と、記名・汚れ・年数の扱いを業者ごとに整理しました。",
    href: "/guide/kids/",
  },
  {
    eyebrow: "SUITCASE",
    title: "ブランドスーツケースを売る実務",
    body: "リモワ・ルイ・ヴィトン・トゥミなど8品目の実売相場と、傷・ステッカー・付属品の扱い、宅配で送れる大きさを公式サイトの記載で整理しました。",
    href: "/guide/suitcase/",
  },
  {
    eyebrow: "EYEWEAR",
    title: "メガネ・サングラスを売る実務",
    body: "カルティエ・クロムハーツ・フォーナインズなど12項目の実売相場と、度入り・フチなし・ケースなしの扱いを公式サイトの記載で比べました。",
    href: "/guide/eyewear/",
  },
  {
    eyebrow: "SCARF",
    title: "ブランドスカーフを売る実務",
    body: "エルメスのカレ90など5ブランドの実売相場と、シミ・シワ・タグなしの扱い、まとめて売る前の分け方を整理しました。",
    href: "/guide/scarf/",
  },
  {
    eyebrow: "ANTIQUE WATCH",
    title: "アンティーク時計・懐中時計を売る実務",
    body: "古い腕時計と懐中時計8項目の実売相場と、動かない・付属品なしの扱い、修理に出す前の確認点を公式サイトの記載で整理しました。",
    href: "/guide/antique-watch/",
  },
  {
    eyebrow: "ANTIQUE JEWELRY",
    title: "アンティークジュエリーを売る実務",
    body: "リング・ブローチ・カメオ・帯留めの実売相場と、古い品・壊れた品・鑑別書なしの扱い、洗う前の注意を公式サイトの記載で整理しました。",
    href: "/guide/antique-jewelry/",
  },
  {
    eyebrow: "FUR",
    title: "毛皮を売る実務",
    body: "古い毛皮・ネーム入り・破れの扱いを4社の公式サイトの記載で比較。登録がないと譲渡できない希少動物の毛皮についても、法律の条文に沿って整理しました。",
    href: "/guide/fur/",
  },
  {
    eyebrow: "COSMETICS",
    title: "ブランド化粧品を売る実務",
    body: "使いかけ・使用期限・試供品の扱いを5社の公式サイトの記載で比較。未使用品に限る業者と、使いかけも扱う業者を一覧にしました。",
    href: "/guide/cosmetics/",
  },
  {
    eyebrow: "PERFUME",
    title: "香水を売る実務",
    body: "使いかけの香水に必要な残量の基準と、箱なし・変色・スプレーの故障の扱いを、5社の公式サイトの記載で比べました。",
    href: "/guide/perfume/",
  },
  {
    eyebrow: "TABLEWARE",
    title: "ブランド食器を売る実務",
    body: "使用済み・箱なし・欠け・セット不足の扱いを5社の公式サイトの記載で比較。銀食器を磨く前の注意もまとめています。",
    href: "/guide/tableware/",
  },
  {
    eyebrow: "SILVER",
    title: "シルバーアクセサリーを売る実務",
    body: "黒ずみ・破損・名入れ・メッキの扱いを4社の公式サイトの記載で比較。売る前に磨くかどうかの案内の違いと、重さで売る場合の注意も整理しました。",
    href: "/guide/silver/",
  },
  {
    eyebrow: "FOUNTAIN PEN",
    title: "万年筆を売る実務",
    body: "名入れ・インクの固着・ペン先の曲がりの扱いを5社の公式サイトの記載で比較。売る前に確認する刻印と付属品も整理しました。",
    href: "/guide/fountain-pen/",
  },
  {
    eyebrow: "NO BOX",
    title: "箱なし・付属品なしで売る",
    body: "箱・保存袋・ギャランティがない品の扱いを、買取業者18社の公式記載を原文で照合。付属品の役割と申込み前の確認点を整理しました。",
    href: "/guide/no-box/",
  },
  {
    eyebrow: "DAMAGED",
    title: "傷・使用感のある品を売る",
    body: "角スレ・ベタつき・壊れた時計など状態の悪い品を売れるか、18社の公式記載で照合。減額されやすい箇所と、やってはいけないことをまとめました。",
    href: "/guide/damaged/",
  },
  {
    eyebrow: "NOT ACCEPTED",
    title: "買取不可になるもの",
    body: "コピー品・盗品・著しい破損・付属品のみ・ローン残債など、18社が公式に「買取できない」とする条件を照合し、断られたときの選択肢を整理しました。",
    href: "/guide/not-accepted/",
  },
];

export default function GuidePage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs items={[{ label: "売り方ガイド" }]} />
          <p className="eyebrow mt-8 mb-4">GUIDE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            ブランド品の売り方ガイド
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            初めてブランド品を売るときに迷いやすいのは、「いくらが妥当なのか」「どの方法で売るのか」「どう比較するのか」の3点です。このガイドでは、後悔しない売却のための全体像を、順番どおりに整理します。
          </p>
        </div>
      </section>

      {/* 全体の流れ */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-10">売却の全体像 — 3ステップ</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {flow.map((f) => (
            <div key={f.step} className="card-lux p-7">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="serif text-3xl text-gold-soft leading-none">{f.step}</span>
                <h3 className="text-lg text-ink">{f.title}</h3>
              </div>
              <p className="text-[0.88rem] leading-relaxed text-ink-soft mb-5">{f.body}</p>
              <a href={f.href} className="text-[0.82rem] font-bold text-gold">
                {f.cta} →
              </a>
            </div>
          ))}
        </div>
        <div className="note-box mt-10 max-w-3xl">
          順番が大切です。相場を知らないまま業者に会うと、提示された査定額が高いのか安いのか判断できません。「相場→業者→相見積もり」の順で進めてください。
        </div>
      </section>

      {/* 個別ガイド */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-10">売る前に読んでおきたいガイド</h2>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
            {guides.map((g) => (
              <a key={g.href} href={g.href} className="card-lux p-7 block">
                <p className="eyebrow mb-3">{g.eyebrow}</p>
                <h3 className="text-lg text-ink mb-3">{g.title}</h3>
                <p className="text-[0.88rem] leading-relaxed text-ink-soft mb-5">{g.body}</p>
                <span className="text-[0.82rem] font-bold text-gold">読む →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
