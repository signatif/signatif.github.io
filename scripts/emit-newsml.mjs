// Emit the NewsML-G2 tree (index NewsMessage + per-article NewsItem) from
// src/content/news into dist/news-data, driven by spoke.yaml.
// Copied from riboseinc/site-template; extended to pass the spoke's
// guidPrefix and postsPath through (newsmlg2 Spoke) and to validate GUIDs
// under the same namespace the emitter used.
import { readFileSync } from "node:fs";
import { load as yamlLoad } from "js-yaml";
import { marked } from "marked";
import { emitNewsml, loadMarkdownPosts, validateOutput } from "newsmlg2";

const cfg = yamlLoad(readFileSync("spoke.yaml", "utf8"));
const n = emitNewsml({
  spoke: {
    id: cfg.id,
    name: cfg.name,
    base: cfg.base,
    guidPrefix: cfg.guidPrefix,
    postsPath: cfg.postsPath,
  },
  posts: loadMarkdownPosts({ contentDir: cfg.contentDir }),
  outDir: cfg.outDir,
  renderBody: (md) => marked.parse(md, { async: false }),
});
const errors = validateOutput(cfg.outDir, { guidPrefix: cfg.guidPrefix });
if (errors.length) {
  for (const e of errors) console.error(`newsml: ${e}`);
  process.exit(1);
}
console.log(`newsml: ${n} item(s) -> ${cfg.outDir}`);
