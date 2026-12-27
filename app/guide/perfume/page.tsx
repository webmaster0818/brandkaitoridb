import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "香水の買取ガイド｜使いかけは残量何割まで売れるか・箱なし・変色の扱い",
  description:
    "使いかけの香水を売る前に、残量の基準、箱なし、変色、スプレーの故障の扱いを買取業者5社の公式サイトの記載で比べました。残量は「半分以上」と「7割以上」で基準が分かれます。",
  alternates: { canonical: `${SITE_URL}/guide/perfume/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/"
  },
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
  }
];

const rows = [
  {
    "label": "使いかけの残量",
    "cells": [
      "半分以上",
      "7割以上",
      "割合の記載なし（残量は査定で重視）",
      "割合の記載なし（使用済みも対象）",
      "割合の記載なし（使用済みも対象）"
    ]
  },
  {
    "label": "箱なし",
    "cells": [
      "記載を確認できず",
      "対象（査定額が変わる場合あり）",
      "対象",
      "対象",
      "記載を確認できず"
    ]
  },
  {
    "label": "変色・古い香水",
    "cells": [
      "ブランドや品物による",
      "劣化が激しいと難しい",
      "対象",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "スプレーの故障",
    "cells": [
      "記載を確認できず",
      "難しい場合がある",
      "対象",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "ミニボトル・試供品",
    "cells": [
      "記載を確認できず",
      "記載を確認できず",
      "対象",
      "対象外",
      "記載を確認できず"
    ]
  }
];

const quotes = [
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "items": [
      "「ティファナでは使いかけの中古品の香水もお買取り可能です。（残量が半分以上残っているモノのみ）」",
      "古い香水：「古い香水でもブランドやアイテムなどによってはお買取り出来る場合がございますのでぜひご相談下さい。」"
    ],
    "source": "香水・化粧品の買取ページ"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "items": [
      "「香水は、開封後も残量が7割以上あれば、基本的にお取扱い可能です。」",
      "「残量が７割以下のもの、経年劣化の激しいもの、スプレー部分など故障しているものは買取が難しい場合がありますので、ご了承ください。」",
      "「付属品が無い、古くて傷がある香水でも、取扱いが可能です。」"
    ],
    "source": "香水の買取ページ"
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "items": [
      "変色：「直射日光や経年変化によって液体に変色やわずかな沈殿物が見られる香水であっても大丈夫です。」",
      "スプレー：「スプレーが出ない状態の香水であっても大丈夫です。」",
      "ミニボトルやサンプルも「積極的にお買取りさせていただきます。」と案内"
    ],
    "source": "香水の買取ページ"
  },
  {
    "name": "買取王子",
    "href": "/reviews/kaitoriouji/",
    "items": [
      "「使用済・開封済、元箱がないコスメ・香水でも買取いたします。」",
      "対象外：「テスター、ミニサンプル」「大きな汚れがあるもの」"
    ],
    "source": "コスメ・香水の買取ページ"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/",
    "items": [
      "「使用済でも積極的に買取中！」",
      "取り扱いの種類として「パルファム」「オーデパルファム」「オードトワレ」「オーデコロン」を掲載"
    ],
    "source": "香水の買取ページ"
  }
];

const steps = [
  {
    "title": "液面と名称が分かる写真を撮る",
    "body": "正面から液面が見える写真と、底面のラベルの写真を用意します。商品名、種類、容量が分かると、業者が品物を特定しやすくなります。"
  },
  {
    "title": "箱と付属品をそろえる",
    "body": "箱がなくても査定に出せますが、おたからやは箱や限定のチャームがあるとプラス評価になりやすいと説明しています。残っていれば一緒に出してください。"
  },
  {
    "title": "漏れない状態で梱包する",
    "body": "キャップを閉め、ボトルを1本ずつ袋と緩衝材で包みます。香水の発送条件は運送会社によって異なるため、送る前に、買取業者か運送会社に確認してください。"
  }
];

const faqs = [
  {
    "q": "使いかけの香水は、どのくらい残っていれば売れますか？",
    "a": "ティファナは半分以上、ザ・ゴールドは7割以上を基準として公式サイトに書いています。おたからや・買取王子・エコリングは、使いかけも対象としていますが、割合の基準は示していません（2026年12月28日確認）。"
  },
  {
    "q": "箱がない香水も売れますか？",
    "a": "ザ・ゴールド・おたからや・買取王子は、箱がない香水も対象としています。ザ・ゴールドは、付属品の有無で査定額が変わる場合があると説明しています。"
  },
  {
    "q": "色が変わった古い香水は売れますか？",
    "a": "おたからやは、変色やわずかな沈殿物がある香水も査定すると案内しています。ザ・ゴールドは、経年劣化の激しいものは買取が難しい場合があるとしています。"
  },
  {
    "q": "中身が空の香水瓶は売れますか？",
    "a": "5社の香水のページでは、空のボトルの扱いを確認できませんでした。空き瓶を売りたい場合は、写真を添えて個別に問い合わせてください。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/perfume/"
      eyebrow="GUIDE — PERFUME"
      crumb="香水を売る実務"
      title="香水の買取ガイド"
      lead="香水は、使いかけでも買取の対象になりやすい品目です。ただし、必要な残量は業者によって違い、公式サイトに半分以上と書く業者もあれば、7割以上と書く業者もあります。5社の記載を条件ごとに並べました。"
      faqs={faqs}
      related={[
  {
    "href": "/guide/cosmetics/",
    "label": "ブランド化粧品を売る実務を読む",
    "primary": true
  },
  {
    "href": "/guide/no-box/",
    "label": "箱なし・付属品なしの扱いを見る"
  },
  {
    "href": "/guide/line-satei/",
    "label": "写真で査定できる業者を見る"
  },
  {
    "href": "/guide/",
    "label": "売り方ガイドに戻る"
  }
]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 残量・箱なし・変色の扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          香水の買取ページがある5社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。「記載を確認できず」は、香水のページに書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">残量が半分から7割の香水は、申込み先で結果が変わります。</span>ティファナは半分以上を対象とし、ザ・ゴールドは7割以上を目安としています。
          </p>
          <p>
            <span className="font-bold text-ink">残量が半分に満たない場合は、割合を書いていない業者に相談してください。</span>おたからや・買取王子・エコリングは、使いかけの残量を割合では示していません。どの残量でも売れるという意味ではないため、写真で液面を見せて確認するのが確実です。
          </p>
          <p>
            <span className="font-bold text-ink">スプレーが壊れた香水も、扱いが分かれます。</span>おたからやは相談を受け付け、ザ・ゴールドは買取が難しい場合があるとしています。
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
            買取の可否と金額は、品物を見たうえで各社が決めます。記載は変わることがあるため、申込み前に公式サイトで確認してください。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 残量の確認方法と、まとめて売る場合の注意</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            残量は、ボトルを平らな場所に立て、液面の高さで見ます。底が厚いボトルや下が広いボトルは、見た目の高さと実際の量がずれます。基準に近い場合は「半分くらい」と伝えるより、正面から撮った写真を送るほうが行き違いを防げます。
          </p>
          <p>
            容器に書かれた内容量（ml）も控えておいてください。同じ名前の香水でも、オードトワレとオーデパルファムなどの種類や、容量の違いで別の商品になります。
          </p>
          <p>
            <span className="font-bold text-ink">化粧品と一緒に送る場合は、対象外の品物を混ぜないようにします。</span>ティファナとザ・ゴールドは、香水なら使いかけを扱いますが、化粧品は未使用・未開封に限っています。買取王子は、対象外の品物を送料利用者負担で返送することがあるとしています。化粧品の条件は<a href="/guide/cosmetics/" className={L}>ブランド化粧品の買取ガイド</a>で確認できます。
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
