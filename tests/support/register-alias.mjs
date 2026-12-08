// Lets plain Node (node --test) resolve the "@/..." import alias used in src/
// (configured for Next.js in jsconfig.json). No extra dependencies.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const SRC = new URL("../../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      let url = new URL(specifier.slice(2), SRC);
      if (!existsSync(fileURLToPath(url)) && existsSync(fileURLToPath(url) + ".js")) url = new URL(url.href + ".js");
      return nextResolve(url.href, context);
    }
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      // Packages without an "exports" map (such as next/server) need the file
      // extension under Node's ESM resolver; the bundler adds it for Next.js.
      if (error.code === "ERR_MODULE_NOT_FOUND" && !specifier.startsWith(".") && !/\.[cm]?js$/.test(specifier)) {
        return nextResolve(`${specifier}.js`, context);
      }
      throw error;
    }
  },
});
