import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

// 全ルート（ページ追加・削除時は必ずここも同一コミットで更新すること）
const paths = [
  "/",
  "/ranking/",
  "/souba/",
  "/souba/hermes/",
  "/souba/louis-vuitton/",
  "/souba/chanel/",
  "/souba/rolex/",
  "/souba/omega/",
  "/souba/gucci/",
  "/souba/prada/",
  "/souba/celine/",
  "/souba/tiffany/",
  "/souba/cartier/",
  "/souba/dior/",
  "/souba/fendi/",
  "/souba/bottega-veneta/",
  "/souba/loewe/",
  "/souba/saint-laurent/",
  "/souba/balenciaga/",
  "/souba/goyard/",
  "/souba/bvlgari/",
  "/souba/tag-heuer/",
  "/souba/grand-seiko/",
  "/souba/burberry/",
  "/souba/coach/",
  "/souba/ferragamo/",
  "/souba/iwc/",
  "/souba/breitling/",
  "/souba/panerai/",
  "/souba/chopard/",
  "/souba/franck-muller/",
  "/souba/tudor/",
  "/souba/moncler/",
  "/souba/van-cleef-arpels/",
  "/souba/chrome-hearts/",
  "/souba/berluti/",
  "/souba/chloe/",
  "/souba/givenchy/",
  "/souba/vivienne-westwood/",
  "/souba/valentino/",
  "/souba/armani/",
  "/souba/zenith/",
  "/souba/the-north-face/",
  "/souba/supreme/",
  "/souba/canada-goose/",
  "/souba/rimowa/",
  "/souba/ralph-lauren/",
  "/souba/ray-ban/",
  "/souba/comme-des-garcons/",
  "/souba/margiela/",
  "/souba/foxey/",
  "/souba/arcteryx/",
  "/souba/yohji-yamamoto/",
  "/souba/hysteric-glamour/",
  "/souba/alden/",
  "/souba/mikimoto/",
  "/souba/issey-miyake/",
  "/souba/il-bisonte/",
  "/souba/longchamp/",
  "/souba/diesel/",
  "/souba/abercrombie/",
  "/souba/leonard/",
  "/souba/max-mara/",
  "/souba/stella-mccartney/",
  "/souba/stussy/",
  "/souba/mina-perhonen/",
  "/souba/valextra/",
  "/souba/jimmy-choo/",
  "/souba/jil-sander/",
  "/souba/miu-miu/",
  "/souba/agnes-b/",
  "/souba/anteprima/",
  "/souba/mackintosh/",
  "/souba/zero-halliburton/",
  "/souba/dsquared2/",
  "/souba/real-mccoys/",
  "/souba/theory/",
  "/souba/pleats-please/",
  "/souba/dunhill/",
  "/souba/undercover/",
  "/souba/tenderloin/",
  "/souba/marni/",
  "/souba/versace/",
  "/souba/lacoste/",
  "/souba/tommy-hilfiger/",
  "/souba/anna-sui/",
  "/souba/g-shock/",
  "/souba/hamilton/",
  "/souba/gaga-milano/",
  "/souba/seiko/",
  "/souba/longines/",
  "/souba/swatch/",
  "/souba/star-jewelry/",
  "/souba/citizen/",
  "/souba/agete/",
  "/souba/casio/",
  "/souba/orient/",
  "/souba/rado/",
  "/souba/luminox/",
  "/souba/corum/",
  "/souba/baccarat/",
  "/souba/wedgwood/",
  "/souba/herend/",
  "/souba/lladro/",
  "/souba/meissen/",
  "/souba/royal-copenhagen/",
  "/souba/noritake/",
  "/souba/kate-spade/",
  "/reviews/",
  "/reviews/brandoff/",
  "/reviews/ecostyle/",
  "/reviews/komehyo/",
  "/reviews/first-class/",
  "/reviews/kaitori-daikichi/",
  "/reviews/ikuraya/",
  "/reviews/librand/",
  "/reviews/reclo/",
  "/reviews/uriel/",
  "/reviews/tifana/",
  "/reviews/akinaya/",
  "/reviews/brandoule/",
  "/reviews/netoff/",
  "/reviews/kindal/",
  "/reviews/manekiya/",
  "/reviews/nanboya/",
  "/reviews/ribla/",
  "/reviews/the-gold/",
  "/reviews/otakaraya/",
  "/reviews/daikokuya/",
  "/reviews/ecoring/",
  "/reviews/galleryrare/",
  "/reviews/urucoco/",
  "/reviews/fukuuro/",
  "/reviews/trefac/",
  "/reviews/kaitoriouji/",
  "/reviews/jackroad/",
  "/reviews/acill/",
  "/reviews/maruka/",
  "/reviews/housekihiroba/",
  "/reviews/brandcollect/",
  "/reviews/allu/",
  "/reviews/ryouhinkaikan/",
  "/reviews/takayama-shichiten/",
  "/reviews/rinkan/",
  "/reviews/takakuureru/",
  "/guide/",
  "/guide/houhou/",
  "/guide/line-satei/",
  "/guide/cooling-off/",
  "/guide/shichiya/",
  "/guide/honnin-kakunin/",
  "/guide/watch/",
  "/guide/bag/",
  "/guide/wallet/",
  "/guide/shoes/",
  "/guide/jewelry/",
  "/guide/clothes/",
  "/guide/kids/",
  "/guide/suitcase/",
  "/guide/eyewear/",
  "/guide/scarf/",
  "/guide/antique-watch/",
  "/guide/antique-jewelry/",
  "/guide/fur/",
  "/guide/cosmetics/",
  "/guide/perfume/",
  "/guide/tableware/",
  "/guide/silver/",
  "/guide/fountain-pen/",
  "/guide/no-box/",
  "/guide/damaged/",
  "/guide/not-accepted/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/terms/",
  "/verification-policy/",
];

// lastmod は「そのページの中身を作るファイル」の最終コミット日（ビルド時刻にしない）。
// 未コミットの変更があるときだけ今日の日付にする。
// 前方一致で足すデータファイル（長い接頭辞を先に書く）
const DATA: [string, string[]][] = [
  ["/reviews/", ["app/lib/reviews.ts"]],
  ["/reviews/*", ["app/lib/reviews.ts"]],
  ["/guide/watch/", ["app/lib/reviews.ts"]],
  ["/guide/bag/", ["app/lib/reviews.ts"]],
  ["/guide/wallet/", ["app/lib/itemSouba.ts", "app/lib/reviews.ts"]],
  ["/guide/shoes/", ["app/lib/itemSouba.ts", "app/lib/reviews.ts"]],
  ["/guide/clothes/", ["app/lib/clothesSouba.ts"]],
  ["/guide/kids/", ["app/lib/clothesSouba.ts"]],
  ["/guide/suitcase/", ["app/lib/suitcaseSouba.ts"]],
  ["/guide/eyewear/", ["app/lib/eyewearSouba.ts"]],
  ["/guide/scarf/", ["app/lib/scarfSouba.ts"]],
  ["/guide/antique-jewelry/", ["app/lib/antiqueJewelrySouba.ts"]],
  ["/guide/no-box/", ["app/lib/dealerPolicies.ts"]],
  ["/guide/damaged/", ["app/lib/dealerPolicies.ts"]],
  ["/guide/not-accepted/", ["app/lib/dealerPolicies.ts"]],
];

function sourcesFor(p: string): string[] {
  const files: string[] = [];
  const dir = `app${p}`.replace(/\/$/, "") || "app";
  const parent = dir.slice(0, dir.lastIndexOf("/"));
  if (p === "/") files.push("app/page.tsx");
  else if (existsSync(dir)) {
    const hasChild = readdirSync(dir, { withFileTypes: true }).some((d) => d.isDirectory());
    files.push(hasChild ? `${dir}/page.tsx` : dir);
  } else if (existsSync(`${parent}/[slug]`)) files.push(`${parent}/[slug]`);
  const hit = DATA.find(([prefix]) => p === prefix || (prefix.endsWith("*") && p.startsWith(prefix.slice(0, -1)) && p !== prefix.slice(0, -1)));
  if (hit) files.push(...hit[1]);
  return files;
}

function lastModifiedFor(p: string): Date | undefined {
  const files = sourcesFor(p);
  if (!files.length) return undefined;
  try {
    const dirty = execFileSync("git", ["status", "--porcelain", "--", ...files], { encoding: "utf8" }).trim();
    if (dirty) return new Date();
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: lastModifiedFor(p),
  }));
}
