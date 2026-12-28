import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import ConditionTable from "../../components/ConditionTable";
import QuoteTable from "../../components/QuoteTable";

export const metadata: Metadata = {
  title: "シルバーアクセサリーの買取ガイド｜黒ずみ・破損・名入れの扱いを4社の公式記載で比較",
  description:
    "シルバーアクセサリーを売る前に、黒ずみ、切れたチェーン、名入れ、メッキの扱いを買取業者4社の公式サイトの記載で比べました。磨くべきかどうかの案内の違いと、銀の重さで売る場合とブランド品として売る場合の違いもまとめています。",
  alternates: { canonical: `${SITE_URL}/guide/silver/` },
};

const L = "underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors";

// 各社公式サイトの該当ページを2026-12-28に取得。「」内は原文（機械照合済み）。
const dealers = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/"
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/"
  },
  {
    "name": "まねきや",
    "href": "/reviews/manekiya/"
  },
  {
    "name": "コメ兵",
    "href": "/reviews/komehyo/"
  }
];

const rows = [
  {
    "label": "黒ずみ・変色",
    "cells": [
      "買取可能（磨かずに持ち込むよう案内）",
      "対象",
      "査定に影響する可能性（クロスで拭くことを案内）",
      "クロムハーツは本質的な魅力が損なわれないと説明"
    ]
  },
  {
    "label": "切れ・破損",
    "cells": [
      "買取可能",
      "対象",
      "記載を確認できず",
      "明らかな破損は対象外"
    ]
  },
  {
    "label": "刻印が読めない",
    "cells": [
      "査定可能（比重などで確認）",
      "記載を確認できず",
      "記載を確認できず",
      "記載を確認できず"
    ]
  },
  {
    "label": "名入れ・文字入れ",
    "cells": [
      "記載を確認できず",
      "対象",
      "買い取る場合が多い（減額の場合あり）",
      "記載を確認できず"
    ]
  },
  {
    "label": "メッキ製品",
    "cells": [
      "銀かどうかの確認に対応",
      "対象",
      "記載を確認できず",
      "記載を確認できず"
    ]
  }
];

const quotes = [
  {
    "name": "おたからや",
    "href": "/reviews/otakaraya/",
    "source": "銀・シルバーの買取ページ、銀のネックレスの買取ページ",
    "items": [
      "黒ずみ：「無理に磨かずそのままの状態でお持ち込みいただくことをおすすめします。」",
      "破損：「切れて残っているパーツや外れた留め具がお手元にある場合は、それらも含めて重量を計量いたしますので、無理に修理せず現状のまま一緒にお持ちください。」",
      "刻印：「買取不可となることはございません。」",
      "ブランド品の破損：「製品としての付加価値に影響が生じ、地金価値を中心とした査定となることもございます。」"
    ]
  },
  {
    "name": "ザ・ゴールド",
    "href": "/reviews/the-gold/",
    "source": "銀(シルバー)の買取ページ",
    "items": [
      "破損：「「切れている」「壊れている」「歪んでいる」というような場合でも、お取扱い可能です。」",
      "名入れ：「イニシャルや文字が入っているアクセサリーでもお取扱い可能です。」",
      "メッキ：「他社様ではお取扱い不可のメッキ製品のお取扱いも可能です。」"
    ]
  },
  {
    "name": "まねきや",
    "href": "/reviews/manekiya/",
    "source": "ティファニーのシルバーアクセサリーについてのコラム",
    "items": [
      "黒ずみ：「アクセサリーの黒ずみは査定に影響する可能性があるため、できればきれいに取り除いたうえで売却したいです。」",
      "名入れ：「刻印が入ったシルバーアクセサリーでも買い取ってもらえるケースが多いです。」",
      "名入れを自分で消すこと：「研磨によって傷が付いてしまい、アクセサリーの価値が下がってしまうためです。」"
    ]
  },
  {
    "name": "コメ兵",
    "href": "/reviews/komehyo/",
    "source": "クロムハーツの買取ページ",
    "items": [
      "黒ずみ：「使い込むことで深まるエイジング（経年変化）の魅力といった本質的な魅力が損なわれることはありません。」",
      "状態：「明らかな破損、ひどい汚れや劣化の激しい品物以外は、買取可能でございます。」"
    ]
  }
];

const steps = [
  {
    "title": "刻印を撮影する",
    "body": "SV925・STERLING などの純度の刻印と、ブランド名の刻印を撮ります。ザ・ゴールドは、SV1000・SV950・SV925・SV900 などの種類があり、純度が高いほど高値で取引される傾向があると説明しています。"
  },
  {
    "title": "重さを量る",
    "body": "ザ・ゴールドは、0.1グラム単位で量れるはかりで事前に重さを調べることを勧めています。石や革が付いた品は、銀だけの重さとは異なります。"
  },
  {
    "title": "付属品と外れた部品をそろえる",
    "body": "箱・保存袋・ギャランティカードと、切れたチェーンや外れた留め具を一緒に出します。コメ兵は、ブランドによっては付属品がそろっていないと買い取れない場合があるとしています。"
  }
];

const faqs = [
  {
    "q": "黒ずんだシルバーアクセサリーも売れますか？",
    "a": "おたからやとザ・ゴールドは、変色したシルバーも買取の対象としています。コメ兵も、クロムハーツの黒ずみで本質的な魅力が損なわれることはないと説明しています（2026年12月28日確認）。"
  },
  {
    "q": "売る前に磨いたほうがよいですか？",
    "a": "業者によって案内が分かれます。おたからやは磨かずに持ち込むことを勧め、まねきやは専用クロスなどで黒ずみを取ってから売ることを勧めています。迷う場合は、磨く前の写真を送って申込み先に確認してください。磨いた後で元の状態に戻すことはできません。"
  },
  {
    "q": "名前やイニシャルの入った指輪も売れますか？",
    "a": "ザ・ゴールドは、イニシャルや文字が入った品も扱うとしています。まねきやは、買い取ってもらえる場合が多い一方で、刻印を消す費用がかかるため査定額は下がる場合が多いと説明しています。"
  },
  {
    "q": "ノーブランドのシルバーも売れますか？",
    "a": "銀の純度が確かめられれば、素材としての重さと純度で査定する業者があります。おたからやとザ・ゴールドが、銀製品全般の買取ページを設けています。"
  }
];

export default function Page() {
  return (
    <GuideShell
      path="/guide/silver/"
      eyebrow="GUIDE — SILVER"
      crumb="シルバーアクセサリーを売る実務"
      title="シルバーアクセサリーの買取ガイド"
      lead="黒ずんだ指輪や切れたチェーンも、買取の対象としている業者があります。ただし、売る前に磨くかどうかは、業者によって案内が逆です。4社の公式サイトの記載を条件ごとに並べ、銀の重さで売る場合とブランド品として売る場合の違いを整理しました。"
      faqs={faqs}
      related={[
        { href: "/guide/jewelry/", label: "ブランドジュエリーの相場と売り方を見る", primary: true },
        { href: "/souba/chrome-hearts/", label: "クロムハーツの実売相場を見る" },
        { href: "/souba/tiffany/", label: "ティファニーの実売相場を見る" },
        { href: "/guide/", label: "売り方ガイドに戻る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">1. 黒ずみ・破損・名入れの扱い</h2>
        <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
          シルバーの扱いを公式サイトに書いている4社の記載を、当サイトが条件ごとに整理しました（2026年12月28日確認）。まねきやはティファニーのシルバー、コメ兵はクロムハーツについての記載です。「記載を確認できず」は、確認したページに書かれていなかった項目です。
        </p>
        <ConditionTable dealers={dealers} rows={rows} />
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">2. 売る前に磨くかどうか</h2>
          <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">磨くかどうかの案内は、業者によって分かれます。</span>おたからやは、磨くと細かな傷や摩耗の原因になるとして、そのまま持ち込むことを勧めています。まねきやは、黒ずみが査定に影響する可能性があるとして、専用クロスなどで取り除いてから売ることを勧めています。
          </p>
          <p>
            <span className="font-bold text-ink">いぶし加工のある品は、磨かないでください。</span>クロムハーツなどには、黒さを残したいぶし加工のデザインがあります。コメ兵も、いぶし加工を生かしたデザインが定番だと紹介しています。磨くと、黒ずみと一緒にデザインの陰影まで薄くなるおそれがあります。
          </p>
          <p>
            <span className="font-bold text-ink">迷う場合は、磨く前に写真で相談してください。</span>磨いた後で元に戻すことはできません。写真で査定を受け付ける業者は、<a href="/guide/line-satei/" className={L}>ブランド品のLINE査定</a>でまとめています。
          </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-4">3. 銀の重さで売るか、ブランド品として売るか</h2>
        <div className="max-w-3xl space-y-4 text-[0.9rem] leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">ノーブランドの品は、純度と重さが査定の基本です。</span>おたからやとザ・ゴールドは、純度と重量から金額を計算すると説明しています。切れたチェーンや片方だけのピアスも、素材としての価値は残ります。
          </p>
          <p>
            <span className="font-bold text-ink">ブランドの品は、重さだけで売らないでください。</span>当サイトの集計では、クロムハーツのリングの平均落札価格は27,773円（直近30日381件）でした（<a href="/souba/chrome-hearts/" className={L}>クロムハーツの実売相場</a>）。ブランド品として評価する業者と、銀の重さで計算する業者では、金額が大きく変わる可能性があります。
          </p>
          <p>
            <span className="font-bold text-ink">壊れたブランド品は、評価の方法を確認してください。</span>おたからやは、ブランドジュエリーが破損している場合、地金の価値を中心とした査定になることもあると案内しています。修理してから売るか、そのまま売るかは、見積もりを取ってから決めてください。
          </p>
        </div>
      </section>

      <section className="bg-ivory-deep border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-18">
          <h2 className="rule-gold text-2xl text-ink mb-4">4. 4社の公式サイトの記載</h2>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft mb-8">
            上の表のもとになった記載です（2026年12月28日確認）。買取の可否と金額は、品物を見たうえで各社が決めます。申込み前に公式サイトで最新の記載を確認してください。
          </p>
          <QuoteTable rows={quotes} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-18">
        <h2 className="rule-gold text-2xl text-ink mb-8">5. 査定に出す前の準備</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="card-lux p-7">
              <h3 className="text-base text-ink mb-3">{s.title}</h3>
              <p className="text-[0.86rem] leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </GuideShell>
  );
}
