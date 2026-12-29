const { buildSync } = require("esbuild");
const { createRequire } = require("node:module");
module.exports = function bundle(source, packages = "external") {
  const { outputFiles } = buildSync({
    stdin: { contents: source, resolveDir: process.cwd(), loader: "tsx" },
    bundle: true,
    packages,
    platform: "node",
    format: "cjs",
    jsx: "automatic",
    tsconfig: "tsconfig.json",
    write: false,
  });
  const module = { exports: {} };
  new Function("module", "exports", "require", outputFiles[0].text)(
    module,
    module.exports,
    createRequire(__filename),
  );
  return module.exports;
};
