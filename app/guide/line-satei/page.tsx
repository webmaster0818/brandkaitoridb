import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEWS } from "../../lib/reviews";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "ブランド品のLINE査定 — 対応業者と送る前の確認点",
  description:
    "ブランド品をLINEで査定できる業者を、公式サイトの記載をもとに一覧にしました。各社の回答の扱い、査定後に進める買取方法、送る写真と確認しておきたい条件をまとめています。",
  alternates: { canonical: `${SITE_URL}/guide/line-satei/` },
};

// LINE査定の記載は app/lib/reviews.ts（公式サイトで確認済み）の内容を短くまとめたもの。新しい事実は足していない。
// 業者名・買取方法・確認日は reviews.ts から描画する。RECLO は買取サイトのメンテナンス中のため表に入れず注記する。
const LINE_NOTES: { slug: string; note: string; care: string }[] = [
  {
    slug: "first-class",
    note: "写真を送ると金額を提示。24時間受付",
    care: "店舗はなく、出張は東京都・神奈川県・千葉県・埼玉県。宅配をキャンセルしたときの返送料の負担は記載なし",
  },
  {
    slug: "librand",
    note: "取り扱いジャンルごとにLINE査定を案内",
    care: "宅配の送料と査定料は同社負担・無料",
  },
  {
    slug: "galleryrare",
    note: "LINE・メール・電話で事前査定を受けてから品物を送る流れ",
    care: "事前査定を受けずに送った品物は、全額補償の対象外",
  },
  {
    slug: "urucoco",
    note: "Web・LINE・ビデオ通話・電話で事前査定",
    care: "ビデオ査定の金額は「あくまで目安の金額」。宅配は事前の申込みなしに送ると受け取ってもらえないことがある",
  },
  {
    slug: "maruka",
    note: "LINE・電話・メールで事前査定",
    care: "実物を確認したあとの金額は変わる場合がある。30万円を超える品物は、事前査定を利用すると全額分の保険が付く",
  },
  {
    slug: "allu",
    note: "写真を送ると、最短即日で概算の査定額を案内",
    care: "当サイトで公式の記載を確認できた買取方法は店頭のみ",
  },
  {
    slug: "takayama-shichiten",
    note: "写真を送ると、買取価格の目安を無料で返信",
    care: "店頭・宅配のどちらにも進める。買取できない品物を宅配で送った場合の返送料は利用者負担",
  },
];

const rows = LINE_NOTES.map((n) => {
  const r = REVIEWS.find((x) => x.slug === n.slug);
  if (!r) throw new Error(`reviews.ts に ${n.slug} がありません`);
  return { ...n, name: r.name, methods: r.methods.join("・"), confirmedAt: r.confirmedAt };
});

const steps = [
  {
    eyebrow: "PHOTO",
    title: "写真は全体と細部を分けて撮る",
    body: "正面・背面・底・内側の全体写真に加えて、ロゴや刻印、品番のタグ、傷や汚れの部分を近くから撮ります。箱・保存袋・保証書などの付属品も1枚に並べておくと、有無を伝える手間が減ります。",
  },
  {
    eyebrow: "TEXT",
    title: "写真で伝わらない情報を文字で添える",
    body: "ブランド名とモデル名、購入した時期、使った頻度、におい、動作の状態は写真では分かりません。分かる範囲で書き、分からない項目は「不明」と伝えます。",
  },
  {
    eyebrow: "COMPARE",
    title: "同じ写真と文章を複数社に送る",
    body: "条件をそろえると、各社の回答を比べやすくなります。金額に幅がある回答は、下限の金額がどのような状態のときのものかを聞いておくと判断しやすくなります。",
  },
];

const checks = [
  "回答の金額は確定額か、実物を見たあとに変わる目安か",
  "金額が下がった場合に、キャンセルできるか",
  "宅配をキャンセルしたときの返送料は、どちらが負担するか",
  "宅配で送る品物に付く補償の上限額と、事前査定が条件になっているか",
  "店頭・宅配・出張のうち、住んでいる地域で使える方法はどれか",
];

const faqs = [
  {
    q: "LINE査定の金額で必ず買い取ってもらえますか？",
    a: "確定額とは限りません。マルカは、実物を確認したあとの金額が変わる場合があると案内しています。ALLUは「概算の査定額」、高山質店は「買取価格の目安」という説明です。金額が決まるのは、実物を見せたあとと考えてください。",
  },
  {
    q: "LINE査定だけして、売らなくてもよいですか？",
    a: "査定は金額の提示なので、納得できなければ売る必要はありません。まだ品物を送っていない段階なら、返送料もかかりません。品物を送ったあとの条件は業者ごとに異なるため、発送する前に確認してください。",
  },
  {
    q: "LINEで本人確認書類も送るのですか？",
    a: "金額の目安を聞く段階と、売買の契約をする段階は別です。買取の契約では、古物営業法にもとづく本人確認があります。確認の方法は買取方法によって変わるため、「買取の本人確認書類」のページで条文に沿って整理しています。",
  },
];

export default function LineSateiPage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 md:pt-14 md:pb-16">
          <Breadcrumbs items={[{ label: "売り方ガイド", href: "/guide/" }, { label: "LINE査定" }]} />
          <p className="eyebrow mt-8 mb-4">GUIDE — LINE</p>
          <h1 className="text-3xl md:text-4xl leading-snug text-ink">ブランド品のLINE査定</h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            LINE査定は、品物の写真を送って金額の目安を聞く方法です。来店や発送の前に複数の業者を比べられますが、回答の金額を「目安」「概算」と説明している業者もあります。当サイトが公式サイトで記載を確認した{rows.length}社の対応と、送る前に確かめておきたい点をまとめます。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">LINE査定の記載を公式サイトで確認できた{rows.length}社</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          当サイトの業者レビュー{REVIEWS.length}社のうち、レビューの作成時にLINE査定の記載を確認できた業者です。並び順は優劣を表しません。表にない業者にも、LINE査定に対応している業者がある可能性があります。
        </p>
        <div className="overflow-x-auto">
          <table className="table-lux min-w-[820px]">
            <thead>
              <tr>
                <th>業者</th>
                <th>LINE査定の案内</th>
                <th>査定後に進める買取方法</th>
                <th>あわせて確認したい点</th>
                <th>公式の確認日</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.slug}>
                  <td className="font-bold text-ink">
                    <a href={`/reviews/${r.slug}/`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
                      {r.name}
                    </a>
                  </td>
                  <td>{r.note}</td>
                  <td>{r.methods}</td>
                  <td>{r.care}</td>
                  <td className="whitespace-nowrap">{r.confirmedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.8rem] text-muted">
          ※出典：各社の公式サイト。運営会社・手数料の全文は、業者名のリンク先の検証レビューに掲載しています。RECLO（リクロ）もLINE査定を案内していましたが、2026年12月11日時点で買取サイトがメンテナンス中だったため、表に入れていません。
        </p>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-10">写真と文章の送り方</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((p) => (
              <div key={p.title} className="card-lux p-7">
                <p className="eyebrow mb-3">{p.eyebrow}</p>
                <h3 className="text-lg text-ink mb-3">{p.title}</h3>
                <p className="text-[0.88rem] leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-6">品物を送る前に業者へ確認する{checks.length}項目</h2>
        <ul className="max-w-3xl space-y-3 text-[0.92rem] leading-relaxed text-ink-soft">
          {checks.map((c) => (
            <li key={c} className="flex items-baseline gap-2.5">
              <span className="text-gold text-[0.7rem] shrink-0">◆</span>
              {c}
            </li>
          ))}
        </ul>
        <div className="note-box mt-10 max-w-3xl">
          LINEで返ってきた金額が高いか低いかは、
          <a href="/souba/" className="text-gold underline">実売相場データ</a>
          と見比べると判断しやすくなります。実売価格は買取査定額とは異なり、査定額は実売より低くなるのが一般的です。
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">よくある質問</h2>
        <div className="max-w-3xl">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <a href="/ranking/" className="btn-gold">買取業者の比較表を見る</a>
          <a href="/guide/houhou/" className="btn-line">出張・宅配・店頭買取の違い</a>
          <a href="/guide/honnin-kakunin/" className="btn-line">買取の本人確認書類</a>
          <a href="/guide/" className="btn-line">売り方ガイドに戻る</a>
        </div>
      </section>
    </main>
  );
}
