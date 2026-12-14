// SPDX-License-Identifier: GPL-3.0-only
import { cpSync } from "node:fs";
import hljs from "highlight.js/lib/core";
import json from "highlight.js/lib/languages/json";
import { build, md } from "./document.mjs";

hljs.registerLanguage("json", json);
md.options.highlight = (code, language) => {
  if (language !== "json") return "";
  JSON.parse(code);
  return hljs.highlight(code, { language }).value;
};

build({
  sources: { en: "UHCP.en.md", de: "UHCP.de.md" },
  name: "UHCP",
  section: "protocol",
});
cpSync("../schema", "dist/schema", { recursive: true });
