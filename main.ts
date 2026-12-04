import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Laut masih gelap ketika Darma menarik jaringnya ke dermaga. Di antara simpul-simpul yang ia ikat sendiri semalam, ada satu simpul asing — rapi, kecil, dan terbalik.

Seminggu sudah simpul itu muncul setiap pagi. Darma mengintai dari balik perahu terbalik. Menjelang subuh, seorang anak perempuan berambut dikepang dua menyelinap, berjongkok, dan mengikat simpul dengan lidah terjulur karena konsentrasi. Namanya Kirana, tujuh tahun, yang ingin jadi nelayan seperti ayahnya yang tak pernah pulang.

Darma pura-pura tidak tahu. Ia sengaja membiarkan satu bagian jaring kusut setiap malam.

Pagi ini, di bawah simpul Kirana, tergantung sepotong tali rafia merah — hadiahnya. Darma mengikatkan tali itu di pergelangan tangannya, lalu melempar jaring ke laut. Kirana menoleh dari balik perahu, dan Darma mengangkat tangan: isyarat rahasia mereka. Untuk pertama kalinya dalam tiga tahun, ia tertawa.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`Wrote /output/entry.txt (${[...STORY].length} characters)`);
