import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "万年筆の買取ガイド｜名入れ・インク詰まり・ペン先の曲がりを5社の公式記載で比較",
  description:
    "モンブランやペリカン、パイロットなどの万年筆を売る前に、名入れ、インクの固着、ペン先の曲がり、箱なしの扱いを買取業者5社の公式サイトの記載で比べました。名入れは、対象と対象外に分かれます。",
  alternates: { canonical: `${SITE_URL}/guide/fountain-pen/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/"
  },
  {
    "name": "ネットオフ",
    "href": "/reviews/netoff/"
  },
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/"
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
    "label": "名入れ・刻印",
    "cells": [
      "対象",
      "対象外",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "インクの固着",
    "cells": [
      "対象",
      "記載を確認できず",
      "査定可能",
      "ボールペンは対象",
      "故障品は対象外"
    ]
  },
  {
    "label": "ペン先の曲がり",
    "cells": [
      "査定可能",
      "軽度なら対象",
      "状態に不安がある品も相談可",
      "ブランドによる",
      "故障品は対象外"
    ]
  },
  {
    "label": "箱・保証書なし",
    "cells": [
      "対象",
      "対象",
      "査定可能",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "ブランドの刻印がない品",
    "cells": [
      "記載を確認できず",
      "記載を確認できず",
      "買取可能な場合あり",
      "記載を確認できず",
      "対象外"
    ]
  }
];

const quotes = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "items": [
      "名入れ：「記念品等で名前の刻印が入っているお品物であっても、喜んで査定を承ります。」",
      "インク：「内部でインクが乾燥して固まってしまっている状態や、かすれて文字が書けない万年筆であっても問題ございません。」",
      "箱なし：「万年筆本体のみの状態でも喜んで査定を承ります。」"
    ],
    "source": "万年筆の買取ページ"
  },
  {
    "name": "ネットオフ",
    "href": "/reviews/netoff/",
    "items": [
      "「外箱、保証書がなくても買取OK!」",
      "「軽度なサビ、ペン先曲がり、変色、先折れの商品も買取することが可能です。」",
      "買い取れないもの：「改造した商品、及び修理跡のある商品」「イニシャル・名前等が刻印されている商品」など",
      "「これらの商品を送っていただいた場合、有料にてご返送させていただく場合もございます」"
    ],
    "source": "万年筆・ボールペンの買取ページ"
  },
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/",
    "items": [
      "「インクの詰まりや多少の傷、保証書がない状態でも査定は可能です。」",
      "「上記のメーカー以外の万年筆や、ノーブランド・国産の実用モデルでも、買取可能な場合があります。」"
    ],
    "source": "万年筆の買取ページ"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "items": [
      "「錆びや変色、ペン先不良などの万年筆、インク切れや汚れたボールペンなどのお買取も積極的に行っております。」",
      "「万年筆ブランド専用のインクやカートリッジであればお買取させて頂きます。」"
    ],
    "source": "万年筆・ボールペンの買取ページ"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "items": [
      "「使用済みのものでも取扱いしております。」",
      "「経年劣化などにより状態が著しく悪くなっているもの、故障しているもの、ブランド刻印が無いもの、一般事務用筆記具は取扱いしておりませんので、ご了承ください。」"
    ],
    "source": "ブランド筆記具の買取ページ"
  }
];

const steps = [
  {
    "title": "刻印とモデル名を控える",
    "body": "キャップ、クリップ、ペン先の刻印を確認します。ペン先の「14K」「18K」と、軸の名入れの有無を写真に撮っておいてください。"
  },
  {
    "title": "付属品をまとめる",
    "body": "箱、保証書、コンバーター、未使用のカートリッジをそろえます。ザ・ゴールドは、替えのインクも一緒に持ち込むよう案内しています。"
  },
  {
    "title": "キャップを閉めて包む",
    "body": "高く売れるドットコムは、ペン先を保護するためにキャップを閉め、宅配ではペン先が動かないよう緩衝材で包む方法を案内しています。"
  }
];

const faqs = [
  {
    "q": "名前が彫られた万年筆は売れますか？",
    "a": "おたからやは、名入れの万年筆も査定すると案内しています。ネットオフは、イニシャルや名前が刻印された商品を買い取れないものとしています（2026年12月28日確認）。ほかの3社は、万年筆のページに記載がありませんでした。"
  },
  {
    "q": "インクが固まって書けない万年筆も売れますか？",
    "a": "おたからやと高く売れるドットコムは、査定に出せると案内しています。ザ・ゴールドは故障しているものを扱っていないため、事前の確認が必要です。"
  },
  {
    "q": "万年筆を洗ってから出すほうがよいですか？",
    "a": "無理に洗う必要はありません。表面の汚れを拭き取る程度にとどめ、固まったインクは症状として伝えてください。分解して部品を傷めると、対象外になる可能性があります。"
  },
  {
    "q": "ボールペンも一緒に売れますか？",
    "a": "おたからや・ネットオフ・高く売れるドットコム・ティファナ・ザ・ゴールドの5社とも、ボールペンも扱っています。ザ・ゴールドは、一般事務用の筆記具を対象外としています。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/fountain-pen/"
      eyebrow="GUIDE — FOUNTAIN PEN"
      crumb="万年筆を売る実務"
      title="万年筆の買取ガイド"
      lead="万年筆は、箱や保証書がなくても買取の対象になります。判断が分かれるのは、名前の刻印とインクの固着です。5社の公式サイトの記載を条件ごとに並べました。"
      faqs={faqs}
      related={[
  {
    "href": "/guide/no-box/",
    "label": "箱なし・付属品なしの扱いを見る",
    "primary": true
  },
  {
    "href": "/guide/tableware/",
    "label": "ブランド食器を売る実務を読む"
  },
  {
    "href": "/guide/fur/",
    "label": "毛皮を売る実務を読む"
  },
  {
    "href": "/guide/",
    "label": "売り方ガイドに戻る"
  }
]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 名入れ・インク詰まり・ペン先の曲がりの扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          万年筆の買取ページがある5社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。「記載を確認できず」は、万年筆のページに書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">名前の刻印がある万年筆は、申込み先に注意してください。</span>おたからやは記念品の名入れも査定するとしていますが、ネットオフは、イニシャルや名前の刻印がある商品を買い取れないものに挙げています。送った場合は、返送が有料になることがあります。
          </p>
          <p>
            <span className="font-bold text-ink">使っていなかった万年筆は、故障とみなされるかどうかで分かれます。</span>おたからやと高く売れるドットコムは、インクが固まった万年筆も査定に出せると案内しています。ザ・ゴールドは故障品を扱っていないため、書ける状態かどうかを先に伝えて確認してください。
          </p>
          <p>
            <span className="font-bold text-ink">ネットオフは、軽い不具合と故障を分けています。</span>軽度なサビやペン先の曲がりは対象とし、壊れているものや修理跡のある商品は対象外としています。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">3. ペン先の素材とモデルを確認する</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">ペン先の刻印を見てください。</span>14Kや18Kと入っていれば、金のペン先です。おたからやと高く売れるドットコムは、金のペン先に素材としての価値もあると説明しています。
          </p>
          <p>
            <span className="font-bold text-ink">国内メーカーの万年筆も対象です。</span>おたからやはパイロット・セーラー・プラチナの買取を案内し、ザ・ゴールドも3社を取扱いメーカーに挙げています。
          </p>
          <p>
            <span className="font-bold text-ink">売る前に分解や修理をしないでください。</span>ネットオフは、改造した商品と修理跡のある商品を対象外としています。書けない場合も手を加えず、症状を伝えて相談するほうが、申込み先の選択肢を残せます。
          </p>
          <p>
            当サイトの相場データには、万年筆の集計を掲載していません。金額は、メーカー名、モデル名、ペン先の素材を同じように伝えたうえで、複数の業者で比べてください。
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
