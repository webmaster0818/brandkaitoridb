import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "毛皮の買取ガイド｜古い毛皮・ネーム入り・破れの扱いを4社の公式記載で比較",
  description:
    "毛皮コートやショールを売る前に、古い毛皮、ネーム刺繍、破れ、ノーブランドの扱いを買取業者4社の公式サイトの記載で比べました。登録がないと譲渡できない希少動物の毛皮についても、種の保存法の条文に沿って説明します。",
  alternates: { canonical: `${SITE_URL}/guide/fur/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/"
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
    "name": "買取大吉",
    "href": "/reviews/kaitori-daikichi/"
  }
];

const rows = [
  {
    "label": "古い毛皮",
    "cells": [
      "対象",
      "対象",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "着用した毛皮",
    "cells": [
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず",
      "対象"
    ]
  },
  {
    "label": "ネーム入り",
    "cells": [
      "対象",
      "対象（減額の場合あり）",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "破れ",
    "cells": [
      "対象",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "ノーブランド・素材不明",
    "cells": [
      "対象",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "ショールなどの小物",
    "cells": [
      "帽子などの小物類も対象",
      "ショール・マフラーも対象",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "希少動物の毛皮",
    "cells": [
      "記載を確認できず",
      "記載を確認できず",
      "買取できないものの例に記載",
      "記載を確認できず"
    ]
  }
];

const quotes = [
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "items": [
      "対象として挙げている例：「ネーム刺繍のあるもの」「数十年前に購入した古い毛皮」「破れている毛皮」「素材が不明な毛皮」「ノーブランドの毛皮」",
      "「買取可否は、実物を拝見させていただいてから判断させていただきます。」"
    ],
    "source": "毛皮製品の買取ページ"
  },
  {
    "name": "ティファナ",
    "href": "/reviews/tifana/",
    "items": [
      "古い毛皮：「ティファナではお客様が昔にご購入した古い毛皮でもお買取りさせて頂きます。」",
      "ネーム入り：「ネームが入っていると減額となる場合もございますが、お買取りは可能ですのでお気軽にお出しください。」",
      "状態：「変色や毛抜け、ニオイ移りなどがあると買取価格が下がってしまいます。」",
      "クリーニング：「クリーニングに出す必要はございません。」"
    ],
    "source": "毛皮の買取ページ"
  },
  {
    "name": "エコリング",
    "href": "/reviews/ecoring/",
    "items": [
      "取扱い：「ロシアンセーブル、ミンク、フォックス、チンチラなどの毛皮を売るなら「エコリング」。」",
      "買取できないものの例：「希少動物の毛皮・剥製・標本・骨・牙・角・およびそれらの商材」"
    ],
    "source": "毛皮の買取ページ・買取できないもの"
  },
  {
    "name": "買取大吉",
    "href": "/reviews/kaitori-daikichi/",
    "items": [
      "着用済み：「もちろん、未使用品や中古品の毛皮でもしっかり査定致します。」",
      "サイズ：「サイズに関わらず買取可能です。」"
    ],
    "source": "毛皮の買取ページ"
  }
];

const steps = [
  {
    "title": "動物の種類とタグを確認する",
    "body": "裏地や襟元のタグに、ミンク、フォックスなどの種類や生産者団体の名前が入っていることがあります。写真を撮っておくと、問い合わせのときに伝えやすくなります。"
  },
  {
    "title": "状態を明るい場所で見る",
    "body": "変色、毛抜け、におい、破れを確認します。ティファナは、クリーニングに出す必要はないと案内しています。先に費用をかけず、現状のまま相談する方法があります。"
  },
  {
    "title": "保証書や鑑定書を探す",
    "body": "ティファナは、保証書や鑑定書があると査定額に上乗せできる場合があるとしています。購入時の箱や書類が残っていれば、一緒に出してください。"
  }
];

const faqs = [
  {
    "q": "数十年前の毛皮コートでも売れますか？",
    "a": "ザ・ゴールドとティファナは、古い毛皮も買取の対象と案内しています（2026年12月28日確認）。ただし、購入時の価格に近い金額になるとは限りません。変色や毛抜けがあると、査定額は下がります。"
  },
  {
    "q": "ネームの刺繍は外してから出すほうがよいですか？",
    "a": "無理に外す必要はありません。ザ・ゴールドとティファナは、ネーム入りのままでも対象としています。外すときに裏地を傷めるおそれがあるため、そのまま査定に出し、減額の有無を確認してください。"
  },
  {
    "q": "ミンクの毛皮も登録が必要ですか？",
    "a": "登録が必要かどうかは、動物の種ごとに決まっています。環境省が公開している規制対象種の一覧で確認するか、買取業者に種類を伝えて確認してください。種類が分からない毛皮は、売る前に確かめることが必要です。"
  },
  {
    "q": "毛皮を家族や知人に譲る場合も、法律の対象になりますか？",
    "a": "対象の種であれば、無償で譲る場合も規制の対象です。種の保存法は、販売に限らず、譲渡しと譲受け、引渡しと引取りを原則として禁止しています。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/fur/"
      eyebrow="GUIDE — FUR"
      crumb="毛皮を売る実務"
      title="毛皮の買取ガイド"
      lead="古い毛皮やネーム入りの毛皮も、買取の対象として案内している業者があります。一方で、希少動物の毛皮は法律により登録がないと売れません。4社の公式サイトの記載と法律の条文をもとに、売る前に確認する点をまとめました。"
      faqs={faqs}
      related={[
  {
    "href": "/guide/clothes/",
    "label": "ブランド服・古着を売る実務を読む",
    "primary": true
  },
  {
    "href": "/guide/not-accepted/",
    "label": "買取できないものの記載を見る"
  },
  {
    "href": "/guide/perfume/",
    "label": "香水を売る実務を読む"
  },
  {
    "href": "/guide/",
    "label": "売り方ガイドに戻る"
  }
]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 古い毛皮・ネーム入り・破れの扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          毛皮の買取ページがある4社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。「記載を確認できず」は、毛皮のページと買取できないものの一覧に書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
        <div className="max-w-3xl mt-8 space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">条件を最も細かく書いているのは、ザ・ゴールドです。</span>破れている毛皮や素材が不明な毛皮も、買取の対象に挙げています。ただし、可否は実物を見て判断するとしています。
          </p>
          <p>
            <span className="font-bold text-ink">ネーム刺繍は、売れない理由にはなりにくい項目です。</span>ザ・ゴールドとティファナが対象としています。ティファナは減額になる場合があると書いているので、査定のときに影響額を聞いておくと比べやすくなります。
          </p>
          <p>
            <span className="font-bold text-ink">古い毛皮は、購入時の価格を基準にしないでください。</span>ティファナは「昔ほど高価でお買取りできるものは少なくなってしまっております」と説明しています。当サイトの相場データには、毛皮の集計を掲載していません。金額は複数の業者の査定で比べてください。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 4社の公式サイトの記載</h2>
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
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 希少動物の毛皮は、登録がないと売れない</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            種の保存法は、希少野生動植物種の個体やその加工品について、譲渡しや譲受けを原則として禁止しています（第12条第1項）。環境省は、規制の対象になる加工品の例として「毛皮のコート」を挙げています。無償で譲る場合も「譲渡し」に含まれます。
          </p>
          <p>
            主に国外に生息する「国際希少野生動植物種」は、環境大臣の登録を受けたものであれば譲渡できます（第12条第1項第6号・第20条）。環境省は、この区分の例にトラやライオンを挙げています。登録した品物は、登録票と一緒に引き渡す決まりです（第21条第3項）。
          </p>
          <p>
            <span className="font-bold text-ink">動物の種類が分からない場合は、先に種類を確かめてください。</span>対象の種は、環境省が公開している規制対象種の一覧で確認できます。登録の手続きは、一般財団法人自然環境研究センターが行っています。毛皮の見た目だけで判断せず、買取業者にも種類と登録の要否を確認してください。
          </p>
          <p>
            条文はe-Gov法令検索、制度の説明は環境省の公式サイトを2026年12月28日に確認しました。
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
