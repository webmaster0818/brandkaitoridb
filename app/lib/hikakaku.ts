// 第三者サイト（ヒカカク！）の口コミ評点
// 2026-11-16 に hikakaku.com の各社ページを直接確認して取得。
// 評点・件数はページ内の構造化データ（ratingValue / ratingCount）の値。
// 口コミ本文は著作権が投稿者にあるため転載せず、評点・件数・出典リンクのみを掲載する。
// 掲載しない社は reason に理由を書く（当サイトの運営会社記載と一致を確認できない社・
// 対象分野が違うページ・口コミ0件の社は載せない）。

export const HIKAKAKU_CHECKED_AT = "2026年11月16日";

export type HikakakuEntry = {
  /** ヒカカク！側のページ名（当サイトの表記と違う場合があるためそのまま載せる） */
  listing: string;
  /** hikakaku.com の会社ページID */
  id: string;
  /** ratingValue（5点満点） */
  score: string;
  /** ratingCount */
  count: number;
  /** 共通の確認日と違う日に確認した社だけ書く */
  checkedAt?: string;
  /** 評点の読み方で補足が必要な社だけ書く */
  note?: string;
};

export const HIKAKAKU: Record<string, HikakakuEntry> = {
  brandoff: { listing: "ブランドオフ", id: "157", score: "3.38", count: 24 },
  ecostyle: { listing: "エコスタイル", id: "852", score: "2.81", count: 139 },
  komehyo: { listing: "コメ兵", id: "106", score: "2.91", count: 167 },
  "kaitori-daikichi": { listing: "買取大吉", id: "613", score: "3.83", count: 1209 },
  reclo: { listing: "RECLO", id: "8315", score: "2.67", count: 3 },
  uriel: { listing: "ウリエル", id: "23566", score: "2.67", count: 3 },
  brandoule: { listing: "ブランドゥール", id: "260", score: "3.67", count: 3 },
  kindal: { listing: "kindal(カインドオル)", id: "3618", score: "3.67", count: 3 },
  manekiya: { listing: "まねきや", id: "1857", score: "3.22", count: 60 },
  nanboya: { listing: "なんぼや", id: "117", score: "1.83", count: 480 },
  "the-gold": { listing: "ザ・ゴールド（THE GOLD）", id: "1102", score: "2.33", count: 87 },
  otakaraya: { listing: "おたからや", id: "116", score: "4.72", count: 29457, checkedAt: "2026年12月3日" },
  galleryrare: { listing: "ギャラリーレア", id: "288", score: "2.41", count: 27, checkedAt: "2026年12月3日" },
  urucoco: {
    listing: "うるココ",
    id: "23988",
    score: "4.42",
    count: 366,
    checkedAt: "2026年12月19日",
    note: "ページに記載の古物商許可番号が当ページの会社と一致します。口コミには冷蔵庫など家電の買取に対するものも含まれ、ブランド品だけの評価ではありません。",
  },
  fukuuro: {
    listing: "フクウロ",
    id: "258",
    score: "2.50",
    count: 295,
    checkedAt: "2026年12月19日",
    note: "ページに記載の古物商許可番号が当ページの会社と一致します。確認時点で先頭に表示されていた口コミの日付は2025年3月でした。",
  },
  trefac: {
    listing: "トレジャーファクトリー",
    id: "104",
    score: "1.91",
    count: 314,
    checkedAt: "2026年12月20日",
    note: "ページに記載の運営会社と古物商許可番号が当ページの会社と一致します。総合リユース店としての評価で、家具・家電など、ブランド品以外の買取に対する口コミも対象に含まれます。確認時点で表示されていた新しい口コミの日付は2024年9月でした。",
  },
  kaitoriouji: {
    listing: "買取王子",
    id: "7",
    score: "2.04",
    count: 566,
    checkedAt: "2026年12月20日",
    note: "ページに記載の住所が、公式サイトの会社概要にある所在地と一致します（古物商許可番号は未記載）。本やゲーム、家電なども扱う宅配買取全体の評価で、ブランド品だけの評価ではありません。確認時点で表示されていた新しい口コミの日付は2024年9月でした。",
  },
  jackroad: {
    listing: "ジャックロード",
    id: "139",
    score: "1.5",
    count: 4,
    checkedAt: "2026年12月20日",
    note: "ページに記載の店名と住所が、公式サイトの店舗と一致します（古物商許可番号は未記載）。4件の投稿日は2015年から2023年にわたります。",
  },
  acill: {
    listing: "アクイール",
    id: "1116",
    score: "2.58",
    count: 40,
    checkedAt: "2026年12月20日",
    note: "ページに記載の古物商許可番号が当ページの会社と一致します。",
  },
  maruka: {
    listing: "MARUKA",
    id: "556",
    score: "2.52",
    count: 33,
    checkedAt: "2026年12月20日",
    note: "ページに記載の運営会社と古物商許可番号が当ページの会社と一致します。",
  },
};

/** 評点を載せない社と、その理由（読者に理由まで見せる） */
export const HIKAKAKU_NONE: Record<string, string> = {
  tifana:
    "ヒカカク！には「リサイクルショップ ティファナ」のページがありますが、運営会社が当ページ記載の会社と同一であることを確認できなかったため、評点は掲載していません。",
  netoff:
    "ヒカカク！のページは「ネットオフ（家電）」で家電買取を対象にしたものでした。ブランド品の評価とは対象が違うため掲載していません。",
  "first-class":
    "ヒカカク！には「FIRSTCLASS (ファーストクラス)」のページがありますが、口コミが1件のみで傾向と言える件数ではなく、運営会社の一致も確認できなかったため掲載していません。",
  akinaya: "ヒカカク！に当社のページを確認できませんでした。",
  librand: "ヒカカク！に当社のページを確認できませんでした。",
  ikuraya:
    "ヒカカク！のページは「いくらや 東武宇都宮駅前店」など店舗単位で、確認した4店はいずれも口コミ0件でした。会社全体の評点は存在しないため掲載していません。",
  ribla: "ヒカカク！にページはありますが、口コミ0件のため評点がありません。",
  daikokuya:
    "ヒカカク！の「大黒屋(質屋)」のページは、運営会社の名称は同じ株式会社大黒屋ですが、所在地（東京都港区港南）と古物商許可番号（東京都公安委員会許可 第304360609123号）が当ページの会社と異なり、別法人と判断しました。別の会社の評価になるため掲載していません（2026年12月3日確認）。",
  ecoring:
    "ヒカカク！に「エコリング」のページはありますが、運営会社と古物商許可番号がいずれも未記載で、記載の住所（姫路市飾磨区）も当ページの会社の本社所在地と異なるため、同一の会社であることを確認できませんでした。評点は掲載していません（2026年12月3日確認）。",
};

/** 公式サイト上の「お客様の声」「口コミ」ページ（公式が選んで載せたもの。2026-12-15 追加） */
export type OfficialVoice = { url: string; label: string; note: string; checkedAt: string };
export const OFFICIAL_VOICES: Record<string, OfficialVoice> = {
  manekiya: {
    url: "https://manekiya.com/voice",
    label: "まねきや公式「お客様の声」",
    note: "利用者の声が9件掲載されています（買取品目はバッグ・古銭・貴金属・金インゴットなど）。公式が選んで載せたものなので良い評価が中心になります。",
    checkedAt: "2026年12月15日",
  },
  ecostyle: {
    url: "https://www.style-eco.com/review/",
    label: "エコスタイル公式「口コミ・評判」",
    note: "公式の説明では「Googleレビューの口コミを掲載」しており、店舗別（銀座本店・新宿店ほか9店舗）の口コミに分かれています。公式は「最新のものを表示」と説明しています。",
    checkedAt: "2026年12月15日",
  },
  komehyo: {
    url: "https://komehyo.jp/kaitori/voice/",
    label: "コメ兵公式「お客さまの声」",
    note: "公式の説明では「当社のGoogleレビューにお寄せいただいたなかから」選んで紹介しており、ページ上の表示は4.8・27,402件のクチコミです（店舗をまとめた表示と見られ、買取以外の来店の評価も含む可能性があります）。公式が選んで載せたものなので良い評価が中心になります。",
    checkedAt: "2026年12月16日",
  },
  netoff: {
    url: "https://www.netoff.co.jp/sell/voice/",
    label: "ネットオフ公式「お客様の声」",
    note: "ページ上の表示は4.5・5,392レビューで、本・ゲーム・DVDなどを含む宅配買取全体の評価です（ブランド品だけの評価ではありません）。公式サイト上に掲載されたものなので、そのつもりで読むのが安全です。",
    checkedAt: "2026年12月16日",
  },
};
