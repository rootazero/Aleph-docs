// 计算每个 MDX 页面构建后实际渲染出来的标题 id。
//
// 站点用 fumadocs 的 remarkHeading 插件 + github-slugger 生成标题 id。这套规则
// 不能靠手抄��译来"复刻"——github-slugger 的正则会删掉一整片标点（英文的
// `.` `&` `-` 之外的连接符、中文全角括号、en dash……），手抄必错。
//
// 所以本脚本直接调用站点构建时用的同一份东西：
//   - 同一个 frontmatter 解析器（fumadocs-core/content/md/frontmatter）
//   - 同一套 remark 解析器（remark-parse + remark-mdx + remark-gfm）
//   - 同一个插件（fumadocs-core/mdx-plugins 的 remarkHeading）
//   - 同一份 github-slugger
// 于是离线算出来的 id 与构建产物渲染出来的 id 逐字相同。
//
// 用法：node scripts/slug_ids.mjs [content/docs]
// 输出（stdout）：{"ids": {"<lang>/<page>.mdx": ["<id>", ...]}, "failures": [...]}
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const docsRoot = path.resolve(process.argv[2] ?? "content/docs");

// pnpm 的 node_modules 是符号链接布局，必须先解析到真实路径，
// 否则依赖会落在 .pnpm/<pkg>/node_modules 里，从仓库根解析不到。
function realRequire(pkg) {
  return createRequire(
    pathToFileURL(fs.realpathSync(path.resolve(`node_modules/${pkg}/package.json`))).href
  );
}

const fumadocsRequire = realRequire("fumadocs-core");
const mdxRequire = realRequire("fumadocs-mdx");

// @mdx-js/mdx 是 fumadocs-mdx 的依赖，不在顶层，从它的真实路径解析。
const mdxJsRequire = createRequire(
  pathToFileURL(
    fs.realpathSync(
      path.join(
        fs.realpathSync(path.resolve("node_modules/fumadocs-mdx/package.json")),
        "..",
        "..",
        "@mdx-js",
        "mdx",
        "package.json"
      )
    )
  ).href
);

async function loadEsm(resolve) {
  return import(pathToFileURL(resolve()).href);
}

const { unified } = await loadEsm(() => fumadocsRequire.resolve("unified"));
const remarkParse = (await loadEsm(() => fumadocsRequire.resolve("remark-parse"))).default;
const remarkGfm = (await loadEsm(() => fumadocsRequire.resolve("remark-gfm"))).default;
const remarkMdx = (await loadEsm(() => mdxJsRequire.resolve("remark-mdx"))).default;
const { remarkHeading } = await loadEsm(() =>
  fumadocsRequire.resolve("fumadocs-core/mdx-plugins")
);
const { frontmatter } = await loadEsm(() =>
  fumadocsRequire.resolve("fumadocs-core/content/md/frontmatter")
);

const processor = unified()
  .use(remarkParse)
  .use(remarkMdx)
  .use(remarkGfm)
  .use(remarkHeading, { generateToc: false });

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

const ids = {};
const failures = [];

for (const lang of ["en", "zh"]) {
  const langRoot = path.join(docsRoot, lang);
  if (!fs.existsSync(langRoot)) continue;
  for (const file of walk(langRoot).sort()) {
    const rel = path.relative(docsRoot, file).split(path.sep).join("/");
    const raw = fs.readFileSync(file, "utf8");
    try {
      // 与站点构建一致：frontmatter 被替换成等量空行，行号保持不变。
      const matter = frontmatter(raw);
      const source = "\n".repeat(matter.matter.split("\n").length - 1) + matter.content;
      const tree = processor.parse(source);
      processor.runSync(tree);
      const pageIds = [];
      const visit = (node) => {
        if (!node || typeof node !== "object") return;
        if (node.type === "heading") {
          const id = node.data?.hProperties?.id;
          if (typeof id === "string") pageIds.push(id);
        }
        for (const child of node.children ?? []) visit(child);
      };
      visit(tree);
      ids[rel] = pageIds;
    } catch (error) {
      failures.push({ page: rel, error: String(error?.message ?? error) });
      ids[rel] = [];
    }
  }
}

process.stdout.write(JSON.stringify({ ids, failures }));
