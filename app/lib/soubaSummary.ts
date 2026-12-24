// /souba/ ハブの一覧表のデータ。各ブランドページの実売データから機械的に抽出している（手で書いていない）。
// topMax＝そのブランドで最も高かった単品落札価格（カテゴリ別の行のうち最大。「—」の行は除く）。fetchedAt＝各ページの取得日。
// 生成: scratchpad/gen_summary.py（2026-12-25 時点で84ブランド）
export interface SoubaSummary { slug: string; name: string; cats: string[]; topCat: string; topMax: string; fetchedAt: string }
export const SOUBA_SUMMARY: SoubaSummary[] = [
  {
    "slug": "dior",
    "name": "ディオール",
    "cats": [
      "レディディオール",
      "サドルバッグ",
      "ブックトート",
      "財布"
    ],
    "topCat": "レディディオール",
    "topMax": "550,000円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "fendi",
    "name": "フェンディ",
    "cats": [
      "バゲット",
      "ピーカブー",
      "財布",
      "バッグ"
    ],
    "topCat": "バッグ",
    "topMax": "898,000円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "bottega-veneta",
    "name": "ボッテガ・ヴェネタ",
    "cats": [
      "イントレチャート",
      "カセット",
      "財布",
      "バッグ"
    ],
    "topCat": "イントレチャート",
    "topMax": "441,100円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "loewe",
    "name": "ロエベ",
    "cats": [
      "パズル",
      "ハンモック",
      "アナグラム",
      "財布"
    ],
    "topCat": "ハンモック",
    "topMax": "715,660円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "saint-laurent",
    "name": "サンローラン",
    "cats": [
      "バッグ",
      "財布",
      "ライダース",
      "ケイト"
    ],
    "topCat": "バッグ",
    "topMax": "459,600円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "balenciaga",
    "name": "バレンシアガ",
    "cats": [
      "バッグ",
      "財布",
      "トリプルS",
      "シティ"
    ],
    "topCat": "バッグ",
    "topMax": "430,116円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "goyard",
    "name": "ゴヤール",
    "cats": [
      "サンルイ",
      "財布",
      "カードケース",
      "バッグ"
    ],
    "topCat": "サンルイ",
    "topMax": "550,000円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "bvlgari",
    "name": "ブルガリ",
    "cats": [
      "ビーゼロワン",
      "ネックレス",
      "リング",
      "時計"
    ],
    "topCat": "ネックレス",
    "topMax": "1,005,400円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "tag-heuer",
    "name": "タグホイヤー",
    "cats": [
      "カレラ",
      "アクアレーサー",
      "モナコ",
      "フォーミュラ1"
    ],
    "topCat": "カレラ",
    "topMax": "999,900円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "grand-seiko",
    "name": "グランドセイコー",
    "cats": [
      "スプリングドライブ",
      "クオーツ",
      "メカニカル",
      "ヘリテージ"
    ],
    "topCat": "スプリングドライブ",
    "topMax": "1,405,000円",
    "fetchedAt": "2026年9月13日"
  },
  {
    "slug": "hermes",
    "name": "エルメス",
    "cats": [
      "バーキン",
      "ケリー",
      "財布",
      "スカーフ（カレ）",
      "バーキン25",
      "バーキン30",
      "バーキン35",
      "バーキン40"
    ],
    "topCat": "バーキン",
    "topMax": "4,015,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "louis-vuitton",
    "name": "ルイヴィトン",
    "cats": [
      "バッグ",
      "財布",
      "モノグラム（ライン全体）",
      "モノグラム 財布",
      "ダミエ 財布",
      "モノグラム バッグ",
      "ダミエ バッグ",
      "ネヴァーフル",
      "スピーディ"
    ],
    "topCat": "バッグ",
    "topMax": "1,300,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "chanel",
    "name": "シャネル",
    "cats": [
      "マトラッセ",
      "バッグ全体",
      "財布",
      "マトラッセ 25",
      "マトラッセ 23",
      "ミニマトラッセ",
      "マトラッセ 財布"
    ],
    "topCat": "バッグ全体",
    "topMax": "1,280,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "rolex",
    "name": "ロレックス",
    "cats": [
      "デイトナ",
      "サブマリーナ",
      "デイトジャスト",
      "エクスプローラー",
      "デイトナ 116500",
      "サブマリーナ 126610",
      "サブマリーナ 116610",
      "サブマリーナ 16610"
    ],
    "topCat": "デイトナ",
    "topMax": "7,200,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "omega",
    "name": "オメガ",
    "cats": [
      "スピードマスター",
      "シーマスター",
      "コンステレーション"
    ],
    "topCat": "スピードマスター",
    "topMax": "4,851,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "gucci",
    "name": "グッチ",
    "cats": [
      "バッグ",
      "財布"
    ],
    "topCat": "バッグ",
    "topMax": "167,555円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "prada",
    "name": "プラダ",
    "cats": [
      "バッグ",
      "財布"
    ],
    "topCat": "バッグ",
    "topMax": "147,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "celine",
    "name": "セリーヌ",
    "cats": [
      "バッグ",
      "財布"
    ],
    "topCat": "バッグ",
    "topMax": "148,000円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "tiffany",
    "name": "ティファニー",
    "cats": [
      "ネックレス",
      "リング",
      "ブレスレット"
    ],
    "topCat": "ネックレス",
    "topMax": "273,800円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "cartier",
    "name": "カルティエ",
    "cats": [
      "時計",
      "リング",
      "ネックレス"
    ],
    "topCat": "ネックレス",
    "topMax": "810,637円",
    "fetchedAt": "2026年8月17日"
  },
  {
    "slug": "burberry",
    "name": "バーバリー",
    "cats": [
      "トレンチコート",
      "マフラー",
      "バッグ",
      "財布"
    ],
    "topCat": "トレンチコート",
    "topMax": "190,000円",
    "fetchedAt": "2026年11月24日"
  },
  {
    "slug": "coach",
    "name": "コーチ",
    "cats": [
      "バッグ",
      "ショルダーバッグ",
      "トートバッグ",
      "財布"
    ],
    "topCat": "バッグ",
    "topMax": "289,000円",
    "fetchedAt": "2026年11月24日"
  },
  {
    "slug": "ferragamo",
    "name": "フェラガモ",
    "cats": [
      "バッグ",
      "財布",
      "パンプス",
      "ベルト"
    ],
    "topCat": "バッグ",
    "topMax": "205,000円",
    "fetchedAt": "2026年11月24日"
  },
  {
    "slug": "iwc",
    "name": "IWC",
    "cats": [
      "ポルトギーゼ",
      "パイロットウォッチ",
      "ポートフィノ",
      "インジュニア"
    ],
    "topCat": "パイロットウォッチ",
    "topMax": "990,000円",
    "fetchedAt": "2026年11月30日"
  },
  {
    "slug": "breitling",
    "name": "ブライトリング",
    "cats": [
      "ナビタイマー",
      "クロノマット",
      "スーパーオーシャン",
      "アベンジャー"
    ],
    "topCat": "ナビタイマー",
    "topMax": "1,287,000円",
    "fetchedAt": "2026年11月30日"
  },
  {
    "slug": "panerai",
    "name": "パネライ",
    "cats": [
      "ルミノール",
      "ラジオミール",
      "サブマーシブル"
    ],
    "topCat": "ラジオミール",
    "topMax": "1,838,000円",
    "fetchedAt": "2026年11月30日"
  },
  {
    "slug": "chopard",
    "name": "ショパール",
    "cats": [
      "ハッピーダイヤモンド",
      "ミッレミリア",
      "インペリアーレ"
    ],
    "topCat": "ハッピーダイヤモンド",
    "topMax": "748,000円",
    "fetchedAt": "2026年11月30日"
  },
  {
    "slug": "franck-muller",
    "name": "フランクミュラー",
    "cats": [
      "トノウカーベックス",
      "ロングアイランド",
      "ヴァンガード"
    ],
    "topCat": "ヴァンガード",
    "topMax": "1,109,900円",
    "fetchedAt": "2026年11月30日"
  },
  {
    "slug": "tudor",
    "name": "チュードル",
    "cats": [
      "ブラックベイ",
      "ペラゴス",
      "レンジャー",
      "ロイヤル",
      "サブマリーナ"
    ],
    "topCat": "サブマリーナ",
    "topMax": "990,110円",
    "fetchedAt": "2026年12月1日"
  },
  {
    "slug": "moncler",
    "name": "モンクレール",
    "cats": [
      "ダウンジャケット",
      "ダウンコート",
      "ダウンベスト",
      "マヤ",
      "カーディガン"
    ],
    "topCat": "ダウンジャケット",
    "topMax": "438,900円",
    "fetchedAt": "2026年12月3日"
  },
  {
    "slug": "van-cleef-arpels",
    "name": "ヴァンクリーフ&アーペル",
    "cats": [
      "アルハンブラ ネックレス",
      "アルハンブラ ブレスレット",
      "ピアス",
      "リング",
      "フリヴォル"
    ],
    "topCat": "アルハンブラ ネックレス",
    "topMax": "2,554,400円",
    "fetchedAt": "2026年12月3日"
  },
  {
    "slug": "chrome-hearts",
    "name": "クロムハーツ",
    "cats": [
      "リング",
      "ネックレス",
      "ブレスレット",
      "ペンダント",
      "財布"
    ],
    "topCat": "ネックレス",
    "topMax": "1,998,000円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "berluti",
    "name": "ベルルッティ",
    "cats": [
      "財布",
      "バッグ",
      "靴",
      "ベルト"
    ],
    "topCat": "バッグ",
    "topMax": "839,300円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "chloe",
    "name": "クロエ",
    "cats": [
      "バッグ",
      "財布",
      "パディントン",
      "マーシー"
    ],
    "topCat": "バッグ",
    "topMax": "194,210円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "givenchy",
    "name": "ジバンシィ",
    "cats": [
      "バッグ",
      "アンティゴナ",
      "財布",
      "スニーカー"
    ],
    "topCat": "バッグ",
    "topMax": "159,890円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "kate-spade",
    "name": "ケイトスペード",
    "cats": [
      "バッグ",
      "財布",
      "ショルダーバッグ",
      "トートバッグ"
    ],
    "topCat": "ショルダーバッグ",
    "topMax": "33,660円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "vivienne-westwood",
    "name": "ヴィヴィアンウエストウッド",
    "cats": [
      "バッグ",
      "財布",
      "ネックレス",
      "リング"
    ],
    "topCat": "ネックレス",
    "topMax": "324,500円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "valentino",
    "name": "ヴァレンティノ",
    "cats": [
      "バッグ",
      "財布",
      "スニーカー",
      "パンプス"
    ],
    "topCat": "バッグ",
    "topMax": "160,600円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "armani",
    "name": "アルマーニ",
    "cats": [
      "スーツ",
      "ジャケット",
      "腕時計",
      "バッグ"
    ],
    "topCat": "ジャケット",
    "topMax": "259,900円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "zenith",
    "name": "ゼニス",
    "cats": [
      "エルプリメロ",
      "デファイ",
      "クロノマスター"
    ],
    "topCat": "エルプリメロ",
    "topMax": "1,097,800円",
    "fetchedAt": "2026年12月6日"
  },
  {
    "slug": "the-north-face",
    "name": "ノースフェイス",
    "cats": [
      "ヌプシ",
      "バルトロ",
      "マウンテンライトジャケット",
      "リュック"
    ],
    "topCat": "ヌプシ",
    "topMax": "216,700円",
    "fetchedAt": "2026年12月11日"
  },
  {
    "slug": "supreme",
    "name": "シュプリーム",
    "cats": [
      "パーカー",
      "Tシャツ",
      "キャップ"
    ],
    "topCat": "パーカー",
    "topMax": "329,670円",
    "fetchedAt": "2026年12月11日"
  },
  {
    "slug": "canada-goose",
    "name": "カナダグース",
    "cats": [
      "ジャスパー",
      "マクミラン",
      "エクスペディション",
      "ダウンベスト"
    ],
    "topCat": "ジャスパー",
    "topMax": "161,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "rimowa",
    "name": "リモワ",
    "cats": [
      "トパーズ",
      "エッセンシャル",
      "クラシックフライト",
      "サルサ",
      "サルサエアー"
    ],
    "topCat": "トパーズ",
    "topMax": "558,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "ralph-lauren",
    "name": "ラルフローレン",
    "cats": [
      "ポロベア",
      "RRL デニムジャケット",
      "ニット",
      "ジャケット",
      "ポロシャツ"
    ],
    "topCat": "ジャケット",
    "topMax": "353,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "ray-ban",
    "name": "レイバン",
    "cats": [
      "ウェイファーラー",
      "アビエーター",
      "クラブマスター",
      "ラウンドメタル",
      "ボシュロム（B＆L）製"
    ],
    "topCat": "アビエーター",
    "topMax": "344,300円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "comme-des-garcons",
    "name": "コムデギャルソン",
    "cats": [
      "オム プリュス",
      "ジュンヤ ワタナベのジャケット",
      "ジャケット",
      "プレイ",
      "財布"
    ],
    "topCat": "オム プリュス",
    "topMax": "653,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "margiela",
    "name": "メゾンマルジェラ",
    "cats": [
      "5AC（バッグ）",
      "ジャケット",
      "ニット",
      "財布"
    ],
    "topCat": "ジャケット",
    "topMax": "551,364円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "foxey",
    "name": "フォクシー",
    "cats": [
      "ワンピース",
      "コート",
      "ジャケット",
      "スカート"
    ],
    "topCat": "コート",
    "topMax": "1,003,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "arcteryx",
    "name": "アークテリクス",
    "cats": [
      "ベータ",
      "アルファ",
      "アトム",
      "ヴェイランス",
      "マンティス（バックパック）",
      "アロー22（バックパック）"
    ],
    "topCat": "アルファ",
    "topMax": "243,000円",
    "fetchedAt": "2026年12月21日"
  },
  {
    "slug": "yohji-yamamoto",
    "name": "ヨウジヤマモト",
    "cats": [
      "ジャケット",
      "コート",
      "パンツ",
      "シャツ",
      "ワイズ（Y's）"
    ],
    "topCat": "ジャケット",
    "topMax": "1,541,100円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "hysteric-glamour",
    "name": "ヒステリックグラマー",
    "cats": [
      "Tシャツ",
      "デニム",
      "ジャケット",
      "パーカー"
    ],
    "topCat": "ジャケット",
    "topMax": "165,660円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "alden",
    "name": "オールデン",
    "cats": [
      "コードバン",
      "ローファー",
      "Vチップ",
      "チャッカブーツ"
    ],
    "topCat": "コードバン",
    "topMax": "287,990円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "mikimoto",
    "name": "ミキモト",
    "cats": [
      "パールネックレス",
      "イヤリング",
      "ピアス",
      "指輪",
      "ブローチ"
    ],
    "topCat": "イヤリング",
    "topMax": "1,650,000円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "issey-miyake",
    "name": "イッセイミヤケ",
    "cats": [
      "バオバオ（BAO BAO）",
      "オム プリッセ",
      "ジャケット",
      "ワンピース"
    ],
    "topCat": "ワンピース",
    "topMax": "330,660円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "il-bisonte",
    "name": "イルビゾンテ",
    "cats": [
      "財布",
      "トートバッグ",
      "ショルダーバッグ"
    ],
    "topCat": "財布",
    "topMax": "40,000円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "longchamp",
    "name": "ロンシャン",
    "cats": [
      "ル プリアージュ",
      "トートバッグ",
      "ショルダーバッグ"
    ],
    "topCat": "トートバッグ",
    "topMax": "67,100円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "diesel",
    "name": "ディーゼル",
    "cats": [
      "デニム",
      "ジャケット",
      "レザージャケット",
      "スニーカー"
    ],
    "topCat": "ジャケット",
    "topMax": "64,000円",
    "fetchedAt": "2026年12月22日"
  },
  {
    "slug": "abercrombie",
    "name": "アバクロ",
    "cats": [
      "パーカー",
      "ジャケット",
      "ダウン",
      "ニット"
    ],
    "topCat": "ジャケット",
    "topMax": "50,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "leonard",
    "name": "レオナール",
    "cats": [
      "ワンピース",
      "カーディガン",
      "ブラウス",
      "ジャケット",
      "カットソー"
    ],
    "topCat": "ワンピース",
    "topMax": "150,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "max-mara",
    "name": "マックスマーラ",
    "cats": [
      "コート",
      "ダウン",
      "ジャケット",
      "ニット",
      "ワンピース"
    ],
    "topCat": "コート",
    "topMax": "300,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "stella-mccartney",
    "name": "ステラマッカートニー",
    "cats": [
      "ファラベラ",
      "バッグ全体",
      "スニーカー"
    ],
    "topCat": "バッグ全体",
    "topMax": "74,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "stussy",
    "name": "ステューシー",
    "cats": [
      "ジャケット",
      "Tシャツ",
      "パーカー",
      "キャップ"
    ],
    "topCat": "ジャケット",
    "topMax": "580,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "mina-perhonen",
    "name": "ミナペルホネン",
    "cats": [
      "コート",
      "ワンピース",
      "スカート",
      "バッグ"
    ],
    "topCat": "コート",
    "topMax": "453,799円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "valextra",
    "name": "ヴァレクストラ",
    "cats": [
      "バッグ",
      "財布全体",
      "長財布"
    ],
    "topCat": "バッグ",
    "topMax": "439,780円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "jimmy-choo",
    "name": "ジミーチュウ",
    "cats": [
      "バッグ",
      "ブーツ",
      "スニーカー",
      "財布",
      "パンプス"
    ],
    "topCat": "バッグ",
    "topMax": "79,200円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "jil-sander",
    "name": "ジルサンダー",
    "cats": [
      "バッグ",
      "コート",
      "ジャケット",
      "ニット",
      "シャツ"
    ],
    "topCat": "バッグ",
    "topMax": "228,250円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "miu-miu",
    "name": "ミュウミュウ",
    "cats": [
      "バッグ全体",
      "マテラッセ",
      "サングラス",
      "パンプス"
    ],
    "topCat": "バッグ全体",
    "topMax": "290,000円",
    "fetchedAt": "2026年12月23日"
  },
  {
    "slug": "agnes-b",
    "name": "アニエスベー",
    "cats": [
      "ジャケット",
      "コート",
      "カーディガン",
      "ニット"
    ],
    "topCat": "ジャケット",
    "topMax": "104,800円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "anteprima",
    "name": "アンテプリマ",
    "cats": [
      "ワイヤーバッグ",
      "スタンダード",
      "ショルダーバッグ",
      "トートバッグ",
      "バッグ全体"
    ],
    "topCat": "ワイヤーバッグ",
    "topMax": "100,000円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "mackintosh",
    "name": "マッキントッシュ",
    "cats": [
      "コート",
      "ダウン",
      "ジャケット"
    ],
    "topCat": "ジャケット",
    "topMax": "140,000円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "zero-halliburton",
    "name": "ゼロハリバートン",
    "cats": [
      "スーツケース",
      "キャリーケース",
      "アタッシュケース",
      "ビジネスバッグ"
    ],
    "topCat": "スーツケース",
    "topMax": "122,000円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "dsquared2",
    "name": "ディースクエアード",
    "cats": [
      "ジャケット",
      "デニム",
      "キャップ"
    ],
    "topCat": "デニム",
    "topMax": "168,150円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "real-mccoys",
    "name": "リアルマッコイズ",
    "cats": [
      "A-2",
      "フライトジャケット全体",
      "ブコ（BUCO）",
      "デッキジャケット",
      "スウェット"
    ],
    "topCat": "ブコ（BUCO）",
    "topMax": "286,001円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "theory",
    "name": "セオリー",
    "cats": [
      "コート",
      "ニット",
      "ワンピース",
      "パンツ"
    ],
    "topCat": "コート",
    "topMax": "61,622円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "pleats-please",
    "name": "プリーツプリーズ",
    "cats": [
      "ワンピース",
      "スカート",
      "トップス",
      "カーディガン",
      "パンツ"
    ],
    "topCat": "ワンピース",
    "topMax": "330,660円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "dunhill",
    "name": "ダンヒル",
    "cats": [
      "ライター",
      "ビジネスバッグ",
      "バッグ全体",
      "長財布",
      "セカンドバッグ"
    ],
    "topCat": "ライター",
    "topMax": "693,000円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "undercover",
    "name": "アンダーカバー",
    "cats": [
      "デニム",
      "ジャケット",
      "コート",
      "Tシャツ"
    ],
    "topCat": "デニム",
    "topMax": "512,500円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "tenderloin",
    "name": "テンダーロイン",
    "cats": [
      "ジャケット",
      "シャツ",
      "パンツ"
    ],
    "topCat": "ジャケット",
    "topMax": "465,850円",
    "fetchedAt": "2026年12月25日"
  },
  {
    "slug": "marni",
    "name": "マルニ",
    "cats": [
      "コート",
      "バッグ",
      "ニット",
      "財布",
      "ワンピース"
    ],
    "topCat": "コート",
    "topMax": "119,800円",
    "fetchedAt": "2026年12月24日"
  },
  {
    "slug": "versace",
    "name": "ヴェルサーチ",
    "cats": [
      "ジャケット",
      "腕時計",
      "ネックレス",
      "バッグ",
      "シャツ",
      "サングラス"
    ],
    "topCat": "ジャケット",
    "topMax": "121,000円",
    "fetchedAt": "2026年12月25日"
  },
  {
    "slug": "lacoste",
    "name": "ラコステ",
    "cats": [
      "ジャケット",
      "バッグ",
      "ポロシャツ",
      "カーディガン",
      "スウェット",
      "スニーカー"
    ],
    "topCat": "ポロシャツ",
    "topMax": "33,000円",
    "fetchedAt": "2026年12月25日"
  },
  {
    "slug": "tommy-hilfiger",
    "name": "トミーヒルフィガー",
    "cats": [
      "ダウンジャケット",
      "ジャケット",
      "ニット",
      "スウェット",
      "シャツ"
    ],
    "topCat": "ジャケット",
    "topMax": "60,500円",
    "fetchedAt": "2026年12月25日"
  },
  {
    "slug": "anna-sui",
    "name": "アナスイ",
    "cats": [
      "財布",
      "バッグ",
      "ワンピース"
    ],
    "topCat": "財布",
    "topMax": "29,500円",
    "fetchedAt": "2026年12月25日"
  }
];
