import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "買取の本人確認書類 — 店頭・宅配で求められる理由と確認方法",
  description:
    "ブランド品の買取で本人確認書類が求められるのは、古物営業法で古物商に確認義務があるためです。店頭で示す身分証明書、宅配買取で使われる確認方法、1万円未満の例外までを条文に沿って整理しました。",
  alternates: { canonical: `${SITE_URL}/guide/honnin-kakunin/` },
};

const CHECKED = "2026年12月18日";

const basics = [
  {
    eyebrow: "WHY",
    title: "古物商に確認義務がある",
    body: "古物商は、古物を買い受けるときに、相手方の真偽を確認するための措置をとらなければならないと定められています（古物営業法 第15条第1項）。確認する項目は、住所・氏名・職業・年齢の4つです。",
  },
  {
    eyebrow: "RECORD",
    title: "取引は帳簿に記録される",
    body: "古物商は、取引の年月日・品目と数量・品物の特徴・相手方の住所氏名職業年齢・とった確認の方法を、帳簿等に記載または記録することになっています（同法 第16条）。",
  },
  {
    eyebrow: "REPORT",
    title: "不正品の疑いは警察へ申告",
    body: "買い受けようとする古物に不正品の疑いがあると認めるときは、古物商は直ちに警察官に申告しなければなりません（同法 第15条第3項）。本人確認はこの仕組みの入口にあたります。",
  },
];

const tento = [
  "身分証明書",
  "運転免許証",
  "個人番号カード（マイナンバーカード）",
  "その他、相手方の住所・氏名・年齢または生年月日を証する資料（一を限り発行・発給されたもの）",
];

const takuhai = [
  {
    title: "印鑑登録証明書と押印書面を送る",
    body: "住所・氏名・職業・年齢を申し出たうえで、印鑑登録証明書と、その印鑑を押した書面を送る方法（施行規則 第15条第3項第1号）。",
  },
  {
    title: "本人限定受取郵便などを受け取る",
    body: "業者が本人限定受取郵便等を送り、その到達を確かめる方法（同第2号）。代金を本人限定受取郵便等で支払う方法もあります（同第3号）。",
  },
  {
    title: "書類を送り、転送不要の郵便を受け取る",
    body: "住民票の写しなどを送る、またはICチップに記録された情報や、業者が提供するソフトウェアで撮影した身分証明書の画像を送信したうえで、その住所あての転送不要の配達記録郵便等を受け取る方法（同第4号）。",
  },
  {
    title: "書類の写し2点などを送る",
    body: "身分証明書等や住民票の写し等のうち2点の写しを送る、または1点の写しと住所の記載がある補完書類（発行から6か月以内の公共料金の領収書など）を送り、転送不要の配達記録郵便等を受け取る方法（同第5号）。",
  },
];

const exempts = [
  "自動二輪車・原動機付自転車（部分品を含む）",
  "エアコンの室外ユニット・電気温水機器のヒートポンプ",
  "家庭用コンピュータゲームのソフト",
  "光学的方法で音や影像を記録した物（CD・DVDなど）",
  "電線",
  "金属製のグレーチング",
  "書籍",
];

const faqs = [
  {
    q: "宅配買取ではどの方法で本人確認されますか？",
    a: "法律と施行規則には、非対面で使える複数の方法が定められていて、どれを使うかは業者が決めます。身分証明書の画像を送る方法も、施行規則では画像の送信だけでは足りず、その住所あての転送不要の郵便物が届くことの確認と組み合わせる形になっています（第15条第3項第4号）。申込み前に、各社の案内で必要な書類と手順を確認してください。",
  },
  {
    q: "査定額が1万円未満なら本人確認はいりませんか？",
    a: "古物営業法では、対価の総額が1万円未満の取引は確認義務の対象外とされています（第15条第2項第1号・施行規則 第16条第1項）。ただしゲームソフト・CDやDVD・書籍などは金額にかかわらず確認が必要です（施行規則 第16条第2項）。また、法律上の義務がなくても、業者が自社の手続きとして書類の提出を求めることはあります。",
  },
  {
    q: "職業まで聞かれるのはなぜですか？",
    a: "古物営業法が確認すべき項目として、住所・氏名・年齢に加えて職業を定めているためです（第15条第1項）。",
  },
  {
    q: "質屋に預けるときも本人確認書類は必要ですか？",
    a: "必要です。質屋営業法でも、質屋は質置主の住所・氏名・職業・年齢を確認しなければならないと定められています（第12条）。質入れと買取の違いは「質屋と買取の違い」で整理しています。",
  },
];

const sources = [
  { label: "古物営業法（e-Gov法令検索）", href: "https://laws.e-gov.go.jp/law/324AC0000000108" },
  { label: "古物営業法施行規則（e-Gov法令検索）", href: "https://laws.e-gov.go.jp/law/407M50400000010" },
  { label: "質屋営業法（e-Gov法令検索）", href: "https://laws.e-gov.go.jp/law/325AC0000000158" },
];

export default function HonninKakuninPage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs
            items={[
              { label: "売り方ガイド", href: "/guide/" },
              { label: "買取の本人確認書類" },
            ]}
          />
          <p className="eyebrow mt-8 mb-4">GUIDE — LAW</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">
            買取の本人確認書類
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            ブランド品を売るときに身分証明書の提示や画像の送信を求められるのは、業者ごとの方針ではなく、古物営業法で古物商に本人確認の義務があるためです。店頭で示す書類、宅配買取で使われる確認方法、確認が不要になる例外を、条文に沿って整理します。
          </p>
        </div>
      </section>

      {/* なぜ必要か */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-10">本人確認が求められる理由</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {basics.map((p) => (
            <div key={p.title} className="card-lux p-7">
              <p className="eyebrow mb-3">{p.eyebrow}</p>
              <h3 className="text-lg text-ink mb-3">{p.title}</h3>
              <p className="text-[0.88rem] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 店頭 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">店頭・出張買取で示す書類</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-6">
            対面で確認する場合、施行規則は次のような資料の提示を受けて確認すると定めています（古物営業法施行規則 第15条第1項）。
          </p>
          <ul className="space-y-3 max-w-3xl">
            {tento.map((c) => (
              <li key={c} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                <span className="text-gold font-bold shrink-0">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="note-box mt-8 max-w-3xl">
            どの書類を受け付けるか（健康保険証や在留カードなどの扱いを含む）は業者の案内で確認してください。当サイトは各社の受付書類の一覧は掲載していません。
          </div>
        </div>
      </section>

      {/* 宅配 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">宅配買取（非対面）の確認方法</h2>
        <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-8">
          顔を合わせない宅配買取では、施行規則 第15条第3項に定める方法のいずれかで確認します。主なものは次のとおりです（このほかにも同項に定める方法があります）。
        </p>
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
          {takuhai.map((t) => (
            <div key={t.title} className="card-lux p-7">
              <h3 className="text-lg text-ink mb-3">{t.title}</h3>
              <p className="text-[0.88rem] leading-relaxed text-ink-soft">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 例外 */}
      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-8">確認が不要になる場合と、その例外</h2>
          <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft mb-6">
            対価の総額が1万円未満の取引と、自分が売った品物をその相手から買い戻す場合は、確認の措置をとらなくてよいとされています（古物営業法 第15条第2項・施行規則 第16条第1項）。ただし次の品物は、1万円未満でも確認が必要です（施行規則 第16条第2項）。
          </p>
          <ul className="space-y-3 max-w-3xl">
            {exempts.map((c) => (
              <li key={c} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                <span className="text-gold font-bold shrink-0">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="note-box mt-8 max-w-3xl">
            ブランドのバッグ・財布・時計・アクセサリーはこの一覧にありませんが、1万円未満かどうかは査定額が出るまで分からないことが多く、業者が自社の手続きとして書類を求めることもあります。申込みの前に用意しておくと手続きが止まりません。
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">よくある質問</h2>
        <div className="max-w-3xl">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>

        <div className="note-box mt-10 max-w-3xl">
          <p className="mb-2">出典（{CHECKED}確認）</p>
          <ul className="space-y-1">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-gold underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            本ページは条文の概要をまとめた一般的な解説であり、個別の取引についての法的助言ではありません。
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <a href="/guide/shichiya/" className="btn-gold">質屋と買取の違いを読む</a>
          <a href="/guide/houhou/" className="btn-line">出張・宅配・店頭買取の違い</a>
          <a href="/guide/" className="btn-line">売り方ガイドに戻る</a>
        </div>
      </section>
    </main>
  );
}
