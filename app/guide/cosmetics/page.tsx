import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ブランド化粧品の買取ガイド｜使いかけ・期限切れ・試供品の扱いを5社で比較",
  description:
    "デパートコスメを売る前に、使いかけ、使用期限、試供品、箱なしの扱いを買取業者5社の公式サイトの記載で比べました。未使用品に限る業者と使いかけも扱う業者があり、申込み先を選ぶ手がかりになります。",
  alternates: { canonical: `${SITE_URL}/guide/cosmetics/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/"
  },
  {
    "name": "買取王子",
    "href": "/reviews/kaitoriouji/"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/"
  }
];

const rows = [
  {
    "label": "使いかけ",
    "cells": [
      "対象（残量が十分な場合）",
      "対象",
      "買取の事例あり",
      "対象外（未使用品のみ）",
      "対象外（未開封のみ）"
    ]
  },
  {
    "label": "使用期限",
    "cells": [
      "経過年数を査定で重視",
      "期限切れ・半年以内は対象外",
      "記載を確認できず",
      "期限切れは対象外が多い",
      "記載を確認できず"
    ]
  },
  {
    "label": "試供品・サンプル",
    "cells": [
      "対象（まとめ売り）",
      "対象外",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "箱なし",
    "cells": [
      "記載を確認できず",
      "対象",
      "記載を確認できず",
      "箱や外装の有無で価格が変わる",
      "記載を確認できず"
    ]
  },
  {
    "label": "海外の化粧品",
    "cells": [
      "記載を確認できず",
      "日本語の成分表記がないものは対象外",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  }
];

const quotes = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "items": [
      "使いかけ：「一度開封して使用されたコスメであっても、人気ブランドのお品物や残量が十分に遺されている状態であれば問題ございません。」",
      "試供品：「スキンケアのミニボトルや、大量のサンプル（試供品）などをまとめてお出しいただくことで、一括整理としての需要を総合的に判断いたします。」"
    ],
    "source": "コスメの買取ページ"
  },
  {
    "name": "買取王子",
    "href": "/reviews/kaitoriouji/",
    "items": [
      "「使用済・開封済、元箱がないコスメ・香水でも買取いたします。」",
      "対象外：「テスター、ミニサンプル」「使用期限が切れている、もしくは半年以内に切れるもの」「日本語の成分表記が無いもの」「大きな汚れがあるもの」「医薬品の表記があるもの」",
      "返送：「お売りいただけないものは送料お客様負担で返送させていただくことがあります。」"
    ],
    "source": "コスメ・香水の買取ページ"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/",
    "items": [
      "まとめ売りの事例に「コスメ(使いかけ含む) 8点」を掲載",
      "「薬・医薬品・サプリメント」は買取できないものの例に記載"
    ],
    "source": "買取できないもの"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "items": [
      "「化粧品の場合は未使用品のみのお買取となります。」",
      "「使用期限が過ぎてしまうとお買取りできなくなる場合も多くございますのでご注意下さい。」",
      "「査定時には箱や外装フィルムの有無で価格が変動してくるアイテムも多くございます」"
    ],
    "source": "香水・化粧品の買取ページ"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "items": [
      "「化粧品は未開封の場合のみ、お取扱い可能です。」"
    ],
    "source": "香水の買取ページのよくある質問"
  }
];

const steps = [
  {
    "title": "未使用と使いかけに分ける",
    "body": "未開封、開封したが未使用、使いかけの3つに分けます。未使用品は5社とも相談先になり、使いかけは相談先が絞られます。"
  },
  {
    "title": "期限と購入時期を書き出す",
    "body": "容器と箱の使用期限を確認し、記載がなければ購入した時期をメモします。期限が近いものから先に査定に出してください。"
  },
  {
    "title": "ふたを固定して送る",
    "body": "買取王子は、輸送中にこぼれたり破損したりすると、ほかの商品の価値も下がると注意しています。液体やパウダーは袋で個別に包み、すき間を埋めて送ります。"
  }
];

const faqs = [
  {
    "q": "使いかけの口紅やアイシャドウは売れますか？",
    "a": "おたからやは、人気ブランドで残量が十分なら、開封済みの化粧品も問題ないと案内しています。買取王子も使用済みの化粧品を対象としています。ティファナとザ・ゴールドは、使いかけの化粧品を扱っていません（2026年12月28日確認）。"
  },
  {
    "q": "使用期限が切れた化粧品は売れますか？",
    "a": "買取王子は、期限切れのものと、半年以内に期限が切れるものを対象外としています。ティファナも、期限を過ぎると買い取れない場合が多いと説明しています。期限内に査定に出すことをおすすめします。"
  },
  {
    "q": "海外で買った化粧品も売れますか？",
    "a": "買取王子は、日本語の成分表記がないものを対象外としています。ほかの4社については、確認したページに記載がありませんでした。申込み前に、写真を添えて確認してください。"
  },
  {
    "q": "化粧品だけを送っても査定してもらえますか？",
    "a": "受付できる点数や金額の条件は、業者ごとに異なります。各社のレビューページで買取方法と費用を確認し、バッグや服などと一緒に出す方法も検討してください。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/cosmetics/"
      eyebrow="GUIDE — COSMETICS"
      crumb="ブランド化粧品を売る実務"
      title="ブランド化粧品の買取ガイド"
      lead="使いかけの化粧品を買い取るかどうかは、業者によって分かれます。未使用品だけを扱う業者に使いかけを送ると、返送の手間がかかります。5社の公式サイトの記載を条件ごとに並べました。"
      faqs={faqs}
      related={[
  {
    "href": "/guide/perfume/",
    "label": "香水を売る実務を読む",
    "primary": true
  },
  {
    "href": "/guide/houhou/",
    "label": "出張・宅配・店頭の違いを確認する"
  },
  {
    "href": "/guide/not-accepted/",
    "label": "買取できないものの記載を見る"
  },
  {
    "href": "/guide/",
    "label": "売り方ガイドに戻る"
  }
]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 使いかけ・期限切れ・試供品の扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          化粧品の扱いを公式サイトに書いている5社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。「記載を確認できず」は、確認したページに書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">使いかけは、申込み先を選んでください。</span>おたからや・買取王子・エコリングは扱っていますが、ティファナとザ・ゴールドは未使用・未開封の化粧品に限っています。
          </p>
          <p>
            <span className="font-bold text-ink">試供品は、判断が正反対に分かれます。</span>おたからやは化粧品や香水とまとめて出すことを歓迎し、買取王子は買い取れないものに挙げています。
          </p>
          <p>
            <span className="font-bold text-ink">使用期限は、早めの確認が必要です。</span>買取王子は、期限が半年以内に切れるものも対象外としています。未使用でも、しまったままにすると売り先が減ります。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 5社の公式サイトの記載</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            上の表のもとになった記載です（2026年12月28日確認）。
          </p>
          <QuoteTable rows={quotes} />
          <p className="max-w-3xl mt-6 text-[0.84rem] leading-relaxed text-ink-soft">
            買取の可否と金額は、品物を見たうえで各社が決めます。記載は変わることがあるため、申込み前に公式サイトで確認してください。香水は扱いが異なるため、<a href="/guide/perfume/" className={L}>香水の買取ガイド</a>に分けて掲載しています。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 使用期限が書かれていない化粧品の見方</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            化粧品の容器には、使用期限が必ず書かれているわけではありません。医薬品医療機器等法が使用期限の記載を求めているのは、厚生労働大臣が指定する化粧品です（第61条第5号）。期限の記載がないことだけでは、期限切れとも新しい品とも判断できません。
          </p>
          <p>
            一方で、製造番号または製造記号は、原則として容器や包装に書かれています（同条第3号）。期限が見当たらない場合は、この番号と購入した時期を控えておくと、業者に状態を説明しやすくなります。
          </p>
          <p>
            条文は、e-Gov法令検索で2026年12月28日に確認しました。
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
