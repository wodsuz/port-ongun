// Lets the Node test runner load the site's TypeScript files, using the installed TypeScript package.
const fs = require("fs");
const ts = require("typescript");

const load = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  });
  module._compile(outputText, filename);
};

require.extensions[".ts"] = load;
require.extensions[".tsx"] = load;

/** Calls an API route the way Next.js does and returns what it answered. */
exports.callApi = async (handler, req) => {
  const result = { status: 200, headers: {}, body: undefined };
  const res = {
    setHeader(name, value) {
      result.headers[name.toLowerCase()] = value;
      return res;
    },
    status(code) {
      result.status = code;
      return res;
    },
    json(body) {
      result.body = body;
      return res;
    },
  };
  await handler({ method: "GET", headers: {}, body: undefined, ...req }, res);
  return result;
};
