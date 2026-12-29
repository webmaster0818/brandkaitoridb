import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "ブランド食器の買取ガイド｜使用済み・箱なし・欠けの扱いを5社の公式記載で比較",
  description:
    "マイセンやウェッジウッド、バカラなどのブランド食器を売る前に、使用済み、箱なし、欠け、セット不足の扱いを買取業者5社の公式サイトの記載で比べました。銀食器を磨く前の注意もまとめています。",
  alternates: { canonical: `${SITE_URL}/guide/tableware/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/"
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/"
  }
];

const rows = [
  {
    "label": "使用済み",
    "cells": [
      "対象",
      "対象",
      "対象",
      "状態を見て判断",
      "対象外（新品未使用・箱付きのみ）"
    ]
  },
  {
    "label": "箱なし",
    "cells": [
      "対象",
      "記載を確認できず",
      "対象",
      "状態を見て判断",
      "対象外"
    ]
  },
  {
    "label": "欠け・ひび",
    "cells": [
      "査定可能（減額の場合あり）",
      "はがれや傷で価格が変わる",
      "割れた置物などは対象外",
      "値段が付かない場合あり",
      "記載を確認できず"
    ]
  },
  {
    "label": "セットの不足",
    "cells": [
      "対象",
      "セットのほうが高い",
      "記載を確認できず",
      "状態を見て判断",
      "記載を確認できず"
    ]
  },
  {
    "label": "ノーブランド",
    "cells": [
      "ブランド食器と一緒なら相談可",
      "デザイン次第で対象",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  }
];

const quotes = [
  {
    "name": "高く売れるドットコム",
    "href": "/reviews/takakuureru/",
    "items": [
      "使用済み：「ウェッジウッドなどの有名ブランドであれば、中古品でも高い需要があるため、1点ずつ丁寧に査定をおこないます。」",
      "欠け：「欠けやヒビ、金彩・絵付けの剥がれがある食器でも査定は可能です。」",
      "セット不足：「食洗機の使用によるくすみや、ペア・セットの点数が欠けている食器でも買取いたします。」",
      "箱なし：「箱や付属品がなくても、ほとんどの商品を買取できます。」"
    ],
    "source": "食器・ブランド食器の買取ページ"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "items": [
      "「ブランド食器であれば中古の食器であってもお買取りは可能ですが、キズや絵付けのはがれなどの使用状況よってお値段が変わってきてしまう」",
      "「ノーブランドの食器でもデザイン次第でお買取りさせて頂いております。」",
      "遠方：「ブランド品に限り、送料無料の宅配買取サービスも実施しております。」"
    ],
    "source": "食器・陶器の買取ページ"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/",
    "items": [
      "「箱なしや使用済みの食器もご相談ください。」",
      "買取できないものの例：「割れている置物」。「本来の用途を果たせない状態のものは買取できません。」"
    ],
    "source": "ブランド食器の買取ページ・買取できないもの"
  },
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "items": [
      "欠け・ひび：「欠けやひび、金彩の著しい剥がれがある個体はジャンク品扱いとなり、お値段がつけられないケースもある」",
      "箱なし・客数の不足：「状態を拝見した上で、お買取り可能か判断させていただきます。」"
    ],
    "source": "食器の買取ページ"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "items": [
      "「食器類は、新品未使用で箱付のものでしたら、お取扱い可能です。」",
      "量が多い場合は出張買取を案内"
    ],
    "source": "香水の買取ページのよくある質問"
  }
];

const steps = [
  {
    "title": "客数と付属品を数える",
    "body": "カップとソーサーの組、皿の枚数、ふたの有無を書き出します。高く売れるドットコムとティファナは、そろっているほうが査定額が上がると案内しています。"
  },
  {
    "title": "刻印と傷を撮影する",
    "body": "裏面の刻印、全体、欠けや金彩のはがれを撮ります。傷を先に伝えておくと、査定後の減額や行き違いを避けやすくなります。"
  },
  {
    "title": "運び方を決める",
    "body": "点数が多い場合は、自分で梱包しない出張買取が候補になります。宅配で送る場合は、1点ずつ包み、箱の中で動かないように固定してください。"
  }
];

const faqs = [
  {
    "q": "普段使いしていたブランド食器も売れますか？",
    "a": "高く売れるドットコム・ティファナ・エコリングは、使用済みのブランド食器も扱っています。おたからやは、状態を見て判断するとしています。ザ・ゴールドは、新品未使用で箱付きのものに限っています（2026年12月28日確認）。"
  },
  {
    "q": "6客セットのうち1客が欠けていても売れますか？",
    "a": "高く売れるドットコムは、点数が不足しているセットも買い取ると案内しています。おたからやは、状態を見て減額の度合いを判断するとしています。残りの客数を先に伝えてください。"
  },
  {
    "q": "引き出物でもらった食器も売れますか？",
    "a": "ティファナは、引き出物や贈答品の買取例を公式サイトに掲載しています。ザ・ゴールドも、新品未使用で箱付きの食器を扱っています。箱を開けていない場合は、そのままの状態で相談してください。"
  },
  {
    "q": "ブランドが分からない食器も査定できますか？",
    "a": "高く売れるドットコムは、底面の刻印や外箱からブランドを確認する方法を案内しています。ティファナも、価値の分からない古い食器を査定するとしています。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/tableware/"
      eyebrow="GUIDE — TABLEWARE"
      crumb="ブランド食器を売る実務"
      title="ブランド食器の買取ガイド"
      lead="使ったことのあるブランド食器も、買取の対象としている業者があります。新品未使用で箱付きの品に限る業者もあるため、手元の食器の状態に合う申込み先を選ぶことが大切です。5社の公式サイトの記載を条件ごとに並べました。"
      faqs={faqs}
      related={[
  {
    "href": "/guide/damaged/",
    "label": "傷・使用感のある品の扱いを見る",
    "primary": true
  },
  {
    "href": "/guide/houhou/",
    "label": "出張・宅配・店頭の違いを確認する"
  },
  {
    "href": "/guide/fountain-pen/",
    "label": "万年筆を売る実務を読む"
  },
  {
    "href": "/guide/",
    "label": "売り方ガイドに戻る"
  }
]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 使用済み・箱なし・欠けの扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          食器の扱いを公式サイトに書いている5社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。「記載を確認できず」は、確認したページに書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">使った食器は、ザ・ゴールド以外の4社に相談できます。</span>ザ・ゴールドは、食器の対象を新品未使用で箱付きのものとしています。贈答品を箱のまま保管している場合の相談先になります。
          </p>
          <p>
            <span className="font-bold text-ink">欠けやひびのある食器は、期待しすぎないでください。</span>高く売れるドットコムは査定を受け付けていますが、おたからやは値段が付かない場合もあると説明しています。
          </p>
          <p>
            <span className="font-bold text-ink">相場の目安は、7ブランドの落札データで確かめられます。</span><a href="/souba/baccarat/" className={L}>バカラ</a>、<a href="/souba/wedgwood/" className={L}>ウェッジウッド</a>、<a href="/souba/herend/" className={L}>ヘレンド</a>、<a href="/souba/lladro/" className={L}>リヤドロ</a>、<a href="/souba/meissen/" className={L}>マイセン</a>、<a href="/souba/royal-copenhagen/" className={L}>ロイヤルコペンハーゲン</a>、<a href="/souba/noritake/" className={L}>ノリタケ</a>の平均落札価格をシリーズ別に掲載しています。同じブランドでも、シリーズと客数で価格が変わります。金額は、複数の業者に同じ写真を見せて比べてください。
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
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 洗う・磨く前に確認すること</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">金彩や絵付けのある食器は、強くこすらないでください。</span>高く売れるドットコムは、ほこりや水垢を拭き取ると印象がよくなるとしながら、金彩などを傷めないよう注意を促しています。
          </p>
          <p>
            <span className="font-bold text-ink">黒ずんだ銀食器は、そのまま出す方法があります。</span>同社は、銀食器の黒ずみは磨けば戻ると説明し、「自己判断で磨きすぎると傷の原因になる」としています。純銀と銀メッキでは価値も手入れの方法も違うため、見分けが付かないうちは磨かないほうが安全です。指輪やネックレスの黒ずみの扱いは、<a href="/guide/silver/" className={L}>シルバーアクセサリーの買取ガイド</a>にまとめています。
          </p>
          <p>
            <span className="font-bold text-ink">ブランドは、器の裏側で確かめます。</span>底面の刻印（バックスタンプ）から、ブランドを特定できることがあります。読み取れない場合も、刻印の写真があれば問い合わせに使えます。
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
