import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import { defineEventHandler as defineEventHandler$1, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, createError as createError$2, sendRedirect, proxyRequest, getRequestProtocol, getRequestHost, getRequestURL, readRawBody, getRequestHeader, isError, setResponseHeaders, setResponseStatus, send, setResponseHeader, appendResponseHeader, getResponseHeader, getRequestHeaders, getCookie as getCookie$2, removeResponseHeader, getHeader, writeEarlyHints, getQuery as getQuery$1, getRequestWebStream, lazyEventHandler, fromWebHandler, createApp, createRouter as createRouter$1, toNodeListener, getResponseStatus, getRouterParam, readBody, getRouterParams, getRequestIP, readMultipartFormData, toWebRequest } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { Server } from 'node:http';
import { resolve, dirname, join } from 'node:path';
import nodeCrypto, { randomBytes, createHash, createHmac, timingSafeEqual, hkdfSync, createCipheriv, createDecipheriv } from 'node:crypto';
import { isMainThread, parentPort, threadId } from 'node:worker_threads';
import { escapeHtml } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@vue+shared@3.5.46/node_modules/@vue/shared/dist/shared.cjs.js';
import viteNodeEntry_mjs from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+vite-builder@4.6.4_ea246b6f7857453abefa1499bff5240d/node_modules/@nuxt/vite-builder/dist/vite-node-entry.mjs';
import { viteNodeFetch } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+vite-builder@4.6.4_ea246b6f7857453abefa1499bff5240d/node_modules/@nuxt/vite-builder/dist/vite-node.mjs';
import { sql, relations, and, eq, isNull, asc, inArray, desc, or, lte, isNotNull, ilike, count, ne, exists, notInArray, gt, gte, lt } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/drizzle-orm@0.45.4_@neondatabase+serverless@1.2.1_@types+pg@8.23.1_pg@8.23.1/node_modules/drizzle-orm/index.js';
import { ZodError, z } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/zod@4.6.7/node_modules/zod/index.js';
import { del, put } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@vercel+blob@2.9.0/node_modules/@vercel/blob/dist/index.js';
import { Hash } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@adonisjs+hash@9.1.1/node_modules/@adonisjs/hash/build/index.js';
import { Scrypt } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@adonisjs+hash@9.1.1/node_modules/@adonisjs/hash/build/src/drivers/scrypt.js';
import Stripe from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/stripe@23.2.0_@types+node@26.6.6/node_modules/stripe/esm/stripe.esm.node.js';
import { stringify, uneval } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/devalue@6.0.3/node_modules/devalue/src/index.js';
import { parseURL, withQuery, getQuery, withoutBase, joinURL, withTrailingSlash, joinRelativeURL, decodePath, withLeadingSlash, withoutTrailingSlash } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ufo@1.6.4/node_modules/ufo/dist/index.mjs';
import { createRenderer, getRequestDependencies, getPreloadLinks, getPrefetchLinks } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/vue-bundle-renderer@2.5.0/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import destr, { destr as destr$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/destr@2.0.5/node_modules/destr/dist/index.mjs';
import { createHead as createHead$1, propsToString, renderSSRHead } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/server.mjs';
import { createHooks as createHooks$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/node-mock-http@1.0.5/node_modules/node-mock-http/dist/index.mjs';
import { createStorage, prefixStorage } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unstorage@1.17.6_@vercel+blob@2.9.0_db0@0.3.4_drizzle-orm@0.45.4_@neondatabase+serverle_9b43bbcc2231369d88184733aa3d9995/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unstorage@1.17.6_@vercel+blob@2.9.0_db0@0.3.4_drizzle-orm@0.45.4_@neondatabase+serverle_9b43bbcc2231369d88184733aa3d9995/node_modules/unstorage/drivers/fs.mjs';
import { digest } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ohash@2.0.12/node_modules/ohash/dist/index.mjs';
import { getContext } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unctx@2.5.0/node_modules/unctx/dist/index.mjs';
import defu, { defuFn, defu as defu$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs';
import { toRouteMatcher, createRouter } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/radix3@1.1.2/node_modules/radix3/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import consola, { consola as consola$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/consola@3.4.2/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/youch-core@0.3.3/node_modules/youch-core/build/index.js';
import { Youch } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/youch@4.1.1/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/source-map@0.7.6/node_modules/source-map/source-map.js';
import { defineDiagnostics, createConsoleReporter } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nostics@1.4.0/node_modules/nostics/dist/index.mjs';
import { ansiFormatter } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nostics@1.4.0/node_modules/nostics/dist/formatters/ansi.mjs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getContext as getContext$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unctx@3.0.1_magic-string@1.4.5_rolldown@1.2.19_unplugin@3.7.0_esbuild@0.28.2_rolldown@1_ebb1f7e99d68b2a00a92c97bb5b65054/node_modules/unctx/dist/index.mjs';
import { captureRawStackTrace, parseRawStackTrace } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/errx@0.2.2/node_modules/errx/dist/index.mjs';
import { isRef, toValue, isVNode } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/vue@3.5.46_typescript@6.0.3/node_modules/vue/index.mjs';
import _2BNsXmMpNftcKXfetJDVFp0arLXhgq2jGmU072VSQw from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+cli@4.1.0_@nuxt+schema@4.6.4_jiti@2.7.0_rolldown@1.2.19_vite@8.3.8_@types+node@26_d0d1f73ace4eee880f251a65bd0cd445/node_modules/@nuxt/cli/runtime/dev-close-sockets.mjs';
import { unseal as unseal$1, defaults, seal as seal$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/iron-webcrypto@2.0.0/node_modules/iron-webcrypto/index.js';
import { parse, serialize as serialize$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/cookie-es@3.1.1/node_modules/cookie-es/dist/index.mjs';
import { Resend } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/resend@6.39.0/node_modules/resend/dist/index.mjs';
import { formatWithOptions } from 'node:util';
import _Z4Vm0BJMJeyU_KFYzGBgSOBoZ4JOQn4jYmko_KtDwU from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+vite-builder@4.6.4_ea246b6f7857453abefa1499bff5240d/node_modules/@nuxt/vite-builder/dist/ssr-sourcemap.mjs';
import _LB91z6Ht2T49ncvhFWMKIA26eT4mdBc7tIFl06yLKKs from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+vite-builder@4.6.4_ea246b6f7857453abefa1499bff5240d/node_modules/@nuxt/vite-builder/dist/vite-node-warmup.mjs';
import { existsSync, readFileSync, promises } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$1, isAbsolute } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/pathe@2.0.3/node_modules/pathe/dist/index.mjs';
import { createHooks } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/hookable@6.1.2/node_modules/hookable/dist/index.mjs';
import { resolveTags, walkResolver } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/utils.mjs';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin, SafeInputPlugin } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/plugins.mjs';
import { renderToString } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/vue@3.5.46_typescript@6.0.3/node_modules/vue/server-renderer/index.mjs';
import { DeprecationsPlugin } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/legacy.mjs';
import { ipxFSStorage, ipxHttpStorage, createIPX, WEB_INPUT_FORMATS, createIPXFetchHandler, parseIPXURL } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ipx@4.1.0_@types+node@26.6.6_unstorage@1.17.6_@vercel+blob@2.9.0_db0@0.3.4_drizzle-orm@_f924f435fc9ced3983b2bca36afb8522/node_modules/ipx/dist/index.mjs';
import process$1 from 'node:process';
import { klona } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs';
import { snakeCase } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/scule@1.3.0/node_modules/scule/dist/index.mjs';
import { neonConfig, Pool, neon } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@neondatabase+serverless@1.2.1/node_modules/@neondatabase/serverless/index.mjs';
import { drizzle as drizzle$1 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/drizzle-orm@0.45.4_@neondatabase+serverless@1.2.1_@types+pg@8.23.1_pg@8.23.1/node_modules/drizzle-orm/neon-http/index.js';
import { drizzle } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/drizzle-orm@0.45.4_@neondatabase+serverless@1.2.1_@types+pg@8.23.1_pg@8.23.1/node_modules/drizzle-orm/neon-serverless/index.js';
import { drizzle as drizzle$2 } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/drizzle-orm@0.45.4_@neondatabase+serverless@1.2.1_@types+pg@8.23.1_pg@8.23.1/node_modules/drizzle-orm/node-postgres/index.js';
import pg from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/pg@8.23.1/node_modules/pg/esm/index.mjs';
import ws from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ws@8.23.0/node_modules/ws/wrapper.mjs';
import { timestamp, text, pgTable, integer, jsonb, boolean, primaryKey, index, uniqueIndex, pgSequence } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/drizzle-orm@0.45.4_@neondatabase+serverless@1.2.1_@types+pg@8.23.1_pg@8.23.1/node_modules/drizzle-orm/pg-core/index.js';
import { ulid } from 'file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/ulid@3.0.2/node_modules/ulid/dist/node/index.js';

const serverAssets = [{"baseName":"server","dir":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro","ignore":["**/node_modules","**/*.stories.js","**/*.stories.cts","**/*.stories.mts","**/*.stories.ts","**/*.stories.jsx","**/*.stories.tsx","**/*.spec.js","**/*.spec.cts","**/*.spec.mts","**/*.spec.ts","**/*.spec.jsx","**/*.spec.tsx","**/*.test.js","**/*.test.cts","**/*.test.mts","**/*.test.ts","**/*.test.jsx","**/*.test.tsx","**/*.d.cts","**/*.d.mts","**/*.d.ts","**/*.d.vue.cts","**/*.d.vue.mts","**/*.d.vue.ts","**/.pnpm-store","**/.vercel","**/.netlify","**/.wrangler","**/.output","**/.git","**/.cache","**/.data","**/.direnv","/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/vendor","**/node-compile-cache","**/test-results","**/*.sock","/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/.nuxt/analyze","**/.nuxt","**/-*.*"]}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server","ignore":["**/node_modules","**/*.stories.js","**/*.stories.cts","**/*.stories.mts","**/*.stories.ts","**/*.stories.jsx","**/*.stories.tsx","**/*.spec.js","**/*.spec.cts","**/*.spec.mts","**/*.spec.ts","**/*.spec.jsx","**/*.spec.tsx","**/*.test.js","**/*.test.cts","**/*.test.mts","**/*.test.ts","**/*.test.jsx","**/*.test.tsx","**/*.d.cts","**/*.d.mts","**/*.d.ts","**/*.d.vue.cts","**/*.d.vue.mts","**/*.d.vue.ts","**/.pnpm-store","**/.vercel","**/.netlify","**/.wrangler","**/.output","**/.git","**/.cache","**/.data","**/.direnv","**/node-compile-cache","**/test-results","**/*.sock","**/-*.*"]}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/.nuxt"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/.nuxt/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        } else if (opts._removeStaleOnInvalid?.(entry)) {
          const promise = useStorage().removeItem(cacheKey).catch((error) => {
            console.error(`[cache] Cache remove error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const _methodSuffix = event.method === "HEAD" ? ":HEAD" : "";
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey) + _methodSuffix;
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":") + _methodSuffix;
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      if (!isCacheableResponse(entry.value.headers, variableHeaderNames)) {
        return false;
      }
      return true;
    },
    _removeStaleOnInvalid: (entry) => !!entry.value && !isCacheableResponse(entry.value.headers, variableHeaderNames),
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _resolveResponse = async (incomingEvent) => {
    const variableHeaders = {};
    for (const header of variableHeaderNames) {
      const value = incomingEvent.node.req.headers[header];
      if (value !== void 0) {
        variableHeaders[header] = value;
      }
    }
    const reqProxy = cloneWithProxy(incomingEvent.node.req, {
      headers: variableHeaders
    });
    const resHeaders = {};
    let _resSendBody;
    const resProxy = cloneWithProxy(incomingEvent.node.res, {
      statusCode: 200,
      writableEnded: false,
      writableFinished: false,
      headersSent: false,
      closed: false,
      getHeader(name) {
        return resHeaders[name];
      },
      setHeader(name, value) {
        resHeaders[name] = value;
        return this;
      },
      getHeaderNames() {
        return Object.keys(resHeaders);
      },
      hasHeader(name) {
        return name in resHeaders;
      },
      removeHeader(name) {
        delete resHeaders[name];
      },
      appendHeader(name, value) {
        const values = [resHeaders[name], value].flat().filter((v) => v !== void 0).map(String);
        resHeaders[name] = values.length === 1 ? values[0] : values;
        return this;
      },
      getHeaders() {
        return resHeaders;
      },
      end(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2();
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return this;
      },
      write(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2(void 0);
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return true;
      },
      writeHead(statusCode, headers2) {
        this.statusCode = statusCode;
        if (headers2) {
          if (Array.isArray(headers2) || typeof headers2 === "string") {
            throw new TypeError("Raw headers  is not supported.");
          }
          for (const header in headers2) {
            const value = headers2[header];
            if (value !== void 0) {
              this.setHeader(header, value);
            }
          }
        }
        return this;
      }
    });
    const event = createEvent(reqProxy, resProxy);
    event._path = incomingEvent._path;
    event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: useNitroApp().localFetch
    });
    event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: globalThis.$fetch
    });
    event.waitUntil = incomingEvent.waitUntil;
    event.context = incomingEvent.context;
    event.context.cache = {
      options: _opts
    };
    const body = await handler(event) || _resSendBody;
    const headers = event.node.res.getHeaders();
    headers.etag = String(headers.Etag || headers.etag || `W/"${hash(body)}"`);
    headers["last-modified"] = String(
      headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
    );
    const cacheControl = [];
    if (!isCacheableResponse(headers, variableHeaderNames)) ; else if (opts.swr) {
      if (opts.maxAge) {
        cacheControl.push(`s-maxage=${opts.maxAge}`);
      }
      if (opts.staleMaxAge) {
        cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
      } else {
        cacheControl.push("stale-while-revalidate");
      }
    } else if (opts.maxAge) {
      cacheControl.push(`max-age=${opts.maxAge}`);
    }
    if (cacheControl.length > 0) {
      headers["cache-control"] = cacheControl.join(", ");
    }
    const cacheEntry = {
      code: event.node.res.statusCode,
      headers,
      body
    };
    responseOrigins.set(cacheEntry, incomingEvent);
    return cacheEntry;
  };
  const _cachedHandler = cachedFunction(
    // Anonymous wrapper keeps the default cache name (`fn.name` fallback) unchanged
    (event) => _resolveResponse(event),
    _opts
  );
  return defineEventHandler$1(async (event) => {
    if (event.method !== "GET" && event.method !== "HEAD" || event.node.req.headers.range !== void 0) {
      return handler(event);
    }
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    let response = await _cachedHandler(
      event
    );
    let isCacheable = isCacheableResponse(
      response.headers,
      variableHeaderNames
    );
    if (!isCacheable && responseOrigins.get(response) !== event) {
      response = await _resolveResponse(event);
      isCacheable = isCacheableResponse(response.headers, variableHeaderNames);
    }
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    const isOrigin = responseOrigins.get(response) === event;
    if (isCacheable && handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name.toLowerCase() === "set-cookie") {
        if (isOrigin && value !== void 0) {
          event.node.res.appendHeader(
            name,
            splitCookiesString(value)
          );
        }
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
const responseOrigins = /* @__PURE__ */ new WeakMap();
function getHeaderValue(headers, name) {
  const values = [];
  for (const key in headers) {
    if (key.toLowerCase() === name) {
      const value = headers[key];
      if (value !== void 0) {
        values.push(Array.isArray(value) ? value.join(", ") : String(value));
      }
    }
  }
  return values.length > 0 ? values.join(", ") : void 0;
}
const VARY_IGNORED_HEADERS = /* @__PURE__ */ new Set(["accept-encoding"]);
function isCacheableResponse(headers, variableHeaderNames) {
  if (getHeaderValue(headers, "set-cookie") !== void 0) {
    return false;
  }
  const cacheControl = getHeaderValue(headers, "cache-control");
  if (cacheControl && /(?:^|[\s,])(?:private|no-store|no-cache)(?:$|[\s,=])/i.test(cacheControl)) {
    return false;
  }
  const vary = getHeaderValue(headers, "vary");
  if (vary) {
    for (const _name of vary.split(",")) {
      const name = _name.trim().toLowerCase();
      if (!name || VARY_IGNORED_HEADERS.has(name)) {
        continue;
      }
      if (name === "*" || !variableHeaderNames.includes(name)) {
        return false;
      }
    }
  }
  return true;
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "dev",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envExpansion": true,
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/**": {
        "headers": {
          "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
          "X-Frame-Options": "DENY",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.paystack.co https://js.stripe.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://paystack.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://*.stripe.com https://*.paystack.co; connect-src 'self' https://api.paystack.co https://api.stripe.com https://*.paystack.co; frame-src https://js.stripe.com https://hooks.stripe.com https://checkout.paystack.com https://*.paystack.co; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
        }
      },
      "/products/**": {
        "isr": 300
      },
      "/collections/**": {
        "isr": 300
      },
      "/categories/**": {
        "isr": 300
      },
      "/cart": {
        "ssr": true,
        "isr": false
      },
      "/checkout": {
        "ssr": false
      },
      "/account": {
        "ssr": false
      },
      "/account/**": {
        "ssr": false
      },
      "/order/**": {
        "ssr": false
      },
      "/shop": {
        "isr": 300
      },
      "/": {
        "isr": 300
      },
      "/admin/**": {
        "ssr": false
      },
      "/api/**": {
        "cors": false,
        "headers": {
          "Cache-Control": "no-store"
        }
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/shop/_payload.json": {
        "ssr": true,
        "isr": 300
      },
      "/_payload.json": {
        "ssr": true,
        "isr": 300
      }
    }
  },
  "appSecret": "",
  "public": {
    "storeUrl": "http://localhost:3000",
    "publishableKey": "",
    "paystackPublicKey": "{{PAYSTACK_PUBLIC_KEY}}",
    "stripePublishableKey": "{{STRIPE_PUBLISHABLE_KEY}}",
    "auth": {
      "loadStrategy": "server-first"
    }
  },
  "databaseUrl": "{{DATABASE_URL}}",
  "blobReadWriteToken": "{{BLOB_READ_WRITE_TOKEN}}",
  "paystackSecretKey": "{{PAYSTACK_SECRET_KEY}}",
  "stripeSecretKey": "{{STRIPE_SECRET_KEY}}",
  "stripeWebhookSecret": "{{STRIPE_WEBHOOK_SECRET}}",
  "resendApiKey": "{{RESEND_API_KEY}}",
  "cronSecret": "{{CRON_SECRET}}",
  "webhookSigningKey": "{{WEBHOOK_SIGNING_KEY}}",
  "allowInsecureWebhooks": false,
  "emailFrom": "Kola Market <orders@kola.market>",
  "allowDataUrlUploads": false,
  "session": {
    "name": "kola-session",
    "cookie": {
      "sameSite": "lax",
      "secure": false
    },
    "maxAge": 604800
  },
  "hash": {
    "scrypt": {}
  },
  "webauthn": {
    "rpID": "",
    "rpName": "",
    "register": {},
    "authenticate": {}
  },
  "oauth": {
    "gitea": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": ""
    },
    "box": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "github": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "gitlab": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": "https://gitlab.com"
    },
    "spotify": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "google": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "twitch": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "auth0": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "audience": "",
      "redirectURL": ""
    },
    "workos": {
      "clientId": "",
      "clientSecret": "",
      "connectionId": "",
      "screenHint": "sign-in",
      "redirectURL": ""
    },
    "microsoft": {
      "clientId": "",
      "clientSecret": "",
      "tenant": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": "",
      "redirectURL": ""
    },
    "azureb2c": {
      "clientId": "",
      "policy": "",
      "tenant": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": "",
      "redirectURL": ""
    },
    "discord": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "battledotnet": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "cloudflare": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "bluesky": {
      "clientMetadataFilename": "",
      "clientName": "",
      "clientUri": "",
      "logoUri": "",
      "policyUri": "",
      "tosUri": "",
      "scope": [
        "atproto"
      ],
      "grantTypes": [
        "authorization_code"
      ],
      "responseTypes": [
        "code"
      ],
      "applicationType": "web",
      "redirectUris": [],
      "dpopBoundAccessTokens": true,
      "tokenEndpointAuthMethod": "none"
    },
    "keycloak": {
      "clientId": "",
      "clientSecret": "",
      "serverUrl": "",
      "serverUrlInternal": "",
      "realm": "",
      "redirectURL": ""
    },
    "linear": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "linkedin": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "mastodon": {
      "instance": "",
      "clientName": "",
      "redirectURL": ""
    },
    "cognito": {
      "clientId": "",
      "clientSecret": "",
      "region": "",
      "userPoolId": "",
      "redirectURL": ""
    },
    "facebook": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "apiVersion": "v25.0"
    },
    "instagram": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "paypal": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "steam": {
      "apiKey": "",
      "redirectURL": ""
    },
    "x": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "xsuaa": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "vk": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "yandex": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "tiktok": {
      "clientKey": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "dropbox": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "polar": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "zitadel": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "authentik": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "seznam": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "strava": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "hubspot": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "line": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "wechat": {
      "appId": "",
      "appSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "atlassian": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "apple": {
      "teamId": "",
      "keyId": "",
      "privateKey": "",
      "redirectURL": "",
      "clientId": ""
    },
    "kick": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "livechat": {
      "clientId": "",
      "clientSecret": ""
    },
    "salesforce": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": "",
      "userURL": "",
      "scope": []
    },
    "slack": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "heroku": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "roblox": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "okta": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "audience": "",
      "scope": [],
      "redirectURL": ""
    },
    "ory": {
      "clientId": "",
      "clientSecret": "",
      "sdkURL": "",
      "redirectURL": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": ""
    },
    "shopifyCustomer": {
      "shopDomain": "",
      "clientId": "",
      "redirectURL": "",
      "scope": []
    },
    "oidc": {
      "clientId": "",
      "clientSecret": "",
      "openidConfig": "",
      "redirectURL": "",
      "scope": []
    },
    "osu": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "riotgames": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "zendesk": {
      "clientId": "",
      "clientSecret": "",
      "subdomain": "",
      "redirectURL": "",
      "marketplaceName": "",
      "marketplaceOrgId": "",
      "marketplaceBotId": "",
      "marketplaceAppId": ""
    }
  },
  "ipx": {
    "baseURL": "/_ipx",
    "alias": {},
    "fs": {
      "dir": [
        "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/public"
      ]
    },
    "http": {
      "domains": [
        "public.blob.vercel-storage.com"
      ]
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig$1(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig$1();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

getContext("nitro-app", {
  asyncContext: false,
  AsyncLocalStorage: void 0
});

const MAX_DECODE_PASSES = 8;
const PERCENT_ESCAPE_RE = /%([\da-f]{2})/gi;
const HAS_PERCENT_ESCAPE_RE = /%[\da-f]{2}/i;
function canonicalizePath(pathname) {
  let path = pathname;
  for (let pass = 0; HAS_PERCENT_ESCAPE_RE.test(path); pass++) {
    if (pass >= MAX_DECODE_PASSES) {
      return void 0;
    }
    path = path.replace(
      PERCENT_ESCAPE_RE,
      (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))
    );
  }
  const segments = [];
  for (const segment of path.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return "/" + segments.join("/");
}
function whatwgPathname(pathname) {
  try {
    return new URL(pathname, "http://_").pathname;
  } catch {
    return void 0;
  }
}
const READINGS = [
  (p) => canonicalizePath(p),
  (p) => {
    const whatwg = whatwgPathname(p);
    return whatwg === void 0 ? void 0 : canonicalizePath(whatwg);
  }
];
function isPathInScope(pathname, base) {
  if (!base || base === "/") {
    return true;
  }
  for (const read of READINGS) {
    const canonicalBase = read(base);
    const canonical = read(pathname);
    if (canonicalBase === void 0 || canonical === void 0) {
      return false;
    }
    if (canonicalBase === "/") {
      continue;
    }
    if (canonical !== canonicalBase && !canonical.startsWith(canonicalBase + "/")) {
      return false;
    }
  }
  return true;
}
function isTargetInScope(target, targetBase) {
  return isPathInScope(
    parseURL(target).pathname || "/",
    parseURL(targetBase).pathname || ""
  );
}
const LEADING_SEPARATORS_RE = (
  // eslint-disable-next-line no-control-regex
  /^(?:[\u0000-\u0020/\\]|%(?:2f|5c|[01][\da-f]|20))+/i
);
function normalizeRedirectPath(path) {
  return path.replace(LEADING_SEPARATORS_RE, "/");
}
function resolveRedirectTarget(path, to, stripBase) {
  if (!to.endsWith("/**")) {
    return path.includes("?") ? withQuery(to, getQuery(path)) : to;
  }
  let targetPath = path;
  if (stripBase) {
    if (!isPathInScope(path.split("?")[0], stripBase)) {
      return void 0;
    }
    targetPath = withoutBase(targetPath, stripBase);
  }
  targetPath = normalizeRedirectPath(targetPath);
  const targetBase = to.slice(0, -3);
  if (targetBase && targetBase !== "/" && !isPathInScope(joinURL("/_", targetPath.split("?")[0]), "/_")) {
    return void 0;
  }
  let target = joinURL(targetBase, targetPath);
  if (!targetBase || targetBase === "/") {
    target = normalizeRedirectPath(target);
    if (!target.startsWith("/")) {
      target = "/" + target;
    }
  }
  if (!isTargetInScope(target, targetBase)) {
    return void 0;
  }
  return target;
}

const config = useRuntimeConfig$1();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules$1(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      const target = resolveRedirectTarget(
        event.path,
        routeRules.redirect.to,
        routeRules.redirect._redirectStripBase
      );
      if (target === void 0) {
        throw createError$2({ statusCode: 400 });
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      const target = resolveRuleTarget(
        event,
        routeRules.proxy.to,
        routeRules.proxy._proxyStripBase
      );
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function resolveRuleTarget(event, to, stripBase) {
  if (!to.endsWith("/**")) {
    if (event.path.includes("?")) {
      return withQuery(to, getQuery(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError$2({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError$2({ statusCode: 400 });
  }
  return target;
}
function getRouteRules$1(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig$1().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

// src/runtime/utils/event.ts
const ENC_PIPE_RE = /%7C/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_ENC_SLASH_RE = /%252F/gi;
const HASH_RE = /#/g;
const QUESTION_MARK_RE = /\?/g;
const DOT_SEGMENT_RE = /(?:^|\/)\.{1,2}(?:\/|$)/;
function encodeEventPath(path) {
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) return encodeVueRouterPath(path);
	return encodeVueRouterPath(path.slice(0, queryIndex)) + path.slice(queryIndex);
}
function encodeVueRouterPath(path) {
	return encodeURI(path).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
/**
* The response headers of an h3 v1 event, in the shape the renderer writes them in.
*
* Backed by the node response rather than a copy of it, so a header the app sets through
* h3 and a header the renderer sets are the same header, and both are sent.
*/
var NodeResponseHeaders = class {
	res;
	constructor(res) {
		this.res = res;
	}
	get(name) {
		const value = this.res.getHeader(name);
		if (value === void 0) return null;
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	has(name) {
		return this.res.hasHeader(name);
	}
	set(name, value) {
		this.res.setHeader(name, value);
	}
	append(name, value) {
		const existing = this.res.getHeader(name);
		if (existing === void 0) {
			this.res.setHeader(name, value);
			return;
		}
		this.res.setHeader(name, Array.isArray(existing) ? [...existing, value] : [String(existing), value]);
	}
	delete(name) {
		this.res.removeHeader(name);
	}
	getSetCookie() {
		const value = this.res.getHeader("set-cookie");
		if (value === void 0) return [];
		return Array.isArray(value) ? value.map(String) : [String(value)];
	}
	*entries() {
		const headers = this.res.getHeaders();
		for (const name of Object.keys(headers).sort()) {
			const value = headers[name];
			if (value === void 0) continue;
			if (name === "set-cookie" && Array.isArray(value)) for (const entry of value) yield [name, entry];
			else yield [name, Array.isArray(value) ? value.join(", ") : String(value)];
		}
	}
	*keys() {
		for (const [name] of this.entries()) yield name;
	}
	*values() {
		for (const [, value] of this.entries()) yield value;
	}
	forEach(callback, thisArg) {
		for (const [name, value] of this.entries()) callback.call(thisArg, value, name, this);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
const WEB_PROPERTIES = /* @__PURE__ */ new Set([
	"req",
	"res",
	"url",
	"~app"
]);
const PAYLOAD_METHODS = /* @__PURE__ */ new Set([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]);
const BODY_READ_METHODS = /* @__PURE__ */ new Set([
	"arrayBuffer",
	"blob",
	"bytes",
	"formData",
	"json",
	"text"
]);
const RAW_BODY = Symbol.for("h3RawBody");
const requestBodies = /* @__PURE__ */ new WeakMap();
/**
* The request in the web-standard shape, with every read of its body served from the bytes
* h3 v1 caches on the node request.
*
* A body read here and a `readBody(event)` elsewhere in the same request therefore resolve
* to the same bytes whichever happens first, and reading the request twice - directly, from
* a clone, or as a stream - resolves the same bytes each time rather than the second read
* finding a stream the first has drained.
*/
function toWebRequest$1(event) {
	const existing = event.web?.request;
	if (existing) return existing;
	const method = event.method;
	const url = getRequestURL(event, { xForwardedProto: false });
	if (!PAYLOAD_METHODS.has(method)) return new Request(url, {
		method,
		headers: event.headers,
		signal: toRequestSignal(event)
	});
	const request = new Request(url, {
		method,
		headers: event.headers,
		body: getRequestBody(event).stream(),
		signal: toRequestSignal(event),
		duplex: "half"
	});
	const copy = () => getRequestBody(event).read().then((body) => new Response(body, { headers: request.headers }));
	const buffered = new Proxy(request, { get(target, property) {
		if (property === "bodyUsed") return false;
		if (property === "body") return getRequestBody(event).stream();
		if (property === "clone") return () => buffered;
		if (typeof property === "string" && BODY_READ_METHODS.has(property)) return () => copy().then((response) => response[property]());
		const value = Reflect.get(target, property, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
	return buffered;
}
/**
* Aborts when the client disconnects before the response is finished, the same moment an h3 v1
* handler would catch with `event.node.req.on('close')`.
*/
function toRequestSignal(event) {
	const controller = new AbortController();
	const res = event.node?.res;
	if (typeof res?.once === "function") res.once("close", () => {
		if (!res.writableFinished) controller.abort();
	});
	return controller.signal;
}
/**
* The body of the request, shared by every view of it and by h3's own body helpers.
*
* An unread node request is read incrementally, only as far as a read of the body has
* requested, and the chunks are kept so that later reads resolve the same bytes. A body h3
* has already read, or one the request carries in memory, is served from h3.
*/
function getRequestBody(event) {
	const req = event.node.req;
	let body = requestBodies.get(req);
	if (!body) {
		const hasBody = Number.parseInt(req.headers["content-length"] || "") || /\bchunked\b/i.test(String(req.headers["transfer-encoding"] ?? ""));
		const readByH3 = event._requestBody || req[RAW_BODY] || req.rawBody || req.body;
		body = hasBody && !readByH3 ? toIncrementalBody(req) : toRawBody(event);
		requestBodies.set(req, body);
	}
	return body;
}
function toRawBody(event) {
	const read = () => readRawBody(event, false).then((body) => body ? new Uint8Array(body) : /* @__PURE__ */ new Uint8Array());
	return {
		read,
		stream: () => new ReadableStream({ async pull(controller) {
			const body = await read();
			if (body.byteLength) controller.enqueue(body);
			controller.close();
		} }, { highWaterMark: 0 })
	};
}
function toIncrementalBody(req) {
	const chunks = [];
	let source;
	let done = false;
	let pending;
	const readChunk = () => pending ??= (source ??= req[Symbol.asyncIterator]()).next().then((result) => {
		if (result.done) done = true;
		else chunks.push(result.value);
	}).finally(() => {
		pending = void 0;
	});
	const readAll = async () => {
		while (!done) await readChunk();
		return Buffer.concat(chunks);
	};
	Object.defineProperty(req, RAW_BODY, {
		configurable: true,
		get: readAll
	});
	return {
		read: () => readAll().then((body) => new Uint8Array(body)),
		stream: () => {
			let index = 0;
			return new ReadableStream({ async pull(controller) {
				while (index >= chunks.length && !done) await readChunk();
				if (index < chunks.length) controller.enqueue(new Uint8Array(chunks[index++]));
				else controller.close();
			} }, { highWaterMark: 0 });
		}
	};
}
const portableEvents = /* @__PURE__ */ new WeakMap();
/**
* The event a `nuxt/server` handler is given, in the web-standard shape.
*
* Both shapes are served from one object: `req`, `res`, `url` and `~app` resolve to the web
* view, everything else to the h3 v1 event, so h3's own helpers work on it too (they read
* `event.node`, not its deprecated `req`/`res` aliases). Cached per event, with the web view
* built on first access. `resolveURL` replaces how `url` is derived from the event's path.
*/
function toPortableEvent$1(event, resolveURL) {
	const cached = portableEvents.get(event);
	if (cached) return cached;
	let web;
	const portable = new Proxy(event, {
		get(target, property) {
			if (property === "~portable") return true;
			return WEB_PROPERTIES.has(property) ? (web ??= toWebView(event, resolveURL))[property] : Reflect.get(target, property, target);
		},
		set(target, property, value) {
			if (property === "url") {
				(web ??= toWebView(event, resolveURL)).url = value;
				return true;
			}
			return Reflect.set(target, property, value, target);
		},
		has(target, property) {
			return WEB_PROPERTIES.has(property) || Reflect.has(target, property);
		}
	});
	portableEvents.set(event, portable);
	return portable;
}
/**
* The Nuxt context a request nitro made to itself was fetched with: `node-mock-http` carries
* it on the mock request rather than in the h3 event's own context. A request that arrives
* over the network has none, whoever sent it.
*/
function getFetchedRequestContext(event) {
	return event.node.req.__unenv__?.nuxt;
}
/**
* The event the SSR renderer reads, which reaches the h3 v1 event itself through `~app`.
* Of the Nuxt context a request nitro made to itself was fetched with, only the error render
* flag carries over.
*
* Paths with `.` or `..` segments 404, as `url` would resolve them to a page other than the
* one `event.path` names.
*/
function toRequestEvent(event) {
	const queryIndex = event.path.indexOf("?");
	if (DOT_SEGMENT_RE.test(queryIndex === -1 ? event.path : event.path.slice(0, queryIndex))) throw createError$2({
		statusCode: 404,
		statusMessage: "Page Not Found"
	});
	const requestEvent = toWebView(event);
	if (getFetchedRequestContext(event)?.["~rendering-error"]) event.context.nuxt = {
		"~rendering-error": true,
		...event.context.nuxt
	};
	return requestEvent;
}
function resolveEventURL(event) {
	const url = new URL(`${getRequestProtocol(event, { xForwardedProto: false })}://${getRequestHost(event)}`);
	const path = encodeEventPath(event.path);
	const queryIndex = path.indexOf("?");
	url.pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	url.search = queryIndex === -1 ? "" : path.slice(queryIndex);
	url.hash = "";
	return url;
}
/**
* Describe an h3 v1 event in the web-standard shape, rather than adapting it in place:
* `event.req` and `event.res` already name the node request and response, and that is the
* shape `useRequestEvent()` and the render hooks must keep seeing.
*
* Everything is resolved on access, and the response is backed by the node response rather
* than a copy of it, so a header the application sets through h3 and a header the renderer
* sets are the same header.
*/
function toWebView(event, resolveURL = () => resolveEventURL(event)) {
	const node = event.node;
	let request;
	let url;
	const res = {
		get status() {
			return node.res.statusCode;
		},
		set status(status) {
			node.res.statusCode = status;
		},
		get statusText() {
			return node.res.statusMessage;
		},
		set statusText(statusText) {
			node.res.statusMessage = statusText;
		},
		headers: new NodeResponseHeaders(node.res)
	};
	const requestEvent = {
		context: event.context,
		res,
		get req() {
			return request ??= toWebRequest$1(event);
		},
		get url() {
			return url ??= resolveURL();
		},
		set url(value) {
			url = value;
			event._path = node.req.url = value.pathname + value.search;
		}
	};
	requestEvent["~app"] = event;
	return requestEvent;
}

// src/runtime/utils/error.ts
/**
* Nitro internal functions extracted from https://github.com/nitrojs/nitro/blob/v2/src/runtime/internal/utils.ts
*/
function isJsonRequest(event) {
	if (hasReqHeader(event, "accept", "text/html")) return false;
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

const appId$1 = "nuxt-app";

const headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  const plugin = {
    install(app) {
      app.config.globalProperties.$unhead = head;
      app.config.globalProperties.$head = head;
      app.provide(headSymbol, head);
    }
  };
  return plugin.install;
}

const VueResolver = /* @__PURE__ */ Object.assign(
  (_, value) => isRef(value) ? toValue(value) : value,
  // identity for plain non-reactive values, so the SSR default init entry
  // keeps its precomputed fast path (see unhead/server createHead)
  { _static: true }
);

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const legacyPlugins = [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin];

const unheadOptions = {
  disableDefaults: true,
  plugins: legacyPlugins,
};

const renderSSRHeadOptions = {"omitLineBreaks":true};

const NUXT_PRERENDER_NO_SSR_ROUTES = ["/index.html","/200.html","/404.html"];
const NUXT_NO_SCRIPTS_PATTERNS = [];
const NUXT_PAGE_PATTERNS = ["/admin/products/import","/admin/products/new","/admin/promotions/new","/admin/settings/locations","/admin/settings/payments","/admin/settings/product-types","/admin/settings/profile","/admin/settings/publishable-keys","/admin/settings/regions","/admin/settings/return-reasons","/admin/settings/sales-channels","/admin/settings/secret-keys","/admin/settings/store","/admin/settings/tax-regions","/admin/settings/users","/admin/settings/webhooks","/admin/settings/workflows","/account/orders/:id","/admin/customers/:id","/admin/orders/:id","/admin/price-lists/:id","/admin/products/:id","/admin/promotions/:id","/order/confirmed/:id","/account/login","/account/register","/admin/_kit","/admin/analytics","/admin/categories","/admin/collections","/admin/customers","/admin/draft-orders","/admin/exchanges","/admin/gift-cards","/admin/inventory","/admin/invite","/admin/login","/admin/orders","/admin/price-lists","/admin/products","/admin/promotions","/admin/returns","/admin/reviews","/admin/settings","/order/lookup","/collections/:handle","/products/:handle","/categories/*","/about","/account","/admin","/cart","/checkout","/collections","/shop","/"];
const NUXT_PAYLOAD_INLINE = false;
const NUXT_SSR_STREAMING = false;
const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"}],"link":[{"rel":"preconnect","href":"https://fonts.googleapis.com"},{"rel":"preconnect","href":"https://fonts.gstatic.com","crossorigin":""},{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"}],"style":[],"script":[],"noscript":[],"htmlAttrs":{"lang":"en"}};
const appRootTag = "div";
const appRootAttrs = {"id":"__nuxt"};
const appTeleportTag = "div";
const appTeleportAttrs = {"id":"teleports"};
const appSpaLoaderTag = "div";
const appSpaLoaderAttrs = {"id":"__nuxt-loader"};
const appId = "nuxt-app";

// src/runtime/handlers/error.ts
var error_default = async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled) return;
	const isRenderingError = !!(event.context.nuxt?.["~rendering-error"] || getFetchedRequestContext(event)?.["~rendering-error"]);
	let devError;
	let errorCause;
	{
		const errorChannel = await Promise.resolve().then(function () { return errorChannel$1; });
		const isHTTPError = isError(error);
		const isExpected = !error.unhandled && isHTTPError && (error.statusCode || 500) < 500 && !(THROWN_VALUE in error);
		devError = await errorChannel.observeDevError(error, event, {
			expected: isExpected,
			publish: !isRenderingError && true,
			print: !isRenderingError && (error.unhandled ?? !isHTTPError)
		});
		errorCause = errorChannel.serializeErrorCause(error.cause);
	}
	const stacks = snapshotStacks(error) ;
	if (isJsonRequest(event)) {
		if (!devError && true) return;
		const { headers, status, statusText, body } = await defaultHandler(error, event, {
			json: true,
			silent: !!devError
		});
		stacks?.restore();
		setResponseHeaders(event, headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, status, statusText);
		return send(event, typeof body === "string" ? body : JSON.stringify(body, null, 2));
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: !!devError
	});
	stacks?.restore();
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	if (typeof defaultRes.body !== "string" && Array.isArray(defaultRes.body.stack)) defaultRes.body.stack = defaultRes.body.stack.join("\n");
	const errorObject = defaultRes.body;
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig$1(event).app.baseURL) + url.search + url.hash;
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	if (!error.unhandled) errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	appendVary(event, "accept, sec-fetch-mode");
	if (!isRenderingError) event.context.nuxt = {
		...event.context.nuxt,
		"~rendering-error": true
	};
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig$1(event).app.baseURL, "/__nuxt_error"), {
		...errorObject,
		...errorCause !== void 0 && { cause: JSON.stringify(errorCause) }
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		if (isRenderingError) setResponseHeader(event, ERROR_PAGE_HEADER, "1");
		else if (devError) {
			const body = await devError.page().catch(() => void 0);
			if (body) return send(event, body);
		}
		const { template } = await Promise.resolve().then(function () { return errorTemplate; });
		errorObject.description = errorObject.message;
		return send(event, template(errorObject));
	}
	let html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === ERROR_PAGE_HEADER) continue;
		if (header === "set-cookie" || header === "x-nitro-prerender") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	if (devError && typeof html === "string") try {
		html = res.headers.has(ERROR_PAGE_HEADER) ? await devError.page() : await devError.overlay(html);
	} catch {}
	return send(event, html);
};
/** The stacks of an error and its causes as raised, before Nitro rewrites them. */
function snapshotStacks(error) {
	const stacks = [];
	const seen = /* @__PURE__ */ new Set();
	for (let current = error; current instanceof Error && !seen.has(current); current = current.cause) {
		seen.add(current);
		stacks.push([current, current.stack]);
	}
	return { restore() {
		for (const [target, stack] of stacks) if (target.stack !== stack) try {
			Object.defineProperty(target, "stack", {
				value: stack,
				writable: true,
				configurable: true
			});
		} catch {}
	} };
}
/** Set on an error created from a thrown value that was not an `Error`. */
const THROWN_VALUE = Symbol.for("nuxt:dev:thrown");
/** Set when the app's own error page could not render. */
const ERROR_PAGE_HEADER = "x-nuxt-error-page";
/**
* Add `value`'s tokens to the response `vary` header, keeping any already
* present. `*` absorbs everything else, since it means the response varies on
* all headers.
*/
function appendVary(event, value) {
	const incoming = parseVary(value);
	if (!incoming.length) return;
	const existing = parseVary(getResponseHeader(event, "vary"));
	if (existing.includes("*")) return;
	if (incoming.includes("*")) {
		setResponseHeader(event, "vary", "*");
		return;
	}
	const merged = existing.slice();
	for (const token of incoming) if (!merged.includes(token)) merged.push(token);
	setResponseHeader(event, "vary", merged.join(", "));
}
function parseVary(value) {
	return (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((token) => token.trim().toLowerCase()).filter(Boolean);
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$1 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const consumerCache = /* @__PURE__ */ new Map();
  let parsed;
  try {
    parsed = await new ErrorParser().defineSourceLoader((frame) => sourceLoader(frame, consumerCache)).parse(error);
  } finally {
    for (const consumer of consumerCache.values()) {
      await consumer.then((c) => c?.destroy()).catch(() => {
      });
    }
  }
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
function loadConsumer(fileName, cache) {
  const cached = cache.get(fileName);
  if (cached) {
    return cached;
  }
  const promise = (async () => {
    const rawSourceMap = await readFile(`${fileName}.map`, "utf8").catch(
      () => {
      }
    );
    if (!rawSourceMap) {
      return void 0;
    }
    return await new SourceMapConsumer(rawSourceMap);
  })().catch(() => void 0);
  cache.set(fileName, promise);
  return promise;
}
async function sourceLoader(frame, consumerCache) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const bundleFileName = frame.fileName;
    try {
      const consumer = await loadConsumer(bundleFileName, consumerCache);
      if (consumer) {
        const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: frame.columnNumber });
        if (originalPosition.source && originalPosition.line) {
          frame.fileName = resolve(dirname(bundleFileName), originalPosition.source);
          frame.lineNumber = originalPosition.line;
          frame.columnNumber = originalPosition.column || 0;
        }
      }
    } catch {
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [error_default, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const script = `
if (!window.__NUXT_DEVTOOLS_TIME_METRIC__) {
  Object.defineProperty(window, '__NUXT_DEVTOOLS_TIME_METRIC__', {
    value: {},
    enumerable: false,
    configurable: true,
  })
}
window.__NUXT_DEVTOOLS_TIME_METRIC__.appInit = Date.now()
`;

const _zLhwZySG_qxEM6s2p51SBjduEfFpTEymHfjCi65DuEo = (function(nitro) {
  nitro.hooks.hook("render:html", (htmlContext) => {
    htmlContext.head.push(`<script>${script}<\/script>`);
  });
});

const decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
const resolveRoutePathDotSegments = function resolveRoutePathDotSegments(path) {
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	if (!/(?:^|\/)(?:\.|%2e)/i.test(pathname)) return path;
	const input = pathname.split("/");
	const output = [];
	const root = pathname.startsWith("/") ? 1 : 0;
	for (const [i, segment] of input.entries()) {
		const dots = /^(?:\.|%2e)(\.|%2e)?$/i.exec(segment);
		if (!dots) {
			output.push(segment);
			continue;
		}
		if (dots[1] && output.length > root) output.pop();
		if (i === input.length - 1) output.push("");
	}
	const resolved = output.join("/");
	return queryIndex === -1 ? resolved : resolved + path.slice(queryIndex);
};
const foldRouteCase = function foldRouteCase(path) {
	return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
		if (char.charCodeAt(0) < 128) return char.toLowerCase();
		const upper = char.toUpperCase();
		if (upper.length !== 1 || upper.charCodeAt(0) < 128) return char;
		const lower = upper.toLowerCase();
		return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
	});
};
const matchAllRouteRules = function matchAllRouteRules(match, path) {
	const matches = match(path);
	if (typeof path !== "string") return matches;
	const split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
	if (split === path) return matches;
	for (const rules of match(split)) if (!matches.includes(rules)) matches.push(rules);
	return matches;
};
const normalizePath = (path, fold) => {
  if (typeof path !== 'string') { return path }
  const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
  return foldRouteCase(decoded) 
};
const normalizeRouteRulePath = path => normalizePath(path);

// src/runtime/utils/route-rules.ts
let matcher;
function getMatcher() {
	if (!matcher) {
		const routes = {};
		for (const [route, rules] of Object.entries(useRuntimeConfig$1().nitro?.routeRules || {})) routes[normalizeRouteRulePath(route)] = rules;
		matcher = toRouteMatcher(createRouter({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu$1({}, ...matchAllRouteRules((path) => getMatcher().matchAll(normalizeRouteRulePath(path)), path).reverse());
}
const STRIP_BASE_KEYS = {
	redirect: "_redirectStripBase",
	proxy: "_proxyStripBase"
};
function withRequestStripBases(rules, path, baseURL) {
	for (const [name, key] of Object.entries(STRIP_BASE_KEYS)) {
		const options = rules[name];
		const stripBase = options?.[key];
		if (typeof stripBase !== "string") continue;
		const base = baseURL.replace(/\/$/, "") + stripBase;
		const prefix = path.split("/").slice(0, base.split("/").length).join("/");
		if (prefix !== stripBase && normalizeRouteRulePath(prefix) === normalizeRouteRulePath(base)) rules[name] = {
			...options,
			[key]: prefix
		};
	}
	return rules;
}
/**
* Resolve the route rules for a request, as {@link matchRouteRules} does for its path. The
* strip base of a wildcard `redirect` or `proxy` rule is taken from the request path.
*/
function resolveRequestRouteRules(event) {
	const path = event.path.split("?")[0];
	const baseURL = useRuntimeConfig$1().app.baseURL;
	return withRequestStripBases(matchRouteRules(withoutBase(path, baseURL)), path, baseURL);
}
/** The route rules for a request, reusing those already resolved for it. */
function getRouteRules(event) {
	const context = event.context._nitro ||= {};
	return context.routeRules ||= resolveRequestRouteRules(event);
}

// src/runtime/plugins/route-rules.ts
var route_rules_default = (nitroApp) => {
	nitroApp.hooks.hook("request", (event) => {
		event.context._nitro ||= {};
		event.context._nitro.routeRules = resolveRequestRouteRules(event);
	});
};

// src/runtime/diagnostics.ts
const ansi$1 = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
const colors$1 = {
	red: ansi$1(31, 39),
	yellow: ansi$1(33, 39),
	cyan: ansi$1(36, 39),
	gray: ansi$1(90, 39),
	bold: ansi$1(1, 22),
	dim: ansi$1(2, 22)
};
/**
* E8xxx
* Nitro server runtime (dev server) diagnostics, sharing the range with the
* SSR renderer.
*/
const docsBase$1 = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const serverDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase: docsBase$1,
	reporters: [/* @__PURE__ */ createConsoleReporter({ formatter: ansiFormatter(colors$1) } )],
	codes: {
		NUXT_E8003: {
			why: (p) => `Failed to stringify dev server logs.${p.error ? ` Received \`${p.error}\`.` : ""}`,
			fix: "You can define your own reducer/reviver for rich types following the instructions in `https://nuxt.com/docs/4.x/api/composables/use-nuxt-app#payload`.",
			docs: false
		},
		NUXT_E8005: {
			why: "Island props cannot contain a `template` key, which the Vue runtime compiler would compile and execute.",
			fix: "Rename the prop (e.g. `templateName`), or disable `vue.runtimeCompiler` if you do not need runtime template compilation.",
			docs: false
		},
		NUXT_E8012: {
			why: (p) => `\`${p.helper}\` from \`nuxt/server\` was called with an h3 event. The handler was defined with h3's \`defineEventHandler\` (auto-imported), which passes a different event.`,
			fix: "Import `defineEventHandler` from `nuxt/server` alongside the helpers. See `https://nuxt.com/docs/4.x/getting-started/upgrade#moving-to-nuxtserver`.",
			docs: false
		}
	}
});

const rootDir = "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro";
const srcDir = "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/app";

// src/runtime/plugins/dev-server-logs.ts
const devReducers = {
	VNode: (data) => isVNode(data) ? {
		type: data.type,
		props: data.props
	} : void 0,
	URL: (data) => data instanceof URL ? data.toString() : void 0,
	Symbol: (data) => typeof data === "symbol" ? data.description ?? "" : void 0
};
const asyncContext = getContext$1("nuxt-dev", {
	asyncContext: true,
	AsyncLocalStorage
});
var dev_server_logs_default = (nitroApp) => {
	const handler = nitroApp.h3App.handler;
	nitroApp.h3App.handler = (event) => {
		return asyncContext.callAsync({
			logs: [],
			event
		}, () => handler(event));
	};
	onConsoleLog((_log) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		const rawStack = captureRawStackTrace();
		if (!rawStack || rawStack.includes("runtime/vite-node.mjs")) return;
		const trace = [];
		let filename = "";
		for (const entry of parseRawStackTrace(rawStack)) {
			if (entry.source === globalThis._importMeta_.url) continue;
			if (EXCLUDE_TRACE_RE.test(entry.source)) continue;
			filename ||= entry.source.replace(withTrailingSlash(rootDir), "");
			trace.push({
				...entry,
				source: entry.source.startsWith("file://") ? entry.source.replace("file://", "") : entry.source
			});
		}
		const log = {
			..._log,
			filename,
			stack: trace
		};
		ctx.logs.push(log);
	});
	nitroApp.hooks.hook("afterResponse", () => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		return nitroApp.hooks.callHook("dev:ssr-logs", {
			logs: ctx.logs,
			path: ctx.event.path
		});
	});
	nitroApp.hooks.hook("render:html", (htmlContext) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		try {
			const reducers = Object.assign(Object.create(null), devReducers, ctx.event.context["~payloadReducers"]);
			htmlContext.bodyAppend.unshift(`<script type="application/json" data-nuxt-logs="${appId$1}">${stringify(ctx.logs, reducers)}<\/script>`);
		} catch (e) {
			serverDiagnostics.NUXT_E8003({
				error: e instanceof Error ? e.toString() : void 0,
				cause: e
			});
		}
	});
};
const EXCLUDE_TRACE_RE = /\/node_modules\/(?:.*\/)?(?:nuxt|nuxt-nightly|nuxt-edge|nuxt3|consola|@vue)\/|core\/runtime\/nitro/;
function onConsoleLog(callback) {
	consola$1.addReporter({ log(logObj) {
		callback(logObj);
	} });
	consola$1.wrapConsole();
}

// ../nuxt/src/app/error.ts
const NUXT_ERROR_SIGNATURE$1 = "__nuxt_error";

function buildAssetsDir() {
	return useRuntimeConfig$1().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
	return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
	const app = useRuntimeConfig$1().app;
	const publicBase = app.cdnURL || app.baseURL;
	return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

// src/app/error.ts
const NUXT_ERROR_SIGNATURE = "__nuxt_error";
/** @since 3.0.0 */
const isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
/** @since 3.0.0 */
const createError$1 = (error) => {
	if (isNuxtError(error)) return error;
	if (typeof error !== "string" && error?.statusText) error.message ??= error.statusText;
	const nuxtError = createError$2(error ?? {});
	Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	Object.defineProperty(nuxtError, "status", {
		get: () => nuxtError.statusCode,
		configurable: true
	});
	Object.defineProperty(nuxtError, "statusText", {
		get: () => nuxtError.statusMessage,
		configurable: true
	});
	return nuxtError;
};

// src/server/secret.ts
const MIN_LENGTH = 32;
const SALT = new TextEncoder().encode("nuxt");
let warnedGenerated = false;
/**
* A secret for one purpose, derived from `appSecret` with HKDF-SHA256: 32 bytes,
* hex-encoded. Stable while `appSecret` is unchanged; distinct for every purpose.
* Namespace the purpose to what owns it, such as a module name.
*
* @example
* ```ts
* const password = await deriveSecret('nuxt-auth-utils:session')
* ```
*
* @throws a `500` when `appSecret` is unset or shorter than 32 characters.
* @since 4.6.0
*/
async function deriveSecret$1(purpose) {
	const root = useRuntimeConfig$1().appSecret;
	if (typeof root !== "string" || root.length < MIN_LENGTH) throw createError$1({
		status: 500,
		message: root !== void 0 && root !== "" && typeof root !== "string" ? `\`appSecret\` was set to a ${Array.isArray(root) ? "array" : typeof root}, because Nitro parses environment overrides. Quote the value (\`NUXT_APP_SECRET='"…"'\`) or set \`runtimeConfig.appSecret\` in \`nuxt.config\`.` : `\`appSecret\` is not set. Set \`NUXT_APP_SECRET\` to at least ${MIN_LENGTH} characters, or pass a secret explicitly.`
	});
	if (!warnedGenerated && globalThis.process?.env?.NUXT_APP_SECRET_GENERATED === "1") {
		warnedGenerated = true;
		console.warn("[nuxt] [NUXT_B5028] A generated development `appSecret` is being used. Set `NUXT_APP_SECRET` in your `.env` to the output of `openssl rand -base64 32`. Builds do not generate a secret.");
	}
	const encoder = new TextEncoder();
	const key = await globalThis.crypto.subtle.importKey("raw", encoder.encode(root), "HKDF", false, ["deriveBits"]);
	const bits = await globalThis.crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: SALT,
		info: encoder.encode(purpose)
	}, key, 256);
	return [...new Uint8Array(bits)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

// src/server/iron.ts
/**
* The one module that names the sealing primitive.
*
* TODO: move to `iron-webcrypto/gcm` (AES-256-GCM + HKDF) once published; see
* https://github.com/brc-dd/iron-webcrypto.
*
* @internal
*/
function seal(value, password, options) {
	return seal$1(value, password, {
		...defaults,
		ttl: options?.ttl ?? 0
	});
}
function unseal(sealed, password, options) {
	return unseal$1(sealed, password, {
		...defaults,
		ttl: options?.ttl ?? 0
	});
}

/**
* Read one cookie sent with the request, or `undefined` when it was not sent.
*
* @since 4.6.0
*/
function getCookie$1(event, name) {
	const header = event.req.headers.get("cookie");
	return header ? parse(header)[name] : void 0;
}
/**
* Set a cookie on the response. Each call appends its own `Set-Cookie`
* header, so several cookies may be set for one response.
*
* @since 4.6.0
*/
function setCookie(event, name, value, options) {
	event.res.headers.append("set-cookie", serialize$1(name, value, {
		path: "/",
		...options
	}));
}

// src/server/session.ts
const DEFAULT_NAME = "nuxt-session";
/** Browsers reject a cookie whose serialised form exceeds this. */
const MAX_COOKIE_BYTES = 4096;
const sessionCache = /* @__PURE__ */ new WeakMap();
/** Tags a sealed payload as a Nuxt session, so values sealed by other libraries with the same password are rejected. */
const PAYLOAD_VERSION = 1;
/**
* The session for the request, with the operations that write it back.
*
* @example
* ```ts
* // server/api/visits.ts
* import { defineEventHandler, useSession } from 'nuxt/server'
*
* export default defineEventHandler(async (event) => {
*   const session = await useSession<{ visits: number }>(event)
*   await session.update(data => ({ visits: (data.visits ?? 0) + 1 }))
*   return { visits: session.data.visits }
* })
* ```
*
* @remarks The sealed cookie format may change in a minor release; existing sessions are read in the old format and resealed in the new one on their next write.
*
* @since 4.6.0
*/
async function useSession$1(event, config = {}) {
	await getSession(event, config);
	const name = config.name ?? DEFAULT_NAME;
	const current = () => sessionsOf(event).get(name).session;
	const manager = {
		get id() {
			return current().id;
		},
		get data() {
			return current().data;
		},
		async update(update) {
			await updateSession(event, config, update);
			return manager;
		},
		async clear() {
			await clearSession(event, config);
			return manager;
		}
	};
	return manager;
}
/**
* The session for the request: unsealed from its cookie, or created empty and
* sealed into the response when there is no cookie or it cannot be unsealed.
* Unsealed once per request.
*
* @since 4.6.0
*/
function getSession(event, config = {}) {
	const name = config.name ?? DEFAULT_NAME;
	const sessions = sessionsOf(event);
	let entry = sessions.get(name);
	if (!entry) {
		const loading = loadSession(event, config);
		entry = { loading };
		sessions.set(name, entry);
		loading.then((session) => {
			entry.session = session;
		}, () => sessions.delete(name));
	}
	return entry.loading;
}
async function loadSession(event, config) {
	const sealed = getCookie$1(event, config.name ?? DEFAULT_NAME);
	const unsealed = sealed ? await unsealSession(sealed, config) : void 0;
	if (unsealed) return unsealed;
	const session = {
		id: globalThis.crypto.randomUUID(),
		data: Object.create(null)
	};
	await sealSession(event, config, session);
	return session;
}
/**
* Merge data into the session and reseal it.
*
* @since 4.6.0
*/
async function updateSession(event, config = {}, update) {
	const session = await getSession(event, config);
	const patch = typeof update === "function" ? update(session.data) : update;
	if (patch) Object.assign(session.data, patch);
	await sealSession(event, config, session);
	return session;
}
/**
* Discard the session and expire its cookie.
*
* @since 4.6.0
*/
function clearSession(event, config = {}) {
	const name = config.name ?? DEFAULT_NAME;
	const session = {
		id: globalThis.crypto.randomUUID(),
		data: Object.create(null)
	};
	sessionsOf(event).set(name, {
		loading: Promise.resolve(session),
		session
	});
	setSessionCookie(event, name, "", {
		...cookieOptions(config),
		maxAge: 0
	});
	return Promise.resolve();
}
function sessionsOf(event) {
	let sessions = sessionCache.get(event);
	if (!sessions) {
		sessions = /* @__PURE__ */ new Map();
		sessionCache.set(event, sessions);
	}
	return sessions;
}
async function unsealSession(sealed, config) {
	const password = await resolvePassword(config);
	const unsealed = await unseal(sealed, password, { ttl: config.maxAge ? config.maxAge * 1e3 : 0 }).catch(() => void 0);
	if (unsealed?.nuxt === PAYLOAD_VERSION && typeof unsealed.id === "string" && unsealed.data) return {
		id: unsealed.id,
		data: unsealed.data
	};
}
async function sealSession(event, config, session) {
	const name = config.name ?? DEFAULT_NAME;
	const payload = {
		nuxt: PAYLOAD_VERSION,
		id: session.id,
		data: session.data
	};
	const sealed = await seal(payload, await resolvePassword(config), { ttl: config.maxAge ? config.maxAge * 1e3 : 0 });
	const options = cookieOptions(config);
	const size = serialize$1(name, sealed, options).length;
	if (size > MAX_COOKIE_BYTES) throw createError$1({
		status: 500,
		message: `Session cookie \`${name}\` is ${size} bytes, over the ${MAX_COOKIE_BYTES} byte limit browsers accept. Store less in the session, or keep the data server-side and reference it by id.`
	});
	setSessionCookie(event, name, sealed, options);
}
/** One `Set-Cookie` per session name, however often it is written in a request. */
function setSessionCookie(event, name, value, options) {
	const prefix = `${name}=`;
	const others = event.res.headers.getSetCookie().filter((cookie) => !cookie.startsWith(prefix));
	event.res.headers.delete("set-cookie");
	for (const cookie of others) event.res.headers.append("set-cookie", cookie);
	setCookie(event, name, value, options);
}
function resolvePassword(config) {
	return config.password === void 0 ? deriveSecret$1(`nuxt-session:${config.name ?? DEFAULT_NAME}`) : Promise.resolve(config.password);
}
function cookieOptions(config) {
	return {
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		path: "/",
		...config.maxAge ? { maxAge: config.maxAge } : {},
		...config.cookie
	};
}

const useSession = /* #__PURE__ */ requirePortableEvent("useSession", useSession$1);
function requirePortableEvent(helper, fn) {
	return function(event, ...args) {
		if (event?.["~portable"] !== true && event && "node" in event) {
			const diagnostic = serverDiagnostics.NUXT_E8012({ helper });
			throw createError({
				status: 500,
				statusText: "Server Error",
				message: `[${diagnostic.code}] ${diagnostic.message} ${diagnostic.fix}`
			});
		}
		return fn.call(this, event, ...args);
	};
}
/**
* @see {@link import('nuxt/server').defineEventHandler}
*
* The handler is given the event in the portable shape, so that it can read
* `event.req`/`event.url`/`event.res` as the surface promises.
*/
function defineEventHandler(handler) {
	return (event) => handler(toPortableEvent$1(event));
}
/**
* @see {@link import('nuxt/server').createError}
*
* h3 v1 recognises an error of its own by the marker its constructor carries, so the error
* has to be one it made; `status`/`statusText` are the names it knows as
* `statusCode`/`statusMessage`.
*/
function createError(input) {
	if (typeof input === "string") return withSignature(createError$2(input));
	const { status, statusText, ...rest } = input;
	return withSignature(createError$2({
		...rest,
		...status === void 0 ? {} : { statusCode: status },
		...statusText === void 0 ? {} : {
			statusMessage: statusText,
			message: input.message ?? statusText
		}
	}));
}
/** Mark an h3 error as Nuxt's, so `isNuxtError()` recognises it either side of the wire. */
function withSignature(error) {
	if (!("__nuxt_error" in error)) Object.defineProperty(error, NUXT_ERROR_SIGNATURE$1, {
		value: true,
		configurable: false,
		writable: false
	});
	return withPortableStatus(error);
}
/**
* Read the status of an h3 v1 error under the names the portable surface promises.
*
* h3 v1 carries it as `statusCode`/`statusMessage`, and `NuxtErrorLike` declares
* `status`/`statusText`, so without this a handler that branches on `error.status` reads
* `undefined` here and a number on a server runtime built against h3 v2.
*/
function withPortableStatus(error) {
	const target = error;
	if (target.status === void 0 && target.statusCode !== void 0) Object.defineProperty(target, "status", {
		get: () => target.statusCode,
		configurable: true
	});
	if (target.statusText === void 0 && target.statusMessage !== void 0) Object.defineProperty(target, "statusText", {
		get: () => target.statusMessage,
		configurable: true
	});
	return target;
}
/** @see {@link import('nuxt/server').getCookie} */
function getCookie(event, name) {
	return getCookie$2(event, name);
}
/** @see {@link import('nuxt/server').useServerHooks} */
function useServerHooks() {
	return useNitroApp().hooks;
}
/** @see {@link import('nuxt/server').useRuntimeConfig} */
function useRuntimeConfig(event) {
	return useRuntimeConfig$1(event);
}

const _hgr10CrcjnMeUJuQgQUdtaqMnIl4SWADOcpetrlUpak = () => {
  useServerHooks().hook("render:html", (html) => {
    const oauth = useRuntimeConfig().oauth;
    if (!oauth?.facebook?.clientId && !oauth?.instagram?.clientId) return;
    html.head.unshift('<script>if(window.location.hash==="#_=_"){history.replaceState?history.replaceState(null,null,window.location.href.split("#")[0]):window.location.hash=""}<\/script>');
  });
};

function defineNitroPlugin(def) {
  return def;
}

function configValue(value) {
  if (typeof value !== "string") return "";
  return /^\{\{[^{}]*\}\}$/.test(value.trim()) ? "" : value;
}

function useServerConfig() {
  const c = useRuntimeConfig$1();
  return {
    databaseUrl: configValue(c.databaseUrl),
    blobReadWriteToken: configValue(c.blobReadWriteToken),
    paystackSecretKey: configValue(c.paystackSecretKey),
    stripeSecretKey: configValue(c.stripeSecretKey),
    stripeWebhookSecret: configValue(c.stripeWebhookSecret),
    stripePublishableKey: configValue(c.public.stripePublishableKey),
    resendApiKey: configValue(c.resendApiKey),
    cronSecret: configValue(c.cronSecret),
    webhookSigningKey: configValue(c.webhookSigningKey) || configValue(c.cronSecret) || ("dev-only-webhook-signing-key" ),
    allowInsecureWebhooks: true,
    emailFrom: c.emailFrom,
    allowDataUrlUploads: Boolean(c.allowDataUrlUploads),
    storeUrl: configValue(c.public.storeUrl) || "http://localhost:3000",
    publishableKey: configValue(c.public.publishableKey)
  };
}

function newId(prefix) {
  return `${prefix}_${ulid()}`;
}

const id$1 = (prefix) => text("id").primaryKey().$defaultFn(() => newId(prefix));
const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow().$onUpdate(() => /* @__PURE__ */ new Date()),
  deletedAt: timestamp("deleted_at", { withTimezone: true, mode: "date" })
};
const ts = (name) => timestamp(name, { withTimezone: true, mode: "date" });

const currency = pgTable("currency", {
  code: text("code").primaryKey(),
  name: text("name").notNull(),
  symbol: text("symbol").notNull(),
  decimals: integer("decimals").notNull().default(2)
});
const store = pgTable("store", {
  id: id$1("store"),
  name: text("name").notNull(),
  defaultCurrencyCode: text("default_currency_code").notNull(),
  defaultRegionId: text("default_region_id"),
  defaultLocationId: text("default_location_id"),
  defaultSalesChannelId: text("default_sales_channel_id"),
  metadata: jsonb("metadata").$type(),
  ...timestamps
});
const storeCurrency = pgTable(
  "store_currency",
  {
    storeId: text("store_id").notNull().references(() => store.id, { onDelete: "cascade" }),
    currencyCode: text("currency_code").notNull().references(() => currency.code),
    isDefault: boolean("is_default").notNull().default(false)
  },
  (t) => [primaryKey({ columns: [t.storeId, t.currencyCode] })]
);

const region = pgTable("region", {
  id: id$1("reg"),
  name: text("name").notNull(),
  currencyCode: text("currency_code").notNull().references(() => currency.code),
  taxInclusive: boolean("tax_inclusive").notNull().default(false),
  automaticTaxes: boolean("automatic_taxes").notNull().default(true),
  metadata: jsonb("metadata").$type(),
  ...timestamps
});
const regionCountry = pgTable(
  "region_country",
  {
    iso2: text("iso_2").primaryKey(),
    name: text("name").notNull(),
    regionId: text("region_id").references(() => region.id, { onDelete: "set null" })
  },
  (t) => [index("region_country_region_idx").on(t.regionId)]
);
const regionPaymentProvider = pgTable(
  "region_payment_provider",
  {
    regionId: text("region_id").notNull().references(() => region.id, { onDelete: "cascade" }),
    providerId: text("provider_id").notNull()
  },
  (t) => [primaryKey({ columns: [t.regionId, t.providerId] })]
);
const taxRate = pgTable(
  "tax_rate",
  {
    id: id$1("txr"),
    regionId: text("region_id").notNull().references(() => region.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    code: text("code").notNull(),
    rateBps: integer("rate_bps").notNull(),
    isDefault: boolean("is_default").notNull().default(true),
    productTypeId: text("product_type_id"),
    ...timestamps
  },
  (t) => [index("tax_rate_region_idx").on(t.regionId)]
);

const salesChannel = pgTable("sales_channel", {
  id: id$1("sc"),
  name: text("name").notNull(),
  description: text("description"),
  isDisabled: boolean("is_disabled").notNull().default(false),
  ...timestamps
});
const apiKey = pgTable(
  "api_key",
  {
    id: id$1("apk"),
    title: text("title").notNull(),
    type: text("type", { enum: ["publishable", "secret"] }).notNull(),
    token: text("token").notNull().unique(),
    redacted: text("redacted").notNull(),
    createdBy: text("created_by"),
    lastUsedAt: ts("last_used_at"),
    revokedAt: ts("revoked_at"),
    revokedBy: text("revoked_by"),
    ...timestamps
  },
  (t) => [index("api_key_type_idx").on(t.type)]
);
const apiKeySalesChannel = pgTable(
  "api_key_sales_channel",
  {
    apiKeyId: text("api_key_id").notNull().references(() => apiKey.id, { onDelete: "cascade" }),
    salesChannelId: text("sales_channel_id").notNull().references(() => salesChannel.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.apiKeyId, t.salesChannelId] })]
);

const PRODUCT_STATUSES$1 = ["draft", "proposed", "published", "rejected"];
const productType = pgTable("product_type", {
  id: id$1("ptyp"),
  value: text("value").notNull().unique(),
  ...timestamps
});
const productTag = pgTable("product_tag", {
  id: id$1("ptag"),
  value: text("value").notNull().unique(),
  ...timestamps
});
const productCollection = pgTable("product_collection", {
  id: id$1("pcol"),
  title: text("title").notNull(),
  handle: text("handle").notNull().unique(),
  description: text("description"),
  thumbnail: text("thumbnail"),
  metadata: jsonb("metadata").$type(),
  ...timestamps
});
const productCategory = pgTable(
  "product_category",
  {
    id: id$1("pcat"),
    name: text("name").notNull(),
    handle: text("handle").notNull().unique(),
    description: text("description"),
    parentId: text("parent_id").references(() => productCategory.id, { onDelete: "cascade" }),
    rank: integer("rank").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    isInternal: boolean("is_internal").notNull().default(false),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [index("product_category_parent_idx").on(t.parentId)]
);
const product = pgTable(
  "product",
  {
    id: id$1("prod"),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    handle: text("handle").notNull(),
    description: text("description"),
    status: text("status", { enum: PRODUCT_STATUSES$1 }).notNull().default("draft"),
    thumbnail: text("thumbnail"),
    isGiftcard: boolean("is_giftcard").notNull().default(false),
    discountable: boolean("discountable").notNull().default(true),
    weight: integer("weight"),
    length: integer("length"),
    height: integer("height"),
    width: integer("width"),
    material: text("material"),
    originCountry: text("origin_country"),
    hsCode: text("hs_code"),
    typeId: text("type_id").references(() => productType.id, { onDelete: "set null" }),
    collectionId: text("collection_id").references(() => productCollection.id, { onDelete: "set null" }),
    shippingProfileId: text("shipping_profile_id"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [
    uniqueIndex("product_handle_uq").on(t.handle),
    index("product_status_idx").on(t.status),
    index("product_collection_idx").on(t.collectionId)
  ]
);
const productOption = pgTable(
  "product_option",
  {
    id: id$1("opt"),
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    rank: integer("rank").notNull().default(0),
    ...timestamps
  },
  (t) => [index("product_option_product_idx").on(t.productId)]
);
const productOptionValue = pgTable(
  "product_option_value",
  {
    id: id$1("optval"),
    optionId: text("option_id").notNull().references(() => productOption.id, { onDelete: "cascade" }),
    value: text("value").notNull(),
    rank: integer("rank").notNull().default(0),
    ...timestamps
  },
  (t) => [index("product_option_value_option_idx").on(t.optionId)]
);
const productVariant = pgTable(
  "product_variant",
  {
    id: id$1("variant"),
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    sku: text("sku"),
    barcode: text("barcode"),
    manageInventory: boolean("manage_inventory").notNull().default(true),
    allowBackorder: boolean("allow_backorder").notNull().default(false),
    rank: integer("rank").notNull().default(0),
    weight: integer("weight"),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [index("product_variant_product_idx").on(t.productId), uniqueIndex("product_variant_sku_uq").on(t.sku)]
);
const variantOptionValue = pgTable(
  "variant_option_value",
  {
    variantId: text("variant_id").notNull().references(() => productVariant.id, { onDelete: "cascade" }),
    optionValueId: text("option_value_id").notNull().references(() => productOptionValue.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.variantId, t.optionValueId] })]
);
const productImage = pgTable(
  "product_image",
  {
    id: id$1("img"),
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    alt: text("alt"),
    rank: integer("rank").notNull().default(0),
    ...timestamps
  },
  (t) => [index("product_image_product_idx").on(t.productId)]
);
const productCategoryProduct = pgTable(
  "product_category_product",
  {
    categoryId: text("category_id").notNull().references(() => productCategory.id, { onDelete: "cascade" }),
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.categoryId, t.productId] })]
);
const productTagLink = pgTable(
  "product_tag_link",
  {
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    tagId: text("tag_id").notNull().references(() => productTag.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.productId, t.tagId] })]
);
const productSalesChannel = pgTable(
  "product_sales_channel",
  {
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    salesChannelId: text("sales_channel_id").notNull().references(() => salesChannel.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.productId, t.salesChannelId] })]
);
const productReview = pgTable(
  "product_review",
  {
    id: id$1("rev"),
    productId: text("product_id").notNull().references(() => product.id, { onDelete: "cascade" }),
    customerId: text("customer_id"),
    authorName: text("author_name").notNull(),
    rating: integer("rating").notNull(),
    title: text("title"),
    body: text("body"),
    status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull().default("pending"),
    ...timestamps
  },
  (t) => [index("product_review_product_idx").on(t.productId)]
);

const priceSet = pgTable("price_set", {
  id: id$1("pset"),
  variantId: text("variant_id").notNull().unique().references(() => productVariant.id, { onDelete: "cascade" }),
  ...timestamps
});
const priceList = pgTable("price_list", {
  id: id$1("plist"),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type", { enum: ["sale", "override"] }).notNull().default("sale"),
  status: text("status", { enum: ["draft", "active"] }).notNull().default("draft"),
  startsAt: ts("starts_at"),
  endsAt: ts("ends_at"),
  ...timestamps
});
const price = pgTable(
  "price",
  {
    id: id$1("price"),
    priceSetId: text("price_set_id").notNull().references(() => priceSet.id, { onDelete: "cascade" }),
    priceListId: text("price_list_id").references(() => priceList.id, { onDelete: "cascade" }),
    amount: integer("amount").notNull(),
    currencyCode: text("currency_code").notNull(),
    regionId: text("region_id").references(() => region.id, { onDelete: "cascade" }),
    minQuantity: integer("min_quantity"),
    maxQuantity: integer("max_quantity"),
    ...timestamps
  },
  (t) => [
    index("price_price_set_idx").on(t.priceSetId),
    index("price_price_list_idx").on(t.priceListId),
    index("price_currency_idx").on(t.currencyCode)
  ]
);
const priceListCustomerGroup = pgTable(
  "price_list_customer_group",
  {
    priceListId: text("price_list_id").notNull().references(() => priceList.id, { onDelete: "cascade" }),
    customerGroupId: text("customer_group_id").notNull()
  },
  (t) => [primaryKey({ columns: [t.priceListId, t.customerGroupId] })]
);

const stockLocation = pgTable("stock_location", {
  id: id$1("sloc"),
  name: text("name").notNull(),
  address: jsonb("address").$type(),
  ...timestamps
});
const inventoryItem = pgTable("inventory_item", {
  id: id$1("iitem"),
  variantId: text("variant_id").notNull().unique().references(() => productVariant.id, { onDelete: "cascade" }),
  sku: text("sku"),
  requiresShipping: boolean("requires_shipping").notNull().default(true),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
  ...timestamps
});
const inventoryLevel = pgTable(
  "inventory_level",
  {
    id: id$1("ilev"),
    inventoryItemId: text("inventory_item_id").notNull().references(() => inventoryItem.id, { onDelete: "cascade" }),
    locationId: text("location_id").notNull().references(() => stockLocation.id, { onDelete: "cascade" }),
    stocked: integer("stocked").notNull().default(0),
    reserved: integer("reserved").notNull().default(0),
    incoming: integer("incoming").notNull().default(0),
    ...timestamps
  },
  (t) => [uniqueIndex("inventory_level_item_location_uq").on(t.inventoryItemId, t.locationId)]
);
const reservation = pgTable(
  "reservation",
  {
    id: id$1("resitem"),
    inventoryItemId: text("inventory_item_id").notNull().references(() => inventoryItem.id, { onDelete: "cascade" }),
    locationId: text("location_id").notNull().references(() => stockLocation.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull(),
    cartId: text("cart_id"),
    lineItemId: text("line_item_id"),
    orderId: text("order_id"),
    orderItemId: text("order_item_id"),
    description: text("description"),
    expiresAt: ts("expires_at"),
    ...timestamps
  },
  (t) => [
    index("reservation_item_idx").on(t.inventoryItemId),
    index("reservation_order_item_idx").on(t.orderItemId),
    index("reservation_expires_idx").on(t.expiresAt)
  ]
);

const shippingProfile = pgTable("shipping_profile", {
  id: id$1("sp"),
  name: text("name").notNull(),
  type: text("type", { enum: ["default", "gift_card", "custom"] }).notNull().default("default"),
  ...timestamps
});
const serviceZone = pgTable("service_zone", {
  id: id$1("serzo"),
  name: text("name").notNull(),
  locationId: text("location_id").notNull().references(() => stockLocation.id, { onDelete: "cascade" }),
  ...timestamps
});
const serviceZoneCountry = pgTable(
  "service_zone_country",
  {
    serviceZoneId: text("service_zone_id").notNull().references(() => serviceZone.id, { onDelete: "cascade" }),
    countryCode: text("country_code").notNull()
  },
  (t) => [primaryKey({ columns: [t.serviceZoneId, t.countryCode] })]
);
const shippingOption = pgTable(
  "shipping_option",
  {
    id: id$1("so"),
    name: text("name").notNull(),
    serviceZoneId: text("service_zone_id").notNull().references(() => serviceZone.id, { onDelete: "cascade" }),
    shippingProfileId: text("shipping_profile_id").notNull().references(() => shippingProfile.id),
    priceType: text("price_type", { enum: ["flat", "calculated"] }).notNull().default("flat"),
    providerId: text("provider_id").notNull().default("manual"),
    isReturn: boolean("is_return").notNull().default(false),
    adminOnly: boolean("admin_only").notNull().default(false),
    description: text("description"),
    rules: jsonb("rules").$type().notNull().default([]),
    data: jsonb("data").$type(),
    ...timestamps
  },
  (t) => [index("shipping_option_zone_idx").on(t.serviceZoneId)]
);
const shippingOptionPrice = pgTable(
  "shipping_option_price",
  {
    id: id$1("sop"),
    shippingOptionId: text("shipping_option_id").notNull().references(() => shippingOption.id, { onDelete: "cascade" }),
    currencyCode: text("currency_code").notNull(),
    regionId: text("region_id").references(() => region.id, { onDelete: "cascade" }),
    amount: integer("amount").notNull(),
    ...timestamps
  },
  (t) => [index("shipping_option_price_option_idx").on(t.shippingOptionId)]
);
const fulfillment = pgTable(
  "fulfillment",
  {
    id: id$1("ful"),
    orderId: text("order_id").notNull(),
    locationId: text("location_id").notNull().references(() => stockLocation.id),
    providerId: text("provider_id").notNull().default("manual"),
    shippingOptionId: text("shipping_option_id"),
    packedAt: ts("packed_at"),
    shippedAt: ts("shipped_at"),
    deliveredAt: ts("delivered_at"),
    canceledAt: ts("canceled_at"),
    data: jsonb("data").$type(),
    ...timestamps
  },
  (t) => [index("fulfillment_order_idx").on(t.orderId)]
);
const fulfillmentItem = pgTable(
  "fulfillment_item",
  {
    id: id$1("fulit"),
    fulfillmentId: text("fulfillment_id").notNull().references(() => fulfillment.id, { onDelete: "cascade" }),
    orderItemId: text("order_item_id").notNull(),
    inventoryItemId: text("inventory_item_id"),
    title: text("title").notNull(),
    sku: text("sku"),
    quantity: integer("quantity").notNull(),
    ...timestamps
  },
  (t) => [index("fulfillment_item_fulfillment_idx").on(t.fulfillmentId)]
);
const fulfillmentTracking = pgTable("fulfillment_tracking", {
  id: id$1("trk"),
  fulfillmentId: text("fulfillment_id").notNull().references(() => fulfillment.id, { onDelete: "cascade" }),
  trackingNumber: text("tracking_number").notNull(),
  trackingUrl: text("tracking_url"),
  carrier: text("carrier"),
  ...timestamps
});

const customer = pgTable(
  "customer",
  {
    id: id$1("cus"),
    email: text("email").notNull(),
    firstName: text("first_name"),
    lastName: text("last_name"),
    phone: text("phone"),
    hasAccount: boolean("has_account").notNull().default(false),
    passwordHash: text("password_hash"),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [
    // One registered account per email; guests may repeat.
    uniqueIndex("customer_email_account_uq").on(t.email).where(sql`${t.hasAccount} = true and ${t.deletedAt} is null`),
    index("customer_email_idx").on(t.email)
  ]
);
const customerAddress = pgTable(
  "customer_address",
  {
    id: id$1("caddr"),
    customerId: text("customer_id").notNull().references(() => customer.id, { onDelete: "cascade" }),
    label: text("label"),
    firstName: text("first_name"),
    lastName: text("last_name"),
    company: text("company"),
    address1: text("address_1"),
    address2: text("address_2"),
    city: text("city"),
    province: text("province"),
    postalCode: text("postal_code"),
    countryCode: text("country_code"),
    phone: text("phone"),
    isDefaultShipping: boolean("is_default_shipping").notNull().default(false),
    isDefaultBilling: boolean("is_default_billing").notNull().default(false),
    ...timestamps
  },
  (t) => [index("customer_address_customer_idx").on(t.customerId)]
);
const customerGroup = pgTable("customer_group", {
  id: id$1("cusgroup"),
  name: text("name").notNull().unique(),
  metadata: jsonb("metadata").$type(),
  ...timestamps
});
const customerGroupMember = pgTable(
  "customer_group_member",
  {
    customerId: text("customer_id").notNull().references(() => customer.id, { onDelete: "cascade" }),
    groupId: text("group_id").notNull().references(() => customerGroup.id, { onDelete: "cascade" })
  },
  (t) => [primaryKey({ columns: [t.customerId, t.groupId] })]
);

const cart = pgTable(
  "cart",
  {
    id: id$1("cart"),
    regionId: text("region_id").notNull(),
    salesChannelId: text("sales_channel_id").notNull(),
    customerId: text("customer_id"),
    email: text("email"),
    currencyCode: text("currency_code").notNull(),
    shippingAddress: jsonb("shipping_address").$type(),
    billingAddress: jsonb("billing_address").$type(),
    completedAt: ts("completed_at"),
    expiresAt: ts("expires_at"),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [index("cart_customer_idx").on(t.customerId), index("cart_expires_idx").on(t.expiresAt)]
);
const cartLineItem = pgTable(
  "cart_line_item",
  {
    id: id$1("cali"),
    cartId: text("cart_id").notNull().references(() => cart.id, { onDelete: "cascade" }),
    variantId: text("variant_id").notNull(),
    productId: text("product_id").notNull(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    variantTitle: text("variant_title"),
    thumbnail: text("thumbnail"),
    sku: text("sku"),
    productHandle: text("product_handle"),
    collectionId: text("collection_id"),
    productTypeId: text("product_type_id"),
    quantity: integer("quantity").notNull(),
    unitPrice: integer("unit_price").notNull(),
    compareAtUnitPrice: integer("compare_at_unit_price"),
    isTaxInclusive: boolean("is_tax_inclusive").notNull().default(false),
    isDiscountable: boolean("is_discountable").notNull().default(true),
    isGiftcard: boolean("is_giftcard").notNull().default(false),
    requiresShipping: boolean("requires_shipping").notNull().default(true),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [index("cart_line_item_cart_idx").on(t.cartId)]
);
const cartShippingMethod = pgTable("cart_shipping_method", {
  id: id$1("casm"),
  cartId: text("cart_id").notNull().references(() => cart.id, { onDelete: "cascade" }),
  shippingOptionId: text("shipping_option_id").notNull(),
  name: text("name").notNull(),
  amount: integer("amount").notNull(),
  isTaxInclusive: boolean("is_tax_inclusive").notNull().default(false),
  data: jsonb("data").$type(),
  ...timestamps
});
const cartPromotion = pgTable(
  "cart_promotion",
  {
    cartId: text("cart_id").notNull().references(() => cart.id, { onDelete: "cascade" }),
    promotionId: text("promotion_id").notNull(),
    code: text("code")
  },
  (t) => [primaryKey({ columns: [t.cartId, t.promotionId] })]
);

const PAYMENT_COLLECTION_STATUSES = [
  "not_paid",
  "awaiting",
  "authorized",
  "partially_authorized",
  "canceled",
  "completed"
];
const paymentCollection = pgTable(
  "payment_collection",
  {
    id: id$1("paycol"),
    cartId: text("cart_id"),
    orderId: text("order_id"),
    currencyCode: text("currency_code").notNull(),
    amount: integer("amount").notNull(),
    authorizedAmount: integer("authorized_amount").notNull().default(0),
    capturedAmount: integer("captured_amount").notNull().default(0),
    refundedAmount: integer("refunded_amount").notNull().default(0),
    status: text("status", { enum: PAYMENT_COLLECTION_STATUSES }).notNull().default("not_paid"),
    ...timestamps
  },
  (t) => [index("payment_collection_cart_idx").on(t.cartId), index("payment_collection_order_idx").on(t.orderId)]
);
const PAYMENT_SESSION_STATUSES = [
  "pending",
  "requires_action",
  "authorized",
  "captured",
  "error",
  "canceled"
];
const paymentSession = pgTable(
  "payment_session",
  {
    id: id$1("payses"),
    paymentCollectionId: text("payment_collection_id").notNull().references(() => paymentCollection.id, { onDelete: "cascade" }),
    providerId: text("provider_id").notNull(),
    amount: integer("amount").notNull(),
    currencyCode: text("currency_code").notNull(),
    status: text("status", { enum: PAYMENT_SESSION_STATUSES }).notNull().default("pending"),
    /** Provider references only (intent id, access code). Never card data. */
    data: jsonb("data").$type().notNull().default({}),
    authorizedAt: ts("authorized_at"),
    ...timestamps
  },
  (t) => [index("payment_session_collection_idx").on(t.paymentCollectionId)]
);
const payment = pgTable(
  "payment",
  {
    id: id$1("pay"),
    paymentCollectionId: text("payment_collection_id").notNull().references(() => paymentCollection.id, { onDelete: "cascade" }),
    paymentSessionId: text("payment_session_id"),
    orderId: text("order_id"),
    providerId: text("provider_id").notNull(),
    amount: integer("amount").notNull(),
    currencyCode: text("currency_code").notNull(),
    capturedAmount: integer("captured_amount").notNull().default(0),
    refundedAmount: integer("refunded_amount").notNull().default(0),
    providerReference: text("provider_reference"),
    data: jsonb("data").$type().notNull().default({}),
    capturedAt: ts("captured_at"),
    canceledAt: ts("canceled_at"),
    ...timestamps
  },
  (t) => [index("payment_order_idx").on(t.orderId), index("payment_reference_idx").on(t.providerReference)]
);

const ORDER_STATUSES = ["pending", "completed", "canceled", "archived", "requires_action"];
const PAYMENT_STATUSES = [
  "not_paid",
  "awaiting",
  "authorized",
  "partially_captured",
  "captured",
  "partially_refunded",
  "refunded",
  "canceled",
  "requires_action"
];
const FULFILLMENT_STATUSES = [
  "not_fulfilled",
  "partially_fulfilled",
  "fulfilled",
  "partially_shipped",
  "shipped",
  "partially_delivered",
  "delivered",
  "canceled"
];
const orderDisplayIdSeq = pgSequence("order_display_id_seq", { startWith: 10400 });
const order = pgTable(
  "order",
  {
    id: id$1("order"),
    displayId: integer("display_id").notNull().unique().default(sql`nextval('order_display_id_seq')`),
    status: text("status", { enum: ORDER_STATUSES }).notNull().default("pending"),
    paymentStatus: text("payment_status", { enum: PAYMENT_STATUSES }).notNull().default("not_paid"),
    fulfillmentStatus: text("fulfillment_status", { enum: FULFILLMENT_STATUSES }).notNull().default("not_fulfilled"),
    regionId: text("region_id").notNull(),
    salesChannelId: text("sales_channel_id").notNull(),
    customerId: text("customer_id"),
    email: text("email").notNull(),
    currencyCode: text("currency_code").notNull(),
    cartId: text("cart_id").unique(),
    shippingAddress: jsonb("shipping_address").$type(),
    billingAddress: jsonb("billing_address").$type(),
    version: integer("version").notNull().default(1),
    isTaxInclusive: boolean("is_tax_inclusive").notNull().default(false),
    isDraft: boolean("is_draft").notNull().default(false),
    // Totals snapshot (minor units)
    itemSubtotal: integer("item_subtotal").notNull().default(0),
    subtotal: integer("subtotal").notNull().default(0),
    discountTotal: integer("discount_total").notNull().default(0),
    shippingTotal: integer("shipping_total").notNull().default(0),
    taxTotal: integer("tax_total").notNull().default(0),
    total: integer("total").notNull().default(0),
    paidTotal: integer("paid_total").notNull().default(0),
    refundedTotal: integer("refunded_total").notNull().default(0),
    promoCodes: jsonb("promo_codes").$type().notNull().default([]),
    canceledAt: ts("canceled_at"),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [
    index("order_customer_idx").on(t.customerId),
    index("order_created_idx").on(t.createdAt),
    index("order_status_idx").on(t.status, t.paymentStatus, t.fulfillmentStatus)
  ]
);
const orderItem = pgTable(
  "order_item",
  {
    id: id$1("ordli"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    variantId: text("variant_id"),
    productId: text("product_id"),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    variantTitle: text("variant_title"),
    sku: text("sku"),
    thumbnail: text("thumbnail"),
    quantity: integer("quantity").notNull(),
    fulfilledQuantity: integer("fulfilled_quantity").notNull().default(0),
    shippedQuantity: integer("shipped_quantity").notNull().default(0),
    deliveredQuantity: integer("delivered_quantity").notNull().default(0),
    returnedQuantity: integer("returned_quantity").notNull().default(0),
    // Price snapshot (minor units)
    unitPrice: integer("unit_price").notNull(),
    subtotal: integer("subtotal").notNull(),
    discountTotal: integer("discount_total").notNull().default(0),
    taxTotal: integer("tax_total").notNull().default(0),
    total: integer("total").notNull(),
    taxRateBps: integer("tax_rate_bps").notNull().default(0),
    isTaxInclusive: boolean("is_tax_inclusive").notNull().default(false),
    requiresShipping: boolean("requires_shipping").notNull().default(true),
    isGiftcard: boolean("is_giftcard").notNull().default(false),
    metadata: jsonb("metadata").$type(),
    ...timestamps
  },
  (t) => [index("order_item_order_idx").on(t.orderId)]
);
const orderShippingMethod = pgTable("order_shipping_method", {
  id: id$1("ordsm"),
  orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
  shippingOptionId: text("shipping_option_id"),
  name: text("name").notNull(),
  amount: integer("amount").notNull(),
  discountTotal: integer("discount_total").notNull().default(0),
  taxTotal: integer("tax_total").notNull().default(0),
  ...timestamps
});
const orderTransaction = pgTable(
  "order_transaction",
  {
    id: id$1("ordtrx"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    paymentId: text("payment_id"),
    kind: text("kind", { enum: ["authorization", "capture", "refund", "void", "difference"] }).notNull(),
    amount: integer("amount").notNull(),
    currencyCode: text("currency_code").notNull(),
    providerId: text("provider_id"),
    reference: text("reference"),
    note: text("note"),
    ...timestamps
  },
  (t) => [index("order_transaction_order_idx").on(t.orderId)]
);
const orderChange = pgTable(
  "order_change",
  {
    id: id$1("ordch"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    type: text("type", { enum: ["edit", "return", "exchange", "claim"] }).notNull(),
    status: text("status", { enum: ["proposed", "confirmed", "declined", "canceled"] }).notNull().default("proposed"),
    actions: jsonb("actions").$type().notNull().default([]),
    differenceDue: integer("difference_due").notNull().default(0),
    note: text("note"),
    createdBy: text("created_by"),
    confirmedAt: ts("confirmed_at"),
    confirmedBy: text("confirmed_by"),
    ...timestamps
  },
  (t) => [index("order_change_order_idx").on(t.orderId)]
);
const orderVersion = pgTable(
  "order_version",
  {
    id: id$1("ordver"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    snapshot: jsonb("snapshot").$type().notNull(),
    ...timestamps
  },
  (t) => [index("order_version_order_idx").on(t.orderId)]
);
const orderEvent = pgTable(
  "order_event",
  {
    id: id$1("ordev"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    message: text("message").notNull(),
    tone: text("tone", { enum: ["ok", "warn", "info", "neutral"] }).notNull().default("neutral"),
    actorType: text("actor_type", { enum: ["user", "customer", "system"] }).notNull().default("system"),
    actorId: text("actor_id"),
    actorName: text("actor_name"),
    data: jsonb("data").$type(),
    ...timestamps
  },
  (t) => [index("order_event_order_idx").on(t.orderId)]
);
const returnReason = pgTable("return_reason", {
  id: id$1("rr"),
  value: text("value").notNull().unique(),
  label: text("label").notNull(),
  description: text("description"),
  ...timestamps
});
const orderReturn = pgTable(
  "return",
  {
    id: id$1("ret"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    exchangeId: text("exchange_id"),
    claimId: text("claim_id"),
    status: text("status", { enum: ["requested", "received", "canceled"] }).notNull().default("requested"),
    locationId: text("location_id"),
    refundAmount: integer("refund_amount").notNull().default(0),
    note: text("note"),
    receivedAt: ts("received_at"),
    ...timestamps
  },
  (t) => [index("return_order_idx").on(t.orderId)]
);
const returnItem = pgTable("return_item", {
  id: id$1("retitem"),
  returnId: text("return_id").notNull().references(() => orderReturn.id, { onDelete: "cascade" }),
  orderItemId: text("order_item_id").notNull(),
  quantity: integer("quantity").notNull(),
  receivedQuantity: integer("received_quantity").notNull().default(0),
  reasonId: text("reason_id"),
  note: text("note"),
  ...timestamps
});
const exchange = pgTable(
  "exchange",
  {
    id: id$1("exc"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    returnId: text("return_id"),
    status: text("status", { enum: ["requested", "completed", "canceled"] }).notNull().default("requested"),
    differenceDue: integer("difference_due").notNull().default(0),
    note: text("note"),
    ...timestamps
  },
  (t) => [index("exchange_order_idx").on(t.orderId)]
);
const exchangeItem = pgTable("exchange_item", {
  id: id$1("excitem"),
  exchangeId: text("exchange_id").notNull().references(() => exchange.id, { onDelete: "cascade" }),
  variantId: text("variant_id").notNull(),
  title: text("title").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: integer("unit_price").notNull(),
  ...timestamps
});
const claim = pgTable(
  "claim",
  {
    id: id$1("claim"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    type: text("type", { enum: ["refund", "replace"] }).notNull(),
    status: text("status", { enum: ["requested", "completed", "canceled"] }).notNull().default("requested"),
    refundAmount: integer("refund_amount").notNull().default(0),
    note: text("note"),
    ...timestamps
  },
  (t) => [index("claim_order_idx").on(t.orderId)]
);
const claimItem = pgTable("claim_item", {
  id: id$1("claimitem"),
  claimId: text("claim_id").notNull().references(() => claim.id, { onDelete: "cascade" }),
  orderItemId: text("order_item_id").notNull(),
  quantity: integer("quantity").notNull(),
  reason: text("reason", { enum: ["missing_item", "wrong_item", "production_failure", "other"] }).notNull(),
  note: text("note"),
  ...timestamps
});
const refund = pgTable(
  "refund",
  {
    id: id$1("ref"),
    orderId: text("order_id").notNull().references(() => order.id, { onDelete: "cascade" }),
    paymentId: text("payment_id"),
    returnId: text("return_id"),
    amount: integer("amount").notNull(),
    currencyCode: text("currency_code").notNull(),
    reason: text("reason"),
    note: text("note"),
    providerReference: text("provider_reference"),
    createdBy: text("created_by"),
    ...timestamps
  },
  (t) => [index("refund_order_idx").on(t.orderId)]
);
const giftCard = pgTable("gift_card", {
  id: id$1("gift"),
  code: text("code").notNull().unique(),
  value: integer("value").notNull(),
  balance: integer("balance").notNull(),
  currencyCode: text("currency_code").notNull(),
  regionId: text("region_id"),
  orderId: text("order_id"),
  isDisabled: boolean("is_disabled").notNull().default(false),
  endsAt: ts("ends_at"),
  ...timestamps
});

const campaign = pgTable("campaign", {
  id: id$1("camp"),
  name: text("name").notNull(),
  identifier: text("identifier").notNull().unique(),
  description: text("description"),
  startsAt: ts("starts_at"),
  endsAt: ts("ends_at"),
  budgetType: text("budget_type", { enum: ["spend", "usage"] }),
  budgetCurrencyCode: text("budget_currency_code"),
  budgetLimit: integer("budget_limit"),
  budgetUsed: integer("budget_used").notNull().default(0),
  ...timestamps
});
const promotion = pgTable(
  "promotion",
  {
    id: id$1("promo"),
    code: text("code").notNull().unique(),
    type: text("type", { enum: ["standard", "buyget"] }).notNull().default("standard"),
    isAutomatic: boolean("is_automatic").notNull().default(false),
    status: text("status", { enum: ["draft", "active", "inactive"] }).notNull().default("draft"),
    campaignId: text("campaign_id").references(() => campaign.id, { onDelete: "set null" }),
    /** percentage: value is basis points (1000 = 10%). fixed: value is minor units in currencyCode. */
    applicationType: text("application_type", { enum: ["percentage", "fixed"] }).notNull(),
    value: integer("value").notNull(),
    currencyCode: text("currency_code"),
    targetType: text("target_type", { enum: ["items", "shipping", "order"] }).notNull().default("order"),
    allocation: text("allocation", { enum: ["each", "across"] }).notNull().default("across"),
    maxQuantity: integer("max_quantity"),
    /** buyget: buy `buyQuantity` of the buy rules, get `applyToQuantity` of targets at value. */
    buyQuantity: integer("buy_quantity"),
    applyToQuantity: integer("apply_to_quantity"),
    stackable: boolean("stackable").notNull().default(false),
    usageLimit: integer("usage_limit"),
    usageCount: integer("usage_count").notNull().default(0),
    startsAt: ts("starts_at"),
    endsAt: ts("ends_at"),
    ...timestamps
  },
  (t) => [index("promotion_status_idx").on(t.status)]
);
const PROMOTION_RULE_ATTRIBUTES = [
  "product",
  "collection",
  "category",
  "product_type",
  "customer_group",
  "region",
  "currency",
  "min_subtotal"
];
const promotionRule = pgTable(
  "promotion_rule",
  {
    id: id$1("prorul"),
    promotionId: text("promotion_id").notNull().references(() => promotion.id, { onDelete: "cascade" }),
    /** condition = cart must satisfy; target = which items it applies to; buy = buyget qualifiers */
    ruleType: text("rule_type", { enum: ["condition", "target", "buy"] }).notNull().default("condition"),
    attribute: text("attribute", { enum: PROMOTION_RULE_ATTRIBUTES }).notNull(),
    operator: text("operator", { enum: ["in", "eq", "gte", "lte"] }).notNull().default("in"),
    values: jsonb("values").$type().notNull().default([]),
    ...timestamps
  },
  (t) => [index("promotion_rule_promotion_idx").on(t.promotionId)]
);

const USER_ROLES$1 = ["owner", "admin", "member"];
const user = pgTable("user", {
  id: id$1("user"),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  role: text("role", { enum: USER_ROLES$1 }).notNull().default("member"),
  passwordHash: text("password_hash").notNull(),
  avatarUrl: text("avatar_url"),
  lastLoginAt: ts("last_login_at"),
  ...timestamps
});
const invite = pgTable("invite", {
  id: id$1("invite"),
  email: text("email").notNull(),
  role: text("role", { enum: USER_ROLES$1 }).notNull().default("member"),
  tokenHash: text("token_hash").notNull().unique(),
  invitedBy: text("invited_by"),
  expiresAt: ts("expires_at").notNull(),
  acceptedAt: ts("accepted_at"),
  ...timestamps
});

const webhookEndpoint = pgTable("webhook_endpoint", {
  id: id$1("wh"),
  url: text("url").notNull(),
  description: text("description"),
  events: jsonb("events").$type().notNull().default([]),
  secretSalt: text("secret_salt").notNull(),
  secretHash: text("secret_hash").notNull(),
  secretLast4: text("secret_last4").notNull(),
  status: text("status", { enum: ["enabled", "disabled"] }).notNull().default("enabled"),
  ...timestamps
});
const webhookDelivery = pgTable(
  "webhook_delivery",
  {
    id: id$1("whd"),
    endpointId: text("endpoint_id").notNull().references(() => webhookEndpoint.id, { onDelete: "cascade" }),
    eventId: text("event_id").notNull(),
    eventName: text("event_name").notNull(),
    payload: jsonb("payload").$type().notNull(),
    status: text("status", { enum: ["pending", "succeeded", "failed"] }).notNull().default("pending"),
    attempts: integer("attempts").notNull().default(0),
    nextAttemptAt: ts("next_attempt_at"),
    lastResponseStatus: integer("last_response_status"),
    lastError: text("last_error"),
    deliveredAt: ts("delivered_at"),
    ...timestamps
  },
  (t) => [index("webhook_delivery_status_idx").on(t.status, t.nextAttemptAt)]
);
const idempotencyKey = pgTable("idempotency_key", {
  key: text("key").primaryKey(),
  scope: text("scope").notNull(),
  requestHash: text("request_hash").notNull(),
  responseStatus: integer("response_status"),
  responseBody: jsonb("response_body").$type(),
  lockedAt: ts("locked_at"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
const auditLog = pgTable(
  "audit_log",
  {
    id: id$1("audit"),
    actorType: text("actor_type", { enum: ["user", "api_key", "customer", "system"] }).notNull(),
    actorId: text("actor_id"),
    action: text("action").notNull(),
    resourceType: text("resource_type").notNull(),
    resourceId: text("resource_id"),
    data: jsonb("data").$type(),
    ip: text("ip"),
    ...timestamps
  },
  (t) => [index("audit_log_resource_idx").on(t.resourceType, t.resourceId), index("audit_log_created_idx").on(t.createdAt)]
);
const notification = pgTable("notification", {
  id: id$1("noti"),
  to: text("to").notNull(),
  channel: text("channel").notNull().default("email"),
  template: text("template").notNull(),
  providerId: text("provider_id").notNull(),
  status: text("status", { enum: ["sent", "failed"] }).notNull(),
  resourceId: text("resource_id"),
  error: text("error"),
  ...timestamps
});
const rateLimit$1 = pgTable("rate_limit", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow()
});
const domainEvent = pgTable(
  "domain_event",
  {
    id: id$1("evt"),
    name: text("name").notNull(),
    data: jsonb("data").$type().notNull(),
    ...timestamps
  },
  (t) => [index("domain_event_name_idx").on(t.name)]
);
const paymentCredential = pgTable(
  "payment_credential",
  {
    provider: text("provider").notNull(),
    field: text("field").notNull(),
    ciphertext: text("ciphertext").notNull(),
    hint: text("hint").notNull(),
    updatedById: text("updated_by_id"),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (t) => [primaryKey({ columns: [t.provider, t.field] })]
);

const regionRelations = relations(region, ({ many }) => ({
  countries: many(regionCountry),
  paymentProviders: many(regionPaymentProvider),
  taxRates: many(taxRate)
}));
const regionCountryRelations = relations(regionCountry, ({ one }) => ({
  region: one(region, { fields: [regionCountry.regionId], references: [region.id] })
}));
const regionPaymentProviderRelations = relations(regionPaymentProvider, ({ one }) => ({
  region: one(region, { fields: [regionPaymentProvider.regionId], references: [region.id] })
}));
const taxRateRelations = relations(taxRate, ({ one }) => ({
  region: one(region, { fields: [taxRate.regionId], references: [region.id] })
}));
const salesChannelRelations = relations(salesChannel, ({ many }) => ({
  apiKeys: many(apiKeySalesChannel),
  products: many(productSalesChannel)
}));
const apiKeyRelations = relations(apiKey, ({ many }) => ({
  salesChannels: many(apiKeySalesChannel)
}));
const apiKeySalesChannelRelations = relations(apiKeySalesChannel, ({ one }) => ({
  apiKey: one(apiKey, { fields: [apiKeySalesChannel.apiKeyId], references: [apiKey.id] }),
  salesChannel: one(salesChannel, { fields: [apiKeySalesChannel.salesChannelId], references: [salesChannel.id] })
}));
const productRelations = relations(product, ({ one, many }) => ({
  variants: many(productVariant),
  options: many(productOption),
  images: many(productImage),
  collection: one(productCollection, { fields: [product.collectionId], references: [productCollection.id] }),
  type: one(productType, { fields: [product.typeId], references: [productType.id] }),
  tags: many(productTagLink),
  categories: many(productCategoryProduct),
  salesChannels: many(productSalesChannel)
}));
const productOptionRelations = relations(productOption, ({ one, many }) => ({
  product: one(product, { fields: [productOption.productId], references: [product.id] }),
  values: many(productOptionValue)
}));
const productOptionValueRelations = relations(productOptionValue, ({ one, many }) => ({
  option: one(productOption, { fields: [productOptionValue.optionId], references: [productOption.id] }),
  variants: many(variantOptionValue)
}));
const productVariantRelations = relations(productVariant, ({ one, many }) => ({
  product: one(product, { fields: [productVariant.productId], references: [product.id] }),
  optionValues: many(variantOptionValue),
  priceSet: one(priceSet, { fields: [productVariant.id], references: [priceSet.variantId] }),
  inventoryItem: one(inventoryItem, { fields: [productVariant.id], references: [inventoryItem.variantId] })
}));
const variantOptionValueRelations = relations(variantOptionValue, ({ one }) => ({
  variant: one(productVariant, { fields: [variantOptionValue.variantId], references: [productVariant.id] }),
  optionValue: one(productOptionValue, { fields: [variantOptionValue.optionValueId], references: [productOptionValue.id] })
}));
const productImageRelations = relations(productImage, ({ one }) => ({
  product: one(product, { fields: [productImage.productId], references: [product.id] })
}));
const productCollectionRelations = relations(productCollection, ({ many }) => ({
  products: many(product)
}));
const productCategoryRelations = relations(productCategory, ({ one, many }) => ({
  parent: one(productCategory, { fields: [productCategory.parentId], references: [productCategory.id], relationName: "category_tree" }),
  children: many(productCategory, { relationName: "category_tree" }),
  products: many(productCategoryProduct)
}));
const productCategoryProductRelations = relations(productCategoryProduct, ({ one }) => ({
  category: one(productCategory, { fields: [productCategoryProduct.categoryId], references: [productCategory.id] }),
  product: one(product, { fields: [productCategoryProduct.productId], references: [product.id] })
}));
const productTagRelations = relations(productTag, ({ many }) => ({
  products: many(productTagLink)
}));
const productTagLinkRelations = relations(productTagLink, ({ one }) => ({
  product: one(product, { fields: [productTagLink.productId], references: [product.id] }),
  tag: one(productTag, { fields: [productTagLink.tagId], references: [productTag.id] })
}));
const productTypeRelations = relations(productType, ({ many }) => ({
  products: many(product)
}));
const productSalesChannelRelations = relations(productSalesChannel, ({ one }) => ({
  product: one(product, { fields: [productSalesChannel.productId], references: [product.id] }),
  salesChannel: one(salesChannel, { fields: [productSalesChannel.salesChannelId], references: [salesChannel.id] })
}));
const priceSetRelations = relations(priceSet, ({ one, many }) => ({
  variant: one(productVariant, { fields: [priceSet.variantId], references: [productVariant.id] }),
  prices: many(price)
}));
const priceRelations = relations(price, ({ one }) => ({
  priceSet: one(priceSet, { fields: [price.priceSetId], references: [priceSet.id] }),
  priceList: one(priceList, { fields: [price.priceListId], references: [priceList.id] })
}));
const priceListRelations = relations(priceList, ({ many }) => ({
  prices: many(price),
  customerGroups: many(priceListCustomerGroup)
}));
const priceListCustomerGroupRelations = relations(priceListCustomerGroup, ({ one }) => ({
  priceList: one(priceList, { fields: [priceListCustomerGroup.priceListId], references: [priceList.id] })
}));
const stockLocationRelations = relations(stockLocation, ({ many }) => ({
  levels: many(inventoryLevel),
  serviceZones: many(serviceZone)
}));
const inventoryItemRelations = relations(inventoryItem, ({ one, many }) => ({
  variant: one(productVariant, { fields: [inventoryItem.variantId], references: [productVariant.id] }),
  levels: many(inventoryLevel),
  reservations: many(reservation)
}));
const inventoryLevelRelations = relations(inventoryLevel, ({ one }) => ({
  item: one(inventoryItem, { fields: [inventoryLevel.inventoryItemId], references: [inventoryItem.id] }),
  location: one(stockLocation, { fields: [inventoryLevel.locationId], references: [stockLocation.id] })
}));
const reservationRelations = relations(reservation, ({ one }) => ({
  item: one(inventoryItem, { fields: [reservation.inventoryItemId], references: [inventoryItem.id] }),
  location: one(stockLocation, { fields: [reservation.locationId], references: [stockLocation.id] })
}));
const shippingProfileRelations = relations(shippingProfile, ({ many }) => ({
  options: many(shippingOption)
}));
const serviceZoneRelations = relations(serviceZone, ({ one, many }) => ({
  location: one(stockLocation, { fields: [serviceZone.locationId], references: [stockLocation.id] }),
  countries: many(serviceZoneCountry),
  options: many(shippingOption)
}));
const serviceZoneCountryRelations = relations(serviceZoneCountry, ({ one }) => ({
  zone: one(serviceZone, { fields: [serviceZoneCountry.serviceZoneId], references: [serviceZone.id] })
}));
const shippingOptionRelations = relations(shippingOption, ({ one, many }) => ({
  zone: one(serviceZone, { fields: [shippingOption.serviceZoneId], references: [serviceZone.id] }),
  profile: one(shippingProfile, { fields: [shippingOption.shippingProfileId], references: [shippingProfile.id] }),
  prices: many(shippingOptionPrice)
}));
const shippingOptionPriceRelations = relations(shippingOptionPrice, ({ one }) => ({
  option: one(shippingOption, { fields: [shippingOptionPrice.shippingOptionId], references: [shippingOption.id] })
}));
const fulfillmentRelations = relations(fulfillment, ({ one, many }) => ({
  order: one(order, { fields: [fulfillment.orderId], references: [order.id] }),
  location: one(stockLocation, { fields: [fulfillment.locationId], references: [stockLocation.id] }),
  items: many(fulfillmentItem),
  tracking: many(fulfillmentTracking)
}));
const fulfillmentItemRelations = relations(fulfillmentItem, ({ one }) => ({
  fulfillment: one(fulfillment, { fields: [fulfillmentItem.fulfillmentId], references: [fulfillment.id] })
}));
const fulfillmentTrackingRelations = relations(fulfillmentTracking, ({ one }) => ({
  fulfillment: one(fulfillment, { fields: [fulfillmentTracking.fulfillmentId], references: [fulfillment.id] })
}));
const customerRelations = relations(customer, ({ many }) => ({
  addresses: many(customerAddress),
  groups: many(customerGroupMember),
  orders: many(order)
}));
const customerAddressRelations = relations(customerAddress, ({ one }) => ({
  customer: one(customer, { fields: [customerAddress.customerId], references: [customer.id] })
}));
const customerGroupRelations = relations(customerGroup, ({ many }) => ({
  members: many(customerGroupMember)
}));
const customerGroupMemberRelations = relations(customerGroupMember, ({ one }) => ({
  customer: one(customer, { fields: [customerGroupMember.customerId], references: [customer.id] }),
  group: one(customerGroup, { fields: [customerGroupMember.groupId], references: [customerGroup.id] })
}));
const cartRelations = relations(cart, ({ one, many }) => ({
  items: many(cartLineItem),
  shippingMethods: many(cartShippingMethod),
  promotions: many(cartPromotion),
  region: one(region, { fields: [cart.regionId], references: [region.id] }),
  customer: one(customer, { fields: [cart.customerId], references: [customer.id] })
}));
const cartLineItemRelations = relations(cartLineItem, ({ one }) => ({
  cart: one(cart, { fields: [cartLineItem.cartId], references: [cart.id] })
}));
const cartShippingMethodRelations = relations(cartShippingMethod, ({ one }) => ({
  cart: one(cart, { fields: [cartShippingMethod.cartId], references: [cart.id] })
}));
const cartPromotionRelations = relations(cartPromotion, ({ one }) => ({
  cart: one(cart, { fields: [cartPromotion.cartId], references: [cart.id] }),
  promotion: one(promotion, { fields: [cartPromotion.promotionId], references: [promotion.id] })
}));
const paymentCollectionRelations = relations(paymentCollection, ({ many }) => ({
  sessions: many(paymentSession),
  payments: many(payment)
}));
const paymentSessionRelations = relations(paymentSession, ({ one }) => ({
  collection: one(paymentCollection, { fields: [paymentSession.paymentCollectionId], references: [paymentCollection.id] })
}));
const paymentRelations = relations(payment, ({ one }) => ({
  collection: one(paymentCollection, { fields: [payment.paymentCollectionId], references: [paymentCollection.id] })
}));
const orderRelations = relations(order, ({ one, many }) => ({
  items: many(orderItem),
  shippingMethods: many(orderShippingMethod),
  transactions: many(orderTransaction),
  events: many(orderEvent),
  changes: many(orderChange),
  fulfillments: many(fulfillment),
  returns: many(orderReturn),
  exchanges: many(exchange),
  refunds: many(refund),
  customer: one(customer, { fields: [order.customerId], references: [customer.id] }),
  region: one(region, { fields: [order.regionId], references: [region.id] }),
  salesChannel: one(salesChannel, { fields: [order.salesChannelId], references: [salesChannel.id] })
}));
const orderItemRelations = relations(orderItem, ({ one }) => ({
  order: one(order, { fields: [orderItem.orderId], references: [order.id] })
}));
const orderShippingMethodRelations = relations(orderShippingMethod, ({ one }) => ({
  order: one(order, { fields: [orderShippingMethod.orderId], references: [order.id] })
}));
const orderTransactionRelations = relations(orderTransaction, ({ one }) => ({
  order: one(order, { fields: [orderTransaction.orderId], references: [order.id] })
}));
const orderEventRelations = relations(orderEvent, ({ one }) => ({
  order: one(order, { fields: [orderEvent.orderId], references: [order.id] })
}));
const orderChangeRelations = relations(orderChange, ({ one }) => ({
  order: one(order, { fields: [orderChange.orderId], references: [order.id] })
}));
const orderReturnRelations = relations(orderReturn, ({ one, many }) => ({
  order: one(order, { fields: [orderReturn.orderId], references: [order.id] }),
  items: many(returnItem)
}));
const returnItemRelations = relations(returnItem, ({ one }) => ({
  return: one(orderReturn, { fields: [returnItem.returnId], references: [orderReturn.id] })
}));
const exchangeRelations = relations(exchange, ({ one, many }) => ({
  order: one(order, { fields: [exchange.orderId], references: [order.id] }),
  items: many(exchangeItem)
}));
const exchangeItemRelations = relations(exchangeItem, ({ one }) => ({
  exchange: one(exchange, { fields: [exchangeItem.exchangeId], references: [exchange.id] })
}));
const refundRelations = relations(refund, ({ one }) => ({
  order: one(order, { fields: [refund.orderId], references: [order.id] })
}));
const campaignRelations = relations(campaign, ({ many }) => ({
  promotions: many(promotion)
}));
const promotionRelations = relations(promotion, ({ one, many }) => ({
  campaign: one(campaign, { fields: [promotion.campaignId], references: [campaign.id] }),
  rules: many(promotionRule)
}));
const promotionRuleRelations = relations(promotionRule, ({ one }) => ({
  promotion: one(promotion, { fields: [promotionRule.promotionId], references: [promotion.id] })
}));
const webhookEndpointRelations = relations(webhookEndpoint, ({ many }) => ({
  deliveries: many(webhookDelivery)
}));
const webhookDeliveryRelations = relations(webhookDelivery, ({ one }) => ({
  endpoint: one(webhookEndpoint, { fields: [webhookDelivery.endpointId], references: [webhookEndpoint.id] })
}));

const schema$4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  FULFILLMENT_STATUSES: FULFILLMENT_STATUSES,
  ORDER_STATUSES: ORDER_STATUSES,
  PAYMENT_COLLECTION_STATUSES: PAYMENT_COLLECTION_STATUSES,
  PAYMENT_SESSION_STATUSES: PAYMENT_SESSION_STATUSES,
  PAYMENT_STATUSES: PAYMENT_STATUSES,
  PRODUCT_STATUSES: PRODUCT_STATUSES$1,
  PROMOTION_RULE_ATTRIBUTES: PROMOTION_RULE_ATTRIBUTES,
  USER_ROLES: USER_ROLES$1,
  apiKey: apiKey,
  apiKeyRelations: apiKeyRelations,
  apiKeySalesChannel: apiKeySalesChannel,
  apiKeySalesChannelRelations: apiKeySalesChannelRelations,
  auditLog: auditLog,
  campaign: campaign,
  campaignRelations: campaignRelations,
  cart: cart,
  cartLineItem: cartLineItem,
  cartLineItemRelations: cartLineItemRelations,
  cartPromotion: cartPromotion,
  cartPromotionRelations: cartPromotionRelations,
  cartRelations: cartRelations,
  cartShippingMethod: cartShippingMethod,
  cartShippingMethodRelations: cartShippingMethodRelations,
  claim: claim,
  claimItem: claimItem,
  currency: currency,
  customer: customer,
  customerAddress: customerAddress,
  customerAddressRelations: customerAddressRelations,
  customerGroup: customerGroup,
  customerGroupMember: customerGroupMember,
  customerGroupMemberRelations: customerGroupMemberRelations,
  customerGroupRelations: customerGroupRelations,
  customerRelations: customerRelations,
  domainEvent: domainEvent,
  exchange: exchange,
  exchangeItem: exchangeItem,
  exchangeItemRelations: exchangeItemRelations,
  exchangeRelations: exchangeRelations,
  fulfillment: fulfillment,
  fulfillmentItem: fulfillmentItem,
  fulfillmentItemRelations: fulfillmentItemRelations,
  fulfillmentRelations: fulfillmentRelations,
  fulfillmentTracking: fulfillmentTracking,
  fulfillmentTrackingRelations: fulfillmentTrackingRelations,
  giftCard: giftCard,
  idempotencyKey: idempotencyKey,
  inventoryItem: inventoryItem,
  inventoryItemRelations: inventoryItemRelations,
  inventoryLevel: inventoryLevel,
  inventoryLevelRelations: inventoryLevelRelations,
  invite: invite,
  notification: notification,
  order: order,
  orderChange: orderChange,
  orderChangeRelations: orderChangeRelations,
  orderDisplayIdSeq: orderDisplayIdSeq,
  orderEvent: orderEvent,
  orderEventRelations: orderEventRelations,
  orderItem: orderItem,
  orderItemRelations: orderItemRelations,
  orderRelations: orderRelations,
  orderReturn: orderReturn,
  orderReturnRelations: orderReturnRelations,
  orderShippingMethod: orderShippingMethod,
  orderShippingMethodRelations: orderShippingMethodRelations,
  orderTransaction: orderTransaction,
  orderTransactionRelations: orderTransactionRelations,
  orderVersion: orderVersion,
  payment: payment,
  paymentCollection: paymentCollection,
  paymentCollectionRelations: paymentCollectionRelations,
  paymentCredential: paymentCredential,
  paymentRelations: paymentRelations,
  paymentSession: paymentSession,
  paymentSessionRelations: paymentSessionRelations,
  price: price,
  priceList: priceList,
  priceListCustomerGroup: priceListCustomerGroup,
  priceListCustomerGroupRelations: priceListCustomerGroupRelations,
  priceListRelations: priceListRelations,
  priceRelations: priceRelations,
  priceSet: priceSet,
  priceSetRelations: priceSetRelations,
  product: product,
  productCategory: productCategory,
  productCategoryProduct: productCategoryProduct,
  productCategoryProductRelations: productCategoryProductRelations,
  productCategoryRelations: productCategoryRelations,
  productCollection: productCollection,
  productCollectionRelations: productCollectionRelations,
  productImage: productImage,
  productImageRelations: productImageRelations,
  productOption: productOption,
  productOptionRelations: productOptionRelations,
  productOptionValue: productOptionValue,
  productOptionValueRelations: productOptionValueRelations,
  productRelations: productRelations,
  productReview: productReview,
  productSalesChannel: productSalesChannel,
  productSalesChannelRelations: productSalesChannelRelations,
  productTag: productTag,
  productTagLink: productTagLink,
  productTagLinkRelations: productTagLinkRelations,
  productTagRelations: productTagRelations,
  productType: productType,
  productTypeRelations: productTypeRelations,
  productVariant: productVariant,
  productVariantRelations: productVariantRelations,
  promotion: promotion,
  promotionRelations: promotionRelations,
  promotionRule: promotionRule,
  promotionRuleRelations: promotionRuleRelations,
  rateLimit: rateLimit$1,
  refund: refund,
  refundRelations: refundRelations,
  region: region,
  regionCountry: regionCountry,
  regionCountryRelations: regionCountryRelations,
  regionPaymentProvider: regionPaymentProvider,
  regionPaymentProviderRelations: regionPaymentProviderRelations,
  regionRelations: regionRelations,
  reservation: reservation,
  reservationRelations: reservationRelations,
  returnItem: returnItem,
  returnItemRelations: returnItemRelations,
  returnReason: returnReason,
  salesChannel: salesChannel,
  salesChannelRelations: salesChannelRelations,
  serviceZone: serviceZone,
  serviceZoneCountry: serviceZoneCountry,
  serviceZoneCountryRelations: serviceZoneCountryRelations,
  serviceZoneRelations: serviceZoneRelations,
  shippingOption: shippingOption,
  shippingOptionPrice: shippingOptionPrice,
  shippingOptionPriceRelations: shippingOptionPriceRelations,
  shippingOptionRelations: shippingOptionRelations,
  shippingProfile: shippingProfile,
  shippingProfileRelations: shippingProfileRelations,
  stockLocation: stockLocation,
  stockLocationRelations: stockLocationRelations,
  store: store,
  storeCurrency: storeCurrency,
  taxRate: taxRate,
  taxRateRelations: taxRateRelations,
  user: user,
  variantOptionValue: variantOptionValue,
  variantOptionValueRelations: variantOptionValueRelations,
  webhookDelivery: webhookDelivery,
  webhookDeliveryRelations: webhookDeliveryRelations,
  webhookEndpoint: webhookEndpoint,
  webhookEndpointRelations: webhookEndpointRelations
}, Symbol.toStringTag, { value: 'Module' }));

function isNeonUrl(url) {
  try {
    return new URL(url).hostname.endsWith(".neon.tech");
  } catch {
    return false;
  }
}
const nodePools = /* @__PURE__ */ new Map();
function nodePool(url) {
  let pool = nodePools.get(url);
  if (!pool) {
    pool = new pg.Pool({ connectionString: url, max: 5, idleTimeoutMillis: 1e4 });
    nodePools.set(url, pool);
  }
  return pool;
}
const httpClients = /* @__PURE__ */ new Map();
function createDb(url) {
  let db = httpClients.get(url);
  if (db) return db;
  db = isNeonUrl(url) ? drizzle$1({ client: neon(url), schema: schema$4 }) : drizzle$2({ client: nodePool(url), schema: schema$4 });
  httpClients.set(url, db);
  return db;
}
async function withTx(url, fn) {
  if (!isNeonUrl(url)) return createDb(url).transaction(fn);
  if (typeof globalThis.WebSocket === "undefined") neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  try {
    const db = drizzle({ client: pool, schema: schema$4 });
    return await db.transaction(fn);
  } finally {
    await pool.end();
  }
}

function databaseUrl() {
  const url = useServerConfig().databaseUrl;
  if (!url) throw createError$2({ statusCode: 500, message: "DATABASE_URL is not configured" });
  return url;
}
function useDb() {
  return createDb(databaseUrl());
}
function useTx(fn) {
  return withTx(databaseUrl(), fn);
}

const subscribers = [];
function onDomainEvent(fn) {
  subscribers.push(fn);
}
async function emitEvent(name, data) {
  const [row] = await useDb().insert(domainEvent).values({ name, data }).returning({ id: domainEvent.id });
  const evt = { id: row.id, name, data };
  await Promise.all(
    subscribers.map(async (fn) => {
      try {
        await fn(evt);
      } catch (err) {
        console.error(`[events] subscriber failed for ${name}`, err instanceof Error ? err.message : err);
      }
    })
  );
  return evt;
}

function resendProvider(apiKey, from) {
  const client = new Resend(apiKey);
  return {
    id: "resend",
    async send(msg) {
      var _a;
      const { data, error } = await client.emails.send({ from, to: msg.to, subject: msg.subject, html: msg.html, text: msg.text });
      if (error) throw new Error(error.message);
      return { id: (_a = data == null ? void 0 : data.id) != null ? _a : null };
    }
  };
}
function consoleProvider() {
  return {
    id: "console",
    async send(msg) {
      console.info(`[email] to=${msg.to} subject="${msg.subject}"`);
      return { id: null };
    }
  };
}

function useNotificationProvider() {
  const cfg = useServerConfig();
  return cfg.resendApiKey ? resendProvider(cfg.resendApiKey, cfg.emailFrom) : consoleProvider();
}
async function sendEmail(template, msg, resourceId) {
  const provider = useNotificationProvider();
  try {
    await provider.send(msg);
    await useDb().insert(notification).values({ to: msg.to, template, providerId: provider.id, status: "sent", resourceId });
  } catch (err) {
    const error = err instanceof Error ? err.message : "send failed";
    console.error(`[email] ${template} to ${msg.to} failed: ${error}`);
    await useDb().insert(notification).values({ to: msg.to, template, providerId: provider.id, status: "failed", resourceId, error });
  }
}

var __defProp$3 = Object.defineProperty;
var __defNormalProp$3 = (obj, key, value) => key in obj ? __defProp$3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$3 = (obj, key, value) => __defNormalProp$3(obj, typeof key !== "symbol" ? key + "" : key, value);
class ApiError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    __publicField$3(this, "statusCode", statusCode);
    __publicField$3(this, "code", code);
    __publicField$3(this, "details", details);
  }
}
const apiError = (statusCode, code, message, details) => new ApiError(statusCode, code, message, details);
const notFound = (what) => apiError(404, "not_found", `${what} not found`);
const badRequest = (message, details) => apiError(400, "invalid_request", message, details);
const conflict = (message, details) => apiError(409, "conflict", message, details);

async function getStoreOrder(db, id) {
  var _a;
  const [order$1] = await db.select().from(order).where(and(eq(order.id, id), isNull(order.deletedAt), eq(order.isDraft, false)));
  if (!order$1) throw notFound("Order");
  const [items, shippingMethods, fulfillments] = await Promise.all([
    db.select().from(orderItem).where(eq(orderItem.orderId, id)).orderBy(asc(orderItem.createdAt)),
    db.select().from(orderShippingMethod).where(eq(orderShippingMethod.orderId, id)),
    db.select().from(fulfillment).where(and(eq(fulfillment.orderId, id), isNull(fulfillment.canceledAt))).orderBy(asc(fulfillment.createdAt))
  ]);
  const tracking = fulfillments.length ? await db.select().from(fulfillmentTracking).where(inArray(fulfillmentTracking.fulfillmentId, fulfillments.map((f) => f.id))) : [];
  const [payment$1] = await db.select({ providerId: payment.providerId }).from(payment).where(eq(payment.orderId, id)).limit(1);
  return {
    id: order$1.id,
    displayId: order$1.displayId,
    status: order$1.status,
    paymentStatus: order$1.paymentStatus,
    fulfillmentStatus: order$1.fulfillmentStatus,
    email: order$1.email,
    currencyCode: order$1.currencyCode,
    createdAt: order$1.createdAt,
    shippingAddress: order$1.shippingAddress,
    isTaxInclusive: order$1.isTaxInclusive,
    promoCodes: order$1.promoCodes,
    paymentProvider: (_a = payment$1 == null ? void 0 : payment$1.providerId) != null ? _a : null,
    items: items.map((i) => ({ id: i.id, title: i.title, variantTitle: i.variantTitle, sku: i.sku, thumbnail: i.thumbnail, quantity: i.quantity, unitPrice: i.unitPrice, total: i.total, discountTotal: i.discountTotal, fulfilledQuantity: i.fulfilledQuantity, returnedQuantity: i.returnedQuantity })),
    shippingMethods: shippingMethods.map((m) => ({ name: m.name, amount: m.amount })),
    fulfillments: fulfillments.map((f) => ({ id: f.id, shippedAt: f.shippedAt, deliveredAt: f.deliveredAt, tracking: tracking.filter((x) => x.fulfillmentId === f.id).map((x) => ({ number: x.trackingNumber, url: x.trackingUrl, carrier: x.carrier })) })),
    totals: { itemSubtotal: order$1.itemSubtotal, discountTotal: order$1.discountTotal, shippingTotal: order$1.shippingTotal, taxTotal: order$1.taxTotal, total: order$1.total, refundedTotal: order$1.refundedTotal }
  };
}
async function listCustomerOrders(db, customerId, limit, offset) {
  const where = and(eq(order.customerId, customerId), isNull(order.deletedAt), eq(order.isDraft, false));
  const rows = await db.select({ id: order.id, displayId: order.displayId, status: order.status, paymentStatus: order.paymentStatus, fulfillmentStatus: order.fulfillmentStatus, total: order.total, currencyCode: order.currencyCode, createdAt: order.createdAt }).from(order).where(where).orderBy(desc(order.createdAt)).limit(limit).offset(offset);
  const ids = rows.map((r) => r.id);
  const counts = ids.length ? await db.select({ orderId: orderItem.orderId, quantity: orderItem.quantity, title: orderItem.title }).from(orderItem).where(inArray(orderItem.orderId, ids)) : [];
  return rows.map((r) => {
    const own = counts.filter((c) => c.orderId === r.id);
    return { ...r, itemCount: own.reduce((a, c) => a + c.quantity, 0), summary: own.map((c) => c.title).slice(0, 2).join(", ") };
  });
}

const ZERO_DECIMAL = /* @__PURE__ */ new Set(["JPY", "KRW", "XOF", "XAF", "UGX", "RWF"]);
function currencyDecimals(currency) {
  return ZERO_DECIMAL.has(currency.toUpperCase()) ? 0 : 2;
}
function assertMinor(amount, label = "amount") {
  if (!Number.isSafeInteger(amount)) {
    throw new TypeError(`${label} must be a safe integer in minor units, got ${amount}`);
  }
}
function divRound(numerator, denominator) {
  if (denominator === 0) throw new RangeError("Division by zero");
  const sign = Math.sign(numerator) * Math.sign(denominator);
  const n = Math.abs(numerator);
  const d = Math.abs(denominator);
  const q = Math.floor(n / d);
  const r = n - q * d;
  return sign * (r * 2 >= d ? q + 1 : q);
}
function applyBps(amount, bps) {
  assertMinor(amount);
  return divRound(amount * bps, 1e4);
}
function inclusiveTax(amount, bps) {
  assertMinor(amount);
  return amount - divRound(amount * 1e4, 1e4 + bps);
}
function allocate(total, weights) {
  assertMinor(total, "total");
  const sum = weights.reduce((a, b) => a + b, 0);
  if (weights.length === 0) return [];
  if (sum === 0) return weights.map((_, i) => i === 0 ? total : 0);
  const raw = weights.map((w) => Math.floor(total * w / sum));
  let remainder = total - raw.reduce((a, b) => a + b, 0);
  const order = weights.map((w, i) => ({ i, frac: total * w / sum - Math.floor(total * w / sum) })).sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (let k = 0; remainder > 0; k = (k + 1) % order.length) {
    raw[order[k].i] += 1;
    remainder -= 1;
  }
  return raw;
}
function toMinor(major, currency) {
  const decimals = currencyDecimals(currency);
  const str = typeof major === "number" ? major.toFixed(decimals) : major.trim();
  const m = /^(-)?(\d+)(?:\.(\d+))?$/.exec(str.replace(/,/g, ""));
  if (!m) throw new TypeError(`Invalid money amount: ${major}`);
  const [, neg, whole, frac = ""] = m;
  const padded = (frac + "0".repeat(decimals)).slice(0, decimals);
  const nextDigit = Number(frac.charAt(decimals) || "0");
  let value = Number(whole) * 10 ** decimals + Number(padded || "0");
  if (nextDigit >= 5) value += 1;
  return neg ? -value : value;
}
function fromMinor(amount, currency) {
  assertMinor(amount);
  const decimals = currencyDecimals(currency);
  if (decimals === 0) return String(amount);
  const neg = amount < 0;
  const abs = Math.abs(amount);
  const whole = Math.floor(abs / 10 ** decimals);
  const frac = String(abs % 10 ** decimals).padStart(decimals, "0");
  return `${neg ? "-" : ""}${whole}.${frac}`;
}
const formatters = /* @__PURE__ */ new Map();
function formatMoney(amount, currency, locale = "en-GH") {
  const code = currency.toUpperCase();
  const key = `${locale}:${code}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
      currencyDisplay: "symbol",
      minimumFractionDigits: currencyDecimals(code),
      maximumFractionDigits: currencyDecimals(code)
    });
    formatters.set(key, f);
  }
  return f.format(amount / 10 ** currencyDecimals(code));
}
function sumMinor(values) {
  return values.reduce((a, b) => a + b, 0);
}

const C = { ink: "#26251e", ink2: "#4a4943", ink3: "#6b6a64", paper: "#f7f7f4", putty: "#f2f1ed", rule: "#e2e2df", link: "#c94000" };
const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function layout(title, body) {
  return `<!doctype html><html><body style="margin:0;background:${C.paper};font-family:Inter,system-ui,sans-serif;color:${C.ink};font-size:14px;line-height:1.5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%">
<tr><td style="font-size:18px;letter-spacing:-0.02em;padding-bottom:24px">Kola Market</td></tr>
<tr><td style="background:${C.putty};border:1px solid ${C.rule};border-radius:4px;padding:28px">
<h1 style="margin:0 0 16px;font-size:22px;font-weight:400;letter-spacing:-0.005em">${esc(title)}</h1>${body}</td></tr>
<tr><td style="padding-top:20px;font-size:12px;color:${C.ink3}">Kola Market \xB7 14 Oxford Street, Osu, Accra</td></tr>
</table></td></tr></table></body></html>`;
}
function orderConfirmationEmail(o) {
  var _a;
  const m = (n) => formatMoney(n, o.currencyCode);
  const rows = o.items.map((i) => `<tr><td style="padding:8px 0;border-bottom:1px solid ${C.rule}">${esc(i.title)}<br><span style="color:${C.ink3};font-size:12px">${esc(i.variantTitle)} \xD7 ${i.quantity}</span></td><td align="right" style="padding:8px 0;border-bottom:1px solid ${C.rule};font-variant-numeric:tabular-nums">${m(i.total)}</td></tr>`).join("");
  const line = (label, value, strong = false) => `<tr><td style="padding:4px 0;color:${strong ? C.ink : C.ink2}">${label}</td><td align="right" style="padding:4px 0;font-variant-numeric:tabular-nums${strong ? ";font-weight:500" : ""}">${value}</td></tr>`;
  const cod = o.paymentProvider === "manual" ? `<p style="margin:16px 0 0;color:${C.ink2}">You chose cash on delivery. Please have ${m(o.totals.total)} ready when your order arrives.</p>` : "";
  const body = `<p style="margin:0 0 16px;color:${C.ink2}">Thanks${((_a = o.shippingAddress) == null ? void 0 : _a.firstName) ? `, ${esc(o.shippingAddress.firstName)}` : ""}. We've received your order and will email you when it ships.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px">
${line("Subtotal", m(o.totals.itemSubtotal))}${o.totals.discountTotal ? line("Discount", `\u2212${m(o.totals.discountTotal)}`) : ""}${line("Shipping", m(o.totals.shippingTotal))}${line(o.isTaxInclusive ? "Tax (included)" : "Tax", m(o.totals.taxTotal))}${line("Total", m(o.totals.total), true)}</table>${cod}
<p style="margin:20px 0 0"><a href="${esc(o.orderUrl)}" style="color:${C.link}">View your order</a></p>`;
  const text = [`Order #${o.displayId} confirmed`, ...o.items.map((i) => {
    var _a2;
    return `${i.quantity} \xD7 ${i.title} (${(_a2 = i.variantTitle) != null ? _a2 : ""}) ${m(i.total)}`;
  }), `Total ${m(o.totals.total)}`, o.orderUrl].join("\n");
  return { to: o.email, subject: `Order #${o.displayId} confirmed`, html: layout(`Order #${o.displayId} confirmed`, body), text };
}
function shippingConfirmationEmail(o) {
  const track = o.tracking.map((t) => {
    var _a;
    return `<li>${esc((_a = t.carrier) != null ? _a : "Carrier")}: ${t.url ? `<a href="${esc(t.url)}" style="color:${C.link}">${esc(t.number)}</a>` : esc(t.number)}</li>`;
  }).join("");
  const body = `<p style="margin:0 0 12px;color:${C.ink2}">Your order is on its way.</p>${track ? `<ul style="padding-left:18px;margin:0 0 12px">${track}</ul>` : ""}<p style="margin:0"><a href="${esc(o.orderUrl)}" style="color:${C.link}">Track your order</a></p>`;
  return { to: o.email, subject: `Order #${o.displayId} has shipped`, html: layout(`Order #${o.displayId} has shipped`, body), text: `Order #${o.displayId} has shipped.
${o.tracking.map((t) => {
    var _a;
    return `${(_a = t.carrier) != null ? _a : ""} ${t.number}`;
  }).join("\n")}
${o.orderUrl}` };
}
function inviteEmail(i) {
  const body = `<p style="margin:0 0 16px;color:${C.ink2}">You've been invited to the Kola Market admin as <strong style="font-weight:500">${esc(i.role)}</strong>. The link expires in 7 days.</p><p style="margin:0"><a href="${esc(i.url)}" style="color:${C.link}">Accept the invite</a></p>`;
  return { to: i.email, subject: "You're invited to Kola Market", html: layout("Join the Kola Market team", body), text: `You've been invited to Kola Market as ${i.role}.
${i.url}` };
}

const _xcQ0Z3by717vQBHQZ09L_IDUR00APJBDsR9wEcpKBDY = defineNitroPlugin(() => {
  onDomainEvent(async (evt) => {
    const storeUrl = useServerConfig().storeUrl;
    if (evt.name === "order.placed") {
      const o = await getStoreOrder(useDb(), String(evt.data.id));
      const orderUrl = `${storeUrl}/order/confirmed/${o.id}?email=${encodeURIComponent(o.email)}`;
      await sendEmail("order.confirmation", orderConfirmationEmail({ ...o, displayId: o.displayId, orderUrl }), o.id);
    }
    if (evt.name === "order.shipped") {
      const id = String(evt.data.id);
      const [o] = await useDb().select({ id: order.id, displayId: order.displayId, email: order.email }).from(order).where(eq(order.id, id));
      if (!o) return;
      const fulfillmentIds = evt.data.fulfillmentId ? [String(evt.data.fulfillmentId)] : (await useDb().select({ id: fulfillment.id }).from(fulfillment).where(eq(fulfillment.orderId, id))).map((f) => f.id);
      const tracking = fulfillmentIds.length ? await useDb().select().from(fulfillmentTracking).where(inArray(fulfillmentTracking.fulfillmentId, fulfillmentIds)) : [];
      await sendEmail(
        "order.shipped",
        shippingConfirmationEmail({ displayId: o.displayId, email: o.email, tracking: tracking.map((t) => ({ number: t.trackingNumber, carrier: t.carrier, url: t.trackingUrl })), orderUrl: `${storeUrl}/order/confirmed/${o.id}?email=${encodeURIComponent(o.email)}` }),
        o.id
      );
    }
  });
});

const MAX_ATTEMPTS = 8;
const BACKOFF_MINUTES = [1, 5, 30, 120, 360, 720, 1440];
function nextAttemptDelayMs(attempts) {
  var _a;
  return ((_a = BACKOFF_MINUTES[Math.min(attempts - 1, BACKOFF_MINUTES.length - 1)]) != null ? _a : 1440) * 6e4;
}
function deriveSecret(serverKey, salt) {
  return `whsec_${createHmac("sha256", serverKey).update(salt).digest("base64url")}`;
}
function signPayload(secret, timestamp, body) {
  return createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
function assertSafeWebhookUrl(raw, allowInsecure) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw badRequest("Enter a valid URL", [{ path: "url", message: "Invalid URL" }]);
  }
  if (url.protocol !== "https:" && !(url.protocol === "http:")) throw badRequest("Webhook URLs must use https", [{ path: "url", message: "Use https" }]);
  return;
}
async function createEndpoint(db, serverKey, input) {
  var _a;
  const salt = randomBytes(16).toString("hex");
  const secret = deriveSecret(serverKey, salt);
  const [row] = await db.insert(webhookEndpoint).values({ url: input.url, description: (_a = input.description) != null ? _a : null, events: input.events, secretSalt: salt, secretHash: createHash("sha256").update(secret).digest("hex"), secretLast4: secret.slice(-4) }).returning();
  return { endpoint: row, secret };
}
async function enqueueEvent(db, evt) {
  const endpoints = await db.select().from(webhookEndpoint).where(and(eq(webhookEndpoint.status, "enabled"), isNull(webhookEndpoint.deletedAt)));
  const targets = endpoints.filter((e) => e.events.includes("*") || e.events.includes(evt.name));
  if (!targets.length) return [];
  const payload = { id: evt.id, type: evt.name, created_at: (/* @__PURE__ */ new Date()).toISOString(), data: evt.data };
  return db.insert(webhookDelivery).values(targets.map((e) => ({ endpointId: e.id, eventId: evt.id, eventName: evt.name, payload, nextAttemptAt: /* @__PURE__ */ new Date() }))).returning();
}
async function attemptDelivery(db, delivery, opts) {
  var _a, _b;
  const [endpoint] = await db.select().from(webhookEndpoint).where(eq(webhookEndpoint.id, delivery.endpointId));
  if (!endpoint || endpoint.deletedAt || endpoint.status !== "enabled") {
    await db.update(webhookDelivery).set({ status: "failed", lastError: "Endpoint disabled", nextAttemptAt: null }).where(eq(webhookDelivery.id, delivery.id));
    return "failed";
  }
  const body = JSON.stringify(delivery.payload);
  const ts = Math.floor(Date.now() / 1e3);
  const secret = deriveSecret(opts.serverKey, endpoint.secretSalt);
  const attempts = delivery.attempts + 1;
  let status = null;
  let error = null;
  try {
    const res = await ((_a = opts.fetch) != null ? _a : fetch)(endpoint.url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "user-agent": "Kola-Webhooks/1.0",
        "kola-event": delivery.eventName,
        "kola-delivery": delivery.id,
        "kola-signature": `t=${ts},v1=${signPayload(secret, ts, body)}`
      },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout((_b = opts.timeoutMs) != null ? _b : 5e3)
    });
    status = res.status;
    if (res.status < 200 || res.status >= 300) error = `HTTP ${res.status}`;
  } catch (err) {
    error = err instanceof Error ? err.message.slice(0, 200) : "Request failed";
  }
  if (!error) {
    await db.update(webhookDelivery).set({ status: "succeeded", attempts, lastResponseStatus: status, lastError: null, deliveredAt: /* @__PURE__ */ new Date(), nextAttemptAt: null }).where(eq(webhookDelivery.id, delivery.id));
    return "succeeded";
  }
  const giveUp = attempts >= MAX_ATTEMPTS;
  await db.update(webhookDelivery).set({ status: giveUp ? "failed" : "pending", attempts, lastResponseStatus: status, lastError: error, nextAttemptAt: giveUp ? null : new Date(Date.now() + nextAttemptDelayMs(attempts)) }).where(eq(webhookDelivery.id, delivery.id));
  return giveUp ? "failed" : "retrying";
}
async function deliverDue(db, opts) {
  var _a;
  const due = await db.select().from(webhookDelivery).where(and(eq(webhookDelivery.status, "pending"), or(isNull(webhookDelivery.nextAttemptAt), lte(webhookDelivery.nextAttemptAt, /* @__PURE__ */ new Date())))).orderBy(asc(webhookDelivery.createdAt)).limit((_a = opts.limit) != null ? _a : 50);
  const results = { succeeded: 0, retrying: 0, failed: 0 };
  for (const d of due) results[await attemptDelivery(db, d, opts)]++;
  return { attempted: due.length, ...results };
}

const _5bOcaqSRVvXJdfxb1c55_zeR65X2GrHx0spcCd49IIM = defineNitroPlugin(() => {
  onDomainEvent(async (evt) => {
    const queued = await enqueueEvent(useDb(), evt);
    const key = useServerConfig().webhookSigningKey;
    if (queued.length && key) await deliverDue(useDb(), { serverKey: key, limit: queued.length, timeoutMs: 3e3 });
  });
});

// src/runtime/server/dev-error/index.ts
/** Base path the dev server owning the channel serves it at. */
const ERROR_CHANNEL_ENV$1 = "NUXT_DEV_ERROR_CHANNEL";
/** `BroadcastChannel` name reports are forwarded on. */
const ERROR_CHANNEL_BROADCAST$1 = "nuxt:dev:error";
const CHANNEL_KEY = Symbol.for("nuxt:dev:error-channel");
let isForwarding = () => false;
/**
* Whether reports are forwarded to a dev server in front rather than served from here.
* Read when the channel is first used, not when this module loads.
*/
function setErrorChannelForwarding(forward) {
	isForwarding = forward;
}
/** The live error channel, forwarding to the dev server in front when there is one. */
function useErrorChannel$1() {
	const store = globalThis;
	store[CHANNEL_KEY] ||= isForwarding() ? Promise.resolve(createForwardingChannel()) : import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/channel/index.mjs').then(({ createChannel }) => createOwnedChannel(createChannel({ open: true })));
	return store[CHANNEL_KEY];
}
/** The `BroadcastChannel` reports travel between threads on, which must not hold the process open. It drops every message where none can be opened. */
function openErrorBroadcast() {
	try {
		const broadcast = new BroadcastChannel(ERROR_CHANNEL_BROADCAST$1);
		broadcast.unref?.();
		return broadcast;
	} catch {
		return {
			onmessage: null,
			postMessage() {},
			close() {}
		};
	}
}
function openBroadcast() {
	const broadcast = openErrorBroadcast();
	return {
		broadcast,
		post: (message) => broadcast.postMessage(message)
	};
}
/** A channel of this process, which also relays reports to and from other threads. */
function createOwnedChannel(channel) {
	const { broadcast, post } = openBroadcast();
	broadcast.onmessage = (event) => {
		const message = event.data;
		switch (message?.type) {
			case "nuxt:dev:error:report": return channel.setError(message.report);
			case "nuxt:dev:error:clear": return channel.clearError(message.id);
			case "nuxt:dev:error:log": return channel.log(message.entry);
			case "nuxt:dev:error:warning": return channel.warn(message.report);
			case "nuxt:dev:error:progress": return channel.progress(message.progress);
		}
	};
	post({ type: "nuxt:dev:error:sync" });
	return {
		...channel,
		setError(report, requestId, request) {
			channel.setError(report, requestId, request);
			post({
				type: "nuxt:dev:error:report",
				report,
				requestId,
				request
			});
		},
		clearError(id) {
			channel.clearError(id);
			post({
				type: "nuxt:dev:error:clear",
				id
			});
		},
		get current() {
			return channel.current;
		},
		get clients() {
			return channel.clients;
		},
		get history() {
			return channel.history;
		}
	};
}
function createForwardingChannel() {
	const { broadcast, post } = openBroadcast();
	let current;
	return {
		handler: () => Promise.resolve(false),
		fetchHandler: () => Promise.resolve(void 0),
		setError(report, requestId, request) {
			current = report;
			post({
				type: "nuxt:dev:error:report",
				report,
				requestId,
				request
			});
		},
		clearError(id) {
			current = void 0;
			post({
				type: "nuxt:dev:error:clear",
				id
			});
		},
		warn(report) {
			post({
				type: "nuxt:dev:error:warning",
				report
			});
		},
		log(entry) {
			post({
				type: "nuxt:dev:error:log",
				entry: {
					timestamp: Date.now(),
					...entry
				}
			});
		},
		progress(progress) {
			post({
				type: "nuxt:dev:error:progress",
				progress
			});
		},
		get current() {
			return current;
		},
		history: [],
		getReport: () => void 0,
		clients: 0,
		close() {
			broadcast.close();
		}
	};
}
/** Publish a report as the current error, paired with the request it came from. */
async function publishErrorReport$1(report, request) {
	const channel = await useErrorChannel$1();
	const description = request && `${request.method} ${request.url.pathname}${request.url.search}`;
	channel.setError(report, requestIdOf(request), description);
}
/** The id a dev server in front gave the request. */
function requestIdOf(request) {
	return request?.headers.get("x-nuxt-dev-request-id") ?? void 0;
}
/** Retire the current report, dismissing overlays showing it. */
async function clearErrorReport() {
	const channel = await useErrorChannel$1();
	if (channel.current) channel.clearError();
}
/** Stream a log entry to connected error pages and overlays. */
async function publishDevLog(entry) {
	(await useErrorChannel$1()).log(entry);
}
/** Report build progress. A `percent` of 100 retires the progress bar. */
async function publishDevProgress(progress) {
	(await useErrorChannel$1()).progress(progress);
}
const THROWN_CONTEXT = Symbol.for("nuxt:dev:context");
/** The component instance and route the app recorded on `error` when it threw. */
function thrownContext(error) {
	return (typeof error === "object" && error !== null && THROWN_CONTEXT in error ? error[THROWN_CONTEXT] : void 0) ?? {};
}
/**
* Build a report for an error raised while rendering. Must run before anything rewrites
* `error.stack`, as frames are mapped by the loaders rather than read off the stack.
*/
async function createErrorReport$1(error, options) {
	const [{ createReport, fsLoader }, { nuxtPreset }] = await Promise.all([import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/index.mjs'), import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/presets/index.mjs')]);
	return withoutEchoingCauses(await createReport(error, {
		cwd: options.cwd,
		loaders: [...options.loaders ?? [], fsLoader()],
		presets: [nuxtPreset()],
		context: {
			...thrownContext(error),
			...options.context
		}
	}));
}
/** Add the error overlay to an already-rendered page. */
async function withErrorOverlay(html, report, options) {
	const [{ injectOverlay }, { nuxtTheme }] = await Promise.all([import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/index.mjs'), import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/presets/index.mjs')]);
	return injectOverlay(html, report, {
		cwd: options.cwd,
		channel: options.channel,
		requestId: options.requestId,
		theme: nuxtTheme,
		tag: "nuxt-error-overlay",
		startMinimized: options.startMinimized
	});
}
/** Render a standalone error page, for when the app itself cannot render one. */
async function renderErrorPage(report, options) {
	const [{ renderPage }, { nuxtTheme }] = await Promise.all([import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/index.mjs'), import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/presets/index.mjs')]);
	return renderPage(report, {
		cwd: options.cwd,
		channel: options.channel,
		requestId: options.requestId,
		theme: nuxtTheme
	});
}
/** Render a report for the terminal. It carries its own icon and colours. */
async function renderErrorAnsi(report, options) {
	const { renderAnsi } = await import('file:///Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/my-bad@0.2.12_vite@8.3.8_@types+node@26.6.6_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_tsx@4.23.15_yaml@2.9.1_/node_modules/my-bad/dist/index.mjs');
	return renderAnsi(withoutEchoingCauses(report), { cwd: options.cwd });
}
/** Print a report to the terminal, falling back to the raw error when it cannot be rendered. */
async function printErrorReport(report, options) {
	const label = options.request ? ` [${options.request.method}] ${options.request.url.href}` : "";
	const rendered = await renderErrorAnsi(report, { cwd: options.cwd }).catch(() => void 0);
	if (rendered) console.log(`[request error]${label}\n\n${rendered}`);
	else console.error(`[request error]${label}\n\n`, options.error ?? report.message);
}
/**
* Build the reporter a builder hands the renderer as `onDevError`. The report is built on the
* stack as raised, so this must run before anything rewrites it.
*/
function createDevErrorReporter(options) {
	return async function observeDevError(error, event, observe = {}) {
		const request = event && options.requestInfo(event);
		const report = observe.expected ? void 0 : await options.createReport(error, event).catch(() => void 0);
		options.mapStack?.(error);
		if (!report) return;
		if (observe.publish !== false) await publishErrorReport$1(report, request).catch(() => {});
		if (observe.print !== false && !isForwarding()) await printErrorReport(report, {
			cwd: options.cwd,
			error,
			request
		});
		const requestId = requestIdOf(request);
		return {
			report,
			overlay: (html) => withErrorOverlay(html, report, {
				cwd: options.cwd,
				channel: options.channel(),
				requestId,
				startMinimized: true
			}),
			page: () => renderErrorPage(report, {
				cwd: options.cwd,
				channel: options.channel(),
				requestId
			})
		};
	};
}
/** A line of a code frame, as a compiler embeds one in a message. */
const FRAME_LINE_RE = /^[^\S\n]*(?:\d+[^\S\n]*[|:│]|[|│][^\S\n]*\^|\^)/m;
/**
* Drop causes that only repeat the report's own message, so the failure is read once. A
* wrapper is only dropped when all it adds is the code frame the report shows as a snippet.
*/
function withoutEchoingCauses(report) {
	const causes = report.causes.filter((cause) => !echoesMessage(cause.message, report.message)).map(withoutEchoingCauses);
	return causes.length === report.causes.length ? report : {
		...report,
		causes
	};
}
function echoesMessage(candidate, message) {
	if (candidate === message) return true;
	if (!candidate.startsWith(message)) return false;
	const remainder = candidate.slice(message.length);
	return remainder.trim() === "" || FRAME_LINE_RE.test(remainder);
}
/**
* Rewrite the module ids a transform failure names, and those of its causes, with
* `resolve`. A bundler names the module it was serving, which is not always a path.
*/
function resolveErrorPaths(error, resolve, seen = /* @__PURE__ */ new Set()) {
	if (typeof error !== "object" || error === null || seen.has(error)) return;
	seen.add(error);
	const candidate = error;
	if (typeof candidate.id === "string") candidate.id = resolve(candidate.id);
	if (candidate.loc && typeof candidate.loc.file === "string") candidate.loc.file = resolve(candidate.loc.file);
	resolveErrorPaths(candidate.cause, resolve, seen);
	if (Array.isArray(candidate.errors)) for (const nested of candidate.errors) resolveErrorPaths(nested, resolve, seen);
}
/** Flatten an error's `cause` chain into something the payload can carry. */
function serializeErrorCause(cause, depth = 0, seen = /* @__PURE__ */ new WeakSet()) {
	if (depth >= 10 || cause instanceof Error && seen.has(cause)) return;
	if (cause instanceof Error) {
		seen.add(cause);
		const nestedCause = serializeErrorCause(cause.cause, depth + 1, seen);
		return {
			name: cause.name,
			message: cause.message,
			...cause.stack && { stack: cause.stack },
			...nestedCause !== void 0 && { cause: nestedCause }
		};
	}
	if (cause === null || typeof cause === "string" || typeof cause === "number" || typeof cause === "boolean") return cause;
}

const NUXT_ERROR_CHANNEL = "/__nuxt_dev__/error";

// src/runtime/utils/error-channel.ts
const ERROR_CHANNEL_ENV = ERROR_CHANNEL_ENV$1;
const ERROR_CHANNEL_BROADCAST = ERROR_CHANNEL_BROADCAST$1;
/** Whether reports should be forwarded to the dev server that set {@link ERROR_CHANNEL_ENV}. */
function shouldForwardReports(env = process$1.env, mainThread = isMainThread) {
	return !!env[ERROR_CHANNEL_ENV] && !mainThread;
}
/** Base path pages should subscribe to. */
function getErrorChannelPath() {
	return process$1.env[ERROR_CHANNEL_ENV] || joinURL(useRuntimeConfig$1().app.baseURL, NUXT_ERROR_CHANNEL);
}
setErrorChannelForwarding(() => shouldForwardReports());
/** The live error channel, forwarding to the dev server in front when there is one. */
function useErrorChannel() {
	return useErrorChannel$1();
}
/** Publish a report as the current error, paired with the request it came from. */
function publishErrorReport(report, event) {
	return publishErrorReport$1(report, event && {
		method: event.method,
		url: getRequestURL(event),
		headers: event.headers
	});
}
/**
* Build a report for an error raised while rendering. Must run on the stack as it was
* raised, since frames are mapped through the SSR bundle's sourcemaps.
*/
function createErrorReport(error, event) {
	resolveErrorPaths(error, resolveTransformPath);
	const ssrSourceMaps = useNitroApp().ssrSourceMaps;
	return createErrorReport$1(error, {
		cwd: rootDir,
		loaders: ssrSourceMaps ? [compiledPositionLoader(ssrSourceMaps)] : [],
		context: { event }
	});
}
/**
* Resolve a bundler module id such as `/app.vue`, which reads as an absolute path but is
* relative to the environment root, to a file the developer can open.
*/
function resolveTransformPath(path) {
	const query = path.indexOf("?");
	const file = query === -1 ? path : path.slice(0, query);
	if (!file.startsWith("/") || existsSync(file)) return path;
	for (const root of [srcDir, rootDir]) {
		const resolved = join(root, file);
		if (existsSync(resolved)) return query === -1 ? resolved : resolved + path.slice(query);
	}
	return path;
}
/**
* Recover the generated position of frames the runner has already mapped. A frame mapped
* to its module but not to a line in it points at generated code, so counts as a vendor frame.
*/
function compiledPositionLoader(ssrSourceMaps) {
	return {
		name: "nuxt-compiled-position",
		map(frame) {
			if (!frame.file || frame.line === void 0 || frame.compiled) return;
			const compiled = ssrSourceMaps.getCompiledPosition?.(frame.file, frame.line, frame.column);
			if (compiled) return {
				...frame,
				compiled
			};
			return ssrSourceMaps.getCode(frame.file) !== void 0 && frame.line > lineCount(frame.file) ? {
				...frame,
				type: "vendor"
			} : void 0;
		},
		readCompiled: (file) => ssrSourceMaps.getCode(file)
	};
}
function lineCount(file) {
	try {
		return readFileSync(file, "utf8").split("\n").length;
	} catch {
		return Number.POSITIVE_INFINITY;
	}
}
/** Report an error raised while serving a request. */
const observeDevError = createDevErrorReporter({
	cwd: rootDir,
	channel: getErrorChannelPath,
	createReport: (error, event) => createErrorReport(error, event),
	requestInfo: (event) => ({
		method: event.method,
		url: getRequestURL(event),
		headers: event.headers
	})
});

// src/runtime/plugins/dev-errors.ts
/** Opens the error channel before anything requests a page. */
var dev_errors_default = (_nitroApp) => {
	useErrorChannel().catch(() => {});
	streamLogsToChannel();
};
/** Mirror what the server logs onto the error channel. */
function streamLogsToChannel() {
	let publishing = false;
	consola$1.addReporter({ log(logObject) {
		if (publishing) return;
		publishing = true;
		try {
			publishDevLog(toLogEntry(logObject)).catch(() => {});
		} finally {
			publishing = false;
		}
	} });
}
function toLogEntry(logObject) {
	const args = logObject.args ?? [];
	const message = formatWithOptions({
		colors: false,
		depth: 2
	}, ...args);
	return {
		level: toLogLevel(logObject),
		text: logObject.tag ? `[${logObject.tag}] ${message}` : message,
		timestamp: logObject.date ? new Date(logObject.date).getTime() : void 0
	};
}
const LOG_LEVELS = {
	trace: "trace",
	debug: "debug",
	verbose: "debug",
	info: "info",
	log: "log",
	warn: "warn",
	error: "error",
	fail: "error",
	fatal: "fatal"
};
/** Fallback for consola types whose names say nothing about severity. */
const LOG_LEVELS_BY_SEVERITY = [
	"error",
	"warn",
	"log",
	"info",
	"debug",
	"trace"
];
function toLogLevel(logObject) {
	if (LOG_LEVELS[logObject.type]) return LOG_LEVELS[logObject.type];
	const severity = Math.round(logObject.level);
	return LOG_LEVELS_BY_SEVERITY[Math.max(0, Math.min(severity, LOG_LEVELS_BY_SEVERITY.length - 1))] ?? "log";
}

const plugins = [
  _zLhwZySG_qxEM6s2p51SBjduEfFpTEymHfjCi65DuEo,
route_rules_default,
dev_server_logs_default,
_2BNsXmMpNftcKXfetJDVFp0arLXhgq2jGmU072VSQw,
_hgr10CrcjnMeUJuQgQUdtaqMnIl4SWADOcpetrlUpak,
_xcQ0Z3by717vQBHQZ09L_IDUR00APJBDsR9wEcpKBDY,
_5bOcaqSRVvXJdfxb1c55_zeR65X2GrHx0spcCd49IIM,
dev_errors_default,
_Z4Vm0BJMJeyU_KFYzGBgSOBoZ4JOQn4jYmko_KtDwU,
_LB91z6Ht2T49ncvhFWMKIA26eT4mdBc7tIFl06yLKKs
];

const assets = {};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$1(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _UvQB9F = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$2({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError$2({ statusCode: 404 });
  }
  return data;
}

const SAFE = /* @__PURE__ */ new Set(["GET", "HEAD", "OPTIONS"]);
const EXEMPT = ["/api/webhooks/", "/api/cron/"];
const _MyYbPK = defineEventHandler$1((event) => {
  var _a, _b, _c;
  if (SAFE.has(event.method) || !event.path.startsWith("/api/")) return;
  if (EXEMPT.some((p) => event.path.startsWith(p))) return;
  if (/^Bearer\s/i.test((_a = getHeader(event, "authorization")) != null ? _a : "")) return;
  const cookieName = (_b = useRuntimeConfig$1().session.name) != null ? _b : "nuxt-session";
  if (!getCookie$2(event, cookieName)) return;
  const sourceHost = hostOf((_c = getHeader(event, "origin")) != null ? _c : getHeader(event, "referer"));
  const allowed = /* @__PURE__ */ new Set([getRequestHost(event, { xForwardedHost: true })]);
  const storeHost = hostOf(useServerConfig().storeUrl);
  if (storeHost) allowed.add(storeHost);
  if (!sourceHost || !allowed.has(sourceHost)) {
    setResponseStatus(event, 403);
    return { code: "csrf_failed", message: "Cross-site request blocked" };
  }
});
function hostOf(url) {
  if (!url) return null;
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

const USER_SESSION_COOKIE_NAME = "nuxt-auth-session";
const APP_SESSION_COOKIE_NAME = "nuxt-session";
function resolveSessionConfig(config = {}) {
  const runtimeConfig = useRuntimeConfig();
  warnLegacySessionPassword(runtimeConfig);
  const { password: _password, ...finalConfig } = defu$1(config, runtimeConfig.session, { name: USER_SESSION_COOKIE_NAME });
  if (finalConfig.name === APP_SESSION_COOKIE_NAME) {
    warnAppSessionName();
    finalConfig.name = USER_SESSION_COOKIE_NAME;
  }
  if (finalConfig.cookie?.secure === "false") {
    finalConfig.cookie = { ...finalConfig.cookie, secure: false };
  }
  return finalConfig;
}
let warnedAppSessionName = false;
function warnAppSessionName() {
  if (warnedAppSessionName) return;
  warnedAppSessionName = true;
  console.warn(`[nuxt-auth-utils] The session name \`${APP_SESSION_COOKIE_NAME}\` is the cookie of \`useSession()\` from \`nuxt/server\`, using \`${USER_SESSION_COOKIE_NAME}\` instead. Set another \`runtimeConfig.session.name\` (\`NUXT_SESSION_NAME\`) to rename the user session cookie.`);
}
let checkedLegacySessionPassword = false;
function warnLegacySessionPassword(runtimeConfig) {
  if (checkedLegacySessionPassword) return;
  checkedLegacySessionPassword = true;
  const envPrefix = runtimeConfig.nitro?.envPrefix || "NUXT_";
  const envKey = `${envPrefix}SESSION_PASSWORD`;
  if (globalThis.process?.env?.[envKey] || runtimeConfig.session?.password) {
    console.warn(`[nuxt-auth-utils] \`${envKey}\` (\`runtimeConfig.session.password\`) is not used anymore. Set \`NUXT_APP_SECRET\` instead, for example with \`openssl rand -base64 32\`. Sessions are now sealed with a secret derived from \`appSecret\`.`);
  }
}

const sessionHooks = createHooks();
async function getUserSession(event) {
  const session = await _useSession(event);
  return {
    ...session.data,
    id: session.id
  };
}
async function replaceUserSession(event, data, config) {
  const session = await _useSession(event, config, true);
  await session.update((oldData) => {
    for (const key of Object.keys(oldData)) {
      Reflect.deleteProperty(oldData, key);
    }
    return toJSONData(data);
  });
  return session.data;
}
async function clearUserSession(event, config) {
  const session = await _useSession(event, config, true);
  await sessionHooks.callHookParallel("clear", session.data, toSessionEvent(event).event);
  await session.clear();
  return true;
}
async function _useSession(event, config = {}, write = false) {
  const { event: sessionEvent, webSocket } = toSessionEvent(event);
  if (write && webSocket) {
    throw createError({
      status: 500,
      message: "[nuxt-auth-utils] The user session is read-only in WebSocket handlers: `setUserSession`, `replaceUserSession` and `clearUserSession` need the event of an HTTP request."
    });
  }
  return useSession(sessionEvent, resolveSessionConfig(config));
}
function toJSONData(data) {
  return JSON.parse(JSON.stringify(data));
}
const toPortableEvent = defineEventHandler((event) => event);
function toSessionEvent(event) {
  const input = event;
  if (input["~portable"] === true || typeof input.res?.headers?.append === "function") {
    return { event: input, webSocket: false };
  }
  if (input.node?.req) {
    return { event: toPortableEvent(input), webSocket: false };
  }
  const headers = input.request?.headers || input.headers;
  if (headers && typeof headers.get === "function") {
    return {
      event: {
        req: { headers },
        res: { status: 200, statusText: "", headers: new Headers() }
      },
      webSocket: true
    };
  }
  throw createError({
    status: 500,
    message: "[nuxt-auth-utils] The session utils need a request event, a WebSocket peer or a WebSocket upgrade request."
  });
}

const _szpR27 = defineEventHandler(async (event) => {
  await clearUserSession(event);
  return { loggedOut: true };
});

const _ZFdThv = defineEventHandler(async (event) => {
  if (!getCookie(event, resolveSessionConfig().name)) {
    return {};
  }
  const session = await getUserSession(event);
  if (Object.keys(session).length > 0) {
    await sessionHooks.callHookParallel("fetch", session, event);
  }
  const { secure, ...data } = session;
  return data;
});

// ../nuxt/src/app/island-hash.ts
/**
* Strip Vue scoped-style attributes (`data-v-*`) from island props before hashing
* or rendering. Scoped-id markers leak in from parent components and are not part
* of the logical island input.
*
* Used before island props are serialized and sent to the island handler.
*
* @internal
*/
function filterIslandProps(props) {
	if (!props) return {};
	const out = {};
	for (const key in props) if (!key.startsWith("data-v-")) out[key] = props[key];
	return out;
}
/**
* Compute the `hashId` segment embedded in an island URL (`/__nuxt_island/<Name>_<hashId>.json`).
*
* The hash binds the response to the requested `(name, props, context, source)` tuple, so the
* server can reject requests whose URL hash does not match the supplied query/body. Use this
* from island clients if you need to ensure a hash stays in step with Nuxt's implementation.
*
* `props` may be passed either as the raw props object or as the JSON string that will be sent
* over the wire; the two produce the same hash when the round-trip is identity.
*
* @since 4.5.0
*/
function getIslandHash(input) {
	const props = typeof input.props === "string" ? parseSerializedProps(input.props) : input.props ?? {};
	return digest(canonicalJSON([
		input.name,
		props,
		input.context ?? {},
		input.source
	])).replace(/[-_]/g, "");
}
function canonicalJSON(value) {
	return JSON.stringify(value, (_key, val) => {
		if (val === null || typeof val !== "object" || Array.isArray(val)) return val;
		return Object.fromEntries(Object.keys(val).sort().map((key) => [key, val[key]]));
	});
}
function parseSerializedProps(serializedProps) {
	try {
		return JSON.parse(serializedProps);
	} catch {
		return serializedProps;
	}
}

// src/runtime/utils/island-props.ts
/** @internal */
const MAX_ISLAND_BODY_BYTES = 65536;
/**
* Whether the bracket nesting of a JSON-ish string exceeds `maxDepth`, in a single linear
* pass. Brackets inside string values are ignored.
*
* @internal
*/
function exceedsMaxDepth(raw, maxDepth = 64) {
	let depth = 0;
	let inString = false;
	let escaped = false;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (inString) {
			if (escaped) escaped = false;
			else if (ch === "\\") escaped = true;
			else if (ch === "\"") inString = false;
			continue;
		}
		if (ch === "\"") inString = true;
		else if (ch === "{" || ch === "[") {
			if (++depth > maxDepth) return true;
		} else if (ch === "}" || ch === "]") {
			if (depth > 0) depth--;
		}
	}
	return false;
}
/** @internal */
function exceedsMaxBytes(raw, maxBytes = MAX_ISLAND_BODY_BYTES) {
	return Buffer.byteLength(raw, "utf8") > maxBytes;
}

// src/runtime/utils/island-head.ts
const TAG_CONFIG_KEYS = [
	"key",
	"tagPosition",
	"tagPriority"
];
/**
* Apply the `useHeadSafe` allowlist to resolved head input, returning input that renders
* the same tags when pushed without it.
*/
function toSafeHeadInput(input) {
	const { titleTemplate, ...rest } = input;
	const head = createHead({
		disableDefaults: true,
		plugins: [SafeInputPlugin]
	});
	head.push(rest, { _safe: true });
	const safe = {};
	if (typeof titleTemplate === "string" || titleTemplate === null) safe.titleTemplate = titleTemplate;
	for (const tag of resolveTags(head)) {
		if (tag.tag === "title") {
			safe.title = tag.textContent;
			continue;
		}
		const value = toInputValue(tag);
		if (tag.tag === "htmlAttrs" || tag.tag === "bodyAttrs" || tag.tag === "base") safe[tag.tag] = value;
		else (safe[tag.tag] ||= []).push(value);
	}
	return safe;
}
function toInputValue(tag) {
	const value = {};
	for (const [name, prop] of Object.entries(tag.props)) value[name] = prop instanceof Set ? [...prop].join(" ") : prop instanceof Map ? [...prop].map(([property, propertyValue]) => `${property}:${propertyValue}`).join(";") : prop;
	if (tag.textContent !== void 0) value.textContent = tag.textContent;
	for (const key of TAG_CONFIG_KEYS) if (tag[key] !== void 0) value[key] = tag[key];
	return value;
}

// src/runtime/utils/response.ts
/**
* The response the renderer builds, keeping its body as the renderer produced it.
*
* A real `Response` turns every body into a `ReadableStream`, which would send a rendered
* document as a chunked stream where nitro sends the string it was given. The renderer only
* reads the fields below back, so this describes just those.
*/
var NodeRenderResponse = class {
	body;
	status;
	statusText;
	headers;
	constructor(body, init) {
		this.body = body;
		this.status = init?.status || 200;
		this.statusText = init?.statusText || "";
		this.headers = init?.headers instanceof Headers ? init.headers : new Headers(init?.headers);
	}
};
/**
* The headers of a node response as the record nitro's `render:response` hook passes,
* read from and written to the node response itself. `set-cookie` is omitted, as it
* cannot be represented as one string. The proxy target is kept as a snapshot for
* `util.inspect`, which bypasses the traps.
*/
function createResponseHeaderRecord(res) {
	const read = (name) => {
		if (typeof name !== "string" || name.toLowerCase() === "set-cookie") return;
		const value = res.getHeader(name);
		if (value === void 0) return;
		return Array.isArray(value) ? value.join(", ") : String(value);
	};
	const snapshot = {};
	const sync = (name) => {
		const value = read(name);
		if (value === void 0) delete snapshot[name.toLowerCase()];
		else snapshot[name.toLowerCase()] = value;
	};
	for (const name of res.getHeaderNames()) sync(name);
	return new Proxy(snapshot, {
		get: (_, name) => read(name),
		has: (_, name) => read(name) !== void 0,
		set(_, name, value) {
			if (typeof name === "string") {
				if (value === void 0 || value === null) res.removeHeader(name);
				else res.setHeader(name, value);
				sync(name);
			}
			return true;
		},
		deleteProperty(_, name) {
			if (typeof name === "string") {
				res.removeHeader(name);
				sync(name);
			}
			return true;
		},
		ownKeys: () => res.getHeaderNames().filter((name) => name !== "set-cookie"),
		getOwnPropertyDescriptor(_, name) {
			const value = read(name);
			return value === void 0 ? void 0 : {
				value,
				writable: true,
				enumerable: true,
				configurable: true
			};
		}
	});
}

// src/runtime/server/renderer/cache.ts
function lazyCachedFunction(fn) {
	let res = null;
	return () => {
		if (res === null) res = fn().catch((err) => {
			res = null;
			throw err;
		});
		return res;
	};
}

// src/runtime/server/renderer/diagnostics.ts
const ansi = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
const colors = {
	red: ansi(31, 39),
	yellow: ansi(33, 39),
	cyan: ansi(36, 39),
	gray: ansi(90, 39),
	bold: ansi(1, 22),
	dim: ansi(2, 22)
};
/**
* E8xxx
* SSR rendering diagnostics, sharing the range with the server runtime that
* hosts the renderer.
*/
const docsBase = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const rendererDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase,
	reporters: [/* @__PURE__ */ createConsoleReporter({ formatter: ansiFormatter(colors) } )],
	codes: {
		NUXT_E8001: {
			why: (p) => `\`render:html\` mutated \`body\`/\`bodyAppend\` while streaming (\`${p.path}\`). These fields are silently dropped because the body is about to stream.`,
			fix: "Use the `render:html:close` hook instead.",
			docs: false
		},
		NUXT_E8002: {
			why: (p) => `SSR streaming committed the response before render completed (\`${p.path}\`). The following mutations did not reach the client and were dropped:\n  - ${p.mutations}`,
			fix: (p) => `Move the mutation into a plugin (which runs before the shell is flushed), or opt this route out of streaming with \`routeRules: { '${p.path}': { streaming: false } }\` or the \`render:route\` hook.`,
			docs: false
		},
		NUXT_E8004: {
			why: "The server bundle is not available.",
			fix: "Ensure the Nuxt build completed successfully and the server entry was emitted by your builder.",
			docs: false
		},
		NUXT_E8006: {
			why: (p) => `The payload for \`${p.path}\` is ${p.size}, which will increase the page size and slow down hydration.${p.keys ? ` Largest payload keys:\n  - ${p.keys}` : ""}`,
			fix: "Use the `pick` or `transform` options of `useAsyncData`/`useFetch` to strip out data the client does not need.",
			docs: false
		},
		NUXT_E8007: {
			why: (p) => `\`${p.path}\` relies on client-side JavaScript, but \`features.noScripts: 'production'\` will strip scripts from this route in production:\n  - ${p.reasons}`,
			fix: "Remove the client-side dependency from this route, or scope script stripping with the `noScripts` route rule instead of enabling it globally."
		},
		NUXT_E8009: {
			why: (p) => `A page error interrupted the stream for \`${p.path}\`, and ${p.what} also failed while rendering the error response.\n  ${p.cause}`,
			fix: "Fix the page error first. If it keeps happening, report the failure below - the browser will show a blank or partial page instead of the error page."
		}
	}
});

// src/runtime/server/renderer/build-files.ts
const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
const getServerEntry = () => Promise.resolve().then(function () { return entry; }).then((r) => r.default || r);
const getClientManifest = () => Promise.resolve().then(function () { return manifest$1; }).then((r) => r.default || r).then((r) => typeof r === "function" ? r() : r);
/** Load the build artifacts for a set of renderer options, caching each of them on the returned object. */
function createBuildFiles(options) {
	const buildAssetsURL = (...path) => options.buildAssetsURL(...path);
	const getSSRRenderer = lazyCachedFunction(async () => {
		const createSSRApp = await getServerEntry();
		if (!createSSRApp) throw rendererDiagnostics.NUXT_E8004();
		const precomputed = void 0 ;
		const renderer = createRenderer(createSSRApp, {
			precomputed,
			manifest: await getClientManifest() ,
			renderToString: renderToString$1,
			buildAssetsURL
		});
		async function renderToString$1(input, context) {
			const html = await renderToString(input, context);
			if (process.env.NUXT_VITE_NODE_OPTIONS) renderer.rendererContext.updateManifest(await getClientManifest());
			return APP_ROOT_OPEN_TAG + html + APP_ROOT_CLOSE_TAG;
		}
		return renderer;
	});
	const getSPARenderer = lazyCachedFunction(async () => {
		const precomputed = void 0 ;
		const template = renderSPATemplate();
		const renderer = createRenderer(() => () => {}, {
			precomputed,
			manifest: await getClientManifest() ,
			renderToString: () => template,
			buildAssetsURL
		});
		const result = await renderer.renderToString({});
		const renderToString = (ssrContext) => {
			const config = ssrContext.runtimeConfig;
			ssrContext.modules ||= /* @__PURE__ */ new Set();
			ssrContext.payload.serverRendered = false;
			ssrContext.config = {
				public: config.public,
				app: config.app
			};
			return Promise.resolve(result);
		};
		return {
			rendererContext: renderer.rendererContext,
			renderToString
		};
	});
	return {
		getRenderer: (ssrContext) => ssrContext.noSSR ? getSPARenderer() : getSSRRenderer(),
		getSSRRenderer,
		getServerApp: lazyCachedFunction(getServerEntry)
	};
}
function renderSPATemplate() {
	{
		`<${appSpaLoaderTag}${propsToString(appSpaLoaderAttrs)}>`;
		return APP_ROOT_OPEN_TAG + APP_ROOT_CLOSE_TAG + ("");
	}
}
const getSSRStyles = lazyCachedFunction(() => Promise.resolve().then(function () { return styles$1; }).then((r) => r.default || r));

// src/runtime/server/renderer/instance.ts
/**
* Create the renderer state for a set of options.
*
* Called by `createNuxtRenderer()`; call it directly only to render against the same
* artifacts as a renderer created elsewhere (an island handler sharing the server bundle
* loaded for page renders), and pass the result to `createNuxtRenderer()`.
*/
function createRendererInstance(options) {
	return {
		options,
		...createBuildFiles(options)
	};
}

// src/runtime/server/renderer/runtime.ts
/** The event to pass to application code and to the render hooks. */
function appEvent(event) {
	return event["~app"] ?? event;
}
function getRequestState(event) {
	return event.context.nuxt;
}

// src/runtime/utils/renderer/options.ts
globalThis.__buildAssetsURL = buildAssetsURL;
globalThis.__publicAssetsURL = publicAssetsURL;
/** The capabilities a nitropack v2 host provides to the Nuxt renderer. */
const rendererOptions = {
	runtimeConfig: (event) => useRuntimeConfig$1(appEvent(event)),
	buildAssetsURL,
	publicAssetsURL,
	getRouteRules: (event) => getRouteRules(appEvent(event)),
	hooks: () => useNitroApp().hooks,
	createResponse: (body, init) => new NodeRenderResponse(body, init),
	createError: (init) => createError$2({
		statusCode: init.status,
		statusMessage: init.statusText,
		message: init.statusText,
		data: init.data
	}),
	writeEarlyHints: (event, hints) => writeEarlyHints(appEvent(event), hints.link),
	onRenderSuccess: () => {
		Promise.resolve().then(function () { return errorChannel$1; }).then(({ clearErrorReport }) => clearErrorReport()).catch(() => {});
	} ,
	prerender: void 0
};
rendererOptions.onDevError = (error, event, options) => Promise.resolve().then(function () { return errorChannel$1; }).then(({ observeDevError }) => observeDevError(error, appEvent(event), options));
/**
* The renderer the page and island handlers share, so that both render against a single
* load of the server bundle and its manifest.
*/
const rendererInstance = createRendererInstance(rendererOptions);

// src/runtime/server/renderer/url.ts
/**
* The fragment of a request URL, avoiding the lazy URL parse that reading `hash` triggers when
* there is none. A fragment is never sent over the wire, so it can only appear on a URL the
* server constructed itself.
*/
function urlHash(url) {
	return url.href.includes("#") ? url.hash : "";
}
const PAYLOAD_BUILD_ID_PARAM = "_b";
/** Parse a request path without treating a leading `//` as an authority. */
function parseRequestPath(path) {
	return new URL("http://localhost" + path);
}
/** The page route a `_payload.json` (or `_payload.js`) request renders, without the build id param. */
function payloadRequestToRoute(path, filename = "_payload.json") {
	const payloadURL = parseRequestPath(path);
	const url = payloadURL.pathname.slice(0, -`/${filename}`.length) || "/";
	payloadURL.searchParams.delete(PAYLOAD_BUILD_ID_PARAM);
	return url + payloadURL.search;
}
const LEADING_SLASHES_RE = /^\/+/;
/** Strip every trailing `/` from a path. */
function withoutTrailingSlashes(path) {
	let end = path.length;
	while (end > 0 && path[end - 1] === "/") end--;
	return path.slice(0, end);
}
/** The same-origin `_payload.json` (or `_payload.js`) URL for a page route, tagged with the build id. */
function routeToPayloadURL(baseURL, path, buildId, filename = "_payload.json") {
	const request = parseRequestPath(path);
	const base = new URL(withoutTrailingSlashes(baseURL) + "/", "http://localhost");
	const route = withoutTrailingSlashes(request.pathname.replace(LEADING_SLASHES_RE, "")) + "/";
	const url = new URL("./" + (route === "/" ? "" : route) + filename, base);
	url.search = request.search;
	url.searchParams.set(PAYLOAD_BUILD_ID_PARAM, buildId);
	return URL.canParse(baseURL) ? url.href : url.pathname + url.search;
}
/** `url` with its path and query replaced by those of the request path `path`, keeping its origin. */
function withRequestPath(url, path) {
	const request = parseRequestPath(path);
	const target = new URL(url);
	target.pathname = request.pathname;
	target.search = request.search;
	return target;
}

// src/runtime/server/renderer/app.ts
new Set(NUXT_PRERENDER_NO_SSR_ROUTES);
function createServerHead() {
	return createHead(unheadOptions);
}
function createSSRContext(options, event) {
	const url = event.url.pathname + event.url.search + urlHash(event.url);
	const ssrContext = {
		url,
		event: appEvent(event),
		runtimeConfig: options.runtimeConfig(event),
		noSSR: getRequestState(event)?.noSSR || (false),
		head: createServerHead(),
		error: false,
		nuxt: void 0,
		payload: {},
		["~payloadReducers"]: Object.create(null),
		modules: /* @__PURE__ */ new Set()
	};
	return ssrContext;
}
/**
* Turn the response the renderer assembled into a web-standard `Response`, carrying the
* headers queued on the event alongside the ones the response names for itself.
*/
function returnRenderResponse(options, event, response) {
	const headers = new Headers(event.res.headers);
	for (const name in response.headers) headers.set(name, response.headers[name]);
	return options.createResponse(response.body ?? null, {
		status: response.statusCode ?? event.res.status,
		statusText: response.statusMessage ?? event.res.statusText,
		headers
	});
}
function setSSRError(ssrContext, error) {
	ssrContext.error = true;
	ssrContext.payload = { error };
	ssrContext.url = error.url;
}

// src/runtime/server/renderer/inline-styles.ts
async function renderInlineStyles(usedModules) {
	const [, styles] = await renderSplitInlineStyles(usedModules, []);
	return styles;
}
async function renderSplitInlineStyles(usedModules, entryModules) {
	const styleMap = await getSSRStyles();
	const entry = new Set(entryModules);
	const promises = [];
	for (const mod of usedModules) if (mod in styleMap && styleMap[mod]) promises.push(styleMap[mod]().then((styles) => [entry.has(mod), styles]));
	const results = await Promise.all(promises);
	const entryStyles = new Set(results.flatMap(([isEntry, styles]) => isEntry ? styles : []));
	const restStyles = new Set(results.flatMap(([isEntry, styles]) => isEntry ? [] : styles.filter((style) => !entryStyles.has(style))));
	return [toStyles(entryStyles), toStyles(restStyles)];
}
function toStyles(styles) {
	return Array.from(styles).map((style) => ({ innerHTML: style }));
}

// src/runtime/server/renderer/islands.ts
const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);
/**
* remove the root node from the html body
*/
function getServerComponentHTML(body) {
	return body.match(ROOT_NODE_REGEX)?.[1] || body;
}
const SSR_SLOT_TELEPORT_MARKER = /^uid=([^;]*);slot=(.*)$/;
const SSR_CLIENT_TELEPORT_MARKER = /^uid=([^;]*);client=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=([^;]*);(.*)$/;
function getSlotIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) return;
	const response = {};
	for (const [name, slot] of Object.entries(ssrContext.islandContext.slots)) response[name] = {
		...slot,
		fallback: ssrContext.teleports?.[`island-fallback=${name}`]
	};
	return response;
}
function getClientIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) return;
	const response = {};
	for (const [clientUid, component] of Object.entries(ssrContext.islandContext.components)) {
		let html = ssrContext.teleports?.[clientUid]?.replaceAll("<!--teleport start anchor-->", "") || "";
		if (!html && ssrContext.teleports) for (const [key, value] of Object.entries(ssrContext.teleports)) {
			const [, , componentUid] = key.match(SSR_CLIENT_TELEPORT_MARKER) ?? [];
			if (componentUid === clientUid) {
				html = value.replaceAll("<!--teleport start anchor-->", "");
				break;
			}
		}
		response[clientUid] = {
			...component,
			html,
			slots: getComponentSlotTeleport(clientUid, ssrContext.teleports ?? {})
		};
	}
	return response;
}
function getComponentSlotTeleport(clientUid, teleports) {
	const entries = Object.entries(teleports);
	const slots = {};
	for (const [key, value] of entries) {
		const match = key.match(SSR_CLIENT_SLOT_MARKER);
		if (match) {
			const [, id, slot] = match;
			if (!slot || clientUid !== id) continue;
			slots[slot] = value;
		}
	}
	return slots;
}
const ISLAND_TELEPORT_ANCHOR_RE = / data-island-uid="([^"]*)" data-island-(component|slot)="([^"]*)"[^>]*>/g;
function replaceIslandTeleports(ssrContext, html) {
	const { teleports, islandContext } = ssrContext;
	if (islandContext || !teleports) return html;
	const contentsByAnchor = /* @__PURE__ */ new Map();
	const uids = /* @__PURE__ */ new Set();
	for (const key in teleports) {
		const matchClientComp = key.match(SSR_CLIENT_TELEPORT_MARKER);
		if (matchClientComp) {
			const [, uid, clientId] = matchClientComp;
			if (!uid || !clientId) continue;
			contentsByAnchor.set(`${uid};component;${clientId}`, teleports[key]);
			uids.add(uid);
			continue;
		}
		const matchSlot = key.match(SSR_SLOT_TELEPORT_MARKER);
		if (matchSlot) {
			const [, uid, slot] = matchSlot;
			if (!uid || !slot) continue;
			contentsByAnchor.set(`${uid};slot;${slot}`, teleports[key]);
			uids.add(uid);
		}
	}
	if (!contentsByAnchor.size) return html;
	const stitch = (html) => {
		const anchorRE = new RegExp(ISLAND_TELEPORT_ANCHOR_RE);
		let out = "";
		let cursor = 0;
		let m;
		while (contentsByAnchor.size && (m = anchorRE.exec(html))) {
			if (!uids.has(m[1])) continue;
			const anchor = `${m[1]};${m[2]};${m[3]}`;
			const content = contentsByAnchor.get(anchor);
			if (content === void 0) continue;
			contentsByAnchor.delete(anchor);
			const end = m.index + m[0].length;
			out += html.slice(cursor, end) + stitch(content);
			cursor = end;
		}
		return cursor ? out + html.slice(cursor) : html;
	};
	return stitch(html);
}

// src/runtime/server/renderer/dev-css.ts
const QUERY_RE = /\?.*$/;
const LEADING_RELATIVE_RE = /^(?:\.\.?\/)+/;
/**
* Whether a dev stylesheet belongs to one of the modules a render actually used.
*
* The dev CSS set is the builder's whole module graph, not a per-request subset, so
* consumers that must not leak unrelated styles (islands) narrow it with the modules
* Vue registered during their own render.
*/
function isStyleOfModule(file, modules) {
	const path = file.replace(QUERY_RE, "");
	for (const mod of modules) {
		const normalized = mod.replace(LEADING_RELATIVE_RE, "");
		if (normalized && (path === normalized || path.endsWith("/" + normalized))) return true;
	}
	return false;
}

// src/runtime/handlers/island.ts
const ISLAND_SUFFIX_RE = /\.json(?:\?.*)?$/;
const handler$1 = defineEventHandler$1(async (event) => {
	setResponseHeaders(event, {
		"content-type": "application/json;charset=utf-8",
		"x-powered-by": "Nuxt"
	});
	return toResponse(event, await renderIsland(event));
});
function toResponse(event, result) {
	return "raw" in result ? returnIslandResponse(event, result.raw) : result;
}
async function renderIsland(event) {
	const nitroApp = useNitroApp();
	const islandContext = await getIslandContext(event);
	const ssrContext = {
		...createSSRContext(rendererInstance.options, toRequestEvent(event)),
		islandContext,
		noSSR: false,
		url: islandContext.url
	};
	const renderer = await rendererInstance.getSSRRenderer();
	const renderResult = await (renderer.renderToString(ssrContext)).catch(async (err) => {
		if (ssrContext["~renderResponse"] && err?.message === "skipping render") return {};
		await ssrContext.nuxt?.hooks.callHook("app:error", err);
		throw err;
	});
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult
	});
	if (ssrContext["~renderResponse"]) {
		const response = ssrContext["~renderResponse"];
		if (response.statusCode && response.statusCode >= 400) throw createError$2({
			statusCode: response.statusCode,
			statusMessage: response.statusMessage
		});
		return { raw: response };
	}
	if (ssrContext.payload?.error) throw ssrContext.payload.error;
	const inlinedStyles = await renderInlineStyles(ssrContext.modules ?? []);
	if (inlinedStyles.length) ssrContext.head.push({ style: inlinedStyles });
	{
		const { styles } = getRequestDependencies(ssrContext, renderer.rendererContext);
		const link = [];
		const modules = ssrContext.modules ?? [];
		for (const resource of Object.values(styles)) {
			if ("inline" in getQuery(resource.file)) continue;
			if (isStyleOfModule(resource.file, modules)) link.push({
				rel: "stylesheet",
				href: renderer.rendererContext.buildAssetsURL(resource.file),
				crossorigin: ""
			});
		}
		if (link.length) ssrContext.head.push({ link });
	}
	const islandHead = {};
	for (const entry of ssrContext.head.entries.values()) {
		const input = walkResolver(entry.input, VueResolver);
		for (const [key, value] of Object.entries(entry.options?._safe ? toSafeHeadInput(input) : input)) {
			const currentValue = islandHead[key];
			if (Array.isArray(currentValue)) currentValue.push(...value);
			else islandHead[key] = value;
		}
	}
	const islandResponse = {
		id: islandContext.id,
		head: islandHead,
		html: getServerComponentHTML(renderResult.html),
		components: getClientIslandResponse(ssrContext),
		slots: getSlotIslandResponse(ssrContext)
	};
	await nitroApp.hooks.callHook("render:island", islandResponse, {
		event,
		islandContext
	});
	return islandResponse;
}
function returnIslandResponse(event, response) {
	for (const header in response.headers || {}) setResponseHeader(event, header, response.headers[header]);
	if (response.statusCode) setResponseStatus(event, response.statusCode, response.statusMessage);
	return response.body;
}
const ISLAND_PATH_PREFIX = "/__nuxt_island/";
const VALID_COMPONENT_NAME_RE = /^[a-z][\w.-]*$/i;
async function drainBody(event) {
	const stream = getRequestWebStream(event);
	if (!stream) return;
	const reader = stream.getReader();
	try {
		for (;;) {
			const { done } = await reader.read();
			if (done) break;
		}
	} finally {
		reader.releaseLock();
	}
}
async function readGuardedIslandBody(event) {
	const contentLength = Number(getRequestHeader(event, "content-length"));
	if (contentLength > 65536) {
		if (contentLength <= 4194304) await drainBody(event);
		throw createError$2({
			statusCode: 413,
			statusMessage: "Island request body too large"
		});
	}
	let received = 0;
	let raw = "";
	let overflowed = false;
	const stream = getRequestWebStream(event);
	if (stream) {
		const decoder = new TextDecoder();
		const reader = stream.getReader();
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				received += value.byteLength;
				if (received > 65536) {
					overflowed = true;
					continue;
				}
				raw += decoder.decode(value, { stream: true });
			}
		} finally {
			reader.releaseLock();
		}
		raw += decoder.decode();
	}
	if (overflowed) throw createError$2({
		statusCode: 413,
		statusMessage: "Island request body too large"
	});
	if (!raw) return {};
	if (exceedsMaxDepth(raw)) throw createError$2({
		statusCode: 400,
		statusMessage: "Island request body too deeply nested"
	});
	return destr$1(raw) || {};
}
async function getIslandContext(event) {
	let url = event.path || "";
	url.replace(/\?.*$/, "");
	if (!url.startsWith(ISLAND_PATH_PREFIX)) throw createError$2({
		statusCode: 400,
		statusMessage: "Invalid island request path"
	});
	const componentParts = url.substring(15).replace(ISLAND_SUFFIX_RE, "").split("_");
	const hashId = componentParts.length > 1 ? componentParts.pop() : void 0;
	const componentName = componentParts.join("_");
	if (!componentName || !VALID_COMPONENT_NAME_RE.test(componentName)) throw createError$2({
		statusCode: 400,
		statusMessage: "Invalid island component name"
	});
	const rawContext = event.method === "GET" ? getQuery$1(event) : await readGuardedIslandBody(event);
	const serializedProps = typeof rawContext?.props === "string" ? rawContext.props : "{}";
	if (exceedsMaxBytes(serializedProps)) throw createError$2({
		statusCode: 413,
		statusMessage: "Island request props too large"
	});
	if (exceedsMaxDepth(serializedProps)) throw createError$2({
		statusCode: 400,
		statusMessage: "Island request props too deeply nested"
	});
	const clientContext = {};
	if (rawContext && typeof rawContext === "object") {
		for (const key in rawContext) if (key !== "props") clientContext[key] = rawContext[key];
	}
	const parsed = destr$1(serializedProps);
	if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw createError$2({
		statusCode: 400,
		statusMessage: "Invalid island request props"
	});
	const parsedProps = filterIslandProps(parsed);
	const expectedHash = getIslandHash({
		name: componentName,
		props: parsedProps,
		context: clientContext
	});
	if (!hashId || hashId !== expectedHash) throw createError$2({
		statusCode: 400,
		statusMessage: "Invalid island request hash"
	});
	return {
		url: typeof rawContext?.url === "string" ? rawContext.url : "/",
		id: hashId,
		name: componentName,
		props: parsedProps,
		slots: {},
		components: {}
	};
}

const _u8L09x = lazyEventHandler(() => {
  const config = useRuntimeConfig$1();
  const opts = config.ipx || {};
  const fsDir = opts?.fs?.dir ? (Array.isArray(opts.fs.dir) ? opts.fs.dir : [opts.fs.dir]).map((dir) => isAbsolute(dir) ? dir : fileURLToPath(new URL(dir, globalThis._importMeta_.url))) : void 0;
  const fsStorage = opts.fs?.dir ? ipxFSStorage({ ...opts.fs, dir: fsDir }) : void 0;
  const httpStorage = opts.http?.domains ? ipxHttpStorage({ ...opts.http }) : void 0;
  if (!fsStorage && !httpStorage) {
    throw new Error("IPX storage is not configured!");
  }
  const ipxOptions = {
    ...opts,
    storage: fsStorage || httpStorage,
    httpStorage
  };
  const baseURL = (opts.baseURL || "/_ipx").replace(/\/+$/, "");
  const ipx = createIPX({ ...ipxOptions, allowedInputFormats: ipxOptions.allowedInputFormats ?? WEB_INPUT_FORMATS });
  const fetchHandler = createIPXFetchHandler(ipx, {
    parseURL(url) {
      const parsedURL = new URL(url);
      let pathname = withoutBase(parsedURL.pathname, config.app.baseURL);
      if (baseURL && (pathname === baseURL || pathname.startsWith(`${baseURL}/`))) {
        pathname = pathname.slice(baseURL.length) || "/";
      }
      return parseIPXURL(parsedURL.origin + pathname + parsedURL.search);
    }
  });
  return fromWebHandler(async (request) => fetchHandler(request));
});

const _lazy_we0pBI = () => Promise.resolve().then(function () { return ____path_$1; });
const _lazy_BQQUHg = () => Promise.resolve().then(function () { return _id__delete$L; });
const _lazy_ltOOI0 = () => Promise.resolve().then(function () { return _id__patch$5; });
const _lazy_qtPUzf = () => Promise.resolve().then(function () { return revoke_post$1; });
const _lazy_0eD5I8 = () => Promise.resolve().then(function () { return index_get$1f; });
const _lazy_Xle_Kh = () => Promise.resolve().then(function () { return index_post$$; });
const _lazy_gvUUsb = () => Promise.resolve().then(function () { return index_get$1d; });
const _lazy_3G0Nrr = () => Promise.resolve().then(function () { return login_post$3; });
const _lazy_k9vOrR = () => Promise.resolve().then(function () { return logout_post$3; });
const _lazy_T1euxx = () => Promise.resolve().then(function () { return me_get$3; });
const _lazy_bnlIy7 = () => Promise.resolve().then(function () { return _id__delete$J; });
const _lazy_ACh_jl = () => Promise.resolve().then(function () { return _id__post$B; });
const _lazy_YMr1s5 = () => Promise.resolve().then(function () { return index_get$1b; });
const _lazy_2Iqz5U = () => Promise.resolve().then(function () { return index_post$Z; });
const _lazy_Ce5pch = () => Promise.resolve().then(function () { return _id__delete$H; });
const _lazy_1LOjc0 = () => Promise.resolve().then(function () { return _id__post$z; });
const _lazy_MI2Agr = () => Promise.resolve().then(function () { return index_get$19; });
const _lazy_hU1YbI = () => Promise.resolve().then(function () { return index_post$X; });
const _lazy_fFFweM = () => Promise.resolve().then(function () { return _id__delete$F; });
const _lazy_iUl0cz = () => Promise.resolve().then(function () { return _id__post$x; });
const _lazy_tWHXln = () => Promise.resolve().then(function () { return index_get$17; });
const _lazy_pn4knD = () => Promise.resolve().then(function () { return index_post$V; });
const _lazy_1Tw4gP = () => Promise.resolve().then(function () { return index_get$15; });
const _lazy_SoDqA8 = () => Promise.resolve().then(function () { return index_get$13; });
const _lazy_qgdT0s = () => Promise.resolve().then(function () { return _id__delete$D; });
const _lazy_YyWxld = () => Promise.resolve().then(function () { return _id__post$v; });
const _lazy_QC9ods = () => Promise.resolve().then(function () { return customers_post$1; });
const _lazy_TeDX8c = () => Promise.resolve().then(function () { return index_get$11; });
const _lazy_9sd3zi = () => Promise.resolve().then(function () { return index_post$T; });
const _lazy_0y4HxL = () => Promise.resolve().then(function () { return _id__delete$B; });
const _lazy_sNP2km = () => Promise.resolve().then(function () { return _id__get$f; });
const _lazy_jpAm6K = () => Promise.resolve().then(function () { return _id__post$t; });
const _lazy_QOVmXU = () => Promise.resolve().then(function () { return index_get$$; });
const _lazy_ZhJnzS = () => Promise.resolve().then(function () { return index_post$R; });
const _lazy_oI4yJe = () => Promise.resolve().then(function () { return _id__delete$z; });
const _lazy_mpZWld = () => Promise.resolve().then(function () { return convert_post$1; });
const _lazy_jF475Z = () => Promise.resolve().then(function () { return index_get$Z; });
const _lazy_nY2yLN = () => Promise.resolve().then(function () { return index_post$P; });
const _lazy_LN44es = () => Promise.resolve().then(function () { return index_get$X; });
const _lazy_xy7AiW = () => Promise.resolve().then(function () { return orders_get$3; });
const _lazy_vN5hoY = () => Promise.resolve().then(function () { return products_get$1; });
const _lazy_goE6S4 = () => Promise.resolve().then(function () { return setup_get$1; });
const _lazy_6AdnPb = () => Promise.resolve().then(function () { return _id__post$r; });
const _lazy_q2U9LZ = () => Promise.resolve().then(function () { return index_get$V; });
const _lazy_WndTwm = () => Promise.resolve().then(function () { return index_post$N; });
const _lazy_6TLK3M = () => Promise.resolve().then(function () { return products_post$1; });
const _lazy_AMDZvI = () => Promise.resolve().then(function () { return _id__post$p; });
const _lazy_26ufiP = () => Promise.resolve().then(function () { return index_get$T; });
const _lazy_z6FF1W = () => Promise.resolve().then(function () { return _id__delete$x; });
const _lazy_Wwl2Y4 = () => Promise.resolve().then(function () { return accept_post$1; });
const _lazy_FHcX3T = () => Promise.resolve().then(function () { return index_get$R; });
const _lazy_GbC_op = () => Promise.resolve().then(function () { return index_post$L; });
const _lazy_Ijy8mT = () => Promise.resolve().then(function () { return lookup_get$1; });
const _lazy_ecqiUh = () => Promise.resolve().then(function () { return _id__get$d; });
const _lazy_2cTxXk = () => Promise.resolve().then(function () { return allocate_post$1; });
const _lazy_EA5mxL = () => Promise.resolve().then(function () { return cancel_post$5; });
const _lazy_4S0Li0 = () => Promise.resolve().then(function () { return capture_post$1; });
const _lazy_vhdt5V = () => Promise.resolve().then(function () { return confirm_post$1; });
const _lazy__gRv2L = () => Promise.resolve().then(function () { return decline_post$1; });
const _lazy_6hwayV = () => Promise.resolve().then(function () { return index_post$J; });
const _lazy_K2gXVt = () => Promise.resolve().then(function () { return exchanges_post$1; });
const _lazy_MYx8FW = () => Promise.resolve().then(function () { return cancel_post$3; });
const _lazy_yREyXD = () => Promise.resolve().then(function () { return deliver_post$1; });
const _lazy_SpJ7By = () => Promise.resolve().then(function () { return ship_post$1; });
const _lazy_s0ssxL = () => Promise.resolve().then(function () { return index_post$H; });
const _lazy_iZljsj = () => Promise.resolve().then(function () { return notes_post$1; });
const _lazy_tDnBqG = () => Promise.resolve().then(function () { return payments_post$1; });
const _lazy_Zemryh = () => Promise.resolve().then(function () { return refund_post$1; });
const _lazy_F73lru = () => Promise.resolve().then(function () { return cancel_post$1; });
const _lazy_2JYMWJ = () => Promise.resolve().then(function () { return receive_post$1; });
const _lazy_tOxTtP = () => Promise.resolve().then(function () { return index_post$F; });
const _lazy_3Qbd94 = () => Promise.resolve().then(function () { return index_get$P; });
const _lazy_4NKDmr = () => Promise.resolve().then(function () { return index_get$N; });
const _lazy_R3NqAD = () => Promise.resolve().then(function () { return _provider__post$1; });
const _lazy_uCIdUN = () => Promise.resolve().then(function () { return test_post$3; });
const _lazy_hW7jsG = () => Promise.resolve().then(function () { return index_get$L; });
const _lazy_bDAGam = () => Promise.resolve().then(function () { return _id__delete$v; });
const _lazy_54TYRa = () => Promise.resolve().then(function () { return _id__get$b; });
const _lazy_eHRkv0 = () => Promise.resolve().then(function () { return _id__post$n; });
const _lazy_V8dwp6 = () => Promise.resolve().then(function () { return _priceId__delete$1; });
const _lazy_ruNEp0 = () => Promise.resolve().then(function () { return index_post$D; });
const _lazy_4vuVsB = () => Promise.resolve().then(function () { return index_get$J; });
const _lazy_T7k4mx = () => Promise.resolve().then(function () { return index_post$B; });
const _lazy_xaDrmk = () => Promise.resolve().then(function () { return _id__delete$t; });
const _lazy_iVQWuA = () => Promise.resolve().then(function () { return index_get$H; });
const _lazy_gqp74C = () => Promise.resolve().then(function () { return index_post$z; });
const _lazy_vN9Vdm = () => Promise.resolve().then(function () { return _id__delete$r; });
const _lazy_9GyftF = () => Promise.resolve().then(function () { return index_get$F; });
const _lazy_HEvBkp = () => Promise.resolve().then(function () { return index_post$x; });
const _lazy_QxMySk = () => Promise.resolve().then(function () { return _id__delete$p; });
const _lazy_8HwMdl = () => Promise.resolve().then(function () { return _id__get$9; });
const _lazy_FPV6uE = () => Promise.resolve().then(function () { return _id__post$l; });
const _lazy_I7gnhV = () => Promise.resolve().then(function () { return index_get$D; });
const _lazy_6TRPl9 = () => Promise.resolve().then(function () { return index_post$v; });
const _lazy_NmpPi4 = () => Promise.resolve().then(function () { return _id__delete$n; });
const _lazy_ttf3GD = () => Promise.resolve().then(function () { return _id__get$7; });
const _lazy_QiXd1m = () => Promise.resolve().then(function () { return _id__post$j; });
const _lazy_ftjSbJ = () => Promise.resolve().then(function () { return index_get$B; });
const _lazy_Tm4tzv = () => Promise.resolve().then(function () { return index_post$t; });
const _lazy_3ROWfv = () => Promise.resolve().then(function () { return _id__delete$l; });
const _lazy_ZB9alS = () => Promise.resolve().then(function () { return _id__post$h; });
const _lazy_u53ybW = () => Promise.resolve().then(function () { return taxRates_post$1; });
const _lazy_AZSROa = () => Promise.resolve().then(function () { return index_get$z; });
const _lazy_g2wvDg = () => Promise.resolve().then(function () { return index_post$r; });
const _lazy_CWsxNZ = () => Promise.resolve().then(function () { return _id__delete$j; });
const _lazy_Rebu4B = () => Promise.resolve().then(function () { return index_get$x; });
const _lazy_JwO0GC = () => Promise.resolve().then(function () { return index_post$p; });
const _lazy_gboKYp = () => Promise.resolve().then(function () { return index_get$v; });
const _lazy_dy3y84 = () => Promise.resolve().then(function () { return _id__post$f; });
const _lazy_i7o_Bw = () => Promise.resolve().then(function () { return index_get$t; });
const _lazy_9t6Z5_ = () => Promise.resolve().then(function () { return _id__delete$h; });
const _lazy_RsYpwW = () => Promise.resolve().then(function () { return _id__post$d; });
const _lazy_mXSrMq = () => Promise.resolve().then(function () { return index_get$r; });
const _lazy_0A7opi = () => Promise.resolve().then(function () { return index_post$n; });
const _lazy_HkZC9h = () => Promise.resolve().then(function () { return _id__delete$f; });
const _lazy_aWBoPW = () => Promise.resolve().then(function () { return _id__post$b; });
const _lazy_lpR6LH = () => Promise.resolve().then(function () { return _id__delete$d; });
const _lazy_K0gX8s = () => Promise.resolve().then(function () { return _id__post$9; });
const _lazy_MWMKDZ = () => Promise.resolve().then(function () { return index_get$p; });
const _lazy_VAicSB = () => Promise.resolve().then(function () { return index_post$l; });
const _lazy_KifU3L = () => Promise.resolve().then(function () { return _id__delete$b; });
const _lazy_TlK4Tb = () => Promise.resolve().then(function () { return index_get$n; });
const _lazy_MDqf6a = () => Promise.resolve().then(function () { return index_post$j; });
const _lazy_GmrRjt = () => Promise.resolve().then(function () { return analytics_get$1; });
const _lazy_sNQALx = () => Promise.resolve().then(function () { return nav_get$1; });
const _lazy_9vzLia = () => Promise.resolve().then(function () { return orders_get$1; });
const _lazy_rlBMMu = () => Promise.resolve().then(function () { return _id__delete$9; });
const _lazy_t4bx3C = () => Promise.resolve().then(function () { return _id__post$7; });
const _lazy_KtOk9M = () => Promise.resolve().then(function () { return serviceZones_post$1; });
const _lazy_v4ELpa = () => Promise.resolve().then(function () { return index_get$l; });
const _lazy_yiJ9It = () => Promise.resolve().then(function () { return index_post$h; });
const _lazy_aZKlbp = () => Promise.resolve().then(function () { return index_get$j; });
const _lazy_Pdmuia = () => Promise.resolve().then(function () { return index_post$f; });
const _lazy_qCLomH = () => Promise.resolve().then(function () { return _id__delete$7; });
const _lazy_yxuujB = () => Promise.resolve().then(function () { return _id__post$5; });
const _lazy_BAUsoF = () => Promise.resolve().then(function () { return index_post$d; });
const _lazy_1IIxH2 = () => Promise.resolve().then(function () { return _id__delete$5; });
const _lazy_bStELb = () => Promise.resolve().then(function () { return _id__patch$3; });
const _lazy_pVAZvD = () => Promise.resolve().then(function () { return index_get$h; });
const _lazy_CSR2j3 = () => Promise.resolve().then(function () { return me_patch$3; });
const _lazy_BxycQQ = () => Promise.resolve().then(function () { return index_get$f; });
const _lazy_plitkW = () => Promise.resolve().then(function () { return _id__delete$3; });
const _lazy_QCXsMv = () => Promise.resolve().then(function () { return _id__post$3; });
const _lazy_cgapVo = () => Promise.resolve().then(function () { return deliveries_get$1; });
const _lazy_FoFt44 = () => Promise.resolve().then(function () { return test_post$1; });
const _lazy_qI798Q = () => Promise.resolve().then(function () { return retry_post$1; });
const _lazy_Ndljpl = () => Promise.resolve().then(function () { return index_get$d; });
const _lazy_AkOJt4 = () => Promise.resolve().then(function () { return index_post$b; });
const _lazy_cqKxD7 = () => Promise.resolve().then(function () { return cartExpiry_get$1; });
const _lazy_2ACG7P = () => Promise.resolve().then(function () { return reservationRelease_get$1; });
const _lazy_i4F83f = () => Promise.resolve().then(function () { return webhookRetry_get$1; });
const _lazy_ukijGj = () => Promise.resolve().then(function () { return docs_get$1; });
const _lazy_STDx9c = () => Promise.resolve().then(function () { return login_post$1; });
const _lazy_hZkJnt = () => Promise.resolve().then(function () { return logout_post$1; });
const _lazy_0MTa__ = () => Promise.resolve().then(function () { return _id__get$5; });
const _lazy_ImL0_U = () => Promise.resolve().then(function () { return _id__post$1; });
const _lazy_SKDj8y = () => Promise.resolve().then(function () { return complete_post$1; });
const _lazy_Sk5nMO = () => Promise.resolve().then(function () { return _lineId__delete$1; });
const _lazy_UriSOm = () => Promise.resolve().then(function () { return _lineId__post$1; });
const _lazy_7J8wxb = () => Promise.resolve().then(function () { return index_post$9; });
const _lazy_lwLNZB = () => Promise.resolve().then(function () { return paymentSessions_post$1; });
const _lazy_q9SpzG = () => Promise.resolve().then(function () { return _code__delete$1; });
const _lazy_SWRMdb = () => Promise.resolve().then(function () { return index_post$7; });
const _lazy_1am7gN = () => Promise.resolve().then(function () { return shippingMethods_post$1; });
const _lazy_lUmwQY = () => Promise.resolve().then(function () { return shippingOptions_get$1; });
const _lazy_gVpF9D = () => Promise.resolve().then(function () { return index_post$5; });
const _lazy_Ei6Ted = () => Promise.resolve().then(function () { return index_get$b; });
const _lazy_2sSQ7o = () => Promise.resolve().then(function () { return _handle__get$3; });
const _lazy_LWIhzQ = () => Promise.resolve().then(function () { return index_get$9; });
const _lazy_p8Ke2V = () => Promise.resolve().then(function () { return index_post$3; });
const _lazy_2hUkHo = () => Promise.resolve().then(function () { return me_get$1; });
const _lazy_trUS8_ = () => Promise.resolve().then(function () { return me_patch$1; });
const _lazy_4qhvqI = () => Promise.resolve().then(function () { return _id__delete$1; });
const _lazy_8JjEQx = () => Promise.resolve().then(function () { return _id__patch$1; });
const _lazy_oMPJuJ = () => Promise.resolve().then(function () { return index_get$7; });
const _lazy_NWcFyb = () => Promise.resolve().then(function () { return index_post$1; });
const _lazy_rJQjew = () => Promise.resolve().then(function () { return _id__get$3; });
const _lazy_JAcbdn = () => Promise.resolve().then(function () { return index_get$5; });
const _lazy_Zm5zN1 = () => Promise.resolve().then(function () { return _id__get$1; });
const _lazy_42ysNN = () => Promise.resolve().then(function () { return lookup_post$1; });
const _lazy_ebkSir = () => Promise.resolve().then(function () { return _handle__get$1; });
const _lazy_Z1EC78 = () => Promise.resolve().then(function () { return reviews_get$1; });
const _lazy_hS_gM9 = () => Promise.resolve().then(function () { return reviews_post$1; });
const _lazy_p9zUJC = () => Promise.resolve().then(function () { return index_get$3; });
const _lazy_kq6NSE = () => Promise.resolve().then(function () { return index_get$1; });
const _lazy_Uqs_Oj = () => Promise.resolve().then(function () { return paystack_post$1; });
const _lazy_psSSE1 = () => Promise.resolve().then(function () { return stripe_post$1; });
const _lazy_6Yth8Y = () => Promise.resolve().then(function () { return renderer$1; });
const _lazy_wZewZZ = () => Promise.resolve().then(function () { return errorChannel; });

const handlers = [
  { route: '', handler: _UvQB9F, lazy: false, middleware: true, method: undefined },
  { route: '', handler: _MyYbPK, lazy: false, middleware: true, method: undefined },
  { route: '/api/**:path', handler: _lazy_we0pBI, lazy: true, middleware: false, method: undefined },
  { route: '/api/admin/api-keys/:id', handler: _lazy_BQQUHg, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/api-keys/:id', handler: _lazy_ltOOI0, lazy: true, middleware: false, method: "patch" },
  { route: '/api/admin/api-keys/:id/revoke', handler: _lazy_qtPUzf, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/api-keys', handler: _lazy_0eD5I8, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/api-keys', handler: _lazy_Xle_Kh, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/audit-logs', handler: _lazy_gvUUsb, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/auth/login', handler: _lazy_3G0Nrr, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/auth/logout', handler: _lazy_k9vOrR, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/auth/me', handler: _lazy_T1euxx, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/campaigns/:id', handler: _lazy_bnlIy7, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/campaigns/:id', handler: _lazy_ACh_jl, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/campaigns', handler: _lazy_YMr1s5, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/campaigns', handler: _lazy_2Iqz5U, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/categories/:id', handler: _lazy_Ce5pch, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/categories/:id', handler: _lazy_1LOjc0, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/categories', handler: _lazy_MI2Agr, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/categories', handler: _lazy_hU1YbI, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/collections/:id', handler: _lazy_fFFweM, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/collections/:id', handler: _lazy_iUl0cz, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/collections', handler: _lazy_tWHXln, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/collections', handler: _lazy_pn4knD, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/countries', handler: _lazy_1Tw4gP, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/currencies', handler: _lazy_SoDqA8, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/customer-groups/:id', handler: _lazy_qgdT0s, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/customer-groups/:id', handler: _lazy_YyWxld, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/customer-groups/:id/customers', handler: _lazy_QC9ods, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/customer-groups', handler: _lazy_TeDX8c, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/customer-groups', handler: _lazy_9sd3zi, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/customers/:id', handler: _lazy_0y4HxL, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/customers/:id', handler: _lazy_sNP2km, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/customers/:id', handler: _lazy_jpAm6K, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/customers', handler: _lazy_QOVmXU, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/customers', handler: _lazy_ZhJnzS, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/draft-orders/:id', handler: _lazy_oI4yJe, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/draft-orders/:id/convert', handler: _lazy_mpZWld, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/draft-orders', handler: _lazy_jF475Z, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/draft-orders', handler: _lazy_nY2yLN, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/exchanges', handler: _lazy_LN44es, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/exports/orders', handler: _lazy_xy7AiW, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/exports/products', handler: _lazy_vN5hoY, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/fulfillment/setup', handler: _lazy_goE6S4, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/gift-cards/:id', handler: _lazy_6AdnPb, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/gift-cards', handler: _lazy_q2U9LZ, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/gift-cards', handler: _lazy_WndTwm, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/imports/products', handler: _lazy_6TLK3M, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/inventory/:id', handler: _lazy_AMDZvI, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/inventory', handler: _lazy_26ufiP, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/invites/:id', handler: _lazy_z6FF1W, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/invites/accept', handler: _lazy_Wwl2Y4, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/invites', handler: _lazy_FHcX3T, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/invites', handler: _lazy_GbC_op, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/invites/lookup', handler: _lazy_Ijy8mT, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/orders/:id', handler: _lazy_ecqiUh, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/orders/:id/allocate', handler: _lazy_2cTxXk, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/cancel', handler: _lazy_EA5mxL, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/capture', handler: _lazy_4S0Li0, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/edits/:cid/confirm', handler: _lazy_vhdt5V, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/edits/:cid/decline', handler: _lazy__gRv2L, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/edits', handler: _lazy_6hwayV, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/exchanges', handler: _lazy_K2gXVt, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/fulfillments/:fid/cancel', handler: _lazy_MYx8FW, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/fulfillments/:fid/deliver', handler: _lazy_yREyXD, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/fulfillments/:fid/ship', handler: _lazy_SpJ7By, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/fulfillments', handler: _lazy_s0ssxL, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/notes', handler: _lazy_iZljsj, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/payments', handler: _lazy_tDnBqG, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/refund', handler: _lazy_Zemryh, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/returns/:rid/cancel', handler: _lazy_F73lru, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/returns/:rid/receive', handler: _lazy_2JYMWJ, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders/:id/returns', handler: _lazy_tOxTtP, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/orders', handler: _lazy_3Qbd94, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/payment-providers', handler: _lazy_4NKDmr, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/payment-settings/:provider', handler: _lazy_R3NqAD, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/payment-settings/:provider/test', handler: _lazy_uCIdUN, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/payment-settings', handler: _lazy_hW7jsG, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/price-lists/:id', handler: _lazy_bDAGam, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/price-lists/:id', handler: _lazy_54TYRa, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/price-lists/:id', handler: _lazy_eHRkv0, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/price-lists/:id/prices/:priceId', handler: _lazy_V8dwp6, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/price-lists/:id/prices', handler: _lazy_ruNEp0, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/price-lists', handler: _lazy_4vuVsB, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/price-lists', handler: _lazy_T7k4mx, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/product-tags/:id', handler: _lazy_xaDrmk, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/product-tags', handler: _lazy_iVQWuA, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/product-tags', handler: _lazy_gqp74C, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/product-types/:id', handler: _lazy_vN9Vdm, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/product-types', handler: _lazy_9GyftF, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/product-types', handler: _lazy_HEvBkp, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/products/:id', handler: _lazy_QxMySk, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/products/:id', handler: _lazy_8HwMdl, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/products/:id', handler: _lazy_FPV6uE, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/products', handler: _lazy_I7gnhV, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/products', handler: _lazy_6TRPl9, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/promotions/:id', handler: _lazy_NmpPi4, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/promotions/:id', handler: _lazy_ttf3GD, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/promotions/:id', handler: _lazy_QiXd1m, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/promotions', handler: _lazy_ftjSbJ, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/promotions', handler: _lazy_Tm4tzv, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/regions/:id', handler: _lazy_3ROWfv, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/regions/:id', handler: _lazy_ZB9alS, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/regions/:id/tax-rates', handler: _lazy_u53ybW, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/regions', handler: _lazy_AZSROa, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/regions', handler: _lazy_g2wvDg, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/return-reasons/:id', handler: _lazy_CWsxNZ, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/return-reasons', handler: _lazy_Rebu4B, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/return-reasons', handler: _lazy_JwO0GC, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/returns', handler: _lazy_gboKYp, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/reviews/:id', handler: _lazy_dy3y84, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/reviews', handler: _lazy_i7o_Bw, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/sales-channels/:id', handler: _lazy_9t6Z5_, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/sales-channels/:id', handler: _lazy_RsYpwW, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/sales-channels', handler: _lazy_mXSrMq, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/sales-channels', handler: _lazy_0A7opi, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/service-zones/:id', handler: _lazy_HkZC9h, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/service-zones/:id', handler: _lazy_aWBoPW, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/shipping-options/:id', handler: _lazy_lpR6LH, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/shipping-options/:id', handler: _lazy_K0gX8s, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/shipping-options', handler: _lazy_MWMKDZ, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/shipping-options', handler: _lazy_VAicSB, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/shipping-profiles/:id', handler: _lazy_KifU3L, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/shipping-profiles', handler: _lazy_TlK4Tb, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/shipping-profiles', handler: _lazy_MDqf6a, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/stats/analytics', handler: _lazy_GmrRjt, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/stats/nav', handler: _lazy_sNQALx, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/stats/orders', handler: _lazy_9vzLia, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/stock-locations/:id', handler: _lazy_rlBMMu, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/stock-locations/:id', handler: _lazy_t4bx3C, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/stock-locations/:id/service-zones', handler: _lazy_KtOk9M, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/stock-locations', handler: _lazy_v4ELpa, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/stock-locations', handler: _lazy_yiJ9It, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/store', handler: _lazy_aZKlbp, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/store', handler: _lazy_Pdmuia, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/tax-rates/:id', handler: _lazy_qCLomH, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/tax-rates/:id', handler: _lazy_yxuujB, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/uploads', handler: _lazy_BAUsoF, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/users/:id', handler: _lazy_1IIxH2, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/users/:id', handler: _lazy_bStELb, lazy: true, middleware: false, method: "patch" },
  { route: '/api/admin/users', handler: _lazy_pVAZvD, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/users/me', handler: _lazy_CSR2j3, lazy: true, middleware: false, method: "patch" },
  { route: '/api/admin/variants', handler: _lazy_BxycQQ, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/webhooks/:id', handler: _lazy_plitkW, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/webhooks/:id', handler: _lazy_QCXsMv, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/webhooks/:id/deliveries', handler: _lazy_cgapVo, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/webhooks/:id/test', handler: _lazy_FoFt44, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/webhooks/deliveries/:id/retry', handler: _lazy_qI798Q, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/webhooks', handler: _lazy_Ndljpl, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/webhooks', handler: _lazy_AkOJt4, lazy: true, middleware: false, method: "post" },
  { route: '/api/cron/cart-expiry', handler: _lazy_cqKxD7, lazy: true, middleware: false, method: "get" },
  { route: '/api/cron/reservation-release', handler: _lazy_2ACG7P, lazy: true, middleware: false, method: "get" },
  { route: '/api/cron/webhook-retry', handler: _lazy_i4F83f, lazy: true, middleware: false, method: "get" },
  { route: '/api/docs', handler: _lazy_ukijGj, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/auth/login', handler: _lazy_STDx9c, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/auth/logout', handler: _lazy_hZkJnt, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id', handler: _lazy_0MTa__, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/carts/:id', handler: _lazy_ImL0_U, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/complete', handler: _lazy_SKDj8y, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/line-items/:lineId', handler: _lazy_Sk5nMO, lazy: true, middleware: false, method: "delete" },
  { route: '/api/store/carts/:id/line-items/:lineId', handler: _lazy_UriSOm, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/line-items', handler: _lazy_7J8wxb, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/payment-sessions', handler: _lazy_lwLNZB, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/promotions/:code', handler: _lazy_q9SpzG, lazy: true, middleware: false, method: "delete" },
  { route: '/api/store/carts/:id/promotions', handler: _lazy_SWRMdb, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/shipping-methods', handler: _lazy_1am7gN, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/carts/:id/shipping-options', handler: _lazy_lUmwQY, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/carts', handler: _lazy_gVpF9D, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/categories', handler: _lazy_Ei6Ted, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/collections/:handle', handler: _lazy_2sSQ7o, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/collections', handler: _lazy_LWIhzQ, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/customers', handler: _lazy_p8Ke2V, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/customers/me', handler: _lazy_2hUkHo, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/customers/me', handler: _lazy_trUS8_, lazy: true, middleware: false, method: "patch" },
  { route: '/api/store/customers/me/addresses/:id', handler: _lazy_4qhvqI, lazy: true, middleware: false, method: "delete" },
  { route: '/api/store/customers/me/addresses/:id', handler: _lazy_8JjEQx, lazy: true, middleware: false, method: "patch" },
  { route: '/api/store/customers/me/addresses', handler: _lazy_oMPJuJ, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/customers/me/addresses', handler: _lazy_NWcFyb, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/customers/me/orders/:id', handler: _lazy_rJQjew, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/customers/me/orders', handler: _lazy_JAcbdn, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/orders/:id', handler: _lazy_Zm5zN1, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/orders/lookup', handler: _lazy_42ysNN, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/products/:handle', handler: _lazy_ebkSir, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/products/:handle/reviews', handler: _lazy_Z1EC78, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/products/:handle/reviews', handler: _lazy_hS_gM9, lazy: true, middleware: false, method: "post" },
  { route: '/api/store/products', handler: _lazy_p9zUJC, lazy: true, middleware: false, method: "get" },
  { route: '/api/store/regions', handler: _lazy_kq6NSE, lazy: true, middleware: false, method: "get" },
  { route: '/api/webhooks/paystack', handler: _lazy_Uqs_Oj, lazy: true, middleware: false, method: "post" },
  { route: '/api/webhooks/stripe', handler: _lazy_psSSE1, lazy: true, middleware: false, method: "post" },
  { route: '/__nuxt_error', handler: _lazy_6Yth8Y, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_dev__/error/**', handler: _lazy_wZewZZ, lazy: true, middleware: false, method: undefined },
  { route: '/api/_auth/session', handler: _szpR27, lazy: false, middleware: false, method: "delete" },
  { route: '/api/_auth/session', handler: _ZFdThv, lazy: false, middleware: false, method: "get" },
  { route: '/__nuxt_island/**', handler: handler$1, lazy: false, middleware: false, method: undefined },
  { route: '/_ipx/**', handler: _u8L09x, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_6Yth8Y, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig$1();
  const hooks = createHooks$1();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig$1();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const scheduledTasks = false;

const tasks = {
  "cart:expiry": {
          meta: {
            description: "",
          },
          resolve: () => Promise.resolve().then(function () { return expiry$1; }).then(r => r.default || r),
        },
"reservation:release": {
          meta: {
            description: "",
          },
          resolve: () => Promise.resolve().then(function () { return release$1; }).then(r => r.default || r),
        },
"webhook:retry": {
          meta: {
            description: "",
          },
          resolve: () => Promise.resolve().then(function () { return retry$1; }).then(r => r.default || r),
        }
};

function defineTask(def) {
  if (typeof def.run !== "function") {
    def.run = () => {
      throw new TypeError("Task must implement a `run` method!");
    };
  }
  return def;
}
const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError$2({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError$2({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

if (!globalThis.crypto) {
  globalThis.crypto = nodeCrypto.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeListener(nitroApp.h3App));
let listener;
const upgradedSockets = /* @__PURE__ */ new Set();
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler$1(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler$1(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      listener = server.listen(useRandomPort ? 0 : getSocketAddress(), () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "localhost", port: address?.port }
        });
        resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server.closeAllConnections?.();
  for (const socket of upgradedSockets) {
    socket.destroy();
  }
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

const errorChannel$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  ERROR_CHANNEL_BROADCAST: ERROR_CHANNEL_BROADCAST,
  ERROR_CHANNEL_ENV: ERROR_CHANNEL_ENV,
  clearErrorReport: clearErrorReport,
  createErrorReport: createErrorReport,
  getErrorChannelPath: getErrorChannelPath,
  observeDevError: observeDevError,
  publishDevLog: publishDevLog,
  publishDevProgress: publishDevProgress,
  publishErrorReport: publishErrorReport,
  serializeErrorCause: serializeErrorCause,
  shouldForwardReports: shouldForwardReports,
  useErrorChannel: useErrorChannel
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/renderer/error-template.ts
const _messages = {
	"appName": "Nuxt",
	"status": 500,
	"statusText": "Internal server error",
	"description": "This page is temporarily unavailable.",
	"refresh": "Refresh this page"
};
const template = (messages) => {
	messages = {
		..._messages,
		...messages
	};
	return "<!DOCTYPE html><html lang=\"en\"><head><title>" + escapeHtml(messages.status) + " - " + escapeHtml(messages.statusText) + " | " + escapeHtml(messages.appName) + "</title><meta charset=\"utf-8\"><meta content=\"width=device-width,initial-scale=1,minimum-scale=1\" name=\"viewport\"><style>*,:after,:before{box-sizing:border-box;border-style:solid;border-width:0;border-color:var(--un-default-border-color,#e5e7eb);--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 #0000;--un-ring-shadow:0 0 #0000;--un-shadow-inset: ;--un-shadow:0 0 #0000;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:#93c5fd80;--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }:after,:before{--un-content:\"\"}html{-webkit-text-size-adjust:100%;tab-size:4;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}body{line-height:inherit;margin:0}h1,h2{font-size:inherit;font-weight:inherit}h1,h2,p{margin:0}.grid{display:grid}.mb-2{margin-bottom:.5rem}.mb-4{margin-bottom:1rem}.max-w-520px{max-width:520px}.min-h-screen{min-height:100vh}.place-content-center{place-content:center}.overflow-hidden{overflow:hidden}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-2{padding-left:.5rem;padding-right:.5rem}.text-center{text-align:center}.text-\\[56px\\]{font-size:56px}.text-2xl{font-size:1.5rem;line-height:2rem}.text-neutral-500{--un-text-opacity:1;color:rgb(115 115 115/var(--un-text-opacity))}.text-neutral-950{--un-text-opacity:1;color:rgb(10 10 10/var(--un-text-opacity))}.font-medium{font-weight:500}.font-semibold{font-weight:600}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.tabular-nums{--un-numeric-spacing:tabular-nums;font-variant-numeric:var(--un-ordinal) var(--un-slashed-zero) var(--un-numeric-figure) var(--un-numeric-spacing) var(--un-numeric-fraction)}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media(prefers-color-scheme:dark){.dark\\:bg-neutral-950{--un-bg-opacity:1;background-color:rgb(10 10 10/var(--un-bg-opacity))}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media(width>=640px){.sm\\:text-\\[72px\\]{font-size:72px}.sm\\:text-3xl{font-size:1.875rem;line-height:2.25rem}}</style></head><body class=\"antialiased bg-white dark:bg-neutral-950 dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-neutral-950 tracking-wide\"><div class=\"max-w-520px text-center\"><h1 class=\"font-medium leading-none mb-4 sm:text-[72px] tabular-nums text-[56px]\">" + escapeHtml(messages.status) + "</h1><h2 class=\"font-semibold mb-2 sm:text-3xl text-2xl\">" + escapeHtml(messages.statusText) + "</h2><p class=\"mb-4 px-2 text-md text-neutral-500\">" + escapeHtml(messages.description) + "</p></div></body></html>";
};

const errorTemplate = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template
}, Symbol.toStringTag, { value: 'Module' }));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: viteNodeEntry_mjs
}, Symbol.toStringTag, { value: 'Module' }));

const manifest = () => viteNodeFetch.getManifest();

const manifest$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: manifest
}, Symbol.toStringTag, { value: 'Module' }));

const styles = {};
const inlinedCSS = {};

const styles$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: styles,
  inlinedCSS: inlinedCSS
}, Symbol.toStringTag, { value: 'Module' }));

function zodDetails(err) {
  return err.issues.map((i) => ({ path: i.path.join("."), message: i.message }));
}
function toErrorBody(event, err) {
  var _a, _b;
  let status = 500;
  let body = { code: "internal_error", message: "Something went wrong" };
  if (err instanceof ApiError) {
    status = err.statusCode;
    body = { code: err.code, message: err.message, details: err.details };
  } else if (err instanceof ZodError) {
    status = 400;
    body = { code: "validation_error", message: "Request is invalid", details: zodDetails(err) };
  } else if (isError(err)) {
    status = err.statusCode;
    const data = (_a = err.data) != null ? _a : {};
    body = { code: (_b = data.code) != null ? _b : codeForStatus(status), message: err.statusMessage || err.message, details: data.details };
  } else {
    console.error("[api]", event.method, event.path, err);
  }
  if (status >= 500 && !(err instanceof ApiError)) console.error("[api]", event.method, event.path, err);
  setResponseStatus(event, status);
  if (body.details === void 0) delete body.details;
  return body;
}
function codeForStatus(status) {
  var _a;
  return (_a = { 400: "invalid_request", 401: "unauthorized", 403: "forbidden", 404: "not_found", 405: "method_not_allowed", 409: "conflict", 413: "payload_too_large", 415: "unsupported_media_type", 422: "unprocessable", 429: "rate_limited" }[status]) != null ? _a : status >= 500 ? "internal_error" : "error";
}
function defineApiHandler(fn) {
  return defineEventHandler$1(async (event) => {
    try {
      return await fn(event);
    } catch (err) {
      return toErrorBody(event, err);
    }
  });
}
function defineValidatedHandler(schemas, fn) {
  return defineApiHandler(async (event) => {
    var _a;
    const input = {
      body: schemas.body ? schemas.body.parse((_a = await readBody(event).catch(() => void 0)) != null ? _a : {}) : void 0,
      query: schemas.query ? schemas.query.parse(getQuery$1(event)) : void 0,
      params: schemas.params ? schemas.params.parse(getRouterParams(event, { decode: true })) : void 0
    };
    return fn(event, input);
  });
}
function listResponse(data, count, limit, offset) {
  return { data, count, limit, offset };
}

const ____path_ = defineApiHandler(() => {
  throw apiError(404, "not_found", "No such API route");
});

const ____path_$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: ____path_
}, Symbol.toStringTag, { value: 'Module' }));

const sha256 = (value) => createHash("sha256").update(value).digest("hex");
function randomToken(prefix = "", bytes = 24) {
  return `${prefix}${randomBytes(bytes).toString("base64url")}`;
}
function safeEqual(a, b) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
function redact(token) {
  return `${token.slice(0, 3)}\u2026${token.slice(-4)}`;
}

const USER_ROLES = ["owner", "admin", "member"];
const RANK = { member: 1, admin: 2, owner: 3 };
function hasRole(role, min) {
  return RANK[role] >= RANK[min];
}
function canAssignRole(actor, target) {
  if (actor === "owner") return true;
  if (actor === "admin") return target !== "owner";
  return false;
}

const SECRET_KEY_ROLE = "admin";
function bearer(event) {
  const header = getHeader(event, "authorization");
  const m = header && /^Bearer\s+(\S+)$/i.exec(header);
  return m ? m[1] : null;
}
async function adminFromSecretKey(token) {
  const db = useDb();
  const [key] = await db.select({ id: apiKey.id }).from(apiKey).where(and(eq(apiKey.token, sha256(token)), eq(apiKey.type, "secret"), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt)));
  if (!key) return null;
  await db.update(apiKey).set({ lastUsedAt: /* @__PURE__ */ new Date() }).where(eq(apiKey.id, key.id));
  return { type: "api_key", id: key.id, role: SECRET_KEY_ROLE };
}
async function readSession(event) {
  var _a;
  const name = (_a = useRuntimeConfig$1().session.name) != null ? _a : "nuxt-session";
  if (!getCookie$2(event, name)) return null;
  return getUserSession(event);
}
async function adminFromSession(event) {
  const session = await readSession(event);
  if (!session) return null;
  if (!session.admin) return null;
  const [row] = await useDb().select({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role }).from(user).where(and(eq(user.id, session.admin.id), isNull(user.deletedAt)));
  if (!row) return null;
  return { type: "user", id: row.id, email: row.email, name: fullName(row.firstName, row.lastName), role: row.role };
}
async function requireAdmin(event, minRole = "member") {
  var _a;
  let actor = event.context.admin;
  if (!actor) {
    const token = bearer(event);
    actor = (_a = token ? await adminFromSecretKey(token) : await adminFromSession(event)) != null ? _a : void 0;
    if (!actor) throw apiError(401, "unauthorized", "Sign in to continue");
    event.context.admin = actor;
  }
  if (!hasRole(actor.role, minRole)) {
    throw apiError(403, "forbidden", `This action needs the ${minRole} role`);
  }
  return actor;
}
async function getCustomer(event) {
  if (event.context.customer !== void 0) return event.context.customer;
  const session = await readSession(event);
  let actor = null;
  if (session == null ? void 0 : session.customer) {
    const [row] = await useDb().select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName }).from(customer).where(and(eq(customer.id, session.customer.id), eq(customer.hasAccount, true), isNull(customer.deletedAt)));
    if (row) actor = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) };
  }
  event.context.customer = actor;
  return actor;
}
async function requireCustomer(event) {
  const actor = await getCustomer(event);
  if (!actor) throw apiError(401, "unauthorized", "Sign in to continue");
  return actor;
}
async function requirePublishableKey(event) {
  if (event.context.publishable) return event.context.publishable;
  const token = getHeader(event, "x-publishable-api-key");
  if (!token) throw apiError(401, "publishable_key_required", "Missing x-publishable-api-key header");
  const rows = await useDb().select({ keyId: apiKey.id, salesChannelId: apiKeySalesChannel.salesChannelId, disabled: salesChannel.isDisabled }).from(apiKey).leftJoin(apiKeySalesChannel, eq(apiKeySalesChannel.apiKeyId, apiKey.id)).leftJoin(salesChannel, eq(salesChannel.id, apiKeySalesChannel.salesChannelId)).where(and(eq(apiKey.token, token), eq(apiKey.type, "publishable"), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt)));
  if (!rows.length) throw apiError(401, "invalid_publishable_key", "Publishable API key is invalid or revoked");
  const scope = {
    keyId: rows[0].keyId,
    salesChannelIds: rows.filter((r) => r.salesChannelId && !r.disabled).map((r) => r.salesChannelId)
  };
  if (!scope.salesChannelIds.length) throw apiError(400, "no_sales_channel", "Publishable key has no enabled sales channel");
  event.context.publishable = scope;
  return scope;
}
function fullName(first, last) {
  const n = [first, last].filter(Boolean).join(" ").trim();
  return n || null;
}
async function setSessionActor(event, key, value) {
  const current = await getUserSession(event);
  const next = { admin: current.admin, customer: current.customer, [key]: value != null ? value : void 0 };
  if (!next.admin && !next.customer) {
    await clearUserSession(event);
    return;
  }
  await replaceUserSession(event, { admin: next.admin, customer: next.customer, loggedInAt: Date.now() });
}

async function audit(event, actor, action, resourceType, resourceId, data) {
  var _a;
  await useDb().insert(auditLog).values({
    actorType: actor.type,
    actorId: actor.id,
    action,
    resourceType,
    resourceId,
    data,
    ip: (_a = getRequestIP(event, { xForwardedFor: true })) != null ? _a : null
  });
}

const listQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  order: z.string().max(64).optional(),
  q: z.string().trim().max(200).optional()
});
const idParamSchema = z.object({ id: z.string().min(1).max(64) });
const emailSchema = z.string().trim().toLowerCase().email().max(254);
const passwordSchema = z.string().min(8, "Use at least 8 characters").max(200);
const addressSchema = z.object({
  firstName: z.string().trim().max(100).nullish(),
  lastName: z.string().trim().max(100).nullish(),
  company: z.string().trim().max(200).nullish(),
  address1: z.string().trim().max(200).nullish(),
  address2: z.string().trim().max(200).nullish(),
  city: z.string().trim().max(100).nullish(),
  province: z.string().trim().max(100).nullish(),
  postalCode: z.string().trim().max(20).nullish(),
  countryCode: z.string().trim().toLowerCase().length(2).nullish(),
  phone: z.string().trim().max(32).nullish()
});

const _id__delete$K = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(apiKey).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(apiKey.id, params.id), isNotNull(apiKey.revokedAt), isNull(apiKey.deletedAt))).returning({ id: apiKey.id });
  if (!row) throw conflict("Revoke the key before deleting it");
  await audit(event, actor, "api_key.deleted", "api_key", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$L = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$K
}, Symbol.toStringTag, { value: 'Module' }));

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password").max(200)
});
const inviteCreateSchema = z.object({
  email: emailSchema,
  role: z.enum(USER_ROLES).default("member")
});
const inviteAcceptSchema = z.object({
  token: z.string().min(20).max(200),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().max(100).optional(),
  password: passwordSchema
});
const userUpdateSchema = z.object({
  role: z.enum(USER_ROLES).optional(),
  firstName: z.string().trim().max(100).optional(),
  lastName: z.string().trim().max(100).optional()
});
const profileUpdateSchema = z.object({
  firstName: z.string().trim().max(100).optional(),
  lastName: z.string().trim().max(100).optional(),
  currentPassword: z.string().max(200).optional(),
  newPassword: passwordSchema.optional()
}).refine((v) => !v.newPassword || v.currentPassword, {
  message: "Enter your current password",
  path: ["currentPassword"]
});
const apiKeyCreateSchema = z.object({
  title: z.string().trim().min(1).max(100),
  type: z.enum(["publishable", "secret"]),
  salesChannelIds: z.array(z.string()).max(50).optional()
});
const apiKeyUpdateSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  salesChannelIds: z.array(z.string()).max(50).optional()
});
const customerRegisterSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().max(100).optional(),
  phone: z.string().trim().max(32).optional()
});
const customerUpdateSchema = z.object({
  firstName: z.string().trim().min(1).max(100).optional(),
  lastName: z.string().trim().max(100).nullish(),
  phone: z.string().trim().max(32).nullish()
});
const customerAddressSchema = addressSchema.extend({
  label: z.string().trim().max(50).nullish(),
  isDefaultShipping: z.boolean().optional(),
  isDefaultBilling: z.boolean().optional()
});

const _id__patch$4 = defineValidatedHandler({ params: idParamSchema, body: apiKeyUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const updated = await useTx(async (tx) => {
    const [row] = await tx.update(apiKey).set({ title: body.title }).where(and(eq(apiKey.id, params.id), isNull(apiKey.deletedAt))).returning({ id: apiKey.id, type: apiKey.type, title: apiKey.title });
    if (!row) throw notFound("API key");
    if (body.salesChannelIds) {
      if (row.type !== "publishable") throw badRequest("Only publishable keys have sales channels");
      await tx.delete(apiKeySalesChannel).where(eq(apiKeySalesChannel.apiKeyId, row.id));
      if (body.salesChannelIds.length) {
        await tx.insert(apiKeySalesChannel).values(body.salesChannelIds.map((salesChannelId) => ({ apiKeyId: row.id, salesChannelId })));
      }
    }
    return row;
  });
  await audit(event, actor, "api_key.updated", "api_key", params.id);
  return { apiKey: updated };
});

const _id__patch$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__patch$4
}, Symbol.toStringTag, { value: 'Module' }));

const revoke_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(apiKey).set({ revokedAt: /* @__PURE__ */ new Date(), revokedBy: actor.id }).where(and(eq(apiKey.id, params.id), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt))).returning({ id: apiKey.id, revokedAt: apiKey.revokedAt });
  if (!row) throw notFound("Active API key");
  await audit(event, actor, "api_key.revoked", "api_key", params.id);
  return { apiKey: row };
});

const revoke_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: revoke_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$1e = defineValidatedHandler({ query: z.object({ type: z.enum(["publishable", "secret"]) }) }, async (event, { query }) => {
  await requireAdmin(event);
  const db = useDb();
  const keys = await db.select({ id: apiKey.id, title: apiKey.title, type: apiKey.type, token: apiKey.token, redacted: apiKey.redacted, lastUsedAt: apiKey.lastUsedAt, revokedAt: apiKey.revokedAt, createdAt: apiKey.createdAt }).from(apiKey).where(and(eq(apiKey.type, query.type), isNull(apiKey.deletedAt))).orderBy(desc(apiKey.createdAt));
  const links = keys.length ? await db.select({ apiKeyId: apiKeySalesChannel.apiKeyId, id: salesChannel.id, name: salesChannel.name }).from(apiKeySalesChannel).innerJoin(salesChannel, eq(salesChannel.id, apiKeySalesChannel.salesChannelId)).where(inArray(apiKeySalesChannel.apiKeyId, keys.map((k) => k.id))) : [];
  return {
    data: keys.map((k) => ({
      ...k,
      // Publishable tokens are public by design; secret tokens are only ever stored hashed.
      token: k.type === "publishable" ? k.token : void 0,
      salesChannels: links.filter((l) => l.apiKeyId === k.id).map(({ id, name }) => ({ id, name }))
    }))
  };
});

const index_get$1f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$1e
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$_ = defineValidatedHandler({ body: apiKeyCreateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  if (body.type === "secret" && actor.type !== "user") throw apiError(403, "forbidden", "Secret keys can only be created by a signed-in user");
  const token = randomToken(body.type === "secret" ? "sk_" : "pk_", 32);
  const created = await useTx(async (tx) => {
    var _a;
    const [row] = await tx.insert(apiKey).values({
      title: body.title,
      type: body.type,
      token: body.type === "secret" ? sha256(token) : token,
      redacted: redact(token),
      createdBy: actor.id
    }).returning({ id: apiKey.id, title: apiKey.title, type: apiKey.type, redacted: apiKey.redacted, createdAt: apiKey.createdAt });
    if (body.type === "publishable" && ((_a = body.salesChannelIds) == null ? void 0 : _a.length)) {
      await tx.insert(apiKeySalesChannel).values(body.salesChannelIds.map((salesChannelId) => ({ apiKeyId: row.id, salesChannelId })));
    }
    return row;
  });
  await audit(event, actor, "api_key.created", "api_key", created.id, { type: body.type, title: body.title });
  return { apiKey: created, token };
});

const index_post$$ = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$_
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$1c = defineValidatedHandler(
  { query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(50), offset: z.coerce.number().int().min(0).default(0), action: z.string().max(80).optional(), resourceType: z.string().max(80).optional(), actorType: z.enum(["user", "api_key", "customer", "system"]).optional() }) },
  async (event, { query }) => {
    var _a;
    await requireAdmin(event, "admin");
    const db = useDb();
    const where = and(query.action ? ilike(auditLog.action, `${query.action}%`) : void 0, query.resourceType ? eq(auditLog.resourceType, query.resourceType) : void 0, query.actorType ? eq(auditLog.actorType, query.actorType) : void 0);
    const [rows, [total]] = await Promise.all([db.select().from(auditLog).where(where).orderBy(desc(auditLog.createdAt)).limit(query.limit).offset(query.offset), db.select({ value: count() }).from(auditLog).where(where)]);
    const userIds = [...new Set(rows.filter((r) => r.actorType === "user" && r.actorId).map((r) => r.actorId))];
    const keyIds = [...new Set(rows.filter((r) => r.actorType === "api_key" && r.actorId).map((r) => r.actorId))];
    const [users, keys] = await Promise.all([
      userIds.length ? db.select({ id: user.id, email: user.email }).from(user).where(inArray(user.id, userIds)) : Promise.resolve([]),
      keyIds.length ? db.select({ id: apiKey.id, title: apiKey.title }).from(apiKey).where(inArray(apiKey.id, keyIds)) : Promise.resolve([])
    ]);
    return listResponse(
      rows.map((r) => {
        var _a2, _b, _c, _d;
        return { ...r, actorLabel: r.actorType === "user" ? (_b = (_a2 = users.find((u) => u.id === r.actorId)) == null ? void 0 : _a2.email) != null ? _b : "Deleted user" : r.actorType === "api_key" ? `Key \xB7 ${(_d = (_c = keys.find((k) => k.id === r.actorId)) == null ? void 0 : _c.title) != null ? _d : r.actorId}` : r.actorType === "system" ? "System" : "Customer" };
      }),
      (_a = total == null ? void 0 : total.value) != null ? _a : 0,
      query.limit,
      query.offset
    );
  }
);

const index_get$1d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$1c
}, Symbol.toStringTag, { value: 'Module' }));

async function rateLimit(event, bucket, limit, windowSeconds, subject) {
  var _a;
  const ip = (_a = getRequestIP(event, { xForwardedFor: true })) != null ? _a : "unknown";
  const key = `${bucket}:${subject != null ? subject : ip}`;
  const expired = sql`${rateLimit$1.windowStart} < now() - make_interval(secs => ${Math.floor(windowSeconds)})`;
  const [row] = await useDb().insert(rateLimit$1).values({ key, count: 1 }).onConflictDoUpdate({
    target: rateLimit$1.key,
    set: {
      count: sql`case when ${expired} then 1 else ${rateLimit$1.count} + 1 end`,
      windowStart: sql`case when ${expired} then now() else ${rateLimit$1.windowStart} end`
    }
  }).returning({ count: rateLimit$1.count, windowStart: rateLimit$1.windowStart });
  if (row && row.count > limit) {
    const resetIn = Math.ceil((row.windowStart.getTime() + windowSeconds * 1e3 - Date.now()) / 1e3);
    setResponseHeader(event, "Retry-After", Math.max(1, resetIn));
    throw apiError(429, "rate_limited", "Too many requests. Try again shortly.");
  }
}

let _hash;
function getHash() {
  if (!_hash) {
    const options = useRuntimeConfig().hash?.scrypt;
    const scrypt = new Scrypt(options);
    _hash = new Hash(scrypt);
  }
  return _hash;
}
async function hashPassword(password) {
  return await getHash().make(password);
}
async function verifyPassword(hashedPassword, plainPassword) {
  return await getHash().verify(hashedPassword, plainPassword);
}

let dummyHash = null;
async function verifyPasswordConstantTime(hash, plain) {
  if (!hash) {
    dummyHash != null ? dummyHash : dummyHash = hashPassword("kola-dummy-password-for-timing");
    await verifyPassword(await dummyHash, plain);
    return false;
  }
  return verifyPassword(hash, plain);
}

const login_post$2 = defineValidatedHandler({ body: loginSchema }, async (event, { body }) => {
  await rateLimit(event, "admin-login", 10, 300);
  await rateLimit(event, "admin-login-email", 10, 900, body.email);
  const db = useDb();
  const [row] = await db.select().from(user).where(and(eq(user.email, body.email), isNull(user.deletedAt)));
  const ok = await verifyPasswordConstantTime(row == null ? void 0 : row.passwordHash, body.password);
  if (!row || !ok) throw apiError(401, "invalid_credentials", "Email or password is incorrect");
  await db.update(user).set({ lastLoginAt: /* @__PURE__ */ new Date() }).where(eq(user.id, row.id));
  const admin = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName), role: row.role };
  await setSessionActor(event, "admin", admin);
  await audit(event, { type: "user", ...admin }, "auth.login", "user", row.id);
  return { user: admin };
});

const login_post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: login_post$2
}, Symbol.toStringTag, { value: 'Module' }));

const logout_post$2 = defineApiHandler(async (event) => {
  await setSessionActor(event, "admin", null);
  return { ok: true };
});

const logout_post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: logout_post$2
}, Symbol.toStringTag, { value: 'Module' }));

const me_get$2 = defineApiHandler(async (event) => {
  const actor = await requireAdmin(event);
  return { actor };
});

const me_get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: me_get$2
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$I = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    await tx.update(promotion).set({ campaignId: null }).where(eq(promotion.campaignId, params.id));
    const [row] = await tx.update(campaign).set({ deletedAt: /* @__PURE__ */ new Date(), identifier: `deleted-${params.id}` }).where(eq(campaign.id, params.id)).returning({ id: campaign.id });
    if (!row) throw notFound("Campaign");
  });
  await audit(event, actor, "campaign.deleted", "campaign", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$J = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$I
}, Symbol.toStringTag, { value: 'Module' }));

const date = z.coerce.date().nullish();
const customerListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  q: z.string().trim().max(200).optional(),
  groupId: z.string().optional(),
  hasAccount: z.enum(["true", "false"]).optional(),
  order: z.enum(["newest", "oldest", "name", "spent"]).default("newest")
});
const customerInputSchema = z.object({
  email: emailSchema,
  firstName: z.string().trim().max(100).nullish(),
  lastName: z.string().trim().max(100).nullish(),
  phone: z.string().trim().max(32).nullish(),
  groupIds: z.array(z.string()).max(50).default([])
});
const groupInputSchema = z.object({ name: z.string().trim().min(1).max(100) });
const groupMembersSchema = z.object({ add: z.array(z.string()).max(500).default([]), remove: z.array(z.string()).max(500).default([]) });
const promotionRuleSchema = z.object({
  ruleType: z.enum(["condition", "target", "buy"]),
  attribute: z.enum(["product", "collection", "category", "product_type", "customer_group", "region", "currency", "min_subtotal"]),
  operator: z.enum(["in", "eq", "gte", "lte"]).default("in"),
  values: z.array(z.string().max(100)).min(1).max(200)
});
const promotionInputSchema = z.object({
  code: z.string().trim().toUpperCase().min(2).max(40).regex(/^[A-Z0-9_-]+$/, "Use letters, numbers, dashes and underscores"),
  type: z.enum(["standard", "buyget"]).default("standard"),
  isAutomatic: z.boolean().default(false),
  status: z.enum(["draft", "active", "inactive"]).default("draft"),
  campaignId: z.string().nullish(),
  applicationType: z.enum(["percentage", "fixed"]),
  /** percentage: basis points; fixed: minor units */
  value: z.number().int().min(1).max(1e9),
  currencyCode: z.string().trim().toUpperCase().length(3).nullish(),
  targetType: z.enum(["items", "shipping", "order"]).default("order"),
  allocation: z.enum(["each", "across"]).default("across"),
  maxQuantity: z.number().int().min(1).nullish(),
  buyQuantity: z.number().int().min(1).nullish(),
  applyToQuantity: z.number().int().min(1).nullish(),
  stackable: z.boolean().default(false),
  usageLimit: z.number().int().min(1).nullish(),
  startsAt: date,
  endsAt: date,
  rules: z.array(promotionRuleSchema).max(20).default([])
}).superRefine((p, ctx) => {
  if (p.applicationType === "percentage" && p.value > 1e4) ctx.addIssue({ code: "custom", path: ["value"], message: "A percentage can\u2019t exceed 100%" });
  if (p.applicationType === "fixed" && !p.currencyCode) ctx.addIssue({ code: "custom", path: ["currencyCode"], message: "Fixed amounts need a currency" });
  if (p.type === "buyget" && (!p.buyQuantity || !p.applyToQuantity)) ctx.addIssue({ code: "custom", path: ["buyQuantity"], message: "Set how many to buy and how many get the discount" });
  if (p.startsAt && p.endsAt && p.endsAt <= p.startsAt) ctx.addIssue({ code: "custom", path: ["endsAt"], message: "End must be after start" });
});
const campaignInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  identifier: z.string().trim().toLowerCase().min(1).max(60).regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(500).nullish(),
  startsAt: date,
  endsAt: date,
  budgetType: z.enum(["spend", "usage"]).nullish(),
  budgetCurrencyCode: z.string().trim().toUpperCase().length(3).nullish(),
  budgetLimit: z.number().int().min(1).nullish()
});
const priceListInputSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).nullish(),
  type: z.enum(["sale", "override"]).default("sale"),
  status: z.enum(["draft", "active"]).default("draft"),
  startsAt: date,
  endsAt: date,
  customerGroupIds: z.array(z.string()).max(50).default([])
});
const priceListPricesSchema = z.object({
  prices: z.array(z.object({ variantId: z.string(), currencyCode: z.string().trim().toUpperCase().length(3), amount: z.number().int().min(0).max(1e9), regionId: z.string().nullish() })).max(1e3),
  /** Replace all prices for these variants (default) or only upsert. */
  replaceVariants: z.boolean().default(true)
});
const giftCardInputSchema = z.object({
  value: z.number().int().min(1).max(1e8),
  currencyCode: z.string().trim().toUpperCase().length(3),
  regionId: z.string().nullish(),
  endsAt: date,
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9-]{6,40}$/).optional()
});
const giftCardUpdateSchema = z.object({
  isDisabled: z.boolean().optional(),
  balance: z.number().int().min(0).optional(),
  endsAt: date
});

const _id__post$A = defineValidatedHandler({ params: idParamSchema, body: campaignInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().update(campaign).set(body).where(eq(campaign.id, params.id)).returning();
  if (!row) throw notFound("Campaign");
  await audit(event, actor, "campaign.updated", "campaign", params.id);
  return { campaign: row };
});

const _id__post$B = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$A
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$1a = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({ c: campaign, promotionCount: count(promotion.id) }).from(campaign).leftJoin(promotion, eq(promotion.campaignId, campaign.id)).where(isNull(campaign.deletedAt)).groupBy(campaign.id).orderBy(desc(campaign.createdAt));
  return { data: rows.map(({ c, promotionCount }) => ({ ...c, promotionCount })) };
});

const index_get$1b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$1a
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$Y = defineValidatedHandler({ body: campaignInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(campaign).values(body).onConflictDoNothing().returning();
  if (!row) throw conflict("A campaign with this identifier exists");
  await audit(event, actor, "campaign.created", "campaign", row.id);
  return { campaign: row };
});

const index_post$Z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$Y
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$G = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().delete(productCategory).where(eq(productCategory.id, params.id)).returning({ id: productCategory.id });
  if (!row) throw notFound("Category");
  await audit(event, actor, "category.deleted", "category", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$H = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$G
}, Symbol.toStringTag, { value: 'Module' }));

const PRODUCT_STATUSES = ["draft", "proposed", "published", "rejected"];
const handleSchema = z.string().trim().toLowerCase().min(1).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes");
function toHandle(value) {
  return value.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);
}
const minor$1 = z.number().int().min(0).max(1e9);
const priceInputSchema = z.object({
  amount: minor$1,
  currencyCode: z.string().trim().toUpperCase().length(3),
  regionId: z.string().nullish(),
  minQuantity: z.number().int().min(1).nullish(),
  maxQuantity: z.number().int().min(1).nullish()
});
const variantInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().max(200).optional(),
  sku: z.string().trim().max(100).nullish(),
  barcode: z.string().trim().max(100).nullish(),
  manageInventory: z.boolean().default(true),
  allowBackorder: z.boolean().default(false),
  weight: z.number().int().min(0).nullish(),
  /** Option title → value, e.g. { Size: 'M', Colour: 'Indigo' } */
  options: z.record(z.string(), z.string()).default({}),
  prices: z.array(priceInputSchema).max(50).default([]),
  inventory: z.array(z.object({ locationId: z.string(), stocked: z.number().int().min(0).max(1e7) })).max(50).optional()
});
const productInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  subtitle: z.string().trim().max(200).nullish(),
  handle: handleSchema.optional(),
  description: z.string().max(2e4).nullish(),
  status: z.enum(PRODUCT_STATUSES).default("draft"),
  thumbnail: z.string().max(2e3).nullish(),
  isGiftcard: z.boolean().default(false),
  discountable: z.boolean().default(true),
  weight: z.number().int().min(0).nullish(),
  length: z.number().int().min(0).nullish(),
  height: z.number().int().min(0).nullish(),
  width: z.number().int().min(0).nullish(),
  material: z.string().trim().max(200).nullish(),
  originCountry: z.string().trim().toLowerCase().length(2).nullish().or(z.literal("")),
  hsCode: z.string().trim().max(50).nullish(),
  typeId: z.string().nullish(),
  collectionId: z.string().nullish(),
  categoryIds: z.array(z.string()).max(50).default([]),
  tags: z.array(z.string().trim().min(1).max(50)).max(50).default([]),
  salesChannelIds: z.array(z.string()).max(50).default([]),
  images: z.array(z.object({ url: z.string().min(1).max(2e6), alt: z.string().max(300).nullish() })).max(30).default([]),
  options: z.array(z.object({ title: z.string().trim().min(1).max(100), values: z.array(z.string().trim().min(1).max(100)).min(1).max(100) })).max(5).default([]),
  variants: z.array(variantInputSchema).max(500).default([]),
  seoTitle: z.string().trim().max(200).nullish(),
  seoDescription: z.string().trim().max(500).nullish()
}).superRefine((p, ctx) => {
  const titles = p.options.map((o) => o.title.toLowerCase());
  if (new Set(titles).size !== titles.length) ctx.addIssue({ code: "custom", path: ["options"], message: "Option names must be unique" });
  p.options.forEach((o, i) => {
    if (new Set(o.values.map((v) => v.toLowerCase())).size !== o.values.length) {
      ctx.addIssue({ code: "custom", path: ["options", i, "values"], message: "Option values must be unique" });
    }
  });
  const skus = p.variants.map((v) => v.sku).filter(Boolean);
  if (new Set(skus).size !== skus.length) ctx.addIssue({ code: "custom", path: ["variants"], message: "SKUs must be unique" });
  p.variants.forEach((v, i) => {
    for (const o of p.options) {
      if (!v.options[o.title] || !o.values.includes(v.options[o.title])) {
        ctx.addIssue({ code: "custom", path: ["variants", i, "options"], message: `Pick a ${o.title} value` });
      }
    }
  });
  const combos = p.variants.map((v) => p.options.map((o) => v.options[o.title]).join("\0"));
  if (p.options.length && new Set(combos).size !== combos.length) {
    ctx.addIssue({ code: "custom", path: ["variants"], message: "Two variants have the same options" });
  }
});
const productListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  q: z.string().trim().max(200).optional(),
  status: z.enum(PRODUCT_STATUSES).optional(),
  collectionId: z.string().optional(),
  salesChannelId: z.string().optional(),
  order: z.enum(["created_at", "-created_at", "title", "-title", "updated_at", "-updated_at"]).default("-created_at")
});
const collectionInputSchema = z.object({
  title: z.string().trim().min(1).max(200),
  handle: handleSchema.optional(),
  description: z.string().max(5e3).nullish(),
  thumbnail: z.string().max(2e3).nullish()
});
const categoryInputSchema = z.object({
  name: z.string().trim().min(1).max(200),
  handle: handleSchema.optional(),
  description: z.string().max(5e3).nullish(),
  parentId: z.string().nullish(),
  rank: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  isInternal: z.boolean().optional()
});
const valueInputSchema = z.object({ value: z.string().trim().min(1).max(100) });

async function uniqueHandle(table, handle, title, excludeId) {
  const value = handle || toHandle(title);
  if (!value) throw badRequest("Could not derive a handle", [{ path: "handle", message: "Enter a handle" }]);
  const [taken] = await useDb().select({ id: table.id }).from(table).where(and(eq(table.handle, value), excludeId ? ne(table.id, excludeId) : void 0));
  if (taken) throw conflict(`The handle "${value}" is already in use`, [{ path: "handle", message: "Handle is taken" }]);
  return value;
}

const _id__post$y = defineValidatedHandler({ params: idParamSchema, body: categoryInputSchema }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const db = useDb();
  const parentId = body.parentId || null;
  for (let cursor = parentId; cursor; ) {
    if (cursor === params.id) throw badRequest("A category cannot be moved inside itself", [{ path: "parentId", message: "Pick another parent" }]);
    const [p] = await db.select({ parentId: productCategory.parentId }).from(productCategory).where(eq(productCategory.id, cursor));
    cursor = (_a = p == null ? void 0 : p.parentId) != null ? _a : null;
  }
  const handle = await uniqueHandle(productCategory, body.handle, body.name, params.id);
  const [row] = await db.update(productCategory).set({ ...body, handle, parentId }).where(and(eq(productCategory.id, params.id), isNull(productCategory.deletedAt))).returning();
  if (!row) throw notFound("Category");
  await audit(event, actor, "category.updated", "category", params.id);
  return { category: row };
});

const _id__post$z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$y
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$18 = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({
    id: productCategory.id,
    name: productCategory.name,
    handle: productCategory.handle,
    description: productCategory.description,
    parentId: productCategory.parentId,
    rank: productCategory.rank,
    isActive: productCategory.isActive,
    isInternal: productCategory.isInternal,
    productCount: count(productCategoryProduct.productId)
  }).from(productCategory).leftJoin(productCategoryProduct, eq(productCategoryProduct.categoryId, productCategory.id)).where(isNull(productCategory.deletedAt)).groupBy(productCategory.id).orderBy(asc(productCategory.rank), asc(productCategory.name));
  return { data: rows };
});

const index_get$19 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$18
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$W = defineValidatedHandler({ body: categoryInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCategory, body.handle, body.name);
  const [row] = await useDb().insert(productCategory).values({ ...body, handle, parentId: body.parentId || null }).returning();
  await audit(event, actor, "category.created", "category", row.id);
  return { category: row };
});

const index_post$X = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$W
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$E = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [row] = await tx.update(productCollection).set({ deletedAt: /* @__PURE__ */ new Date(), handle: sql`${productCollection.handle} || '-deleted-' || ${productCollection.id}` }).where(and(eq(productCollection.id, params.id), isNull(productCollection.deletedAt))).returning({ id: productCollection.id });
    if (!row) throw notFound("Collection");
    await tx.update(product).set({ collectionId: null }).where(eq(product.collectionId, params.id));
  });
  await audit(event, actor, "collection.deleted", "collection", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$F = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$E
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$w = defineValidatedHandler({ params: idParamSchema, body: collectionInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCollection, body.handle, body.title, params.id);
  const [row] = await useDb().update(productCollection).set({ ...body, handle }).where(and(eq(productCollection.id, params.id), isNull(productCollection.deletedAt))).returning();
  if (!row) throw notFound("Collection");
  await audit(event, actor, "collection.updated", "collection", params.id);
  return { collection: row };
});

const _id__post$x = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$w
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$16 = defineValidatedHandler({ query: listQuerySchema.extend({ limit: listQuerySchema.shape.limit.default(100) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = and(isNull(productCollection.deletedAt), query.q ? ilike(productCollection.title, `%${query.q}%`) : void 0);
  const [rows, [total]] = await Promise.all([
    db.select({
      id: productCollection.id,
      title: productCollection.title,
      handle: productCollection.handle,
      description: productCollection.description,
      thumbnail: productCollection.thumbnail,
      createdAt: productCollection.createdAt,
      productCount: count(product.id)
    }).from(productCollection).leftJoin(product, and(eq(product.collectionId, productCollection.id), isNull(product.deletedAt))).where(where).groupBy(productCollection.id).orderBy(asc(productCollection.title)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(productCollection).where(where)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

const index_get$17 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$16
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$U = defineValidatedHandler({ body: collectionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCollection, body.handle, body.title);
  const [row] = await useDb().insert(productCollection).values({ ...body, handle }).returning();
  await audit(event, actor, "collection.created", "collection", row.id);
  return { collection: row };
});

const index_post$V = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$U
}, Symbol.toStringTag, { value: 'Module' }));

const CODES = "ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm hn hr ht hu id ie il im in io iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug um us uy uz va vc ve vg vi vn vu wf ws ye yt za zm zw".split(" ");
let cache = null;
function allCountries() {
  if (cache) return cache;
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  cache = CODES.map((iso2) => {
    var _a;
    return { iso2, name: (_a = names.of(iso2.toUpperCase())) != null ? _a : iso2.toUpperCase() };
  }).sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}
function countryName(iso2) {
  var _a, _b;
  return (_b = (_a = allCountries().find((c) => c.iso2 === iso2.toLowerCase())) == null ? void 0 : _a.name) != null ? _b : iso2.toUpperCase();
}
const isCountryCode = (v) => CODES.includes(v.toLowerCase());

const index_get$14 = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const assigned = await useDb().select({ iso2: regionCountry.iso2, regionId: regionCountry.regionId, regionName: region.name }).from(regionCountry).innerJoin(region, eq(region.id, regionCountry.regionId)).where(isNull(region.deletedAt));
  const byIso = new Map(assigned.map((a) => [a.iso2, a]));
  return { data: allCountries().map((c) => {
    var _a, _b, _c, _d;
    return { ...c, regionId: (_b = (_a = byIso.get(c.iso2)) == null ? void 0 : _a.regionId) != null ? _b : null, regionName: (_d = (_c = byIso.get(c.iso2)) == null ? void 0 : _c.regionName) != null ? _d : null };
  }) };
});

const index_get$15 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$14
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$12 = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await useDb().select().from(currency).orderBy(asc(currency.code)) };
});

const index_get$13 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$12
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$C = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [row] = await tx.delete(customerGroup).where(eq(customerGroup.id, params.id)).returning({ id: customerGroup.id });
    if (!row) throw notFound("Customer group");
    await tx.delete(priceListCustomerGroup).where(eq(priceListCustomerGroup.customerGroupId, params.id));
  });
  await audit(event, actor, "customer_group.deleted", "customer_group", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$D = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$C
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$u = defineValidatedHandler({ params: idParamSchema, body: groupInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().update(customerGroup).set(body).where(eq(customerGroup.id, params.id)).returning();
  if (!row) throw notFound("Customer group");
  await audit(event, actor, "customer_group.updated", "customer_group", params.id);
  return { group: row };
});

const _id__post$v = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$u
}, Symbol.toStringTag, { value: 'Module' }));

const customers_post = defineValidatedHandler({ params: idParamSchema, body: groupMembersSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    if (body.add.length) await tx.insert(customerGroupMember).values(body.add.map((customerId) => ({ customerId, groupId: params.id }))).onConflictDoNothing();
    if (body.remove.length) await tx.delete(customerGroupMember).where(and(eq(customerGroupMember.groupId, params.id), inArray(customerGroupMember.customerId, body.remove)));
  });
  await audit(event, actor, "customer_group.members_changed", "customer_group", params.id, { added: body.add.length, removed: body.remove.length });
  return { ok: true };
});

const customers_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: customers_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$10 = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({ id: customerGroup.id, name: customerGroup.name, createdAt: customerGroup.createdAt, memberCount: count(customerGroupMember.customerId) }).from(customerGroup).leftJoin(customerGroupMember, eq(customerGroupMember.groupId, customerGroup.id)).where(isNull(customerGroup.deletedAt)).groupBy(customerGroup.id).orderBy(asc(customerGroup.name));
  return { data: rows };
});

const index_get$11 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$10
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$S = defineValidatedHandler({ body: groupInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(customerGroup).values(body).onConflictDoNothing().returning();
  if (!row) throw conflict("A group with this name already exists");
  await audit(event, actor, "customer_group.created", "customer_group", row.id);
  return { group: row };
});

const index_post$T = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$S
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$A = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(customer).set({ deletedAt: /* @__PURE__ */ new Date(), hasAccount: false, passwordHash: null }).where(and(eq(customer.id, params.id), isNull(customer.deletedAt))).returning({ id: customer.id });
  if (!row) throw notFound("Customer");
  await audit(event, actor, "customer.deleted", "customer", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$B = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$A
}, Symbol.toStringTag, { value: 'Module' }));

const spentIn = (currency) => sql`coalesce((select sum(o.total - o.refunded_total) from ${order} o where o.customer_id = "customer"."id" and o.status <> 'canceled' and o.is_draft = false and o.deleted_at is null and o.currency_code = ${currency}), 0)::int`;
const orderCount = sql`(select count(*) from ${order} o where o.customer_id = "customer"."id" and o.is_draft = false and o.deleted_at is null)::int`;
async function listCustomers(db, q, currency) {
  var _a;
  const f = [isNull(customer.deletedAt)];
  if (q.q) {
    const like = `%${q.q}%`;
    f.push(or(ilike(customer.email, like), ilike(sql`coalesce(${customer.firstName}, '') || ' ' || coalesce(${customer.lastName}, '')`, like), ilike(customer.phone, like)));
  }
  if (q.hasAccount) f.push(eq(customer.hasAccount, q.hasAccount === "true"));
  if (q.groupId) f.push(sql`exists (select 1 from ${customerGroupMember} m where m.customer_id = "customer"."id" and m.group_id = ${q.groupId})`);
  const where = and(...f);
  const spent = spentIn(currency);
  const order = { newest: [desc(customer.createdAt)], oldest: [asc(customer.createdAt)], name: [asc(customer.firstName), asc(customer.lastName)], spent: [sql`${spent} desc`] }[q.order];
  const [rows, [total]] = await Promise.all([
    db.select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone, hasAccount: customer.hasAccount, createdAt: customer.createdAt, orderCount, spent }).from(customer).where(where).orderBy(...order).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(customer).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  const groups = ids.length ? await db.select({ customerId: customerGroupMember.customerId, id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(inArray(customerGroupMember.customerId, ids)) : [];
  return { data: rows.map((r) => ({ ...r, currencyCode: currency, groups: groups.filter((g) => g.customerId === r.id).map(({ id, name }) => ({ id, name })) })), count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
}
async function getCustomerDetail(db, id) {
  const [c] = await db.select().from(customer).where(and(eq(customer.id, id), isNull(customer.deletedAt)));
  if (!c) throw notFound("Customer");
  const [addresses, groups, orders, totals] = await Promise.all([
    db.select().from(customerAddress).where(and(eq(customerAddress.customerId, id), isNull(customerAddress.deletedAt))),
    db.select({ id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(eq(customerGroupMember.customerId, id)),
    db.select({ id: order.id, displayId: order.displayId, createdAt: order.createdAt, paymentStatus: order.paymentStatus, fulfillmentStatus: order.fulfillmentStatus, total: order.total, currencyCode: order.currencyCode, status: order.status }).from(order).where(and(eq(order.customerId, id), eq(order.isDraft, false), isNull(order.deletedAt))).orderBy(desc(order.createdAt)).limit(50),
    db.select({ currencyCode: order.currencyCode, spent: sql`sum(${order.total} - ${order.refundedTotal})::int`, orders: sql`count(*)::int` }).from(order).where(and(eq(order.customerId, id), eq(order.isDraft, false), isNull(order.deletedAt), sql`${order.status} <> 'canceled'`)).groupBy(order.currencyCode)
  ]);
  const { passwordHash: _p, ...safe } = c;
  return { ...safe, addresses, groups, orders, totals };
}

const _id__get$e = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { customer: await getCustomerDetail(useDb(), params.id) };
});

const _id__get$f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$e
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$s = defineValidatedHandler({ params: idParamSchema, body: customerInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    var _a, _b, _c;
    const [clash] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), eq(customer.hasAccount, true), ne(customer.id, params.id), isNull(customer.deletedAt)));
    if (clash) throw conflict("Another account uses this email");
    const [row] = await tx.update(customer).set({ email: body.email, firstName: (_a = body.firstName) != null ? _a : null, lastName: (_b = body.lastName) != null ? _b : null, phone: (_c = body.phone) != null ? _c : null }).where(and(eq(customer.id, params.id), isNull(customer.deletedAt))).returning({ id: customer.id });
    if (!row) throw notFound("Customer");
    await tx.delete(customerGroupMember).where(eq(customerGroupMember.customerId, params.id));
    if (body.groupIds.length) await tx.insert(customerGroupMember).values([...new Set(body.groupIds)].map((groupId) => ({ customerId: params.id, groupId })));
  });
  await audit(event, actor, "customer.updated", "customer", params.id);
  return { customer: await getCustomerDetail(useDb(), params.id) };
});

const _id__post$t = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$s
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$_ = defineValidatedHandler({ query: customerListQuerySchema }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const [s] = await useDb().select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  const { data, count } = await listCustomers(useDb(), query, (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS");
  return listResponse(data, count, query.limit, query.offset);
});

const index_get$$ = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$_
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$Q = defineValidatedHandler({ body: customerInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const created = await useTx(async (tx) => {
    var _a, _b, _c;
    const [exists] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), isNull(customer.deletedAt)));
    if (exists) throw conflict("A customer with this email already exists");
    const [row] = await tx.insert(customer).values({ email: body.email, firstName: (_a = body.firstName) != null ? _a : null, lastName: (_b = body.lastName) != null ? _b : null, phone: (_c = body.phone) != null ? _c : null }).returning({ id: customer.id });
    if (body.groupIds.length) await tx.insert(customerGroupMember).values(body.groupIds.map((groupId) => ({ customerId: row.id, groupId })));
    return row;
  });
  await audit(event, actor, "customer.created", "customer", created.id);
  return { customer: created };
});

const index_post$R = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$Q
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$y = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().delete(order).where(and(eq(order.id, params.id), eq(order.isDraft, true))).returning({ id: order.id });
  if (!row) throw notFound("Draft order");
  await audit(event, actor, "draft_order.deleted", "order", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$y
}, Symbol.toStringTag, { value: 'Module' }));

function quantityMatches(c, qty) {
  return (c.minQuantity === null || qty >= c.minQuantity) && (c.maxQuantity === null || qty <= c.maxQuantity);
}
function bySpecificity(a, b) {
  var _a, _b;
  return Number(b.regionId !== null) - Number(a.regionId !== null) || ((_a = b.minQuantity) != null ? _a : 0) - ((_b = a.minQuantity) != null ? _b : 0);
}
function pickPrice(candidates, ctx) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const qty = (_a = ctx.quantity) != null ? _a : 1;
  const now = (_b = ctx.now) != null ? _b : /* @__PURE__ */ new Date();
  const groups = (_c = ctx.customerGroupIds) != null ? _c : [];
  const applies = (c) => c.currencyCode === ctx.currencyCode && (c.regionId === null || c.regionId === ctx.regionId) && quantityMatches(c, qty);
  const base = candidates.filter((c) => !c.priceList && applies(c)).sort(bySpecificity)[0];
  const listPrices = candidates.filter((c) => {
    const pl = c.priceList;
    if (!pl || !applies(c) || pl.status !== "active") return false;
    if (pl.startsAt && pl.startsAt > now) return false;
    if (pl.endsAt && pl.endsAt < now) return false;
    return pl.customerGroupIds.length === 0 || pl.customerGroupIds.some((g) => groups.includes(g));
  }).sort(bySpecificity);
  const override = listPrices.filter((c) => c.priceList.type === "override").sort((a, b) => a.amount - b.amount)[0];
  const sale = listPrices.filter((c) => c.priceList.type === "sale").sort((a, b) => a.amount - b.amount)[0];
  const start = override != null ? override : base;
  if (!start) return sale ? { amount: sale.amount, originalAmount: sale.amount, currencyCode: ctx.currencyCode, priceListId: sale.priceList.id, priceListType: "sale" } : null;
  const winner = sale && sale.amount < start.amount ? sale : start;
  return {
    amount: winner.amount,
    originalAmount: (_d = base == null ? void 0 : base.amount) != null ? _d : start.amount,
    currencyCode: ctx.currencyCode,
    priceListId: (_f = (_e = winner.priceList) == null ? void 0 : _e.id) != null ? _f : null,
    priceListType: (_h = (_g = winner.priceList) == null ? void 0 : _g.type) != null ? _h : null
  };
}
async function calculatePrices(db, variantIds, ctx) {
  var _a, _b;
  const out = /* @__PURE__ */ new Map();
  if (!variantIds.length) return out;
  const rows = await db.select({
    variantId: priceSet.variantId,
    amount: price.amount,
    currencyCode: price.currencyCode,
    regionId: price.regionId,
    minQuantity: price.minQuantity,
    maxQuantity: price.maxQuantity,
    priceListId: price.priceListId,
    plId: priceList.id,
    plType: priceList.type,
    plStatus: priceList.status,
    plStartsAt: priceList.startsAt,
    plEndsAt: priceList.endsAt
  }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).leftJoin(priceList, and(eq(priceList.id, price.priceListId), isNull(priceList.deletedAt))).where(and(inArray(priceSet.variantId, variantIds), eq(price.currencyCode, ctx.currencyCode), isNull(price.deletedAt)));
  const listIds = [...new Set(rows.map((r) => r.plId).filter((x) => Boolean(x)))];
  const groupRows = listIds.length ? await db.select().from(priceListCustomerGroup).where(inArray(priceListCustomerGroup.priceListId, listIds)) : [];
  const byVariant = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (r.priceListId && !r.plId) continue;
    const candidate = {
      amount: r.amount,
      currencyCode: r.currencyCode,
      regionId: r.regionId,
      minQuantity: r.minQuantity,
      maxQuantity: r.maxQuantity,
      priceList: r.plId ? { id: r.plId, type: r.plType, status: r.plStatus, startsAt: r.plStartsAt, endsAt: r.plEndsAt, customerGroupIds: groupRows.filter((g) => g.priceListId === r.plId).map((g) => g.customerGroupId) } : null
    };
    const list = (_a = byVariant.get(r.variantId)) != null ? _a : [];
    list.push(candidate);
    byVariant.set(r.variantId, list);
  }
  for (const id of variantIds) {
    const price = pickPrice((_b = byVariant.get(id)) != null ? _b : [], ctx);
    if (price) out.set(id, price);
  }
  return out;
}

const REJECT_MESSAGES = {
  inactive: "This code is not active",
  not_started: "This code isn't valid yet",
  expired: "This code has expired",
  usage_limit_reached: "This code has been fully redeemed",
  budget_exhausted: "This code has been fully redeemed",
  currency_mismatch: "This code can't be used in your currency",
  conditions_not_met: "Your cart doesn't qualify for this code",
  no_eligible_items: "None of the items in your cart qualify for this code",
  not_combinable: "This code can't be combined with another discount in your cart"
};
function lineMatches(line, rule) {
  switch (rule.attribute) {
    case "product":
      return rule.values.includes(line.productId) || rule.values.includes(line.variantId);
    case "collection":
      return line.collectionId !== null && rule.values.includes(line.collectionId);
    case "category":
      return line.categoryIds.some((c) => rule.values.includes(c));
    case "product_type":
      return line.productTypeId !== null && rule.values.includes(line.productTypeId);
    default:
      return true;
  }
}
const ITEM_ATTRIBUTES = /* @__PURE__ */ new Set(["product", "collection", "category", "product_type"]);
function conditionsMet(p, lines, ctx, itemSubtotal) {
  return p.rules.filter((r) => r.ruleType === "condition").every((r) => {
    var _a;
    switch (r.attribute) {
      case "region":
        return r.values.includes(ctx.regionId);
      case "currency":
        return r.values.map((v) => v.toUpperCase()).includes(ctx.currencyCode);
      case "customer_group":
        return ctx.customerGroupIds.some((g) => r.values.includes(g));
      case "min_subtotal": {
        const min = Number((_a = r.values[0]) != null ? _a : 0);
        return r.operator === "lte" ? itemSubtotal <= min : itemSubtotal >= min;
      }
      default:
        return lines.some((l) => lineMatches(l, r));
    }
  });
}
function eligibility(p, ctx) {
  var _a, _b;
  if (p.status !== "active") return "inactive";
  const starts = [p.startsAt, (_a = p.campaign) == null ? void 0 : _a.startsAt].filter((d) => Boolean(d));
  const ends = [p.endsAt, (_b = p.campaign) == null ? void 0 : _b.endsAt].filter((d) => Boolean(d));
  if (starts.some((d) => d > ctx.now)) return "not_started";
  if (ends.some((d) => d < ctx.now)) return "expired";
  if (p.usageLimit !== null && p.usageCount >= p.usageLimit) return "usage_limit_reached";
  const c = p.campaign;
  if ((c == null ? void 0 : c.budgetType) && c.budgetLimit !== null && c.budgetUsed >= c.budgetLimit) return "budget_exhausted";
  if (p.applicationType === "fixed" && p.currencyCode && p.currencyCode.toUpperCase() !== ctx.currencyCode) return "currency_mismatch";
  return null;
}
function spread(amount, keys, remaining) {
  const balances = keys.map((k) => {
    var _a;
    return (_a = remaining[k]) != null ? _a : 0;
  });
  const total = balances.reduce((a, b) => a + b, 0);
  const capped = Math.min(amount, total);
  if (capped <= 0) return {};
  const parts = allocate(capped, balances);
  return Object.fromEntries(keys.map((k, i) => [k, parts[i]]).filter(([, v]) => v > 0));
}
function computeAdjustments(p, lines, ctx, remaining, shipRemaining) {
  var _a, _b;
  const targetRules = p.rules.filter((r) => r.ruleType === "target" && ITEM_ATTRIBUTES.has(r.attribute));
  const targets = lines.filter((l) => {
    var _a2;
    return l.isDiscountable && ((_a2 = remaining[l.id]) != null ? _a2 : 0) > 0 && targetRules.every((r) => lineMatches(l, r));
  });
  let items = {};
  let shipping = {};
  if (p.targetType === "shipping") {
    const keys = ctx.shippingMethods.map((s) => s.id).filter((k) => {
      var _a2;
      return ((_a2 = shipRemaining[k]) != null ? _a2 : 0) > 0;
    });
    if (p.applicationType === "percentage") {
      shipping = Object.fromEntries(keys.map((k) => [k, Math.min(shipRemaining[k], applyBps(shipRemaining[k], p.value))]));
    } else {
      shipping = spread(p.value, keys, shipRemaining);
    }
  } else if (p.type === "buyget") {
    const buyRules = p.rules.filter((r) => r.ruleType === "buy");
    const buyQty = lines.filter((l) => buyRules.every((r) => lineMatches(l, r))).reduce((a, l) => a + l.quantity, 0);
    if (buyQty >= ((_a = p.buyQuantity) != null ? _a : 1)) {
      let units = (_b = p.applyToQuantity) != null ? _b : 1;
      for (const l of [...targets].sort((a, b) => a.unitPrice - b.unitPrice)) {
        if (units <= 0) break;
        const take = Math.min(units, l.quantity);
        const off = p.applicationType === "percentage" ? applyBps(l.unitPrice * take, p.value) : Math.min(p.value, l.unitPrice) * take;
        items[l.id] = Math.min(off, remaining[l.id]);
        units -= take;
      }
    }
  } else {
    const eligibleLines = p.targetType === "order" ? lines.filter((l) => {
      var _a2;
      return l.isDiscountable && ((_a2 = remaining[l.id]) != null ? _a2 : 0) > 0;
    }) : targets;
    if (p.applicationType === "percentage") {
      if (p.allocation === "each" && p.maxQuantity) {
        for (const l of eligibleLines) {
          const qty = Math.min(l.quantity, p.maxQuantity);
          items[l.id] = Math.min(remaining[l.id], applyBps(Math.round(remaining[l.id] * qty / l.quantity), p.value));
        }
      } else {
        const base = eligibleLines.reduce((a, l) => a + remaining[l.id], 0);
        items = spread(applyBps(base, p.value), eligibleLines.map((l) => l.id), remaining);
      }
    } else if (p.allocation === "each") {
      for (const l of eligibleLines) {
        const qty = p.maxQuantity ? Math.min(l.quantity, p.maxQuantity) : l.quantity;
        items[l.id] = Math.min(remaining[l.id], p.value * qty);
      }
    } else {
      items = spread(p.value, eligibleLines.map((l) => l.id), remaining);
    }
  }
  return { items, shipping };
}
function applyPromotions(promotions, lines, ctx) {
  var _a, _b;
  const remaining = Object.fromEntries(lines.map((l) => [l.id, l.isDiscountable ? l.unitPrice * l.quantity : 0]));
  const shipRemaining = Object.fromEntries(ctx.shippingMethods.map((s) => [s.id, s.amount]));
  const itemSubtotal = lines.reduce((a, l) => a + l.unitPrice * l.quantity, 0);
  const result = { applied: [], rejected: [], itemDiscounts: {}, shippingDiscounts: {}, discountTotal: 0 };
  let nonStackableApplied = false;
  const ordered = [...promotions.filter((p) => p.isAutomatic), ...promotions.filter((p) => !p.isAutomatic)];
  const seen = /* @__PURE__ */ new Set();
  for (const p of ordered) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    const reject = (reason) => result.rejected.push({ promotionId: p.id, code: p.code, reason });
    const ineligible = eligibility(p, ctx);
    if (ineligible) {
      reject(ineligible);
      continue;
    }
    if (!conditionsMet(p, lines, ctx, itemSubtotal)) {
      reject("conditions_not_met");
      continue;
    }
    if (!p.stackable && nonStackableApplied) {
      reject("not_combinable");
      continue;
    }
    let { items, shipping } = computeAdjustments(p, lines, ctx, remaining, shipRemaining);
    let amount = Object.values(items).reduce((a, b) => a + b, 0) + Object.values(shipping).reduce((a, b) => a + b, 0);
    const c = p.campaign;
    if ((c == null ? void 0 : c.budgetType) === "spend" && c.budgetLimit !== null && (!c.budgetCurrencyCode || c.budgetCurrencyCode.toUpperCase() === ctx.currencyCode)) {
      const left = Math.max(0, c.budgetLimit - c.budgetUsed);
      if (amount > left) {
        const entries = [...Object.entries(items).map(([k, v]) => ["i", k, v]), ...Object.entries(shipping).map(([k, v]) => ["s", k, v])];
        const parts = allocate(left, entries.map(([, , v]) => v));
        items = {};
        shipping = {};
        entries.forEach(([kind, k], i) => {
          if (parts[i] > 0) (kind === "i" ? items : shipping)[k] = parts[i];
        });
        amount = left;
      }
    }
    if (amount <= 0) {
      reject("no_eligible_items");
      continue;
    }
    for (const [k, v] of Object.entries(items)) {
      remaining[k] = remaining[k] - v;
      result.itemDiscounts[k] = ((_a = result.itemDiscounts[k]) != null ? _a : 0) + v;
    }
    for (const [k, v] of Object.entries(shipping)) {
      shipRemaining[k] = shipRemaining[k] - v;
      result.shippingDiscounts[k] = ((_b = result.shippingDiscounts[k]) != null ? _b : 0) + v;
    }
    result.applied.push({ promotionId: p.id, code: p.code, amount, items, shipping });
    result.discountTotal += amount;
    if (!p.stackable) nonStackableApplied = true;
  }
  return result;
}

function line(id, gross, rateBps, inclusive, rawDiscount = 0) {
  assertMinor(gross, `${id} amount`);
  assertMinor(rawDiscount, `${id} discount`);
  if (gross < 0) throw new RangeError(`${id}: amount must not be negative`);
  if (rawDiscount < 0) throw new RangeError(`${id}: discount must not be negative`);
  if (rateBps < 0 || !Number.isInteger(rateBps)) throw new RangeError(`${id}: invalid tax rate`);
  const discountTotal = Math.min(rawDiscount, gross);
  const taxable = gross - discountTotal;
  if (inclusive) {
    return { id, subtotal: gross, discountTotal, taxTotal: inclusiveTax(taxable, rateBps), total: taxable };
  }
  const taxTotal = applyBps(taxable, rateBps);
  return { id, subtotal: gross, discountTotal, taxTotal, total: taxable + taxTotal };
}
function computeTotals(input) {
  var _a, _b;
  const items = input.items.map((i) => {
    if (!Number.isInteger(i.quantity) || i.quantity < 0) throw new RangeError(`${i.id}: invalid quantity`);
    return line(i.id, i.unitPrice * i.quantity, i.taxRateBps, i.isTaxInclusive, i.discount);
  });
  const shippingMethods = ((_a = input.shippingMethods) != null ? _a : []).map(
    (s) => line(s.id, s.amount, s.taxRateBps, s.isTaxInclusive, s.discount)
  );
  const itemSubtotal = sumMinor(items.map((l) => l.subtotal));
  const shippingSubtotal = sumMinor(shippingMethods.map((l) => l.subtotal));
  const itemDiscountTotal = sumMinor(items.map((l) => l.discountTotal));
  const shippingDiscountTotal = sumMinor(shippingMethods.map((l) => l.discountTotal));
  const itemTaxTotal = sumMinor(items.map((l) => l.taxTotal));
  const shippingTaxTotal = sumMinor(shippingMethods.map((l) => l.taxTotal));
  const itemTotal = sumMinor(items.map((l) => l.total));
  const shippingTotal = sumMinor(shippingMethods.map((l) => l.total));
  const total = itemTotal + shippingTotal;
  const giftCardBalance = (_b = input.giftCardBalance) != null ? _b : 0;
  assertMinor(giftCardBalance, "giftCardBalance");
  const giftCardTotal = Math.max(0, Math.min(giftCardBalance, total));
  return {
    items,
    shippingMethods,
    itemSubtotal,
    shippingSubtotal,
    subtotal: itemSubtotal + shippingSubtotal,
    itemDiscountTotal,
    shippingDiscountTotal,
    discountTotal: itemDiscountTotal + shippingDiscountTotal,
    itemTaxTotal,
    shippingTaxTotal,
    taxTotal: itemTaxTotal + shippingTaxTotal,
    itemTotal,
    shippingTotal,
    total,
    giftCardTotal,
    amountDue: total - giftCardTotal
  };
}

const CART_TTL_DAYS = 14;
async function loadCart(db, id) {
  const [cart$1] = await db.select().from(cart).where(and(eq(cart.id, id), isNull(cart.deletedAt)));
  if (!cart$1) throw notFound("Cart");
  return cart$1;
}
function assertOpen(cart) {
  if (cart.completedAt) throw apiError(409, "cart_completed", "This cart has already been checked out");
}
async function customerGroupIds(db, customerId) {
  if (!customerId) return [];
  const rows = await db.select({ id: customerGroupMember.groupId }).from(customerGroupMember).where(eq(customerGroupMember.customerId, customerId));
  return rows.map((r) => r.id);
}
async function regionFor(db, regionId) {
  const [region$1] = await db.select().from(region).where(and(eq(region.id, regionId), isNull(region.deletedAt)));
  if (!region$1) throw notFound("Region");
  return region$1;
}
async function availableFor(db, variant) {
  var _a;
  if (!variant.manageInventory || variant.allowBackorder) return null;
  const [row] = await db.select({ available: sql`coalesce(sum(${inventoryLevel.stocked} - ${inventoryLevel.reserved}), 0)::int` }).from(inventoryItem).leftJoin(inventoryLevel, eq(inventoryLevel.inventoryItemId, inventoryItem.id)).where(eq(inventoryItem.variantId, variant.id));
  return Math.max(0, (_a = row == null ? void 0 : row.available) != null ? _a : 0);
}
async function addLineItem(db, cart, variantId, quantity) {
  var _a;
  assertOpen(cart);
  const [v] = await db.select({
    id: productVariant.id,
    title: productVariant.title,
    sku: productVariant.sku,
    manageInventory: productVariant.manageInventory,
    allowBackorder: productVariant.allowBackorder,
    productId: product.id,
    productTitle: product.title,
    productSubtitle: product.subtitle,
    handle: product.handle,
    thumbnail: product.thumbnail,
    collectionId: product.collectionId,
    typeId: product.typeId,
    status: product.status,
    isGiftcard: product.isGiftcard,
    discountable: product.discountable
  }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(and(eq(productVariant.id, variantId), isNull(productVariant.deletedAt), isNull(product.deletedAt)));
  if (!v || v.status !== "published") throw notFound("Product variant");
  const [inChannel] = await db.select({ x: productSalesChannel.productId }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, v.productId), eq(productSalesChannel.salesChannelId, cart.salesChannelId)));
  if (!inChannel) throw notFound("Product variant");
  const [existing] = await db.select().from(cartLineItem).where(and(eq(cartLineItem.cartId, cart.id), eq(cartLineItem.variantId, variantId)));
  const nextQty = ((_a = existing == null ? void 0 : existing.quantity) != null ? _a : 0) + quantity;
  const available = await availableFor(db, v);
  if (available !== null && nextQty > available) {
    throw apiError(409, "insufficient_inventory", available > 0 ? `Only ${available} left in stock` : "This item is out of stock", { available });
  }
  const region = await regionFor(db, cart.regionId);
  const groups = await customerGroupIds(db, cart.customerId);
  const price = (await calculatePrices(db, [variantId], { regionId: region.id, currencyCode: cart.currencyCode, quantity: nextQty, customerGroupIds: groups })).get(variantId);
  if (!price) throw apiError(422, "variant_not_priced", `This item isn't available in ${cart.currencyCode}`);
  const snapshot = {
    title: v.productTitle,
    subtitle: v.productSubtitle,
    variantTitle: v.title,
    thumbnail: v.thumbnail,
    sku: v.sku,
    productHandle: v.handle,
    collectionId: v.collectionId,
    productTypeId: v.typeId,
    unitPrice: price.amount,
    compareAtUnitPrice: price.originalAmount > price.amount ? price.originalAmount : null,
    isTaxInclusive: region.taxInclusive,
    isDiscountable: v.discountable && !v.isGiftcard,
    isGiftcard: v.isGiftcard,
    requiresShipping: !v.isGiftcard
  };
  if (existing) {
    await db.update(cartLineItem).set({ ...snapshot, quantity: nextQty }).where(eq(cartLineItem.id, existing.id));
  } else {
    await db.insert(cartLineItem).values({ ...snapshot, cartId: cart.id, variantId, productId: v.productId, quantity });
  }
  await touch(db, cart.id);
}
async function updateLineItem(db, cart, lineId, quantity) {
  assertOpen(cart);
  const [line] = await db.select().from(cartLineItem).where(and(eq(cartLineItem.id, lineId), eq(cartLineItem.cartId, cart.id)));
  if (!line) throw notFound("Line item");
  if (quantity === 0) {
    await db.delete(cartLineItem).where(eq(cartLineItem.id, lineId));
  } else {
    const [v] = await db.select({ id: productVariant.id, manageInventory: productVariant.manageInventory, allowBackorder: productVariant.allowBackorder }).from(productVariant).where(eq(productVariant.id, line.variantId));
    if (v) {
      const available = await availableFor(db, v);
      if (available !== null && quantity > available) throw apiError(409, "insufficient_inventory", available > 0 ? `Only ${available} left in stock` : "This item is out of stock", { available });
    }
    await db.update(cartLineItem).set({ quantity }).where(eq(cartLineItem.id, lineId));
  }
  await repriceCart(db, cart);
}
async function repriceCart(db, cart) {
  const lines = await db.select().from(cartLineItem).where(eq(cartLineItem.cartId, cart.id));
  if (!lines.length) return [];
  const region = await regionFor(db, cart.regionId);
  const groups = await customerGroupIds(db, cart.customerId);
  const removed = [];
  for (const l of lines) {
    const price = (await calculatePrices(db, [l.variantId], { regionId: region.id, currencyCode: cart.currencyCode, quantity: l.quantity, customerGroupIds: groups })).get(l.variantId);
    if (!price) {
      await db.delete(cartLineItem).where(eq(cartLineItem.id, l.id));
      removed.push(l.title);
      continue;
    }
    await db.update(cartLineItem).set({ unitPrice: price.amount, compareAtUnitPrice: price.originalAmount > price.amount ? price.originalAmount : null, isTaxInclusive: region.taxInclusive }).where(eq(cartLineItem.id, l.id));
  }
  await touch(db, cart.id);
  return removed;
}
async function touch(db, cartId) {
  await db.update(cart).set({ expiresAt: new Date(Date.now() + CART_TTL_DAYS * 864e5) }).where(eq(cart.id, cartId));
}
async function loadPromotionDefs(db, where) {
  var _a;
  const conds = [];
  if ((_a = where.codes) == null ? void 0 : _a.length) conds.push(inArray(sql`upper(${promotion.code})`, where.codes.map((c) => c.toUpperCase())));
  if (where.automatic) conds.push(and(eq(promotion.isAutomatic, true), eq(promotion.status, "active")));
  if (!conds.length) return [];
  const rows = await db.select({ p: promotion, c: campaign }).from(promotion).leftJoin(campaign, eq(campaign.id, promotion.campaignId)).where(and(isNull(promotion.deletedAt), conds.length === 1 ? conds[0] : sql`(${conds[0]}) or (${conds[1]})`));
  if (!rows.length) return [];
  const rules = await db.select().from(promotionRule).where(inArray(promotionRule.promotionId, rows.map((r) => r.p.id)));
  return rows.map(({ p, c }) => ({
    ...p,
    rules: rules.filter((r) => r.promotionId === p.id && !r.deletedAt).map(({ ruleType, attribute, operator, values }) => ({ ruleType, attribute, operator, values })),
    campaign: c ? { startsAt: c.startsAt, endsAt: c.endsAt, budgetType: c.budgetType, budgetLimit: c.budgetLimit, budgetUsed: c.budgetUsed, budgetCurrencyCode: c.budgetCurrencyCode } : null
  }));
}
async function addPromotionCode(db, cart, code) {
  assertOpen(cart);
  const [def] = await loadPromotionDefs(db, { codes: [code] });
  if (!def || def.isAutomatic) throw apiError(400, "invalid_promotion", "We don't recognise that code");
  await db.insert(cartPromotion).values({ cartId: cart.id, promotionId: def.id, code: def.code }).onConflictDoNothing();
  const view = await getCartView(db, cart.id);
  const rejected = view.rejectedPromotions.find((r) => r.promotionId === def.id);
  if (rejected) {
    await db.delete(cartPromotion).where(and(eq(cartPromotion.cartId, cart.id), eq(cartPromotion.promotionId, def.id)));
    throw apiError(400, "promotion_not_applicable", rejected.message, { reason: rejected.reason });
  }
  return view;
}
async function removePromotionCode(db, cart, code) {
  assertOpen(cart);
  await db.delete(cartPromotion).where(and(eq(cartPromotion.cartId, cart.id), sql`upper(${cartPromotion.code}) = ${code.toUpperCase()}`));
}
function taxRateFor(rates, productTypeId) {
  var _a, _b, _c;
  const override = productTypeId ? rates.find((r) => r.productTypeId === productTypeId) : void 0;
  return (_c = (_b = (_a = override != null ? override : rates.find((r) => r.isDefault && !r.productTypeId)) != null ? _a : rates.find((r) => !r.productTypeId)) == null ? void 0 : _b.rateBps) != null ? _c : 0;
}
async function getCartView(db, id) {
  const cart = await loadCart(db, id);
  const [region, items, shippingMethods, promoLinks, rates] = await Promise.all([
    regionFor(db, cart.regionId),
    db.select().from(cartLineItem).where(eq(cartLineItem.cartId, id)).orderBy(asc(cartLineItem.createdAt)),
    db.select().from(cartShippingMethod).where(eq(cartShippingMethod.cartId, id)),
    db.select().from(cartPromotion).where(eq(cartPromotion.cartId, id)),
    db.select().from(taxRate).where(and(eq(taxRate.regionId, cart.regionId), isNull(taxRate.deletedAt)))
  ]);
  const taxEnabled = region.automaticTaxes;
  const categories = items.length ? await db.select().from(productCategoryProduct).where(inArray(productCategoryProduct.productId, [...new Set(items.map((i) => i.productId))])) : [];
  const defs = [
    ...await loadPromotionDefs(db, { automatic: true }),
    ...promoLinks.length ? await loadPromotionDefs(db, { codes: promoLinks.map((p) => {
      var _a;
      return (_a = p.code) != null ? _a : "";
    }).filter(Boolean) }) : []
  ];
  const groups = await customerGroupIds(db, cart.customerId);
  const promoLines = items.map((i) => ({
    id: i.id,
    productId: i.productId,
    variantId: i.variantId,
    collectionId: i.collectionId,
    categoryIds: categories.filter((c) => c.productId === i.productId).map((c) => c.categoryId),
    productTypeId: i.productTypeId,
    unitPrice: i.unitPrice,
    quantity: i.quantity,
    isDiscountable: i.isDiscountable
  }));
  const promo = applyPromotions(defs, promoLines, {
    regionId: region.id,
    currencyCode: cart.currencyCode,
    customerGroupIds: groups,
    shippingMethods: shippingMethods.map((s) => ({ id: s.id, amount: s.amount })),
    now: /* @__PURE__ */ new Date()
  });
  const shippingRate = taxEnabled ? taxRateFor(rates, null) : 0;
  const itemRates = items.map((i) => taxEnabled ? taxRateFor(rates, i.productTypeId) : 0);
  const profiles = items.length ? await db.select({ id: product.id, profileId: product.shippingProfileId }).from(product).where(inArray(product.id, [...new Set(items.map((i) => i.productId))])) : [];
  const totals = computeTotals({
    items: items.map((i, idx) => {
      var _a;
      return { id: i.id, unitPrice: i.unitPrice, quantity: i.quantity, taxRateBps: itemRates[idx], isTaxInclusive: region.taxInclusive, discount: (_a = promo.itemDiscounts[i.id]) != null ? _a : 0 };
    }),
    shippingMethods: shippingMethods.map((s) => {
      var _a;
      return { id: s.id, amount: s.amount, taxRateBps: shippingRate, isTaxInclusive: region.taxInclusive, discount: (_a = promo.shippingDiscounts[s.id]) != null ? _a : 0 };
    })
  });
  return {
    id: cart.id,
    regionId: cart.regionId,
    salesChannelId: cart.salesChannelId,
    customerId: cart.customerId,
    email: cart.email,
    currencyCode: cart.currencyCode,
    shippingAddress: cart.shippingAddress,
    billingAddress: cart.billingAddress,
    completedAt: cart.completedAt,
    region: { id: region.id, name: region.name, currencyCode: region.currencyCode, taxInclusive: region.taxInclusive },
    items: items.map((i, idx) => {
      var _a, _b;
      return {
        ...totals.items[idx],
        id: i.id,
        variantId: i.variantId,
        productId: i.productId,
        title: i.title,
        subtitle: i.subtitle,
        variantTitle: i.variantTitle,
        thumbnail: i.thumbnail,
        sku: i.sku,
        productHandle: i.productHandle,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        compareAtUnitPrice: i.compareAtUnitPrice,
        isGiftcard: i.isGiftcard,
        requiresShipping: i.requiresShipping,
        collectionId: i.collectionId,
        productTypeId: i.productTypeId,
        shippingProfileId: (_b = (_a = profiles.find((p) => p.id === i.productId)) == null ? void 0 : _a.profileId) != null ? _b : null,
        taxRateBps: itemRates[idx],
        isTaxInclusive: region.taxInclusive
      };
    }),
    shippingMethods: shippingMethods.map((s, idx) => {
      var _a, _b;
      return { ...totals.shippingMethods[idx], id: s.id, shippingOptionId: s.shippingOptionId, name: s.name, amount: s.amount, taxRateBps: shippingRate, shippingProfileId: (_b = (_a = s.data) == null ? void 0 : _a.shippingProfileId) != null ? _b : null };
    }),
    promotions: promo.applied.map((a) => {
      var _a, _b;
      return { promotionId: a.promotionId, code: a.code, amount: a.amount, isAutomatic: (_b = (_a = defs.find((d) => d.id === a.promotionId)) == null ? void 0 : _a.isAutomatic) != null ? _b : false };
    }),
    rejectedPromotions: promo.rejected.filter((r) => promoLinks.some((l) => l.promotionId === r.promotionId)).map((r) => ({ ...r, message: REJECT_MESSAGES[r.reason] })),
    totals: {
      itemSubtotal: totals.itemSubtotal,
      shippingSubtotal: totals.shippingSubtotal,
      subtotal: totals.subtotal,
      discountTotal: totals.discountTotal,
      shippingTotal: totals.shippingTotal,
      taxTotal: totals.taxTotal,
      total: totals.total,
      itemCount: items.reduce((a, i) => a + i.quantity, 0)
    },
    /** Internal: for completion. */
    _promotionResult: promo
  };
}
function publicCart(view) {
  const { _promotionResult: _p, ...rest } = view;
  return rest;
}

async function listInventory(db, query) {
  var _a;
  const v = productVariant;
  const levelAgg = db.select({
    itemId: inventoryLevel.inventoryItemId,
    stocked: sql`sum(${inventoryLevel.stocked})::int`.as("stocked"),
    reserved: sql`sum(${inventoryLevel.reserved})::int`.as("reserved"),
    incoming: sql`sum(${inventoryLevel.incoming})::int`.as("incoming")
  }).from(inventoryLevel).where(query.locationId ? eq(inventoryLevel.locationId, query.locationId) : void 0).groupBy(inventoryLevel.inventoryItemId).as("lv");
  const available = sql`(coalesce(${levelAgg.stocked}, 0) - coalesce(${levelAgg.reserved}, 0))`;
  const filters = [isNull(v.deletedAt), isNull(product.deletedAt), eq(v.manageInventory, true)];
  if (query.q) {
    const like = `%${query.q}%`;
    filters.push(or(ilike(product.title, like), ilike(v.sku, like), ilike(v.title, like)));
  }
  if (query.status === "out_of_stock") filters.push(sql`${available} <= 0`);
  if (query.status === "low_stock") filters.push(sql`${available} > 0 and ${available} <= ${inventoryItem.lowStockThreshold}`);
  if (query.status === "in_stock") filters.push(sql`${available} > ${inventoryItem.lowStockThreshold}`);
  const where = and(...filters);
  const base = () => db.select({
    id: inventoryItem.id,
    sku: inventoryItem.sku,
    lowStockThreshold: inventoryItem.lowStockThreshold,
    variantId: v.id,
    variantTitle: v.title,
    productId: product.id,
    productTitle: product.title,
    productHandle: product.handle,
    thumbnail: product.thumbnail,
    stocked: sql`coalesce(${levelAgg.stocked}, 0)::int`,
    reserved: sql`coalesce(${levelAgg.reserved}, 0)::int`,
    incoming: sql`coalesce(${levelAgg.incoming}, 0)::int`,
    available: sql`${available}::int`
  }).from(inventoryItem).innerJoin(v, eq(v.id, inventoryItem.variantId)).innerJoin(product, eq(product.id, v.productId)).leftJoin(levelAgg, eq(levelAgg.itemId, inventoryItem.id)).where(where);
  const [rows, [total]] = await Promise.all([
    base().orderBy(asc(product.title), asc(v.rank)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(inventoryItem).innerJoin(v, eq(v.id, inventoryItem.variantId)).innerJoin(product, eq(product.id, v.productId)).leftJoin(levelAgg, eq(levelAgg.itemId, inventoryItem.id)).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  const levels = ids.length ? await db.select({ itemId: inventoryLevel.inventoryItemId, locationId: inventoryLevel.locationId, stocked: inventoryLevel.stocked, reserved: inventoryLevel.reserved, incoming: inventoryLevel.incoming }).from(inventoryLevel).where(inArray(inventoryLevel.inventoryItemId, ids)) : [];
  return {
    data: rows.map((r) => ({
      ...r,
      status: r.available <= 0 ? "out_of_stock" : r.available <= r.lowStockThreshold ? "low_stock" : "in_stock",
      levels: levels.filter((l) => l.itemId === r.id).map(({ itemId: _i, ...l }) => ({ ...l, available: l.stocked - l.reserved }))
    })),
    count: (_a = total == null ? void 0 : total.value) != null ? _a : 0
  };
}
async function updateLevel(db, inventoryItemId, u) {
  const [item] = await db.select({ id: inventoryItem.id }).from(inventoryItem).where(eq(inventoryItem.id, inventoryItemId));
  if (!item) throw notFound("Inventory item");
  await db.insert(inventoryLevel).values({ inventoryItemId, locationId: u.locationId }).onConflictDoNothing();
  const stocked = u.stocked !== void 0 ? sql`${u.stocked}` : u.adjustment !== void 0 ? sql`${inventoryLevel.stocked} + ${u.adjustment}` : sql`${inventoryLevel.stocked}`;
  const [row] = await db.update(inventoryLevel).set({ stocked, ...u.incoming !== void 0 ? { incoming: u.incoming } : {} }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, u.locationId), sql`${stocked} >= ${inventoryLevel.reserved}`)).returning();
  if (!row) throw apiError(409, "insufficient_stock", "Stocked quantity cannot be lower than the quantity already reserved for orders");
  return row;
}
async function tryReserveAt(db, inventoryItemId, locationId, quantity, allowBackorder = false) {
  const rows = await db.update(inventoryLevel).set({ reserved: sql`${inventoryLevel.reserved} + ${quantity}` }).where(
    and(
      eq(inventoryLevel.inventoryItemId, inventoryItemId),
      eq(inventoryLevel.locationId, locationId),
      allowBackorder ? void 0 : sql`${inventoryLevel.stocked} - ${inventoryLevel.reserved} >= ${quantity}`
    )
  ).returning({ id: inventoryLevel.id });
  return rows.length > 0;
}
async function reserveAnywhere(db, inventoryItemId, quantity, preferredLocationId, allowBackorder = false) {
  const levels = await db.select({ locationId: inventoryLevel.locationId, available: sql`${inventoryLevel.stocked} - ${inventoryLevel.reserved}` }).from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, inventoryItemId));
  const ordered = [...levels].sort((a, b) => a.locationId === preferredLocationId ? -1 : b.locationId === preferredLocationId ? 1 : b.available - a.available);
  for (const l of ordered) {
    if (await tryReserveAt(db, inventoryItemId, l.locationId, quantity)) return l.locationId;
  }
  if (allowBackorder && ordered[0] && await tryReserveAt(db, inventoryItemId, ordered[0].locationId, quantity, true)) return ordered[0].locationId;
  return null;
}
async function releaseAt(db, inventoryItemId, locationId, quantity) {
  await db.update(inventoryLevel).set({ reserved: sql`greatest(${inventoryLevel.reserved} - ${quantity}, 0)` }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}
async function consumeReservedAt(db, inventoryItemId, locationId, quantity) {
  await db.update(inventoryLevel).set({
    reserved: sql`greatest(${inventoryLevel.reserved} - ${quantity}, 0)`,
    stocked: sql`greatest(${inventoryLevel.stocked} - ${quantity}, 0)`
  }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}
async function restockAt(db, inventoryItemId, locationId, quantity) {
  await db.insert(inventoryLevel).values({ inventoryItemId, locationId }).onConflictDoNothing();
  await db.update(inventoryLevel).set({ stocked: sql`${inventoryLevel.stocked} + ${quantity}` }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}

async function createDraftOrder(tx, input, actor) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const [region$1] = await tx.select().from(region).where(and(eq(region.id, input.regionId), isNull(region.deletedAt)));
  if (!region$1) throw badRequest("Unknown region");
  const [store$1] = await tx.select().from(store).limit(1);
  const salesChannelId = input.salesChannelId || (store$1 == null ? void 0 : store$1.defaultSalesChannelId);
  if (!salesChannelId) throw badRequest("Choose a sales channel");
  const variantIds = input.items.map((i) => i.variantId);
  const variants = await tx.select({ id: productVariant.id, title: productVariant.title, sku: productVariant.sku, productId: product.id, productTitle: product.title, thumbnail: product.thumbnail, typeId: product.typeId, isGiftcard: product.isGiftcard }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(and(inArray(productVariant.id, variantIds), isNull(productVariant.deletedAt)));
  const prices = await calculatePrices(tx, variantIds, { regionId: region$1.id, currencyCode: region$1.currencyCode });
  const rates = region$1.automaticTaxes ? await tx.select().from(taxRate).where(and(eq(taxRate.regionId, region$1.id), isNull(taxRate.deletedAt))) : [];
  const lines = input.items.map((i, idx) => {
    var _a2, _b2;
    const v = variants.find((x) => x.id === i.variantId);
    if (!v) throw badRequest("Unknown variant");
    const unitPrice = (_b2 = i.unitPrice) != null ? _b2 : (_a2 = prices.get(i.variantId)) == null ? void 0 : _a2.amount;
    if (unitPrice == null) throw apiError(422, "variant_not_priced", `${v.productTitle} has no ${region$1.currencyCode} price; enter one`);
    return { key: String(idx), v, quantity: i.quantity, unitPrice, taxRateBps: taxRateFor(rates, v.typeId) };
  });
  let shipping = null;
  if (input.shippingOptionId) {
    const [opt] = await tx.select().from(shippingOption).where(eq(shippingOption.id, input.shippingOptionId));
    if (!opt) throw badRequest("Unknown shipping option");
    const optPrices = await tx.select().from(shippingOptionPrice).where(and(eq(shippingOptionPrice.shippingOptionId, opt.id), eq(shippingOptionPrice.currencyCode, region$1.currencyCode)));
    const price = (_d = (_b = input.shippingAmount) != null ? _b : (_a = optPrices.find((p) => p.regionId === region$1.id)) == null ? void 0 : _a.amount) != null ? _d : (_c = optPrices.find((p) => !p.regionId)) == null ? void 0 : _c.amount;
    if (price == null) throw badRequest(`This shipping option has no ${region$1.currencyCode} price`);
    shipping = { name: opt.name, amount: price, optionId: opt.id };
  }
  const shippingRate = taxRateFor(rates, null);
  const totals = computeTotals({
    items: lines.map((l) => ({ id: l.key, unitPrice: l.unitPrice, quantity: l.quantity, taxRateBps: l.taxRateBps, isTaxInclusive: region$1.taxInclusive })),
    shippingMethods: shipping ? [{ id: "ship", amount: shipping.amount, taxRateBps: shippingRate, isTaxInclusive: region$1.taxInclusive }] : []
  });
  const email = input.email.toLowerCase();
  const [existing] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, email), isNull(customer.deletedAt))).orderBy(desc(customer.hasAccount)).limit(1);
  const customerId = (_i = existing == null ? void 0 : existing.id) != null ? _i : (await tx.insert(customer).values({ email, firstName: (_f = (_e = input.shippingAddress) == null ? void 0 : _e.firstName) != null ? _f : null, lastName: (_h = (_g = input.shippingAddress) == null ? void 0 : _g.lastName) != null ? _h : null }).returning({ id: customer.id }))[0].id;
  const [order$1] = await tx.insert(order).values({
    isDraft: true,
    regionId: region$1.id,
    salesChannelId,
    customerId,
    email,
    currencyCode: region$1.currencyCode,
    shippingAddress: (_j = input.shippingAddress) != null ? _j : null,
    billingAddress: (_k = input.shippingAddress) != null ? _k : null,
    isTaxInclusive: region$1.taxInclusive,
    itemSubtotal: totals.itemSubtotal,
    subtotal: totals.subtotal,
    shippingTotal: totals.shippingTotal,
    taxTotal: totals.taxTotal,
    total: totals.total
  }).returning({ id: order.id, displayId: order.displayId });
  await tx.insert(orderItem).values(
    lines.map((l, idx) => {
      const lt = totals.items[idx];
      return { orderId: order$1.id, variantId: l.v.id, productId: l.v.productId, title: l.v.productTitle, variantTitle: l.v.title, sku: l.v.sku, thumbnail: l.v.thumbnail, quantity: l.quantity, unitPrice: l.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: l.taxRateBps, isTaxInclusive: region$1.taxInclusive, isGiftcard: l.v.isGiftcard, requiresShipping: !l.v.isGiftcard };
    })
  );
  if (shipping) await tx.insert(orderShippingMethod).values({ orderId: order$1.id, shippingOptionId: shipping.optionId, name: shipping.name, amount: shipping.amount, taxTotal: totals.shippingTaxTotal });
  await tx.insert(orderEvent).values({ orderId: order$1.id, type: "draft.created", message: input.note ? `Draft created: ${input.note}` : "Draft order created", actorType: "user", actorId: actor.id, actorName: actor.name });
  return order$1;
}
async function convertDraftOrder(tx, orderId, paid, actor) {
  var _a;
  const [order$1] = await tx.select().from(order).where(and(eq(order.id, orderId), isNull(order.deletedAt)));
  if (!order$1) throw notFound("Draft order");
  if (!order$1.isDraft) throw conflict("This order has already been placed");
  const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
  const [store$1] = await tx.select({ locationId: store.defaultLocationId }).from(store).limit(1);
  for (const item of items) {
    if (!item.variantId) continue;
    const [inv] = await tx.select({ id: inventoryItem.id, manage: productVariant.manageInventory, backorder: productVariant.allowBackorder }).from(inventoryItem).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(eq(inventoryItem.variantId, item.variantId));
    if (!(inv == null ? void 0 : inv.manage)) continue;
    const locationId = await reserveAnywhere(tx, inv.id, item.quantity, store$1 == null ? void 0 : store$1.locationId, inv.backorder);
    if (!locationId) throw apiError(409, "insufficient_inventory", `${item.title} (${(_a = item.variantTitle) != null ? _a : ""}) is out of stock`);
    await tx.insert(reservation).values({ inventoryItemId: inv.id, locationId, quantity: item.quantity, orderId, orderItemId: item.id, description: `Order #${order$1.displayId}` });
  }
  const [col] = await tx.insert(paymentCollection).values({ orderId, currencyCode: order$1.currencyCode, amount: order$1.total, capturedAmount: paid ? order$1.total : 0, status: paid ? "completed" : "awaiting" }).returning();
  const [pay] = await tx.insert(payment).values({ paymentCollectionId: col.id, orderId, providerId: "manual", amount: order$1.total, currencyCode: order$1.currencyCode, capturedAmount: paid ? order$1.total : 0, capturedAt: paid ? /* @__PURE__ */ new Date() : null }).returning({ id: payment.id });
  if (paid) await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount: order$1.total, currencyCode: order$1.currencyCode, providerId: "manual", note: "Draft marked as paid" });
  await tx.update(order).set({ isDraft: false, paymentStatus: paid ? "captured" : "awaiting", paidTotal: paid ? order$1.total : 0, createdAt: /* @__PURE__ */ new Date() }).where(eq(order.id, orderId));
  await tx.insert(orderEvent).values({ orderId, type: "order.placed", message: paid ? "Draft converted and marked as paid" : "Draft converted \xB7 payment awaiting", tone: paid ? "ok" : "warn", actorType: "user", actorId: actor.id, actorName: actor.name });
  return { id: orderId, displayId: order$1.displayId, email: order$1.email, total: order$1.total, currencyCode: order$1.currencyCode };
}
async function listDraftOrders(db) {
  const rows = await db.select({ id: order.id, displayId: order.displayId, email: order.email, total: order.total, currencyCode: order.currencyCode, createdAt: order.createdAt, firstName: customer.firstName, lastName: customer.lastName }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).where(and(eq(order.isDraft, true), isNull(order.deletedAt))).orderBy(desc(order.createdAt));
  const ids = rows.map((r) => r.id);
  const items = ids.length ? await db.select({ orderId: orderItem.orderId, title: orderItem.title, quantity: orderItem.quantity }).from(orderItem).where(inArray(orderItem.orderId, ids)) : [];
  return rows.map((r) => ({ ...r, items: items.filter((i) => i.orderId === r.id).map(({ title, quantity }) => ({ title, quantity })) }));
}

const convert_post = defineValidatedHandler({ params: z.object({ id: z.string() }), body: z.object({ paid: z.boolean().default(false) }) }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const name = actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key";
  const order = await useTx((tx) => convertDraftOrder(tx, params.id, body.paid, { id: actor.id, name }));
  await audit(event, actor, "draft_order.converted", "order", params.id, { paid: body.paid });
  await emitEvent("order.placed", order);
  return { order };
});

const convert_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: convert_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$Y = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await listDraftOrders(useDb()) };
});

const index_get$Z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$Y
}, Symbol.toStringTag, { value: 'Module' }));

const schema$3 = z.object({
  email: emailSchema,
  regionId: z.string().min(1),
  salesChannelId: z.string().nullish(),
  items: z.array(z.object({ variantId: z.string(), quantity: z.number().int().min(1).max(1e3), unitPrice: z.number().int().min(0).nullish() })).min(1).max(100),
  shippingOptionId: z.string().nullish(),
  shippingAmount: z.number().int().min(0).nullish(),
  shippingAddress: addressSchema.nullish(),
  note: z.string().trim().max(500).nullish()
});
const index_post$O = defineValidatedHandler({ body: schema$3 }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const name = actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key";
  const draft = await useTx((tx) => createDraftOrder(tx, body, { id: actor.id, name }));
  await audit(event, actor, "draft_order.created", "order", draft.id);
  return { draftOrder: draft };
});

const index_post$P = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$O
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$W = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const [rows, [total]] = await Promise.all([
    db.select({ id: exchange.id, status: exchange.status, differenceDue: exchange.differenceDue, createdAt: exchange.createdAt, orderId: order.id, displayId: order.displayId, currencyCode: order.currencyCode, email: order.email, firstName: customer.firstName, lastName: customer.lastName }).from(exchange).innerJoin(order, eq(order.id, exchange.orderId)).leftJoin(customer, eq(customer.id, order.customerId)).orderBy(desc(exchange.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(exchange)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

const index_get$X = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$W
}, Symbol.toStringTag, { value: 'Module' }));

function neutralize(value) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}
function toCsvCell(value) {
  if (value === null || value === void 0) return "";
  const s = neutralize(String(value));
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function stringifyCsv(rows) {
  return rows.map((r) => r.map(toCsvCell).join(",")).join("\r\n") + "\r\n";
}

function inventoryStatus(s) {
  if (s.managed === 0) return "not_tracked";
  if (s.available <= 0) return "out_of_stock";
  if (s.low) return "low_stock";
  return "in_stock";
}
async function listProducts(db, q) {
  var _a, _b;
  const p = product;
  const filters = [isNull(p.deletedAt)];
  if (q.status) filters.push(eq(p.status, q.status));
  if (q.collectionId) filters.push(eq(p.collectionId, q.collectionId));
  if (q.salesChannelId) {
    filters.push(
      exists(
        db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, p.id), eq(productSalesChannel.salesChannelId, q.salesChannelId)))
      )
    );
  }
  if (q.q) {
    const like = `%${q.q.replace(/[%_]/g, "\\$&")}%`;
    filters.push(
      or(
        ilike(p.title, like),
        ilike(p.handle, like),
        exists(
          db.select({ x: sql`1` }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt), ilike(productVariant.sku, like)))
        )
      )
    );
  }
  const where = and(...filters);
  const orderCol = { created_at: p.createdAt, title: p.title, updated_at: p.updatedAt }[q.order.replace("-", "")];
  const [rows, [total]] = await Promise.all([
    db.select({
      id: p.id,
      title: p.title,
      handle: p.handle,
      status: p.status,
      thumbnail: p.thumbnail,
      isGiftcard: p.isGiftcard,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      collectionId: p.collectionId,
      collectionTitle: productCollection.title
    }).from(p).leftJoin(productCollection, eq(productCollection.id, p.collectionId)).where(where).orderBy(q.order.startsWith("-") ? desc(orderCol) : asc(orderCol), desc(p.id)).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(p).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  if (!ids.length) return { data: [], count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
  const avail = db.select({
    itemId: inventoryLevel.inventoryItemId,
    available: sql`sum(${inventoryLevel.stocked} - ${inventoryLevel.reserved})::int`.as("available")
  }).from(inventoryLevel).groupBy(inventoryLevel.inventoryItemId).as("avail");
  const v = productVariant;
  const [stock, channels] = await Promise.all([
    db.select({
      productId: v.productId,
      variants: sql`count(*)::int`,
      managed: sql`(count(*) filter (where ${v.manageInventory}))::int`,
      available: sql`coalesce(sum(${avail.available}) filter (where ${v.manageInventory}), 0)::int`,
      low: sql`coalesce(bool_or(${v.manageInventory} and coalesce(${avail.available}, 0) <= ${inventoryItem.lowStockThreshold}), false)`
    }).from(v).leftJoin(inventoryItem, eq(inventoryItem.variantId, v.id)).leftJoin(avail, eq(avail.itemId, inventoryItem.id)).where(and(inArray(v.productId, ids), isNull(v.deletedAt))).groupBy(v.productId),
    db.select({ productId: productSalesChannel.productId, id: salesChannel.id, name: salesChannel.name }).from(productSalesChannel).innerJoin(salesChannel, eq(salesChannel.id, productSalesChannel.salesChannelId)).where(inArray(productSalesChannel.productId, ids))
  ]);
  const data = rows.map((r) => {
    var _a2;
    const s = (_a2 = stock.find((x) => x.productId === r.id)) != null ? _a2 : { variants: 0, managed: 0, available: 0, low: false };
    return {
      ...r,
      variantCount: s.variants,
      inventory: { status: inventoryStatus(s), available: s.available, managedVariants: s.managed },
      salesChannels: channels.filter((c) => c.productId === r.id).map(({ id, name }) => ({ id, name }))
    };
  });
  return { data, count: (_b = total == null ? void 0 : total.value) != null ? _b : 0 };
}
async function getProductDetail(db, id) {
  var _a, _b;
  const [product$1] = await db.select().from(product).where(and(eq(product.id, id), isNull(product.deletedAt)));
  if (!product$1) throw notFound("Product");
  const [options, variants, images, categories, tags, channels, collection, type] = await Promise.all([
    db.select().from(productOption).where(eq(productOption.productId, id)).orderBy(asc(productOption.rank)),
    db.select().from(productVariant).where(and(eq(productVariant.productId, id), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select().from(productImage).where(eq(productImage.productId, id)).orderBy(asc(productImage.rank)),
    db.select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle }).from(productCategoryProduct).innerJoin(productCategory, eq(productCategory.id, productCategoryProduct.categoryId)).where(eq(productCategoryProduct.productId, id)),
    db.select({ id: productTag.id, value: productTag.value }).from(productTagLink).innerJoin(productTag, eq(productTag.id, productTagLink.tagId)).where(eq(productTagLink.productId, id)),
    db.select({ id: salesChannel.id, name: salesChannel.name }).from(productSalesChannel).innerJoin(salesChannel, eq(salesChannel.id, productSalesChannel.salesChannelId)).where(eq(productSalesChannel.productId, id)),
    product$1.collectionId ? db.select().from(productCollection).where(eq(productCollection.id, product$1.collectionId)) : Promise.resolve([]),
    product$1.typeId ? db.select().from(productType).where(eq(productType.id, product$1.typeId)) : Promise.resolve([])
  ]);
  const optionIds = options.map((o) => o.id);
  const variantIds = variants.map((v) => v.id);
  const [values, links, prices, items] = await Promise.all([
    optionIds.length ? db.select().from(productOptionValue).where(inArray(productOptionValue.optionId, optionIds)).orderBy(asc(productOptionValue.rank)) : Promise.resolve([]),
    variantIds.length ? db.select().from(variantOptionValue).where(inArray(variantOptionValue.variantId, variantIds)) : Promise.resolve([]),
    variantIds.length ? db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode, regionId: price.regionId, minQuantity: price.minQuantity, maxQuantity: price.maxQuantity, priceListId: price.priceListId }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).where(and(inArray(priceSet.variantId, variantIds), isNull(price.deletedAt))) : Promise.resolve([]),
    variantIds.length ? db.select().from(inventoryItem).where(inArray(inventoryItem.variantId, variantIds)) : Promise.resolve([])
  ]);
  const levels = items.length ? await db.select().from(inventoryLevel).where(inArray(inventoryLevel.inventoryItemId, items.map((i) => i.id))) : [];
  const valueById = new Map(values.map((v) => [v.id, v]));
  const optionById = new Map(options.map((o) => [o.id, o]));
  return {
    ...product$1,
    collection: (_a = collection[0]) != null ? _a : null,
    type: (_b = type[0]) != null ? _b : null,
    images: images.map(({ id: id2, url, alt, rank }) => ({ id: id2, url, alt, rank })),
    categories,
    categoryIds: categories.map((c) => c.id),
    tags: tags.map((x) => x.value),
    salesChannels: channels,
    salesChannelIds: channels.map((c) => c.id),
    options: options.map((o) => ({ id: o.id, title: o.title, values: values.filter((v) => v.optionId === o.id).map((v) => v.value) })),
    variants: variants.map((v) => {
      var _a2, _b2;
      const item = items.find((i) => i.variantId === v.id);
      const opts = {};
      for (const l of links.filter((x) => x.variantId === v.id)) {
        const val = valueById.get(l.optionValueId);
        const opt = val && optionById.get(val.optionId);
        if (val && opt) opts[opt.title] = val.value;
      }
      return {
        id: v.id,
        title: v.title,
        sku: v.sku,
        barcode: v.barcode,
        manageInventory: v.manageInventory,
        allowBackorder: v.allowBackorder,
        weight: v.weight,
        options: opts,
        prices: prices.filter((p) => p.variantId === v.id && !p.priceListId).map(({ amount, currencyCode, regionId, minQuantity, maxQuantity }) => ({ amount, currencyCode, regionId, minQuantity, maxQuantity })),
        inventoryItemId: (_a2 = item == null ? void 0 : item.id) != null ? _a2 : null,
        lowStockThreshold: (_b2 = item == null ? void 0 : item.lowStockThreshold) != null ? _b2 : null,
        inventory: item ? levels.filter((l) => l.inventoryItemId === item.id).map((l) => ({ locationId: l.locationId, stocked: l.stocked, reserved: l.reserved, incoming: l.incoming })) : []
      };
    })
  };
}
function combos(options) {
  return options.reduce((acc, o) => acc.flatMap((c) => o.values.map((_, i) => [...c, i])), [[]]);
}
function resolveVariants(input) {
  if (input.variants.length) return input.variants;
  if (!input.options.length) return [{ title: "Default", options: {}, prices: [], manageInventory: !input.isGiftcard, allowBackorder: false }];
  return combos(input.options).map((c) => ({
    options: Object.fromEntries(c.map((vi, oi) => [input.options[oi].title, input.options[oi].values[vi]])),
    prices: [],
    manageInventory: !input.isGiftcard,
    allowBackorder: false
  }));
}
async function saveProduct(tx, input, id) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
  const handle = input.handle || toHandle(input.title) || `product-${Date.now()}`;
  const [taken] = await tx.select({ id: product.id }).from(product).where(and(eq(product.handle, handle), id ? ne(product.id, id) : void 0));
  if (taken) throw conflict(`The handle "${handle}" is already used by another product`, [{ path: "handle", message: "Handle is taken" }]);
  const variants = resolveVariants(input);
  const skus = variants.map((v) => v.sku).filter((s) => Boolean(s));
  if (skus.length) {
    const keepIds = variants.map((v) => v.id).filter((x) => Boolean(x));
    const clash = await tx.select({ sku: productVariant.sku }).from(productVariant).where(and(inArray(productVariant.sku, skus), isNull(productVariant.deletedAt), keepIds.length ? notInArray(productVariant.id, keepIds) : void 0));
    if (clash.length) throw conflict(`SKU already in use: ${clash.map((c) => c.sku).join(", ")}`, [{ path: "variants", message: "SKU already in use" }]);
  }
  const fields = {
    title: input.title,
    subtitle: (_a = input.subtitle) != null ? _a : null,
    handle,
    description: (_b = input.description) != null ? _b : null,
    status: input.status,
    thumbnail: input.thumbnail || ((_c = input.images[0]) == null ? void 0 : _c.url) || null,
    isGiftcard: input.isGiftcard,
    discountable: input.discountable,
    weight: (_d = input.weight) != null ? _d : null,
    length: (_e = input.length) != null ? _e : null,
    height: (_f = input.height) != null ? _f : null,
    width: (_g = input.width) != null ? _g : null,
    material: (_h = input.material) != null ? _h : null,
    originCountry: input.originCountry || null,
    hsCode: (_i = input.hsCode) != null ? _i : null,
    typeId: input.typeId || null,
    collectionId: input.collectionId || null,
    seoTitle: (_j = input.seoTitle) != null ? _j : null,
    seoDescription: (_k = input.seoDescription) != null ? _k : null
  };
  let productId = id;
  if (productId) {
    const [row] = await tx.update(product).set(fields).where(and(eq(product.id, productId), isNull(product.deletedAt))).returning({ id: product.id });
    if (!row) throw notFound("Product");
  } else {
    const [profile] = await tx.select({ id: shippingProfile.id }).from(shippingProfile).where(eq(shippingProfile.type, input.isGiftcard ? "gift_card" : "default")).limit(1);
    const [row] = await tx.insert(product).values({ ...fields, shippingProfileId: (_l = profile == null ? void 0 : profile.id) != null ? _l : null }).returning({ id: product.id });
    productId = row.id;
  }
  const pid = productId;
  await tx.delete(productCategoryProduct).where(eq(productCategoryProduct.productId, pid));
  if (input.categoryIds.length) await tx.insert(productCategoryProduct).values([...new Set(input.categoryIds)].map((categoryId) => ({ categoryId, productId: pid })));
  await tx.delete(productTagLink).where(eq(productTagLink.productId, pid));
  const tagValues = [...new Set(input.tags.map((x) => x.toLowerCase()))];
  if (tagValues.length) {
    await tx.insert(productTag).values(tagValues.map((value) => ({ value }))).onConflictDoNothing({ target: productTag.value });
    const tagRows = await tx.select({ id: productTag.id }).from(productTag).where(inArray(productTag.value, tagValues));
    await tx.insert(productTagLink).values(tagRows.map((r) => ({ productId: pid, tagId: r.id })));
  }
  await tx.delete(productSalesChannel).where(eq(productSalesChannel.productId, pid));
  if (input.salesChannelIds.length) await tx.insert(productSalesChannel).values([...new Set(input.salesChannelIds)].map((salesChannelId) => ({ productId: pid, salesChannelId })));
  await tx.delete(productImage).where(eq(productImage.productId, pid));
  if (input.images.length) await tx.insert(productImage).values(input.images.map((img, rank) => {
    var _a2;
    return { productId: pid, url: img.url, alt: (_a2 = img.alt) != null ? _a2 : null, rank };
  }));
  const existingOptions = await tx.select().from(productOption).where(eq(productOption.productId, pid));
  const valueIdByKey = /* @__PURE__ */ new Map();
  const keptOptionIds = [];
  for (const [rank, o] of input.options.entries()) {
    let opt = existingOptions.find((e) => e.title.toLowerCase() === o.title.toLowerCase());
    if (opt) await tx.update(productOption).set({ title: o.title, rank }).where(eq(productOption.id, opt.id));
    else opt = (await tx.insert(productOption).values({ productId: pid, title: o.title, rank }).returning())[0];
    keptOptionIds.push(opt.id);
    const existingValues = await tx.select().from(productOptionValue).where(eq(productOptionValue.optionId, opt.id));
    const keptValueIds = [];
    for (const [vrank, value] of o.values.entries()) {
      let val = existingValues.find((e) => e.value.toLowerCase() === value.toLowerCase());
      if (val) await tx.update(productOptionValue).set({ value, rank: vrank }).where(eq(productOptionValue.id, val.id));
      else val = (await tx.insert(productOptionValue).values({ optionId: opt.id, value, rank: vrank }).returning())[0];
      keptValueIds.push(val.id);
      valueIdByKey.set(`${o.title}\0${value}`, val.id);
    }
    const dropValues = existingValues.filter((e) => !keptValueIds.includes(e.id)).map((e) => e.id);
    if (dropValues.length) await tx.delete(productOptionValue).where(inArray(productOptionValue.id, dropValues));
  }
  const dropOptions = existingOptions.filter((e) => !keptOptionIds.includes(e.id)).map((e) => e.id);
  if (dropOptions.length) await tx.delete(productOption).where(inArray(productOption.id, dropOptions));
  const existingVariants = await tx.select().from(productVariant).where(and(eq(productVariant.productId, pid), isNull(productVariant.deletedAt)));
  const keptVariantIds = [];
  for (const [rank, v] of variants.entries()) {
    const title = v.title || input.options.map((o) => v.options[o.title]).join(" / ") || "Default";
    const vf = { title, sku: v.sku || null, barcode: v.barcode || null, manageInventory: v.manageInventory, allowBackorder: v.allowBackorder, weight: (_m = v.weight) != null ? _m : null, rank };
    const existing = v.id ? existingVariants.find((e) => e.id === v.id) : void 0;
    const variantId = existing ? (await tx.update(productVariant).set(vf).where(eq(productVariant.id, existing.id)).returning({ id: productVariant.id }))[0].id : (await tx.insert(productVariant).values({ ...vf, productId: pid }).returning({ id: productVariant.id }))[0].id;
    keptVariantIds.push(variantId);
    await tx.delete(variantOptionValue).where(eq(variantOptionValue.variantId, variantId));
    const valueIds = input.options.map((o) => valueIdByKey.get(`${o.title}\0${v.options[o.title]}`)).filter((x) => Boolean(x));
    if (valueIds.length) await tx.insert(variantOptionValue).values(valueIds.map((optionValueId) => ({ variantId, optionValueId })));
    const [set] = await tx.insert(priceSet).values({ variantId }).onConflictDoUpdate({ target: priceSet.variantId, set: { updatedAt: /* @__PURE__ */ new Date() } }).returning({ id: priceSet.id });
    await tx.delete(price).where(and(eq(price.priceSetId, set.id), isNull(price.priceListId)));
    if (v.prices.length) {
      await tx.insert(price).values(
        v.prices.map((p) => {
          var _a2, _b2;
          return { priceSetId: set.id, amount: p.amount, currencyCode: p.currencyCode, regionId: p.regionId || null, minQuantity: (_a2 = p.minQuantity) != null ? _a2 : null, maxQuantity: (_b2 = p.maxQuantity) != null ? _b2 : null };
        })
      );
    }
    if (v.manageInventory) {
      const [item] = await tx.insert(inventoryItem).values({ variantId, sku: vf.sku }).onConflictDoUpdate({ target: inventoryItem.variantId, set: { sku: vf.sku } }).returning({ id: inventoryItem.id });
      for (const lvl of (_n = v.inventory) != null ? _n : []) {
        await tx.insert(inventoryLevel).values({ inventoryItemId: item.id, locationId: lvl.locationId, stocked: lvl.stocked }).onConflictDoUpdate({ target: [inventoryLevel.inventoryItemId, inventoryLevel.locationId], set: { stocked: lvl.stocked } });
      }
    }
  }
  const dropVariants = existingVariants.filter((e) => !keptVariantIds.includes(e.id)).map((e) => e.id);
  if (dropVariants.length) {
    await tx.update(productVariant).set({ deletedAt: /* @__PURE__ */ new Date(), sku: null }).where(inArray(productVariant.id, dropVariants));
  }
  return { id: pid, created: !id };
}
async function deleteProduct(tx, id) {
  const [row] = await tx.update(product).set({ deletedAt: /* @__PURE__ */ new Date(), handle: sql`${product.handle} || '-deleted-' || ${product.id}` }).where(and(eq(product.id, id), isNull(product.deletedAt))).returning({ id: product.id });
  if (!row) throw notFound("Product");
  await tx.update(productVariant).set({ deletedAt: /* @__PURE__ */ new Date(), sku: null }).where(eq(productVariant.productId, id));
}

const OPTION_SLOTS = [1, 2, 3];
function productCsvHeader(currencies) {
  return ["handle", "title", "subtitle", "description", "status", "collection", "type", "tags", ...OPTION_SLOTS.flatMap((n) => [`option${n}_name`, `option${n}_value`]), "sku", "barcode", "manage_inventory", ...currencies.map((c) => `price_${c.toLowerCase()}`), "stock"];
}
async function exportProductsChunk(db, offset, limit, currencies) {
  var _a, _b;
  const products = await db.select({ p: product, collection: productCollection.handle, type: productType.value }).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).leftJoin(productType, eq(productType.id, product.typeId)).where(isNull(product.deletedAt)).orderBy(asc(product.createdAt), asc(product.id)).limit(limit).offset(offset);
  const [{ total } = { total: 0 }] = await db.select({ total: sql`count(*)::int` }).from(product).where(isNull(product.deletedAt));
  const ids = products.map((r) => r.p.id);
  if (!ids.length) return { csv: offset === 0 ? stringifyCsv([productCsvHeader(currencies)]) : "", nextOffset: null, total };
  const [variants, tags, options, values, links, prices, stock] = await Promise.all([
    db.select().from(productVariant).where(and(inArray(productVariant.productId, ids), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select({ productId: productTagLink.productId, value: productTag.value }).from(productTagLink).innerJoin(productTag, eq(productTag.id, productTagLink.tagId)).where(inArray(productTagLink.productId, ids)),
    db.select().from(productOption).where(inArray(productOption.productId, ids)).orderBy(asc(productOption.rank)),
    db.select({ id: productOptionValue.id, optionId: productOptionValue.optionId, value: productOptionValue.value }).from(productOptionValue).innerJoin(productOption, eq(productOption.id, productOptionValue.optionId)).where(inArray(productOption.productId, ids)),
    db.select({ variantId: variantOptionValue.variantId, optionValueId: variantOptionValue.optionValueId }).from(variantOptionValue).innerJoin(productVariant, eq(productVariant.id, variantOptionValue.variantId)).where(inArray(productVariant.productId, ids)),
    db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).innerJoin(productVariant, eq(productVariant.id, priceSet.variantId)).where(and(inArray(productVariant.productId, ids), isNull(price.priceListId), isNull(price.regionId), isNull(price.deletedAt))),
    db.select({ variantId: inventoryItem.variantId, stocked: sql`coalesce(sum(${inventoryLevel.stocked}), 0)::int` }).from(inventoryItem).leftJoin(inventoryLevel, eq(inventoryLevel.inventoryItemId, inventoryItem.id)).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(inArray(productVariant.productId, ids)).groupBy(inventoryItem.variantId)
  ]);
  const rows = offset === 0 ? [productCsvHeader(currencies)] : [];
  for (const { p, collection, type } of products) {
    const opts = options.filter((o) => o.productId === p.id);
    for (const [vi, v] of variants.filter((x) => x.productId === p.id).entries()) {
      const vValues = links.filter((l) => l.variantId === v.id).map((l) => values.find((x) => x.id === l.optionValueId)).filter(Boolean);
      const optionCells = OPTION_SLOTS.flatMap((n) => {
        var _a2, _b2;
        const o = opts[n - 1];
        return o ? [o.title, (_b2 = (_a2 = vValues.find((x) => x.optionId === o.id)) == null ? void 0 : _a2.value) != null ? _b2 : ""] : ["", ""];
      });
      const first = vi === 0;
      rows.push([
        p.handle,
        first ? p.title : "",
        first ? p.subtitle : "",
        first ? p.description : "",
        first ? p.status : "",
        first ? collection : "",
        first ? type : "",
        first ? tags.filter((x) => x.productId === p.id).map((x) => x.value).join(", ") : "",
        ...optionCells,
        v.sku,
        v.barcode,
        v.manageInventory ? "true" : "false",
        ...currencies.map((c) => {
          const pr = prices.find((x) => x.variantId === v.id && x.currencyCode === c);
          return pr ? fromMinor(pr.amount, c) : "";
        }),
        v.manageInventory ? (_b = (_a = stock.find((s) => s.variantId === v.id)) == null ? void 0 : _a.stocked) != null ? _b : 0 : ""
      ]);
    }
  }
  const next = offset + products.length;
  return { csv: stringifyCsv(rows), nextOffset: next < total ? next : null, total };
}
async function exportOrdersChunk(db, offset, limit) {
  var _a, _b, _c, _d, _e;
  const rows = await db.select({ o: order, firstName: customer.firstName, lastName: customer.lastName, channel: salesChannel.name }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).leftJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(and(isNull(order.deletedAt), eq(order.isDraft, false))).orderBy(desc(order.createdAt), desc(order.id)).limit(limit).offset(offset);
  const [{ total } = { total: 0 }] = await db.select({ total: sql`count(*)::int` }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false)));
  const ids = rows.map((r) => r.o.id);
  const counts = ids.length ? await db.select({ orderId: orderItem.orderId, n: sql`sum(${orderItem.quantity})::int` }).from(orderItem).where(inArray(orderItem.orderId, ids)).groupBy(orderItem.orderId) : [];
  const header = ["order", "created_at", "email", "customer", "status", "payment_status", "fulfillment_status", "sales_channel", "country", "currency", "items", "subtotal", "discount", "shipping", "tax", "total", "refunded", "promo_codes"];
  const out = offset === 0 ? [header] : [];
  for (const { o, firstName, lastName, channel } of rows) {
    const m = (n) => fromMinor(n, o.currencyCode);
    out.push([o.displayId, o.createdAt.toISOString(), o.email, [firstName, lastName].filter(Boolean).join(" "), o.status, o.paymentStatus, o.fulfillmentStatus, channel, (_c = (_b = (_a = o.shippingAddress) == null ? void 0 : _a.countryCode) == null ? void 0 : _b.toUpperCase()) != null ? _c : "", o.currencyCode, (_e = (_d = counts.find((c) => c.orderId === o.id)) == null ? void 0 : _d.n) != null ? _e : 0, m(o.itemSubtotal), m(o.discountTotal), m(o.shippingTotal), m(o.taxTotal), m(o.total), m(o.refundedTotal), o.promoCodes.join(" ")]);
  }
  const next = offset + rows.length;
  return { csv: stringifyCsv(out), nextOffset: next < total ? next : null, total };
}
async function rowsToProductInput(db, rows, currencies, existingId) {
  var _a, _b, _c;
  const head = rows[0];
  const optionTitles = OPTION_SLOTS.map((n) => head[`option${n}_name`]).filter((x) => Boolean(x));
  const options = optionTitles.map((title, i) => ({ title, values: [...new Set(rows.map((r) => r[`option${i + 1}_value`]).filter((x) => Boolean(x)))] }));
  const [collection] = head.collection ? await db.select({ id: productCollection.id }).from(productCollection).where(eq(productCollection.handle, head.collection)) : [];
  let typeId = null;
  if (head.type) {
    const [ty] = await db.insert(productType).values({ value: head.type }).onConflictDoUpdate({ target: productType.value, set: { deletedAt: null } }).returning({ id: productType.id });
    typeId = ty.id;
  }
  const existingVariants = existingId ? await db.select({ id: productVariant.id, sku: productVariant.sku }).from(productVariant).where(and(eq(productVariant.productId, existingId), isNull(productVariant.deletedAt))) : [];
  const [loc] = await db.select({ id: store.defaultLocationId }).from(store).limit(1);
  const input = {
    title: head.title || head.handle,
    subtitle: head.subtitle || null,
    handle: toHandle(head.handle),
    description: head.description || null,
    status: ["draft", "proposed", "published", "rejected"].includes((_a = head.status) != null ? _a : "") ? head.status : "draft",
    collectionId: (_b = collection == null ? void 0 : collection.id) != null ? _b : null,
    typeId,
    tags: ((_c = head.tags) != null ? _c : "").split(",").map((x) => x.trim()).filter(Boolean),
    options,
    variants: rows.map((r) => {
      var _a2, _b2;
      const manage = ((_a2 = r.manage_inventory) != null ? _a2 : "true").toLowerCase() !== "false";
      return {
        id: (_b2 = existingVariants.find((v) => v.sku && v.sku === r.sku)) == null ? void 0 : _b2.id,
        sku: r.sku || null,
        barcode: r.barcode || null,
        manageInventory: manage,
        allowBackorder: false,
        options: Object.fromEntries(optionTitles.map((title, i) => {
          var _a3;
          return [title, (_a3 = r[`option${i + 1}_value`]) != null ? _a3 : ""];
        })),
        prices: currencies.filter((c) => r[`price_${c.toLowerCase()}`]).map((c) => ({ amount: toMinor(r[`price_${c.toLowerCase()}`], c), currencyCode: c })),
        inventory: manage && r.stock !== void 0 && r.stock !== "" && (loc == null ? void 0 : loc.id) ? [{ locationId: loc.id, stocked: Math.max(0, Math.floor(Number(r.stock) || 0)) }] : void 0
      };
    })
  };
  return productInputSchema.parse(input);
}
async function importProductGroup(db, withTx, rows, currencies, dryRun) {
  var _a, _b, _c, _d, _e;
  const handle = toHandle((_b = (_a = rows[0]) == null ? void 0 : _a.handle) != null ? _b : "");
  if (!handle) return { handle: (_d = (_c = rows[0]) == null ? void 0 : _c.handle) != null ? _d : "", action: "error", message: "Missing handle" };
  try {
    const [existing] = await db.select({ id: product.id }).from(product).where(and(eq(product.handle, handle), isNull(product.deletedAt)));
    const input = await rowsToProductInput(db, rows, currencies, (_e = existing == null ? void 0 : existing.id) != null ? _e : null);
    if (dryRun) return { handle, action: existing ? "updated" : "created", message: `${input.variants.length} variant(s)` };
    await withTx((tx) => saveProduct(tx, input, existing == null ? void 0 : existing.id));
    return { handle, action: existing ? "updated" : "created", message: `${input.variants.length} variant(s)` };
  } catch (err) {
    const issues = err.issues;
    return { handle, action: "error", message: issues ? issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") : err instanceof Error ? err.message : "Failed" };
  }
}

const orders_get$2 = defineValidatedHandler({ query: z.object({ offset: z.coerce.number().int().min(0).default(0), limit: z.coerce.number().int().min(1).max(1e3).default(500) }) }, async (event, { query }) => {
  const actor = await requireAdmin(event);
  const result = await exportOrdersChunk(useDb(), query.offset, query.limit);
  if (query.offset === 0) await audit(event, actor, "export.orders", "order", null, { total: result.total });
  return result;
});

const orders_get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: orders_get$2
}, Symbol.toStringTag, { value: 'Module' }));

async function storeCurrencies() {
  const db = useDb();
  const [s] = await db.select({ id: store.id }).from(store).where(isNull(store.deletedAt)).limit(1);
  if (!s) return ["GHS"];
  const rows = await db.select({ code: storeCurrency.currencyCode }).from(storeCurrency).where(eq(storeCurrency.storeId, s.id)).orderBy(asc(storeCurrency.currencyCode));
  return rows.map((r) => r.code);
}

const products_get = defineValidatedHandler({ query: z.object({ offset: z.coerce.number().int().min(0).default(0), limit: z.coerce.number().int().min(1).max(500).default(200) }) }, async (event, { query }) => {
  const actor = await requireAdmin(event);
  const result = await exportProductsChunk(useDb(), query.offset, query.limit, await storeCurrencies());
  if (query.offset === 0) await audit(event, actor, "export.products", "product", null, { total: result.total });
  return result;
});

const products_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: products_get
}, Symbol.toStringTag, { value: 'Module' }));

const setup_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const [locations, profiles, [storeRow], countries] = await Promise.all([
    db.select().from(stockLocation).where(isNull(stockLocation.deletedAt)).orderBy(asc(stockLocation.createdAt)),
    db.select().from(shippingProfile).where(isNull(shippingProfile.deletedAt)).orderBy(asc(shippingProfile.createdAt)),
    db.select({ defaultLocationId: store.defaultLocationId }).from(store).limit(1),
    db.select({ iso2: regionCountry.iso2, name: regionCountry.name }).from(regionCountry).orderBy(asc(regionCountry.name))
  ]);
  const locIds = locations.map((l) => l.id);
  const zones = locIds.length ? await db.select().from(serviceZone).where(inArray(serviceZone.locationId, locIds)).orderBy(asc(serviceZone.createdAt)) : [];
  const zoneIds = zones.map((z) => z.id);
  const [zoneCountries, options] = await Promise.all([
    zoneIds.length ? db.select().from(serviceZoneCountry).where(inArray(serviceZoneCountry.serviceZoneId, zoneIds)) : Promise.resolve([]),
    zoneIds.length ? db.select().from(shippingOption).where(inArray(shippingOption.serviceZoneId, zoneIds)).orderBy(asc(shippingOption.createdAt)) : Promise.resolve([])
  ]);
  const liveOptions = options.filter((o) => !o.deletedAt);
  const prices = liveOptions.length ? await db.select().from(shippingOptionPrice).where(inArray(shippingOptionPrice.shippingOptionId, liveOptions.map((o) => o.id))) : [];
  return {
    defaultLocationId: (_a = storeRow == null ? void 0 : storeRow.defaultLocationId) != null ? _a : null,
    countries,
    profiles,
    locations: locations.map((l) => ({
      ...l,
      serviceZones: zones.filter((z) => z.locationId === l.id).map((z) => ({
        ...z,
        countries: zoneCountries.filter((c) => c.serviceZoneId === z.id).map((c) => c.countryCode),
        shippingOptions: liveOptions.filter((o) => o.serviceZoneId === z.id).map((o) => ({ ...o, prices: prices.filter((p) => p.shippingOptionId === o.id).map(({ currencyCode, regionId, amount }) => ({ currencyCode, regionId, amount })) }))
      }))
    }))
  };
});

const setup_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: setup_get
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$q = defineValidatedHandler({ params: idParamSchema, body: giftCardUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const [current] = await useDb().select().from(giftCard).where(eq(giftCard.id, params.id));
  if (!current) throw notFound("Gift card");
  if (body.balance !== void 0 && body.balance > current.value) throw badRequest("Balance can\u2019t exceed the card\u2019s value");
  const [row] = await useDb().update(giftCard).set({ isDisabled: body.isDisabled, balance: body.balance, endsAt: body.endsAt === void 0 ? void 0 : body.endsAt }).where(eq(giftCard.id, params.id)).returning();
  await audit(event, actor, "gift_card.updated", "gift_card", params.id, { isDisabled: body.isDisabled, balance: body.balance });
  return { giftCard: { ...row, code: void 0, codeLast4: row.code.slice(-4) } };
});

const _id__post$r = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$q
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$U = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), q: z.string().max(60).optional() }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const where = and(isNull(giftCard.deletedAt), query.q ? ilike(giftCard.code, `%${query.q}%`) : void 0);
  const [rows, [total]] = await Promise.all([useDb().select().from(giftCard).where(where).orderBy(desc(giftCard.createdAt)).limit(query.limit).offset(query.offset), useDb().select({ value: count() }).from(giftCard).where(where)]);
  return listResponse(rows.map((g) => ({ ...g, code: void 0, codeLast4: g.code.slice(-4) })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

const index_get$V = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$U
}, Symbol.toStringTag, { value: 'Module' }));

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function generateCode() {
  const bytes = randomBytes(12);
  const chars = [...bytes].map((b) => ALPHABET[b % ALPHABET.length]);
  return `KOLA-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
}
const index_post$M = defineValidatedHandler({ body: giftCardInputSchema }, async (event, { body }) => {
  var _a, _b, _c;
  const actor = await requireAdmin(event, "admin");
  const code = (_a = body.code) != null ? _a : generateCode();
  const [row] = await useDb().insert(giftCard).values({ code, value: body.value, balance: body.value, currencyCode: body.currencyCode, regionId: (_b = body.regionId) != null ? _b : null, endsAt: (_c = body.endsAt) != null ? _c : null }).onConflictDoNothing().returning();
  if (!row) throw conflict("That code is already in use");
  await audit(event, actor, "gift_card.created", "gift_card", row.id, { value: body.value, currencyCode: body.currencyCode });
  return { giftCard: row };
});

const index_post$N = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$M
}, Symbol.toStringTag, { value: 'Module' }));

const schema$2 = z.object({
  products: z.array(z.array(z.record(z.string(), z.string().max(2e4))).min(1).max(200)).min(1).max(50),
  dryRun: z.boolean().default(false)
});
const products_post = defineValidatedHandler({ body: schema$2 }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const currencies = await storeCurrencies();
  const url = useServerConfig().databaseUrl;
  const results = [];
  for (const rows of body.products) results.push(await importProductGroup(useDb(), (fn) => withTx(url, fn), rows, currencies, body.dryRun));
  if (!body.dryRun) await audit(event, actor, "import.products", "product", null, { created: results.filter((r) => r.action === "created").length, updated: results.filter((r) => r.action === "updated").length, errors: results.filter((r) => r.action === "error").length });
  return { results };
});

const products_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: products_post
}, Symbol.toStringTag, { value: 'Module' }));

const locationInputSchema = z.object({
  name: z.string().trim().min(1).max(200),
  address: addressSchema.nullish()
});
const inventoryListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
  q: z.string().trim().max(200).optional(),
  locationId: z.string().optional(),
  status: z.enum(["low_stock", "out_of_stock", "in_stock"]).optional()
});
const levelUpdateSchema = z.object({
  locationId: z.string().min(1),
  stocked: z.number().int().min(0).max(1e7).optional(),
  adjustment: z.number().int().min(-1e7).max(1e7).optional(),
  incoming: z.number().int().min(0).max(1e7).optional()
}).refine((v) => v.stocked === void 0 || v.adjustment === void 0, { message: "Send stocked or adjustment, not both" });
const inventoryItemUpdateSchema = z.object({
  lowStockThreshold: z.number().int().min(0).max(1e5).optional(),
  levels: z.array(levelUpdateSchema).max(50).optional()
});
const shippingProfileInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  type: z.enum(["default", "gift_card", "custom"]).default("custom")
});
const serviceZoneInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  countries: z.array(z.string().trim().toLowerCase().length(2)).min(1).max(250)
});
const shippingRuleSchema = z.object({
  attribute: z.enum(["subtotal", "is_return", "enabled_in_store"]),
  operator: z.enum(["gte", "lte", "eq"]),
  value: z.union([z.number(), z.string(), z.boolean()])
});
const shippingOptionInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  serviceZoneId: z.string().min(1),
  shippingProfileId: z.string().min(1),
  priceType: z.enum(["flat", "calculated"]).default("flat"),
  description: z.string().trim().max(300).nullish(),
  isReturn: z.boolean().default(false),
  adminOnly: z.boolean().default(false),
  rules: z.array(shippingRuleSchema).max(10).default([]),
  prices: z.array(z.object({ currencyCode: z.string().trim().toUpperCase().length(3), regionId: z.string().nullish(), amount: z.number().int().min(0).max(1e8) })).max(50).default([])
});

const _id__post$o = defineValidatedHandler({ params: idParamSchema, body: inventoryItemUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    var _a;
    if (body.lowStockThreshold !== void 0) {
      const [row] = await tx.update(inventoryItem).set({ lowStockThreshold: body.lowStockThreshold }).where(eq(inventoryItem.id, params.id)).returning({ id: inventoryItem.id });
      if (!row) throw notFound("Inventory item");
    }
    for (const level of (_a = body.levels) != null ? _a : []) await updateLevel(tx, params.id, level);
  });
  await audit(event, actor, "inventory.adjusted", "inventory_item", params.id, { levels: body.levels, lowStockThreshold: body.lowStockThreshold });
  const levels = await useDb().select().from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, params.id));
  return { id: params.id, levels: levels.map((l) => ({ locationId: l.locationId, stocked: l.stocked, reserved: l.reserved, incoming: l.incoming, available: l.stocked - l.reserved })) };
});

const _id__post$p = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$o
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$S = defineValidatedHandler({ query: inventoryListQuerySchema }, async (event, { query }) => {
  await requireAdmin(event);
  const { data, count } = await listInventory(useDb(), query);
  return listResponse(data, count, query.limit, query.offset);
});

const index_get$T = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$S
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$w = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(invite).set({ deletedAt: /* @__PURE__ */ new Date() }).where(eq(invite.id, params.id)).returning({ id: invite.id });
  if (!row) throw notFound("Invite");
  await audit(event, actor, "invite.revoked", "invite", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$x = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$w
}, Symbol.toStringTag, { value: 'Module' }));

const accept_post = defineValidatedHandler({ body: inviteAcceptSchema }, async (event, { body }) => {
  await rateLimit(event, "invite-accept", 10, 300);
  const passwordHash = await hashPassword(body.password);
  const created = await useTx(async (tx) => {
    const [inv] = await tx.update(invite).set({ acceptedAt: /* @__PURE__ */ new Date() }).where(and(eq(invite.tokenHash, sha256(body.token)), isNull(invite.acceptedAt), isNull(invite.deletedAt), gt(invite.expiresAt, /* @__PURE__ */ new Date()))).returning();
    if (!inv) throw apiError(404, "invite_invalid", "This invite is invalid or has expired");
    const [existing] = await tx.select({ id: user.id }).from(user).where(eq(user.email, inv.email));
    if (existing) throw conflict("A user with this email already exists");
    const [u] = await tx.insert(user).values({ email: inv.email, firstName: body.firstName, lastName: body.lastName, role: inv.role, passwordHash, lastLoginAt: /* @__PURE__ */ new Date() }).returning();
    return u;
  });
  const admin = { id: created.id, email: created.email, name: fullName(created.firstName, created.lastName), role: created.role };
  await setSessionActor(event, "admin", admin);
  await audit(event, { type: "user", ...admin }, "invite.accepted", "user", created.id);
  return { user: admin };
});

const accept_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: accept_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$Q = defineApiHandler(async (event) => {
  await requireAdmin(event, "admin");
  const rows = await useDb().select({ id: invite.id, email: invite.email, role: invite.role, expiresAt: invite.expiresAt, createdAt: invite.createdAt }).from(invite).where(and(isNull(invite.acceptedAt), isNull(invite.deletedAt))).orderBy(desc(invite.createdAt));
  return { data: rows.map((r) => ({ ...r, expired: r.expiresAt < /* @__PURE__ */ new Date() })) };
});

const index_get$R = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$Q
}, Symbol.toStringTag, { value: 'Module' }));

const INVITE_TTL_DAYS = 7;
const index_post$K = defineValidatedHandler({ body: inviteCreateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  if (!canAssignRole(actor.role, body.role)) throw apiError(403, "forbidden", `You can't invite a ${body.role}`);
  const db = useDb();
  const [existing] = await db.select({ id: user.id }).from(user).where(and(eq(user.email, body.email), isNull(user.deletedAt)));
  if (existing) throw conflict("A user with this email already exists");
  const token = randomToken("inv_", 32);
  const [row] = await db.insert(invite).values({
    email: body.email,
    role: body.role,
    tokenHash: sha256(token),
    invitedBy: actor.id,
    expiresAt: new Date(Date.now() + INVITE_TTL_DAYS * 864e5)
  }).returning({ id: invite.id, email: invite.email, role: invite.role, expiresAt: invite.expiresAt });
  const url = `${useServerConfig().storeUrl}/admin/invite?token=${encodeURIComponent(token)}`;
  await audit(event, actor, "invite.created", "invite", row.id, { email: body.email, role: body.role });
  await sendEmail("invite", inviteEmail({ email: body.email, role: body.role, url }), row.id);
  await emitEvent("invite.created", { id: row.id, email: body.email, role: body.role });
  return { invite: row, url };
});

const index_post$L = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$K
}, Symbol.toStringTag, { value: 'Module' }));

const lookup_get = defineValidatedHandler({ query: z.object({ token: z.string().min(20).max(200) }) }, async (event, { query }) => {
  await rateLimit(event, "invite-lookup", 30, 300);
  const [row] = await useDb().select({ email: invite.email, role: invite.role }).from(invite).where(and(eq(invite.tokenHash, sha256(query.token)), isNull(invite.acceptedAt), isNull(invite.deletedAt), gt(invite.expiresAt, /* @__PURE__ */ new Date())));
  if (!row) throw apiError(404, "invite_invalid", "This invite is invalid or has expired");
  return { invite: row };
});

const lookup_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: lookup_get
}, Symbol.toStringTag, { value: 'Module' }));

function tabFilter(tab) {
  switch (tab) {
    case "unfulfilled":
      return and(ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]));
    case "unpaid":
      return and(ne(order.status, "canceled"), inArray(order.paymentStatus, ["not_paid", "awaiting", "authorized", "requires_action", "partially_captured"]));
    case "returns":
      return or(
        inArray(order.paymentStatus, ["refunded", "partially_refunded"]),
        sql`exists (select 1 from ${orderReturn} r where r.order_id = "order"."id" and r.status <> 'canceled')`,
        sql`exists (select 1 from ${exchange} x where x.order_id = "order"."id" and x.status <> 'canceled')`
      );
    default:
      return void 0;
  }
}
async function listAdminOrders(db, q) {
  const base = [isNull(order.deletedAt), eq(order.isDraft, false)];
  if (q.q) {
    const term = q.q.trim().replace(/^#/, "");
    const like = `%${term.replace(/[%_]/g, "\\$&")}%`;
    base.push(
      or(
        /^\d+$/.test(term) ? eq(order.displayId, Number(term)) : void 0,
        ilike(order.email, like),
        ilike(sql`coalesce(${customer.firstName}, '') || ' ' || coalesce(${customer.lastName}, '')`, like)
      )
    );
  }
  if (q.salesChannelId) base.push(eq(order.salesChannelId, q.salesChannelId));
  if (q.regionId) base.push(eq(order.regionId, q.regionId));
  if (q.paymentStatus) base.push(eq(order.paymentStatus, q.paymentStatus));
  if (q.fulfillmentStatus) base.push(eq(order.fulfillmentStatus, q.fulfillmentStatus));
  const where = and(...base, tabFilter(q.tab));
  const order$1 = { newest: [desc(order.createdAt)], oldest: [asc(order.createdAt)], total_desc: [desc(order.total)], total_asc: [asc(order.total)] }[q.order];
  const counted = (tab) => db.select({ value: count() }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).where(and(...base, tabFilter(tab))).then((r) => {
    var _a, _b;
    return (_b = (_a = r[0]) == null ? void 0 : _a.value) != null ? _b : 0;
  });
  const [rows, all, unfulfilled, unpaid, returns] = await Promise.all([
    db.select({
      id: order.id,
      displayId: order.displayId,
      createdAt: order.createdAt,
      email: order.email,
      status: order.status,
      paymentStatus: order.paymentStatus,
      fulfillmentStatus: order.fulfillmentStatus,
      total: order.total,
      currencyCode: order.currencyCode,
      customerId: order.customerId,
      firstName: customer.firstName,
      lastName: customer.lastName,
      salesChannel: salesChannel.name
    }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).leftJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(where).orderBy(...order$1, desc(order.displayId)).limit(q.limit).offset(q.offset),
    counted("all"),
    counted("unfulfilled"),
    counted("unpaid"),
    counted("returns")
  ]);
  const total = { all, unfulfilled, unpaid, returns }[q.tab];
  return {
    data: rows.map((r) => ({ ...r, customerName: [r.firstName, r.lastName].filter(Boolean).join(" ") || null })),
    count: total,
    tabs: { all, unfulfilled, unpaid, returns }
  };
}
async function orderStats(db, currencyCode, now = /* @__PURE__ */ new Date()) {
  var _a, _b;
  const day = 864e5;
  const start = new Date(now.getTime() - 30 * day);
  const prevStart = new Date(now.getTime() - 60 * day);
  const window = (from, to) => db.select({
    orders: sql`count(*)::int`,
    gross: sql`coalesce(sum(${order.total}) filter (where ${order.currencyCode} = ${currencyCode}), 0)::int`,
    currencyOrders: sql`(count(*) filter (where ${order.currencyCode} = ${currencyCode}))::int`
  }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), gte(order.createdAt, from), lt(order.createdAt, to))).then((r) => {
    var _a2;
    return (_a2 = r[0]) != null ? _a2 : { orders: 0, gross: 0, currencyOrders: 0 };
  });
  const [cur, prev, [awaiting], [oldest]] = await Promise.all([
    window(start, now),
    window(prevStart, start),
    db.select({ value: count() }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]))),
    db.select({ createdAt: order.createdAt }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]))).orderBy(asc(order.createdAt)).limit(1)
  ]);
  const aov = (w) => w.currencyOrders ? Math.round(w.gross / w.currencyOrders) : 0;
  const pct = (a, b) => b === 0 ? null : Math.round((a - b) / b * 1e3) / 10;
  return {
    currencyCode,
    grossSales: { value: cur.gross, change: pct(cur.gross, prev.gross) },
    orders: { value: cur.orders, change: pct(cur.orders, prev.orders) },
    averageOrderValue: { value: aov(cur), change: pct(aov(cur), aov(prev)) },
    awaitingFulfillment: { value: (_a = awaiting == null ? void 0 : awaiting.value) != null ? _a : 0, oldestAt: (_b = oldest == null ? void 0 : oldest.createdAt) != null ? _b : null }
  };
}
async function getAdminOrder(db, id) {
  var _a;
  const [order$1] = await db.select().from(order).where(and(eq(order.id, id), isNull(order.deletedAt)));
  if (!order$1) throw notFound("Order");
  const [items, shippingMethods, payments, transactions, fulfillments, returns, exchanges, refunds, events, changes, [region$1], [channel]] = await Promise.all([
    db.select().from(orderItem).where(eq(orderItem.orderId, id)).orderBy(asc(orderItem.createdAt)),
    db.select().from(orderShippingMethod).where(eq(orderShippingMethod.orderId, id)),
    db.select().from(payment).where(eq(payment.orderId, id)).orderBy(asc(payment.createdAt)),
    db.select().from(orderTransaction).where(eq(orderTransaction.orderId, id)).orderBy(asc(orderTransaction.createdAt)),
    db.select({ f: fulfillment, locationName: stockLocation.name }).from(fulfillment).leftJoin(stockLocation, eq(stockLocation.id, fulfillment.locationId)).where(eq(fulfillment.orderId, id)).orderBy(asc(fulfillment.createdAt)),
    db.select().from(orderReturn).where(eq(orderReturn.orderId, id)).orderBy(asc(orderReturn.createdAt)),
    db.select().from(exchange).where(eq(exchange.orderId, id)).orderBy(asc(exchange.createdAt)),
    db.select().from(refund).where(eq(refund.orderId, id)).orderBy(asc(refund.createdAt)),
    db.select().from(orderEvent).where(eq(orderEvent.orderId, id)).orderBy(desc(orderEvent.createdAt)),
    db.select().from(orderChange).where(eq(orderChange.orderId, id)).orderBy(desc(orderChange.createdAt)),
    db.select({ id: region.id, name: region.name, currencyCode: region.currencyCode }).from(region).where(eq(region.id, order$1.regionId)),
    db.select({ id: salesChannel.id, name: salesChannel.name }).from(salesChannel).where(eq(salesChannel.id, order$1.salesChannelId))
  ]);
  const fulfillmentIds = fulfillments.map((f) => f.f.id);
  const returnIds = returns.map((r) => r.id);
  const exchangeIds = exchanges.map((x) => x.id);
  const [fItems, tracking, rItems, xItems, reservations, reasons] = await Promise.all([
    fulfillmentIds.length ? db.select().from(fulfillmentItem).where(inArray(fulfillmentItem.fulfillmentId, fulfillmentIds)) : Promise.resolve([]),
    fulfillmentIds.length ? db.select().from(fulfillmentTracking).where(inArray(fulfillmentTracking.fulfillmentId, fulfillmentIds)) : Promise.resolve([]),
    returnIds.length ? db.select().from(returnItem).where(inArray(returnItem.returnId, returnIds)) : Promise.resolve([]),
    exchangeIds.length ? db.select().from(exchangeItem).where(inArray(exchangeItem.exchangeId, exchangeIds)) : Promise.resolve([]),
    db.select({ orderItemId: reservation.orderItemId, quantity: reservation.quantity, locationId: reservation.locationId }).from(reservation).where(eq(reservation.orderId, id)),
    db.select().from(returnReason).where(isNull(returnReason.deletedAt))
  ]);
  let customer$1 = null;
  if (order$1.customerId) {
    const [c] = await db.select().from(customer).where(eq(customer.id, order$1.customerId));
    if (c) {
      const [[orderCount], groups] = await Promise.all([
        db.select({ value: count() }).from(order).where(and(eq(order.customerId, c.id), isNull(order.deletedAt), eq(order.isDraft, false))),
        db.select({ id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(eq(customerGroupMember.customerId, c.id))
      ]);
      customer$1 = { id: c.id, email: c.email, firstName: c.firstName, lastName: c.lastName, phone: c.phone, hasAccount: c.hasAccount, orderCount: (_a = orderCount == null ? void 0 : orderCount.value) != null ? _a : 0, groups };
    }
  }
  const captured = payments.reduce((a, p) => a + p.capturedAmount, 0);
  const refunded = payments.reduce((a, p) => a + p.refundedAmount, 0);
  const authorized = payments.filter((p) => !p.canceledAt).reduce((a, p) => a + p.amount, 0);
  return {
    ...order$1,
    region: region$1 != null ? region$1 : null,
    salesChannel: channel != null ? channel : null,
    customer: customer$1,
    items: items.map((i) => ({
      ...i,
      reservedQuantity: reservations.filter((r) => r.orderItemId === i.id).reduce((a, r) => a + r.quantity, 0),
      fulfillableQuantity: Math.max(0, i.quantity - i.fulfilledQuantity),
      returnableQuantity: Math.max(0, i.fulfilledQuantity - i.returnedQuantity - rItems.filter((r) => {
        var _a2;
        return r.orderItemId === i.id && ((_a2 = returns.find((x) => x.id === r.returnId)) == null ? void 0 : _a2.status) === "requested";
      }).reduce((a, r) => a + r.quantity, 0))
    })),
    shippingMethods,
    payments: payments.map((p) => ({ id: p.id, providerId: p.providerId, amount: p.amount, currencyCode: p.currencyCode, capturedAmount: p.capturedAmount, refundedAmount: p.refundedAmount, providerReference: p.providerReference, capturedAt: p.capturedAt, canceledAt: p.canceledAt, createdAt: p.createdAt })),
    paymentSummary: { authorized, captured, refunded, capturable: Math.max(0, authorized - captured), refundable: Math.max(0, captured - refunded) },
    transactions,
    fulfillments: fulfillments.map(({ f, locationName }) => ({ ...f, locationName, items: fItems.filter((i) => i.fulfillmentId === f.id), tracking: tracking.filter((x) => x.fulfillmentId === f.id) })),
    returns: returns.map((r) => ({ ...r, items: rItems.filter((i) => i.returnId === r.id).map((i) => {
      var _a2, _b;
      return { ...i, reason: (_b = (_a2 = reasons.find((x) => x.id === i.reasonId)) == null ? void 0 : _a2.label) != null ? _b : null };
    }) })),
    exchanges: exchanges.map((x) => ({ ...x, items: xItems.filter((i) => i.exchangeId === x.id) })),
    refunds,
    events,
    changes
  };
}

const _id__get$c = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { order: await getAdminOrder(useDb(), params.id) };
});

const _id__get$d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$c
}, Symbol.toStringTag, { value: 'Module' }));

function manualProvider() {
  return {
    id: "manual",
    async initiate() {
      return { status: "pending", data: {} };
    },
    async authorize() {
      return { status: "authorized", data: { method: "cash_on_delivery" } };
    },
    async capture(data) {
      return { status: "captured", data };
    },
    async refund() {
      return { reference: null };
    },
    async cancel() {
    }
  };
}

var __defProp$2 = Object.defineProperty;
var __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$2 = (obj, key, value) => __defNormalProp$2(obj, key + "" , value);
class PaymentProviderError extends Error {
  constructor(provider, message) {
    super(message);
    __publicField$2(this, "provider", provider);
  }
}

const API = "https://api.paystack.co";
function paystackProvider(secretKey, opts = {}) {
  var _a, _b;
  const id = (_a = opts.id) != null ? _a : "paystack";
  const doFetch = (_b = opts.fetch) != null ? _b : fetch;
  async function call(path, init = {}) {
    var _a2;
    const res = await doFetch(`${API}${path}`, {
      ...init,
      headers: { authorization: `Bearer ${secretKey}`, "content-type": "application/json", ...(_a2 = init.headers) != null ? _a2 : {} }
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.status) throw new PaymentProviderError(id, body.message || `Paystack request failed (${res.status})`);
    return body.data;
  }
  async function verify(reference) {
    const tx = await call(`/transaction/verify/${encodeURIComponent(reference)}`);
    const status = tx.status === "success" ? "captured" : tx.status === "failed" || tx.status === "abandoned" ? "error" : "requires_action";
    return { status, reference: tx.reference, data: { reference: tx.reference, transactionId: tx.id, channel: tx.channel, amount: tx.amount } };
  }
  return {
    id,
    async initiate(input) {
      const data = await call("/transaction/initialize", {
        method: "POST",
        body: JSON.stringify({
          email: input.email,
          amount: input.amount,
          currency: input.currencyCode,
          reference: input.reference,
          channels: opts.channels,
          metadata: input.metadata
        })
      });
      return { status: "pending", reference: data.reference, data: { accessCode: data.access_code, reference: data.reference, authorizationUrl: data.authorization_url } };
    },
    async authorize(data) {
      return verify(String(data.reference));
    },
    async capture(data) {
      return { status: "captured", data };
    },
    async refund(data, amount) {
      const r = await call("/refund", { method: "POST", body: JSON.stringify({ transaction: data.reference, amount }) });
      return { reference: String(r.id) };
    },
    async cancel() {
    },
    async parseWebhook(rawBody, headers) {
      var _a2, _b2, _c;
      const signature = (_a2 = headers["x-paystack-signature"]) != null ? _a2 : "";
      const expected = createHmac("sha512", secretKey).update(rawBody).digest("hex");
      if (!signature || signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
      const event = JSON.parse(rawBody);
      const ref = (_c = event.data.reference) != null ? _c : (_b2 = event.data.transaction) == null ? void 0 : _b2.reference;
      const type = event.event === "charge.success" ? "payment.captured" : event.event === "charge.failed" ? "payment.failed" : event.event === "refund.processed" ? "payment.refunded" : "ignored";
      return { id: `${event.event}:${event.data.id}`, type, sessionId: ref, providerReference: ref, amount: event.data.amount };
    }
  };
}
async function checkPaystackKey(secretKey, doFetch = fetch) {
  var _a;
  try {
    const res = await doFetch(`${API}/balance`, { headers: { authorization: `Bearer ${secretKey}` }, signal: AbortSignal.timeout(1e4) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.status) return { ok: false, detail: body.message || `Paystack request failed (${res.status})` };
    const currencies = [...new Set(((_a = body.data) != null ? _a : []).map((b) => b.currency))];
    return { ok: true, livemode: secretKey.startsWith("sk_live_"), detail: currencies.length ? `Connected \xB7 balance in ${currencies.join(", ")}` : "Connected" };
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : "Paystack request failed" };
  }
}

function stripeProvider(secretKey, webhookSecret) {
  const stripe = new Stripe(secretKey);
  const map = (pi) => ({
    status: pi.status === "requires_capture" ? "authorized" : pi.status === "succeeded" ? "captured" : pi.status === "canceled" ? "canceled" : pi.status === "processing" ? "pending" : "requires_action",
    reference: pi.id,
    data: { paymentIntentId: pi.id, clientSecret: pi.client_secret, amountCapturable: pi.amount_capturable }
  });
  const wrap = async (fn) => {
    try {
      return await fn();
    } catch (err) {
      throw new PaymentProviderError("stripe", err instanceof Error ? err.message : "Stripe request failed");
    }
  };
  return {
    id: "stripe",
    async initiate(input) {
      const pi = await wrap(
        () => stripe.paymentIntents.create(
          {
            amount: input.amount,
            currency: input.currencyCode.toLowerCase(),
            capture_method: "manual",
            receipt_email: input.email,
            automatic_payment_methods: { enabled: true },
            metadata: { ...input.metadata, session_id: input.reference }
          },
          { idempotencyKey: `kola-${input.reference}-${input.amount}` }
        )
      );
      return map(pi);
    },
    async authorize(data) {
      return map(await wrap(() => stripe.paymentIntents.retrieve(String(data.paymentIntentId))));
    },
    async capture(data, amount) {
      return map(await wrap(() => stripe.paymentIntents.capture(String(data.paymentIntentId), { amount_to_capture: amount })));
    },
    async refund(data, amount) {
      const r = await wrap(() => stripe.refunds.create({ payment_intent: String(data.paymentIntentId), amount }));
      return { reference: r.id };
    },
    async cancel(data) {
      await wrap(() => stripe.paymentIntents.cancel(String(data.paymentIntentId)));
    },
    async parseWebhook(rawBody, headers) {
      var _a, _b, _c;
      if (!webhookSecret) return null;
      let event;
      try {
        event = stripe.webhooks.constructEvent(rawBody, (_a = headers["stripe-signature"]) != null ? _a : "", webhookSecret);
      } catch {
        return null;
      }
      if (event.type.startsWith("payment_intent.")) {
        const pi = event.data.object;
        const type = event.type === "payment_intent.amount_capturable_updated" ? "payment.authorized" : event.type === "payment_intent.succeeded" ? "payment.captured" : event.type === "payment_intent.payment_failed" ? "payment.failed" : "ignored";
        return { id: event.id, type, sessionId: (_b = pi.metadata) == null ? void 0 : _b.session_id, providerReference: pi.id, amount: pi.amount };
      }
      if (event.type === "charge.refunded") {
        const ch = event.data.object;
        return { id: event.id, type: "payment.refunded", providerReference: typeof ch.payment_intent === "string" ? ch.payment_intent : (_c = ch.payment_intent) == null ? void 0 : _c.id, amount: ch.amount_refunded };
      }
      return { id: event.id, type: "ignored" };
    }
  };
}
async function checkStripeKey(secretKey) {
  try {
    const balance = await new Stripe(secretKey, { timeout: 1e4, maxNetworkRetries: 0 }).balance.retrieve();
    const currencies = [...new Set(balance.available.map((b) => b.currency.toUpperCase()))];
    return { ok: true, livemode: balance.livemode, detail: currencies.length ? `Connected \xB7 balance in ${currencies.join(", ")}` : "Connected" };
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : "Stripe request failed" };
  }
}

const CREDENTIAL_PROVIDERS = {
  stripe: {
    label: "Stripe",
    providerIds: ["stripe"],
    webhookPath: "/api/webhooks/stripe",
    webhookEvents: ["payment_intent.amount_capturable_updated", "payment_intent.succeeded", "payment_intent.payment_failed", "charge.refunded"],
    fields: {
      secretKey: {
        label: "Secret key",
        env: "STRIPE_SECRET_KEY",
        secret: true,
        required: true,
        pattern: /^(sk|rk)_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "sk_live_\u2026",
        help: "Developers \u203A API keys. A restricted key (rk_) works if it can write PaymentIntents and Refunds."
      },
      publishableKey: {
        label: "Publishable key",
        env: "STRIPE_PUBLISHABLE_KEY",
        secret: false,
        required: true,
        pattern: /^pk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "pk_live_\u2026",
        help: "Used by the checkout page to show the card form."
      },
      webhookSecret: {
        label: "Webhook signing secret",
        env: "STRIPE_WEBHOOK_SECRET",
        secret: true,
        required: false,
        pattern: /^whsec_[A-Za-z0-9]{8,}$/,
        placeholder: "whsec_\u2026",
        help: "Shown after you add the webhook endpoint below. Without it, Stripe webhooks are rejected."
      }
    }
  },
  paystack: {
    label: "Paystack",
    providerIds: ["paystack", "paystack-momo"],
    webhookPath: "/api/webhooks/paystack",
    webhookEvents: ["charge.success", "charge.failed", "refund.processed"],
    fields: {
      secretKey: {
        label: "Secret key",
        env: "PAYSTACK_SECRET_KEY",
        secret: true,
        required: true,
        pattern: /^sk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "sk_live_\u2026",
        help: "Settings \u203A API Keys & Webhooks. It also verifies webhook signatures, so no separate webhook secret is needed."
      }
    }
  }
};
const CREDENTIAL_PROVIDER_IDS = Object.keys(CREDENTIAL_PROVIDERS);
function keyMode(value) {
  var _a;
  const m = /^[a-z]+_(test|live)_/.exec(value != null ? value : "");
  return (_a = m == null ? void 0 : m[1]) != null ? _a : null;
}
function credentialHint(value, secret) {
  var _a, _b;
  const prefix = (_b = (_a = /^[a-z]+_(?:(?:test|live)_)?/.exec(value)) == null ? void 0 : _a[0]) != null ? _b : "";
  const tail = value.slice(secret ? -4 : -8);
  return `${prefix}\u2026${tail}`;
}

const VERSION = "v1";
function deriveSecretKey(serverSecret, purpose) {
  if (!serverSecret) throw new Error("A server secret is required to encrypt stored credentials");
  return Buffer.from(hkdfSync("sha256", serverSecret, "kola", purpose, 32));
}
function sealSecret(key, plaintext, aad) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return [VERSION, iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), ct.toString("base64url")].join(".");
}
function openSecret(key, sealed, aad) {
  const [version, iv, tag, ct] = sealed.split(".");
  if (version !== VERSION || !iv || !tag || ct === void 0) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "base64url"));
    decipher.setAAD(Buffer.from(aad));
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decipher.update(Buffer.from(ct, "base64url")), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

const aad = (provider, field) => `payment_credential:${provider}:${field}`;
function fields(provider) {
  return Object.entries(CREDENTIAL_PROVIDERS[provider].fields);
}
function mergeCredentials(rows, env, open) {
  var _a;
  const out = {};
  for (const provider of CREDENTIAL_PROVIDER_IDS) {
    out[provider] = {};
    for (const [name, def] of fields(provider)) {
      const fromEnv = (_a = env[def.env]) == null ? void 0 : _a.trim();
      if (fromEnv) {
        out[provider][name] = { value: fromEnv, source: "env", hint: credentialHint(fromEnv, def.secret), unreadable: false, updatedAt: null };
        continue;
      }
      const row = rows.find((r) => r.provider === provider && r.field === name);
      if (!row) {
        out[provider][name] = { value: "", source: null, hint: null, unreadable: false, updatedAt: null };
        continue;
      }
      const value = open(row);
      out[provider][name] = { value: value != null ? value : "", source: "saved", hint: row.hint, unreadable: value === null, updatedAt: row.updatedAt };
    }
  }
  return out;
}
async function loadCredentials(ctx) {
  const allFromEnv = CREDENTIAL_PROVIDER_IDS.every((p) => fields(p).every(([, def]) => {
    var _a;
    return (_a = ctx.env[def.env]) == null ? void 0 : _a.trim();
  }));
  const rows = allFromEnv ? [] : await ctx.db.select().from(paymentCredential);
  return mergeCredentials(rows, ctx.env, (row) => ctx.key ? openSecret(ctx.key, row.ciphertext, aad(row.provider, row.field)) : null);
}
function isProviderConfigured(creds, providerId) {
  if (providerId === "manual") return true;
  const provider = CREDENTIAL_PROVIDER_IDS.find((p) => CREDENTIAL_PROVIDERS[p].providerIds.includes(providerId));
  if (!provider) return false;
  return fields(provider).every(([name, def]) => {
    var _a;
    return !def.required || Boolean((_a = creds[provider][name]) == null ? void 0 : _a.value);
  });
}
async function saveCredentials(ctx, provider, updates, actorId) {
  var _a;
  const defs = CREDENTIAL_PROVIDERS[provider].fields;
  const errors = [];
  const upserts = [];
  const removals = [];
  for (const [field, raw] of Object.entries(updates)) {
    if (raw === void 0) continue;
    const def = defs[field];
    if (!def) {
      errors.push({ path: field, message: "Unknown field" });
      continue;
    }
    if ((_a = ctx.env[def.env]) == null ? void 0 : _a.trim()) {
      errors.push({ path: field, message: `Set by the ${def.env} environment variable. Change it there.` });
      continue;
    }
    const value = (raw != null ? raw : "").trim();
    if (!value) removals.push(field);
    else if (!def.pattern.test(value)) errors.push({ path: field, message: `Doesn't look like a ${CREDENTIAL_PROVIDERS[provider].label} ${def.label.toLowerCase()} (${def.placeholder})` });
    else upserts.push({ field, value, def });
  }
  if (errors.length) throw badRequest("Check the highlighted keys", errors);
  const now = /* @__PURE__ */ new Date();
  for (const { field, value, def } of upserts) {
    const row = { provider, field, ciphertext: sealSecret(ctx.key, value, aad(provider, field)), hint: credentialHint(value, def.secret), updatedById: actorId, updatedAt: now };
    await ctx.db.insert(paymentCredential).values(row).onConflictDoUpdate({ target: [paymentCredential.provider, paymentCredential.field], set: { ciphertext: row.ciphertext, hint: row.hint, updatedById: actorId, updatedAt: now } });
  }
  if (removals.length) await ctx.db.delete(paymentCredential).where(and(eq(paymentCredential.provider, provider), inArray(paymentCredential.field, removals)));
  return { saved: upserts.map((u) => u.field), removed: removals };
}

let cachedKey = null;
function paymentCredentialKey() {
  var _a;
  const secret = String((_a = useRuntimeConfig$1().appSecret) != null ? _a : "");
  if (!secret) return null;
  if ((cachedKey == null ? void 0 : cachedKey.secret) !== secret) cachedKey = { secret, key: deriveSecretKey(secret, "payment-credentials:v1") };
  return cachedKey.key;
}
function paymentCredentialContext() {
  const cfg = useServerConfig();
  return {
    db: useDb(),
    key: paymentCredentialKey(),
    env: {
      STRIPE_SECRET_KEY: cfg.stripeSecretKey,
      STRIPE_PUBLISHABLE_KEY: cfg.stripePublishableKey,
      STRIPE_WEBHOOK_SECRET: cfg.stripeWebhookSecret,
      PAYSTACK_SECRET_KEY: cfg.paystackSecretKey
    }
  };
}
function usePaymentCredentials() {
  return loadCredentials(paymentCredentialContext());
}
async function useConfiguredProviders() {
  const creds = await usePaymentCredentials();
  return (id) => isProviderConfigured(creds, id);
}
async function usePaymentProvider(id) {
  if (id === "manual") return manualProvider();
  const creds = await usePaymentCredentials();
  switch (id) {
    case "paystack":
    case "paystack-momo": {
      const key = creds.paystack.secretKey.value;
      if (!key) break;
      return paystackProvider(key, { id, channels: id === "paystack-momo" ? ["mobile_money"] : ["card", "bank", "mobile_money"] });
    }
    case "stripe": {
      const key = creds.stripe.secretKey.value;
      if (!key) break;
      return stripeProvider(key, creds.stripe.webhookSecret.value || void 0);
    }
  }
  throw apiError(400, "payment_provider_unavailable", `Payment provider "${id}" is not available`);
}

async function runOrderAction(event, orderId, action, minRole, fn) {
  var _a;
  const actor = await requireAdmin(event, minRole);
  const url = useServerConfig().databaseUrl;
  const deps = {
    db: useDb(),
    withTx: (f) => withTx(url, f),
    provider: usePaymentProvider,
    emit: (name, data) => emitEvent(name, data),
    actor: { id: actor.id, name: actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key" }
  };
  try {
    const result = await fn(deps);
    await audit(event, actor, `order.${action}`, "order", orderId);
    return { order: await getAdminOrder(useDb(), orderId), result: result != null ? result : null };
  } catch (err) {
    if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
    throw err;
  }
}

function deriveFulfillmentStatus(items, canceled = false) {
  if (canceled) return "canceled";
  const lines = items.filter((i) => i.requiresShipping && i.quantity > 0);
  if (!lines.length) return items.length ? "delivered" : "not_fulfilled";
  const total = lines.reduce((a, i) => a + i.quantity, 0);
  const sum = (k) => lines.reduce((a, i) => a + i[k], 0);
  const fulfilled = sum("fulfilledQuantity");
  const shipped = sum("shippedQuantity");
  const delivered = sum("deliveredQuantity");
  if (delivered >= total) return "delivered";
  if (delivered > 0) return "partially_delivered";
  if (shipped >= total) return "shipped";
  if (shipped > 0) return "partially_shipped";
  if (fulfilled >= total) return "fulfilled";
  if (fulfilled > 0) return "partially_fulfilled";
  return "not_fulfilled";
}
function derivePaymentStatus(p) {
  if (p.refunded > 0 && p.refunded >= p.captured && p.captured > 0) return "refunded";
  if (p.refunded > 0) return "partially_refunded";
  if (p.canceled && p.captured === 0) return "canceled";
  if (p.captured > 0 && p.captured >= p.total) return "captured";
  if (p.captured > 0) return "partially_captured";
  if (p.authorized > 0) return "authorized";
  if (p.awaitingManual) return "awaiting";
  return "not_paid";
}

async function loadOrder(db, id) {
  const [o] = await db.select().from(order).where(and(eq(order.id, id), isNull(order.deletedAt)));
  if (!o) throw notFound("Order");
  return o;
}
function assertActive(o) {
  if (o.status === "canceled") throw conflict("This order is canceled");
}
async function event(db, orderId, actor, type, message, tone = "neutral", data) {
  await db.insert(orderEvent).values({ orderId, type, message, tone, actorType: "user", actorId: actor.id, actorName: actor.name, data });
}
async function recomputeOrder(db, orderId) {
  const o = await loadOrder(db, orderId);
  const [items, payments] = await Promise.all([db.select().from(orderItem).where(eq(orderItem.orderId, orderId)), db.select().from(payment).where(eq(payment.orderId, orderId))]);
  const captured = payments.reduce((a, p) => a + p.capturedAmount, 0);
  const refunded = payments.reduce((a, p) => a + p.refundedAmount, 0);
  const authorized = payments.filter((p) => !p.canceledAt && p.providerId !== "manual").reduce((a, p) => a + p.amount, 0);
  const awaitingManual = payments.some((p) => p.providerId === "manual" && !p.canceledAt);
  const canceled = o.status === "canceled";
  const paymentStatus = derivePaymentStatus({ total: o.total, authorized, captured, refunded, awaitingManual, canceled });
  const fulfillmentStatus = deriveFulfillmentStatus(items, canceled);
  const done = !canceled && fulfillmentStatus === "delivered" && ["captured", "partially_refunded", "refunded"].includes(paymentStatus);
  await db.update(order).set({ paymentStatus, fulfillmentStatus, paidTotal: captured, refundedTotal: refunded, status: canceled ? "canceled" : done ? "completed" : o.status === "completed" ? "pending" : o.status }).where(eq(order.id, orderId));
  return { paymentStatus, fulfillmentStatus };
}
async function addNote(deps, orderId, message) {
  await loadOrder(deps.db, orderId);
  await event(deps.db, orderId, deps.actor, "note", message);
}
async function capturePayment(deps, orderId, amount) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const payments = await deps.db.select().from(payment).where(and(eq(payment.orderId, orderId), isNull(payment.canceledAt))).orderBy(asc(payment.createdAt));
  const pay = payments.find((p) => p.capturedAmount < p.amount);
  if (!pay) throw conflict("Nothing left to capture");
  const capturable = pay.amount - pay.capturedAmount;
  const value = amount != null ? amount : capturable;
  if (value <= 0 || value > capturable) throw badRequest(`You can capture up to ${capturable}`, [{ path: "amount", message: "Too much" }]);
  const result = await (await deps.provider(pay.providerId)).capture(pay.data, pay.capturedAmount + value);
  await deps.withTx(async (tx) => {
    await tx.update(payment).set({ capturedAmount: sql`${payment.capturedAmount} + ${value}`, capturedAt: /* @__PURE__ */ new Date(), data: { ...pay.data, ...result.data } }).where(eq(payment.id, pay.id));
    await tx.update(paymentCollection).set({ capturedAmount: sql`${paymentCollection.capturedAmount} + ${value}` }).where(eq(paymentCollection.id, pay.paymentCollectionId));
    await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount: value, currencyCode: pay.currencyCode, providerId: pay.providerId, reference: pay.providerReference });
    await event(tx, orderId, deps.actor, "payment.captured", pay.providerId === "manual" ? "Cash payment recorded" : "Payment captured", "ok", { amount: value });
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("payment.captured", { id: orderId, amount: value });
}
async function recordPayment(deps, orderId, amount, note) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  await deps.withTx(async (tx) => {
    const [col] = await tx.insert(paymentCollection).values({ orderId, currencyCode: o.currencyCode, amount, capturedAmount: amount, status: "completed" }).returning();
    const [pay] = await tx.insert(payment).values({ paymentCollectionId: col.id, orderId, providerId: "manual", amount, currencyCode: o.currencyCode, capturedAmount: amount, capturedAt: /* @__PURE__ */ new Date(), data: { note } }).returning();
    await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount, currencyCode: o.currencyCode, providerId: "manual", note });
    await event(tx, orderId, deps.actor, "payment.recorded", note ? `Payment recorded: ${note}` : "Payment recorded", "ok", { amount });
    await recomputeOrder(tx, orderId);
  });
}
async function refundPayment(deps, orderId, amount, opts = {}) {
  const o = await loadOrder(deps.db, orderId);
  const payments = await deps.db.select().from(payment).where(eq(payment.orderId, orderId)).orderBy(asc(payment.createdAt));
  const refundable = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
  if (amount <= 0 || amount > refundable) throw badRequest(refundable ? `You can refund up to ${refundable}` : "Nothing has been captured yet", [{ path: "amount", message: "Too much" }]);
  let left = amount;
  const plan = [];
  for (const pay of [...payments].reverse()) {
    if (left <= 0) break;
    const value = Math.min(left, pay.capturedAmount - pay.refundedAmount);
    if (value <= 0) continue;
    const { reference } = await (await deps.provider(pay.providerId)).refund(pay.data, value);
    plan.push({ pay, value, reference });
    left -= value;
  }
  await deps.withTx(async (tx) => {
    for (const { pay, value, reference } of plan) {
      await tx.update(payment).set({ refundedAmount: sql`${payment.refundedAmount} + ${value}` }).where(eq(payment.id, pay.id));
      await tx.update(paymentCollection).set({ refundedAmount: sql`${paymentCollection.refundedAmount} + ${value}` }).where(eq(paymentCollection.id, pay.paymentCollectionId));
      await tx.insert(refund).values({ orderId, paymentId: pay.id, returnId: opts.returnId, amount: value, currencyCode: o.currencyCode, reason: opts.reason, note: opts.note, providerReference: reference, createdBy: deps.actor.id });
      await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "refund", amount: -value, currencyCode: o.currencyCode, providerId: pay.providerId, reference, note: opts.note });
    }
    await event(tx, orderId, deps.actor, "payment.refunded", `Refunded${opts.reason ? ` (${opts.reason})` : ""}`, "neutral", { amount });
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("payment.refunded", { id: orderId, amount });
}
async function inventoryItemFor(db, variantId) {
  if (!variantId) return null;
  const [row] = await db.select({ id: inventoryItem.id, manage: productVariant.manageInventory }).from(inventoryItem).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(eq(inventoryItem.variantId, variantId));
  return (row == null ? void 0 : row.manage) ? row.id : null;
}
async function pickStock(tx, orderItemId, inventoryItemId, locationId, qty) {
  const reservations = await tx.select().from(reservation).where(eq(reservation.orderItemId, orderItemId));
  let left = qty;
  for (const r of [...reservations].sort((a, b) => Number(b.locationId === locationId) - Number(a.locationId === locationId))) {
    if (left <= 0) break;
    const take = Math.min(left, r.quantity);
    if (r.locationId === locationId) {
      await consumeReservedAt(tx, inventoryItemId, locationId, take);
    } else {
      await releaseAt(tx, inventoryItemId, r.locationId, take);
      if (!await tryReserveAt(tx, inventoryItemId, locationId, take)) throw apiError(409, "insufficient_inventory", "Not enough stock at this location");
      await consumeReservedAt(tx, inventoryItemId, locationId, take);
    }
    if (take === r.quantity) await tx.delete(reservation).where(eq(reservation.id, r.id));
    else await tx.update(reservation).set({ quantity: r.quantity - take }).where(eq(reservation.id, r.id));
    left -= take;
  }
  if (left > 0) {
    if (!await tryReserveAt(tx, inventoryItemId, locationId, left)) throw apiError(409, "insufficient_inventory", "Not enough stock at this location");
    await consumeReservedAt(tx, inventoryItemId, locationId, left);
  }
}
async function createFulfillment(deps, orderId, input) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const id = await deps.withTx(async (tx) => {
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const lines = input.items.filter((i) => i.quantity > 0);
    if (!lines.length) throw badRequest("Choose at least one item to fulfill");
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      if (!item) throw badRequest("Unknown item");
      if (l.quantity > item.quantity - item.fulfilledQuantity) throw badRequest(`Only ${item.quantity - item.fulfilledQuantity} of ${item.title} left to fulfill`);
    }
    const [loc] = await tx.select({ id: stockLocation.id, name: stockLocation.name }).from(stockLocation).where(and(eq(stockLocation.id, input.locationId), isNull(stockLocation.deletedAt)));
    if (!loc) throw badRequest("Unknown location");
    const [ful] = await tx.insert(fulfillment).values({ orderId, locationId: loc.id, packedAt: /* @__PURE__ */ new Date() }).returning({ id: fulfillment.id });
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      const inv = await inventoryItemFor(tx, item.variantId);
      if (inv) await pickStock(tx, item.id, inv, loc.id, l.quantity);
      await tx.insert(fulfillmentItem).values({ fulfillmentId: ful.id, orderItemId: item.id, inventoryItemId: inv, title: item.title, sku: item.sku, quantity: l.quantity });
      await tx.update(orderItem).set({ fulfilledQuantity: sql`${orderItem.fulfilledQuantity} + ${l.quantity}` }).where(eq(orderItem.id, item.id));
    }
    await event(tx, orderId, deps.actor, "fulfillment.created", `Fulfillment created from ${loc.name}`, "info", { fulfillmentId: ful.id });
    await recomputeOrder(tx, orderId);
    return ful.id;
  });
  await deps.emit("order.fulfilled", { id: orderId, fulfillmentId: id });
  return id;
}
async function loadFulfillment(db, orderId, fulfillmentId) {
  const [f] = await db.select().from(fulfillment).where(and(eq(fulfillment.id, fulfillmentId), eq(fulfillment.orderId, orderId)));
  if (!f) throw notFound("Fulfillment");
  if (f.canceledAt) throw conflict("This fulfillment was canceled");
  return f;
}
async function shipFulfillment(deps, orderId, fulfillmentId, tracking) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.shippedAt) throw conflict("Already shipped");
  await deps.withTx(async (tx) => {
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    await tx.update(fulfillment).set({ shippedAt: /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    for (const i of fItems) await tx.update(orderItem).set({ shippedQuantity: sql`${orderItem.shippedQuantity} + ${i.quantity}` }).where(eq(orderItem.id, i.orderItemId));
    if (tracking.length) await tx.insert(fulfillmentTracking).values(tracking.map((x) => {
      var _a, _b;
      return { fulfillmentId: f.id, trackingNumber: x.number, carrier: (_a = x.carrier) != null ? _a : null, trackingUrl: (_b = x.url) != null ? _b : null };
    }));
    await event(tx, orderId, deps.actor, "fulfillment.shipped", tracking.length ? `Shipped \xB7 ${tracking.map((x) => x.number).join(", ")}` : "Marked as shipped", "info");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.shipped", { id: orderId, fulfillmentId });
}
async function deliverFulfillment(deps, orderId, fulfillmentId) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.deliveredAt) throw conflict("Already delivered");
  await deps.withTx(async (tx) => {
    var _a;
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    await tx.update(fulfillment).set({ deliveredAt: /* @__PURE__ */ new Date(), shippedAt: (_a = f.shippedAt) != null ? _a : /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    for (const i of fItems) {
      await tx.update(orderItem).set({ deliveredQuantity: sql`${orderItem.deliveredQuantity} + ${i.quantity}`, ...f.shippedAt ? {} : { shippedQuantity: sql`${orderItem.shippedQuantity} + ${i.quantity}` } }).where(eq(orderItem.id, i.orderItemId));
    }
    await event(tx, orderId, deps.actor, "fulfillment.delivered", "Marked as delivered", "ok");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.delivered", { id: orderId, fulfillmentId });
}
async function cancelFulfillment(deps, orderId, fulfillmentId) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.shippedAt) throw conflict("Shipped fulfillments can't be canceled; create a return instead");
  await deps.withTx(async (tx) => {
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    for (const i of fItems) {
      if (i.inventoryItemId) {
        await restockAt(tx, i.inventoryItemId, f.locationId, i.quantity);
        await tryReserveAt(tx, i.inventoryItemId, f.locationId, i.quantity, true);
        await tx.insert(reservation).values({ inventoryItemId: i.inventoryItemId, locationId: f.locationId, quantity: i.quantity, orderId, orderItemId: i.orderItemId, description: "Fulfillment canceled" });
      }
      await tx.update(orderItem).set({ fulfilledQuantity: sql`greatest(${orderItem.fulfilledQuantity} - ${i.quantity}, 0)` }).where(eq(orderItem.id, i.orderItemId));
    }
    await tx.update(fulfillment).set({ canceledAt: /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    await event(tx, orderId, deps.actor, "fulfillment.canceled", "Fulfillment canceled", "neutral");
    await recomputeOrder(tx, orderId);
  });
}
async function cancelOrder(deps, orderId, reason) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const items = await deps.db.select().from(orderItem).where(eq(orderItem.orderId, orderId));
  if (items.some((i) => i.shippedQuantity > 0)) throw conflict("Part of this order has shipped. Create a return instead.");
  const openFulfillments = await deps.db.select({ id: fulfillment.id }).from(fulfillment).where(and(eq(fulfillment.orderId, orderId), isNull(fulfillment.canceledAt)));
  for (const f of openFulfillments) await cancelFulfillment(deps, orderId, f.id);
  const payments = await deps.db.select().from(payment).where(and(eq(payment.orderId, orderId), isNull(payment.canceledAt)));
  const refundable = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
  if (refundable > 0) await refundPayment(deps, orderId, refundable, { reason: "canceled" });
  for (const p of payments.filter((x) => x.capturedAmount === 0)) await (await deps.provider(p.providerId)).cancel(p.data);
  await deps.withTx(async (tx) => {
    const reservations = await tx.select().from(reservation).where(eq(reservation.orderId, orderId));
    for (const r of reservations) await releaseAt(tx, r.inventoryItemId, r.locationId, r.quantity);
    if (reservations.length) await tx.delete(reservation).where(inArray(reservation.id, reservations.map((r) => r.id)));
    await tx.update(payment).set({ canceledAt: /* @__PURE__ */ new Date() }).where(and(eq(payment.orderId, orderId), eq(payment.capturedAmount, 0)));
    await tx.update(order).set({ status: "canceled", canceledAt: /* @__PURE__ */ new Date() }).where(eq(order.id, orderId));
    await event(tx, orderId, deps.actor, "order.canceled", reason ? `Order canceled: ${reason}` : "Order canceled", "neutral");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.canceled", { id: orderId });
}
async function requestReturn(deps, orderId, input, exchangeId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const id = await deps.withTx(async (tx) => {
    var _a, _b;
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const pending = await tx.select({ orderItemId: returnItem.orderItemId, quantity: returnItem.quantity }).from(returnItem).innerJoin(orderReturn, eq(orderReturn.id, returnItem.returnId)).where(and(eq(orderReturn.orderId, orderId), eq(orderReturn.status, "requested")));
    const lines = input.items.filter((i) => i.quantity > 0);
    if (!lines.length) throw badRequest("Choose at least one item to return");
    let value = 0;
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      if (!item) throw badRequest("Unknown item");
      const open = pending.filter((p) => p.orderItemId === item.id).reduce((a, p) => a + p.quantity, 0);
      const returnable = item.fulfilledQuantity - item.returnedQuantity - open;
      if (l.quantity > returnable) throw badRequest(`Only ${Math.max(0, returnable)} of ${item.title} can be returned`);
      value += divRound(item.total * l.quantity, item.quantity);
    }
    const [ret] = await tx.insert(orderReturn).values({ orderId, exchangeId, locationId: (_a = input.locationId) != null ? _a : null, refundAmount: value, note: (_b = input.note) != null ? _b : null }).returning({ id: orderReturn.id });
    await tx.insert(returnItem).values(lines.map((l) => {
      var _a2, _b2;
      return { returnId: ret.id, orderItemId: l.itemId, quantity: l.quantity, reasonId: (_a2 = l.reasonId) != null ? _a2 : null, note: (_b2 = l.note) != null ? _b2 : null };
    }));
    await event(tx, orderId, deps.actor, "return.requested", `Return requested for ${lines.reduce((a, l) => a + l.quantity, 0)} item(s)`, "warn", { returnId: ret.id });
    return ret.id;
  });
  await deps.emit("return.requested", { id: orderId, returnId: id });
  return id;
}
async function receiveReturn(deps, orderId, returnId, input) {
  var _a;
  const [ret] = await deps.db.select().from(orderReturn).where(and(eq(orderReturn.id, returnId), eq(orderReturn.orderId, orderId)));
  if (!ret) throw notFound("Return");
  if (ret.status !== "requested") throw conflict(`This return is already ${ret.status}`);
  const [loc] = await deps.db.select({ id: stockLocation.id, name: stockLocation.name }).from(stockLocation).where(eq(stockLocation.id, input.locationId));
  if (!loc) throw badRequest("Unknown location");
  let refundValue = 0;
  await deps.withTx(async (tx) => {
    var _a2, _b, _c, _d;
    const rItems = await tx.select().from(returnItem).where(eq(returnItem.returnId, returnId));
    const items = await tx.select().from(orderItem).where(inArray(orderItem.id, rItems.map((r) => r.orderItemId)));
    for (const r of rItems) {
      const qty = Math.min(r.quantity, (_c = (_b = (_a2 = input.items) == null ? void 0 : _a2.find((x) => x.returnItemId === r.id)) == null ? void 0 : _b.quantity) != null ? _c : r.quantity);
      const item = items.find((i) => i.id === r.orderItemId);
      const inv = await inventoryItemFor(tx, item.variantId);
      if (inv && qty > 0) await restockAt(tx, inv, loc.id, qty);
      await tx.update(returnItem).set({ receivedQuantity: qty }).where(eq(returnItem.id, r.id));
      await tx.update(orderItem).set({ returnedQuantity: sql`${orderItem.returnedQuantity} + ${qty}` }).where(eq(orderItem.id, item.id));
      refundValue += divRound(item.total * qty, item.quantity);
    }
    await tx.update(orderReturn).set({ status: "received", receivedAt: /* @__PURE__ */ new Date(), locationId: loc.id, refundAmount: (_d = input.refundAmount) != null ? _d : refundValue }).where(eq(orderReturn.id, returnId));
    await event(tx, orderId, deps.actor, "return.received", `Return received at ${loc.name}`, "neutral", { returnId });
  });
  const refund = (_a = input.refundAmount) != null ? _a : refundValue;
  if (ret.exchangeId) await completeExchange(deps, orderId, ret.exchangeId, refund);
  else if (input.refund && refund > 0) await refundPayment(deps, orderId, refund, { reason: "return", returnId });
  await deps.withTx((tx) => recomputeOrder(tx, orderId));
  await deps.emit("return.received", { id: orderId, returnId });
}
async function cancelReturn(deps, orderId, returnId) {
  const [row] = await deps.db.update(orderReturn).set({ status: "canceled" }).where(and(eq(orderReturn.id, returnId), eq(orderReturn.orderId, orderId), eq(orderReturn.status, "requested"))).returning({ exchangeId: orderReturn.exchangeId });
  if (!row) throw conflict("Only requested returns can be canceled");
  if (row.exchangeId) await deps.db.update(exchange).set({ status: "canceled" }).where(eq(exchange.id, row.exchangeId));
  await event(deps.db, orderId, deps.actor, "return.canceled", "Return canceled");
}
async function createExchange(deps, orderId, input) {
  var _a, _b;
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  if (!input.newItems.length) throw badRequest("Add at least one replacement item");
  const prices = await calculatePrices(deps.db, input.newItems.map((i) => i.variantId), { regionId: o.regionId, currencyCode: o.currencyCode });
  const variants = await deps.db.select({ id: productVariant.id, title: productVariant.title, productTitle: product.title }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(inArray(productVariant.id, input.newItems.map((i) => i.variantId)));
  const newLines = input.newItems.map((n) => {
    const v = variants.find((x) => x.id === n.variantId);
    const p = prices.get(n.variantId);
    if (!v || !p) throw badRequest("A replacement item has no price in this order\u2019s currency");
    return { variantId: n.variantId, title: `${v.productTitle} \xB7 ${v.title}`, quantity: n.quantity, unitPrice: p.amount };
  });
  const newTotal = newLines.reduce((a, l) => a + l.unitPrice * l.quantity, 0);
  const [ex] = await deps.db.insert(exchange).values({ orderId, note: (_a = input.note) != null ? _a : null }).returning({ id: exchange.id });
  const returnId = await requestReturn(deps, orderId, { items: input.returnItems, locationId: input.locationId, note: input.note }, ex.id);
  const [ret] = await deps.db.select({ refundAmount: orderReturn.refundAmount }).from(orderReturn).where(eq(orderReturn.id, returnId));
  const differenceDue = newTotal - ((_b = ret == null ? void 0 : ret.refundAmount) != null ? _b : 0);
  await deps.db.update(exchange).set({ returnId, differenceDue }).where(eq(exchange.id, ex.id));
  await deps.db.insert(exchangeItem).values(newLines.map((l) => ({ exchangeId: ex.id, ...l })));
  await event(deps.db, orderId, deps.actor, "exchange.created", `Exchange created \xB7 difference ${differenceDue >= 0 ? "due" : "to refund"}: ${Math.abs(differenceDue)}`, "warn", { exchangeId: ex.id, differenceDue });
  await deps.emit("exchange.created", { id: orderId, exchangeId: ex.id });
  return ex.id;
}
async function completeExchange(deps, orderId, exchangeId, returnValue) {
  const [ex] = await deps.db.select().from(exchange).where(eq(exchange.id, exchangeId));
  if (!ex || ex.status !== "requested") return;
  const xItems = await deps.db.select().from(exchangeItem).where(eq(exchangeItem.exchangeId, exchangeId));
  const o = await loadOrder(deps.db, orderId);
  const newTotal = xItems.reduce((a, i) => a + i.unitPrice * i.quantity, 0);
  const difference = newTotal - returnValue;
  await deps.withTx(async (tx) => {
    var _a, _b, _c, _d;
    const [rate] = await tx.select({ rateBps: taxRate.rateBps }).from(taxRate).where(and(eq(taxRate.regionId, o.regionId), eq(taxRate.isDefault, true), isNull(taxRate.deletedAt)));
    for (const x of xItems) {
      const lt = computeTotals({ items: [{ id: x.id, unitPrice: x.unitPrice, quantity: x.quantity, taxRateBps: (_a = rate == null ? void 0 : rate.rateBps) != null ? _a : 0, isTaxInclusive: o.isTaxInclusive }] }).items[0];
      const [variant] = await tx.select({ productId: productVariant.productId, sku: productVariant.sku }).from(productVariant).where(eq(productVariant.id, x.variantId));
      const [item] = await tx.insert(orderItem).values({ orderId, variantId: x.variantId, productId: (_b = variant == null ? void 0 : variant.productId) != null ? _b : null, title: x.title, sku: (_c = variant == null ? void 0 : variant.sku) != null ? _c : null, quantity: x.quantity, unitPrice: x.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: (_d = rate == null ? void 0 : rate.rateBps) != null ? _d : 0, isTaxInclusive: o.isTaxInclusive, metadata: { exchangeId } }).returning({ id: orderItem.id });
      const inv = await inventoryItemFor(tx, x.variantId);
      if (inv) {
        const [loc] = await tx.select({ id: store.defaultLocationId }).from(store).limit(1);
        if ((loc == null ? void 0 : loc.id) && await tryReserveAt(tx, inv, loc.id, x.quantity, true)) {
          await tx.insert(reservation).values({ inventoryItemId: inv, locationId: loc.id, quantity: x.quantity, orderId, orderItemId: item.id, description: "Exchange" });
        }
      }
    }
    await tx.update(order).set({ total: sql`${order.total} + ${difference}`, itemSubtotal: sql`${order.itemSubtotal} + ${newTotal}` }).where(eq(order.id, orderId));
    await tx.update(exchange).set({ status: "completed", differenceDue: difference }).where(eq(exchange.id, exchangeId));
    if (difference !== 0) await tx.insert(orderTransaction).values({ orderId, kind: "difference", amount: difference, currencyCode: o.currencyCode, note: "Exchange difference" });
    await event(tx, orderId, deps.actor, "exchange.completed", difference > 0 ? `Exchange completed \xB7 ${difference} due from customer` : difference < 0 ? `Exchange completed \xB7 ${-difference} to refund` : "Exchange completed", "info", { exchangeId });
  });
  if (difference < 0) await refundPayment(deps, orderId, -difference, { reason: "exchange" }).catch(() => void 0);
}
async function previewEdit(db, o, actions) {
  var _a;
  const items = await db.select().from(orderItem).where(eq(orderItem.orderId, o.id));
  const lines = items.map((i) => ({ itemId: i.id, variantId: i.variantId, title: i.title, quantity: i.quantity, unitPrice: i.unitPrice, discountPerUnit: i.quantity ? Math.floor(i.discountTotal / i.quantity) : 0, taxRateBps: i.taxRateBps }));
  const [rate] = await db.select({ rateBps: taxRate.rateBps }).from(taxRate).where(and(eq(taxRate.regionId, o.regionId), eq(taxRate.isDefault, true), isNull(taxRate.deletedAt)));
  for (const a of actions) {
    if (a.action === "item_add") {
      const price = (await calculatePrices(db, [a.variantId], { regionId: o.regionId, currencyCode: o.currencyCode, quantity: a.quantity })).get(a.variantId);
      const [v] = await db.select({ title: productVariant.title, productTitle: product.title }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(eq(productVariant.id, a.variantId));
      if (!price || !v) throw badRequest("That variant has no price in this order\u2019s currency");
      lines.push({ variantId: a.variantId, title: v.productTitle, quantity: a.quantity, unitPrice: price.amount, discountPerUnit: 0, taxRateBps: (_a = rate == null ? void 0 : rate.rateBps) != null ? _a : 0 });
      continue;
    }
    const line = lines.find((l) => l.itemId === a.itemId);
    const item = items.find((i) => i.id === a.itemId);
    if (!line || !item) throw badRequest("Unknown item");
    const qty = a.action === "item_remove" ? 0 : a.quantity;
    if (qty < item.fulfilledQuantity) throw badRequest(`${item.title}: ${item.fulfilledQuantity} already fulfilled`);
    line.quantity = qty;
  }
  const shipping = await db.select().from(orderShippingMethod).where(eq(orderShippingMethod.orderId, o.id));
  const totals = computeTotals({
    items: lines.map((l, idx) => ({ id: String(idx), unitPrice: l.unitPrice, quantity: l.quantity, taxRateBps: l.taxRateBps, isTaxInclusive: o.isTaxInclusive, discount: l.discountPerUnit * l.quantity })),
    shippingMethods: shipping.map((s) => {
      var _a2, _b;
      return { id: s.id, amount: s.amount, taxRateBps: (_b = (_a2 = lines[0]) == null ? void 0 : _a2.taxRateBps) != null ? _b : 0, isTaxInclusive: o.isTaxInclusive, discount: s.discountTotal };
    })
  });
  return { lines, totals, items };
}
async function proposeEdit(deps, orderId, actions, note) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  if (!actions.length) throw badRequest("Make at least one change");
  const [open] = await deps.db.select({ id: orderChange.id }).from(orderChange).where(and(eq(orderChange.orderId, orderId), eq(orderChange.status, "proposed")));
  if (open) throw conflict("This order already has a proposed edit. Confirm or decline it first.");
  const { totals } = await previewEdit(deps.db, o, actions);
  const differenceDue = totals.total - o.total;
  const [change] = await deps.db.insert(orderChange).values({ orderId, version: o.version + 1, type: "edit", actions, differenceDue, note: note != null ? note : null, createdBy: deps.actor.id }).returning();
  await event(deps.db, orderId, deps.actor, "edit.proposed", `Edit proposed \xB7 new total ${totals.total}`, "warn", { changeId: change.id, differenceDue });
  return { change, newTotal: totals.total, differenceDue };
}
async function confirmEdit(deps, orderId, changeId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const [change] = await deps.db.select().from(orderChange).where(and(eq(orderChange.id, changeId), eq(orderChange.orderId, orderId)));
  if (!change || change.status !== "proposed") throw conflict("This edit is no longer open");
  const { lines, totals, items } = await previewEdit(deps.db, o, change.actions);
  const difference = totals.total - o.total;
  await deps.withTx(async (tx) => {
    var _a, _b, _c;
    await tx.insert(orderVersion).values({ orderId, version: o.version, snapshot: { order: o, items } });
    for (const [idx, l] of lines.entries()) {
      const lt = totals.items[idx];
      if (l.itemId) {
        const prev = items.find((i) => i.id === l.itemId);
        if (prev.quantity === l.quantity) continue;
        await tx.update(orderItem).set({ quantity: l.quantity, subtotal: lt.subtotal, discountTotal: lt.discountTotal, taxTotal: lt.taxTotal, total: lt.total }).where(eq(orderItem.id, l.itemId));
        const inv = await inventoryItemFor(tx, prev.variantId);
        if (inv && l.quantity < prev.quantity) {
          let release = Math.min(prev.quantity - l.quantity, prev.quantity - prev.fulfilledQuantity);
          for (const r of await tx.select().from(reservation).where(eq(reservation.orderItemId, l.itemId))) {
            if (release <= 0) break;
            const take = Math.min(release, r.quantity);
            await releaseAt(tx, inv, r.locationId, take);
            if (take === r.quantity) await tx.delete(reservation).where(eq(reservation.id, r.id));
            else await tx.update(reservation).set({ quantity: r.quantity - take }).where(eq(reservation.id, r.id));
            release -= take;
          }
        } else if (inv && l.quantity > prev.quantity) {
          await reserveForItem(tx, inv, orderId, l.itemId, l.quantity - prev.quantity);
        }
      } else {
        const [variant] = await tx.select({ productId: productVariant.productId, sku: productVariant.sku, title: productVariant.title }).from(productVariant).where(eq(productVariant.id, l.variantId));
        const [item] = await tx.insert(orderItem).values({ orderId, variantId: l.variantId, productId: (_a = variant == null ? void 0 : variant.productId) != null ? _a : null, title: l.title, variantTitle: (_b = variant == null ? void 0 : variant.title) != null ? _b : null, sku: (_c = variant == null ? void 0 : variant.sku) != null ? _c : null, quantity: l.quantity, unitPrice: l.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: l.taxRateBps, isTaxInclusive: o.isTaxInclusive }).returning({ id: orderItem.id });
        const inv = await inventoryItemFor(tx, l.variantId);
        if (inv) await reserveForItem(tx, inv, orderId, item.id, l.quantity);
      }
    }
    await tx.update(order).set({ version: o.version + 1, itemSubtotal: totals.itemSubtotal, subtotal: totals.subtotal, discountTotal: totals.discountTotal, taxTotal: totals.taxTotal, total: totals.total }).where(eq(order.id, orderId));
    await tx.update(orderChange).set({ status: "confirmed", confirmedAt: /* @__PURE__ */ new Date(), confirmedBy: deps.actor.id, differenceDue: difference }).where(eq(orderChange.id, changeId));
    if (difference !== 0) await tx.insert(orderTransaction).values({ orderId, kind: "difference", amount: difference, currencyCode: o.currencyCode, note: `Order edit v${o.version + 1}` });
    await event(tx, orderId, deps.actor, "edit.confirmed", `Order edited (v${o.version + 1})${difference > 0 ? ` \xB7 ${difference} due` : difference < 0 ? ` \xB7 ${-difference} to refund` : ""}`, "info", { changeId, difference });
    await recomputeOrder(tx, orderId);
  });
  if (difference < 0) {
    const payments = await deps.db.select().from(payment).where(eq(payment.orderId, orderId));
    const netPaid = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
    const overpaid = netPaid - totals.total;
    if (overpaid > 0) await refundPayment(deps, orderId, overpaid, { reason: "order edit" });
  }
  await deps.emit("order.updated", { id: orderId, version: o.version + 1 });
}
async function reserveForItem(tx, inventoryItemId, orderId, orderItemId, qty) {
  const [loc] = await tx.select({ id: store.defaultLocationId }).from(store).limit(1);
  const levels = await tx.select({ locationId: inventoryLevel.locationId }).from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, inventoryItemId));
  const ordered = [...levels].sort((a, b) => Number(b.locationId === (loc == null ? void 0 : loc.id)) - Number(a.locationId === (loc == null ? void 0 : loc.id)));
  for (const l of ordered) {
    if (await tryReserveAt(tx, inventoryItemId, l.locationId, qty)) {
      await tx.insert(reservation).values({ inventoryItemId, locationId: l.locationId, quantity: qty, orderId, orderItemId, description: "Order edit" });
      return;
    }
  }
  throw apiError(409, "insufficient_inventory", "Not enough stock for the edited quantity");
}
async function declineEdit(deps, orderId, changeId) {
  const [row] = await deps.db.update(orderChange).set({ status: "declined" }).where(and(eq(orderChange.id, changeId), eq(orderChange.orderId, orderId), eq(orderChange.status, "proposed"))).returning({ id: orderChange.id });
  if (!row) throw conflict("This edit is no longer open");
  await event(deps.db, orderId, deps.actor, "edit.declined", "Edit declined");
}
async function allocateStock(deps, orderId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  let allocated = 0;
  const short = [];
  await deps.withTx(async (tx) => {
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const reservations = await tx.select().from(reservation).where(eq(reservation.orderId, orderId));
    for (const item of items) {
      const need = item.quantity - item.fulfilledQuantity - reservations.filter((r) => r.orderItemId === item.id).reduce((a, r) => a + r.quantity, 0);
      if (need <= 0) continue;
      const inv = await inventoryItemFor(tx, item.variantId);
      if (!inv) continue;
      try {
        await reserveForItem(tx, inv, orderId, item.id, need);
        allocated += need;
      } catch {
        short.push({ title: `${item.title}${item.variantTitle ? ` \xB7 ${item.variantTitle}` : ""}`, quantity: need });
      }
    }
    await event(tx, orderId, deps.actor, "stock.allocated", allocated ? `Allocated ${allocated} unit(s)` : "All items already allocated", short.length ? "warn" : "info", { short });
  });
  return { allocated, short };
}

const allocate_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "allocate", "member", (deps) => allocateStock(deps, params.id))
);

const allocate_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: allocate_post
}, Symbol.toStringTag, { value: 'Module' }));

const minor = z.number().int().min(1).max(1e9);
const qty = z.number().int().min(0).max(1e4);
const adminOrderListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  tab: z.enum(["all", "unfulfilled", "unpaid", "returns"]).default("all"),
  q: z.string().trim().max(200).optional(),
  salesChannelId: z.string().optional(),
  regionId: z.string().optional(),
  paymentStatus: z.string().max(40).optional(),
  fulfillmentStatus: z.string().max(40).optional(),
  order: z.enum(["newest", "oldest", "total_desc", "total_asc"]).default("newest")
});
const noteSchema = z.object({ message: z.string().trim().min(1).max(2e3) });
const captureSchema = z.object({ amount: minor.optional() });
const refundSchema = z.object({ amount: minor, reason: z.string().trim().max(100).optional(), note: z.string().trim().max(1e3).optional() });
const recordPaymentSchema = z.object({ amount: minor, note: z.string().trim().max(500).optional() });
const fulfillmentCreateSchema = z.object({
  locationId: z.string().min(1),
  items: z.array(z.object({ itemId: z.string(), quantity: qty })).min(1).max(200)
});
const shipSchema = z.object({
  tracking: z.array(z.object({ number: z.string().trim().min(1).max(100), carrier: z.string().trim().max(100).nullish(), url: z.string().trim().url().max(500).nullish().or(z.literal("")) })).max(10).default([])
});
const cancelSchema = z.object({ reason: z.string().trim().max(500).optional() });
const returnCreateSchema = z.object({
  items: z.array(z.object({ itemId: z.string(), quantity: qty, reasonId: z.string().nullish(), note: z.string().max(500).nullish() })).min(1).max(200),
  locationId: z.string().nullish(),
  note: z.string().trim().max(1e3).nullish()
});
const returnReceiveSchema = z.object({
  locationId: z.string().min(1),
  refund: z.boolean().default(true),
  refundAmount: z.number().int().min(0).optional(),
  items: z.array(z.object({ returnItemId: z.string(), quantity: qty })).optional()
});
const exchangeCreateSchema = z.object({
  returnItems: z.array(z.object({ itemId: z.string(), quantity: qty, reasonId: z.string().nullish() })).min(1).max(100),
  newItems: z.array(z.object({ variantId: z.string(), quantity: z.number().int().min(1).max(1e3) })).min(1).max(100),
  locationId: z.string().nullish(),
  note: z.string().trim().max(1e3).nullish()
});
const editSchema = z.object({
  actions: z.array(
    z.discriminatedUnion("action", [
      z.object({ action: z.literal("item_update"), itemId: z.string(), quantity: qty }),
      z.object({ action: z.literal("item_add"), variantId: z.string(), quantity: z.number().int().min(1).max(1e3) }),
      z.object({ action: z.literal("item_remove"), itemId: z.string() })
    ])
  ).min(1).max(100),
  note: z.string().trim().max(1e3).optional()
});

const cancel_post$4 = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: cancelSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "cancel", "admin", (deps) => cancelOrder(deps, params.id, body.reason))
);

const cancel_post$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: cancel_post$4
}, Symbol.toStringTag, { value: 'Module' }));

const capture_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: captureSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "capture", "member", (deps) => capturePayment(deps, params.id, body.amount))
);

const capture_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: capture_post
}, Symbol.toStringTag, { value: 'Module' }));

const confirm_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), cid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "edit_confirm", "admin", (deps) => confirmEdit(deps, params.id, params.cid))
);

const confirm_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: confirm_post
}, Symbol.toStringTag, { value: 'Module' }));

const decline_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), cid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "edit_decline", "admin", (deps) => declineEdit(deps, params.id, params.cid))
);

const decline_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: decline_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$I = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: editSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "edit", "admin", (deps) => proposeEdit(deps, params.id, body.actions, body.note))
);

const index_post$J = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$I
}, Symbol.toStringTag, { value: 'Module' }));

const exchanges_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: exchangeCreateSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "exchange", "admin", (deps) => createExchange(deps, params.id, body))
);

const exchanges_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: exchanges_post
}, Symbol.toStringTag, { value: 'Module' }));

const cancel_post$2 = defineValidatedHandler(
  { params: z.object({ id: z.string(), fid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "cancel_fulfillment", "member", (deps) => cancelFulfillment(deps, params.id, params.fid))
);

const cancel_post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: cancel_post$2
}, Symbol.toStringTag, { value: 'Module' }));

const deliver_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), fid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "deliver", "member", (deps) => deliverFulfillment(deps, params.id, params.fid))
);

const deliver_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: deliver_post
}, Symbol.toStringTag, { value: 'Module' }));

const ship_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), fid: z.string() }), body: shipSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "ship", "member", (deps) => shipFulfillment(deps, params.id, params.fid, body.tracking.map((x) => ({ number: x.number, carrier: x.carrier, url: x.url || null }))))
);

const ship_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: ship_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$G = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: fulfillmentCreateSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "fulfill", "member", (deps) => createFulfillment(deps, params.id, body))
);

const index_post$H = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$G
}, Symbol.toStringTag, { value: 'Module' }));

const notes_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: noteSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "note", "member", (deps) => addNote(deps, params.id, body.message))
);

const notes_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: notes_post
}, Symbol.toStringTag, { value: 'Module' }));

const payments_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: recordPaymentSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "record_payment", "admin", (deps) => recordPayment(deps, params.id, body.amount, body.note))
);

const payments_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: payments_post
}, Symbol.toStringTag, { value: 'Module' }));

const refund_post = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: refundSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "refund", "admin", (deps) => refundPayment(deps, params.id, body.amount, { reason: body.reason, note: body.note }))
);

const refund_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: refund_post
}, Symbol.toStringTag, { value: 'Module' }));

const cancel_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), rid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "cancel_return", "member", (deps) => cancelReturn(deps, params.id, params.rid))
);

const cancel_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: cancel_post
}, Symbol.toStringTag, { value: 'Module' }));

const receive_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), rid: z.string() }), body: returnReceiveSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "receive_return", "member", (deps) => receiveReturn(deps, params.id, params.rid, body))
);

const receive_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: receive_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$E = defineValidatedHandler(
  { params: z.object({ id: z.string() }), body: returnCreateSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "return", "member", (deps) => requestReturn(deps, params.id, body))
);

const index_post$F = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$E
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$O = defineValidatedHandler({ query: adminOrderListQuerySchema }, async (event, { query }) => {
  await requireAdmin(event);
  const { data, count, tabs } = await listAdminOrders(useDb(), query);
  return { ...listResponse(data, count, query.limit, query.offset), tabs };
});

const index_get$P = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$O
}, Symbol.toStringTag, { value: 'Module' }));

const PAYMENT_PROVIDERS = {
  paystack: { id: "paystack", label: "Paystack", currencies: ["GHS", "NGN", "USD"] },
  "paystack-momo": { id: "paystack-momo", label: "Mobile money", currencies: ["GHS"] },
  stripe: { id: "stripe", label: "Stripe", currencies: ["EUR", "GBP", "USD"] },
  manual: { id: "manual", label: "Cash on delivery", currencies: [] }
};

const index_get$M = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const configured = await useConfiguredProviders();
  return { data: Object.values(PAYMENT_PROVIDERS).map((p) => ({ ...p, configured: configured(p.id) })) };
});

const index_get$N = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$M
}, Symbol.toStringTag, { value: 'Module' }));

const params$1 = z.object({ provider: z.enum(CREDENTIAL_PROVIDER_IDS) });
const body = z.record(z.string().max(40), z.string().max(500).nullable());
const _provider__post = defineValidatedHandler({ params: params$1, body }, async (event, { params: params2, body: body2 }) => {
  const actor = await requireAdmin(event, "owner");
  if (actor.type !== "user") throw apiError(403, "forbidden", "Payment keys can only be changed by a signed-in owner");
  const key = paymentCredentialKey();
  if (!key) throw apiError(503, "encryption_not_configured", "Set NUXT_APP_SECRET before saving payment keys");
  const provider = params2.provider;
  const result = await saveCredentials({ ...paymentCredentialContext(), key }, provider, body2, actor.id);
  await audit(event, actor, "payment_credentials.updated", "payment_provider", provider, result);
  return { ok: true, ...result };
});

const _provider__post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _provider__post
}, Symbol.toStringTag, { value: 'Module' }));

const params = z.object({ provider: z.enum(CREDENTIAL_PROVIDER_IDS) });
const test_post$2 = defineValidatedHandler({ params }, async (event, { params: params2 }) => {
  await requireAdmin(event, "admin");
  await rateLimit(event, "payment-credential-test", 20, 600);
  const creds = await usePaymentCredentials();
  const secretKey = params2.provider === "stripe" ? creds.stripe.secretKey.value : creds.paystack.secretKey.value;
  if (!secretKey) return { ok: false, detail: "Add a secret key first" };
  return params2.provider === "stripe" ? checkStripeKey(secretKey) : checkPaystackKey(secretKey);
});

const test_post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: test_post$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$K = defineApiHandler(async (event) => {
  const actor = await requireAdmin(event, "admin");
  const creds = await usePaymentCredentials();
  const allIds = CREDENTIAL_PROVIDER_IDS.flatMap((p) => CREDENTIAL_PROVIDERS[p].providerIds);
  const enabled = await useDb().select({ providerId: regionPaymentProvider.providerId, id: region.id, name: region.name }).from(regionPaymentProvider).innerJoin(region, and(eq(region.id, regionPaymentProvider.regionId), isNull(region.deletedAt))).where(inArray(regionPaymentProvider.providerId, allIds));
  const storeUrl = useServerConfig().storeUrl.replace(/\/$/, "");
  const data = CREDENTIAL_PROVIDER_IDS.map((id) => {
    const def = CREDENTIAL_PROVIDERS[id];
    const resolved = creds[id];
    const providerIds = def.providerIds;
    const configured = providerIds.every((p) => isProviderConfigured(creds, p));
    const regions = [...new Map(enabled.filter((r) => providerIds.includes(r.providerId)).map((r) => [r.id, { id: r.id, name: r.name }])).values()];
    const fields = Object.entries(def.fields).map(([key, f]) => {
      const r = resolved[key];
      return { key, label: f.label, env: f.env, secret: f.secret, required: f.required, placeholder: f.placeholder, help: f.help, source: r.source, hint: r.hint, unreadable: r.unreadable, updatedAt: r.updatedAt };
    });
    const warnings = [];
    for (const f of fields) if (f.unreadable) warnings.push(`The saved ${f.label.toLowerCase()} can't be decrypted, probably because NUXT_APP_SECRET changed. Enter it again.`);
    const modes = new Set(Object.values(resolved).map((r) => keyMode(r.value)).filter(Boolean));
    if (modes.size > 1) warnings.push("These keys mix test and live mode. Use keys from the same mode.");
    if (id === "stripe" && configured && !resolved.webhookSecret.value) warnings.push("No webhook signing secret yet, so Stripe webhooks are rejected. Checkout still confirms payments, but refunds and failures made in the Stripe dashboard won't sync.");
    if (configured && !regions.length) warnings.push("Not offered at checkout yet. Enable it on a region in Settings \u203A Regions.");
    if (!configured && regions.length) warnings.push(`Enabled on ${regions.map((r) => r.name).join(", ")}, but checkout hides it until the required keys are added.`);
    return {
      id,
      label: def.label,
      configured,
      mode: keyMode(resolved.secretKey.value),
      webhookUrl: `${storeUrl}${def.webhookPath}`,
      webhookEvents: def.webhookEvents,
      regions,
      fields,
      warnings
    };
  });
  return {
    canEdit: actor.type === "user" && hasRole(actor.role, "owner"),
    encryptionReady: Boolean(paymentCredentialKey()),
    data
  };
});

const index_get$L = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$K
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$u = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [row] = await tx.update(priceList).set({ deletedAt: /* @__PURE__ */ new Date(), status: "draft" }).where(eq(priceList.id, params.id)).returning({ id: priceList.id });
    if (!row) throw notFound("Price list");
    await tx.delete(price).where(eq(price.priceListId, params.id));
  });
  await audit(event, actor, "price_list.deleted", "price_list", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$v = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$u
}, Symbol.toStringTag, { value: 'Module' }));

async function listPromotions(db, q) {
  var _a;
  const f = [isNull(promotion.deletedAt)];
  if (q.q) f.push(ilike(promotion.code, `%${q.q}%`));
  if (q.status) f.push(eq(promotion.status, q.status));
  const where = and(...f);
  const [rows, [total]] = await Promise.all([
    db.select({ p: promotion, campaignName: campaign.name }).from(promotion).leftJoin(campaign, eq(campaign.id, promotion.campaignId)).where(where).orderBy(desc(promotion.createdAt)).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(promotion).where(where)
  ]);
  return { data: rows.map(({ p, campaignName }) => ({ ...p, campaignName })), count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
}
async function getPromotion(db, id) {
  const [p] = await db.select().from(promotion).where(and(eq(promotion.id, id), isNull(promotion.deletedAt)));
  if (!p) throw notFound("Promotion");
  const rules = await db.select().from(promotionRule).where(and(eq(promotionRule.promotionId, id), isNull(promotionRule.deletedAt))).orderBy(asc(promotionRule.createdAt));
  const [usage] = await db.select({ orders: sql`count(*)::int`, discount: sql`coalesce(sum(${order.discountTotal}), 0)::int` }).from(order).where(sql`${order.promoCodes} @> ${JSON.stringify([p.code])}::jsonb`);
  return { ...p, rules: rules.map(({ ruleType, attribute, operator, values }) => ({ ruleType, attribute, operator, values })), usage: usage != null ? usage : { orders: 0, discount: 0 } };
}
async function savePromotion(tx, input, id) {
  const [clash] = await tx.select({ id: promotion.id }).from(promotion).where(and(eq(sql`upper(${promotion.code})`, input.code), isNull(promotion.deletedAt), id ? ne(promotion.id, id) : void 0));
  if (clash) throw conflict(`The code ${input.code} is already in use`, [{ path: "code", message: "Code is taken" }]);
  const { rules, ...fields } = input;
  const values = { ...fields, campaignId: fields.campaignId || null, currencyCode: fields.applicationType === "fixed" ? fields.currencyCode : null };
  let pid = id;
  if (pid) {
    const [row] = await tx.update(promotion).set(values).where(and(eq(promotion.id, pid), isNull(promotion.deletedAt))).returning({ id: promotion.id });
    if (!row) throw notFound("Promotion");
  } else {
    pid = (await tx.insert(promotion).values(values).returning({ id: promotion.id }))[0].id;
  }
  await tx.delete(promotionRule).where(eq(promotionRule.promotionId, pid));
  if (rules.length) await tx.insert(promotionRule).values(rules.map((r) => ({ ...r, promotionId: pid })));
  return pid;
}
async function deletePromotion(db, id) {
  const [row] = await db.update(promotion).set({ deletedAt: /* @__PURE__ */ new Date(), status: "inactive", code: sql`${promotion.code} || '-DELETED-' || ${promotion.id}` }).where(and(eq(promotion.id, id), isNull(promotion.deletedAt))).returning({ id: promotion.id });
  if (!row) throw notFound("Promotion");
}
async function listPriceLists(db) {
  const rows = await db.select().from(priceList).where(isNull(priceList.deletedAt)).orderBy(desc(priceList.createdAt));
  const ids = rows.map((r) => r.id);
  const [counts, groups] = ids.length ? await Promise.all([
    db.select({ id: price.priceListId, n: sql`count(distinct ${price.priceSetId})::int` }).from(price).where(and(inArray(price.priceListId, ids), isNull(price.deletedAt))).groupBy(price.priceListId),
    db.select({ listId: priceListCustomerGroup.priceListId, id: customerGroup.id, name: customerGroup.name }).from(priceListCustomerGroup).innerJoin(customerGroup, eq(customerGroup.id, priceListCustomerGroup.customerGroupId)).where(inArray(priceListCustomerGroup.priceListId, ids))
  ]) : [[], []];
  const now = /* @__PURE__ */ new Date();
  return rows.map((r) => {
    var _a, _b;
    return {
      ...r,
      variantCount: (_b = (_a = counts.find((c) => c.id === r.id)) == null ? void 0 : _a.n) != null ? _b : 0,
      customerGroups: groups.filter((g) => g.listId === r.id).map(({ id, name }) => ({ id, name })),
      effectiveStatus: r.status !== "active" ? "draft" : r.startsAt && r.startsAt > now ? "scheduled" : r.endsAt && r.endsAt < now ? "expired" : "active"
    };
  });
}
async function getPriceList(db, id) {
  const [list] = await db.select().from(priceList).where(and(eq(priceList.id, id), isNull(priceList.deletedAt)));
  if (!list) throw notFound("Price list");
  const [prices, groups] = await Promise.all([
    db.select({ id: price.id, amount: price.amount, currencyCode: price.currencyCode, regionId: price.regionId, variantId: productVariant.id, variantTitle: productVariant.title, sku: productVariant.sku, productTitle: product.title, productId: product.id }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).innerJoin(productVariant, eq(productVariant.id, priceSet.variantId)).innerJoin(product, eq(product.id, productVariant.productId)).where(and(eq(price.priceListId, id), isNull(price.deletedAt))).orderBy(asc(product.title), asc(productVariant.rank)),
    db.select({ id: priceListCustomerGroup.customerGroupId }).from(priceListCustomerGroup).where(eq(priceListCustomerGroup.priceListId, id))
  ]);
  const variantIds = [...new Set(prices.map((p) => p.variantId))];
  const base = variantIds.length ? await db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).where(and(inArray(priceSet.variantId, variantIds), isNull(price.priceListId), isNull(price.regionId), isNull(price.deletedAt))) : [];
  return { ...list, customerGroupIds: groups.map((g) => g.id), prices: prices.map((p) => {
    var _a, _b;
    return { ...p, baseAmount: (_b = (_a = base.find((b) => b.variantId === p.variantId && b.currencyCode === p.currencyCode)) == null ? void 0 : _a.amount) != null ? _b : null };
  }) };
}
async function setPriceListPrices(tx, listId, prices, replaceVariants) {
  const variantIds = [...new Set(prices.map((p) => p.variantId))];
  for (const variantId of variantIds) {
    const [set] = await tx.insert(priceSet).values({ variantId }).onConflictDoUpdate({ target: priceSet.variantId, set: { updatedAt: /* @__PURE__ */ new Date() } }).returning({ id: priceSet.id });
    const mine = prices.filter((p) => p.variantId === variantId);
    if (replaceVariants) await tx.delete(price).where(and(eq(price.priceSetId, set.id), eq(price.priceListId, listId)));
    else for (const p of mine) await tx.delete(price).where(and(eq(price.priceSetId, set.id), eq(price.priceListId, listId), eq(price.currencyCode, p.currencyCode)));
    if (mine.length) await tx.insert(price).values(mine.map((p) => ({ priceSetId: set.id, priceListId: listId, amount: p.amount, currencyCode: p.currencyCode, regionId: p.regionId || null })));
  }
}

const _id__get$a = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { priceList: await getPriceList(useDb(), params.id) };
});

const _id__get$b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$a
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$m = defineValidatedHandler({ params: idParamSchema, body: priceListInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const { customerGroupIds, ...fields } = body;
  await useTx(async (tx) => {
    const [row] = await tx.update(priceList).set(fields).where(and(eq(priceList.id, params.id), isNull(priceList.deletedAt))).returning({ id: priceList.id });
    if (!row) throw notFound("Price list");
    await tx.delete(priceListCustomerGroup).where(eq(priceListCustomerGroup.priceListId, params.id));
    if (customerGroupIds.length) await tx.insert(priceListCustomerGroup).values(customerGroupIds.map((customerGroupId) => ({ priceListId: params.id, customerGroupId })));
  });
  await audit(event, actor, "price_list.updated", "price_list", params.id, { status: body.status });
  return { priceList: await getPriceList(useDb(), params.id) };
});

const _id__post$n = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$m
}, Symbol.toStringTag, { value: 'Module' }));

const _priceId__delete = defineValidatedHandler({ params: z.object({ id: z.string(), priceId: z.string() }) }, async (event, { params }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().delete(price).where(and(eq(price.id, params.priceId), eq(price.priceListId, params.id))).returning({ id: price.id });
  if (!row) throw notFound("Price");
  await audit(event, actor, "price_list.price_removed", "price_list", params.id);
  return { id: params.priceId, deleted: true };
});

const _priceId__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _priceId__delete
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$C = defineValidatedHandler({ params: idParamSchema, body: priceListPricesSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    const [pl] = await tx.select({ id: priceList.id }).from(priceList).where(and(eq(priceList.id, params.id), isNull(priceList.deletedAt)));
    if (!pl) throw notFound("Price list");
    await setPriceListPrices(tx, params.id, body.prices, body.replaceVariants);
  });
  await audit(event, actor, "price_list.prices_set", "price_list", params.id, { count: body.prices.length });
  return { priceList: await getPriceList(useDb(), params.id) };
});

const index_post$D = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$C
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$I = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await listPriceLists(useDb()) };
});

const index_get$J = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$I
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$A = defineValidatedHandler({ body: priceListInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const { customerGroupIds, ...fields } = body;
  const row = await useTx(async (tx) => {
    const [pl] = await tx.insert(priceList).values(fields).returning();
    if (customerGroupIds.length) await tx.insert(priceListCustomerGroup).values(customerGroupIds.map((customerGroupId) => ({ priceListId: pl.id, customerGroupId })));
    return pl;
  });
  await audit(event, actor, "price_list.created", "price_list", row.id);
  return { priceList: row };
});

const index_post$B = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$A
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$s = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().delete(productTag).where(eq(productTag.id, params.id)).returning({ id: productTag.id });
  if (!row) throw notFound("Value");
  await audit(event, actor, "productTag.deleted", "productTag", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$t = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$s
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$G = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({ id: productTag.id, value: productTag.value }).from(productTag).where(isNull(productTag.deletedAt)).orderBy(asc(productTag.value));
  return { data: rows };
});

const index_get$H = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$G
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$y = defineValidatedHandler({ body: valueInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(productTag).values({ value: body.value }).onConflictDoUpdate({ target: productTag.value, set: { deletedAt: null } }).returning({ id: productTag.id, value: productTag.value });
  await audit(event, actor, "productTag.created", "productTag", row.id);
  return { data: row };
});

const index_post$z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$y
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$q = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().delete(productType).where(eq(productType.id, params.id)).returning({ id: productType.id });
  if (!row) throw notFound("Value");
  await audit(event, actor, "productType.deleted", "productType", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$r = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$q
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$E = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({ id: productType.id, value: productType.value }).from(productType).where(isNull(productType.deletedAt)).orderBy(asc(productType.value));
  return { data: rows };
});

const index_get$F = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$E
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$w = defineValidatedHandler({ body: valueInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(productType).values({ value: body.value }).onConflictDoUpdate({ target: productType.value, set: { deletedAt: null } }).returning({ id: productType.id, value: productType.value });
  await audit(event, actor, "productType.created", "productType", row.id);
  return { data: row };
});

const index_post$x = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$w
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$o = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx((tx) => deleteProduct(tx, params.id));
  await audit(event, actor, "product.deleted", "product", params.id);
  await emitEvent("product.deleted", { id: params.id });
  return { id: params.id, deleted: true };
});

const _id__delete$p = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$o
}, Symbol.toStringTag, { value: 'Module' }));

const _id__get$8 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { product: await getProductDetail(useDb(), params.id) };
});

const _id__get$9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$8
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$k = defineValidatedHandler({ params: idParamSchema, body: productInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx((tx) => saveProduct(tx, body, params.id));
  await audit(event, actor, "product.updated", "product", params.id);
  await emitEvent("product.updated", { id: params.id });
  return { product: await getProductDetail(useDb(), params.id) };
});

const _id__post$l = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$k
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$C = defineValidatedHandler({ query: productListQuerySchema }, async (event, { query }) => {
  await requireAdmin(event);
  const { data, count } = await listProducts(useDb(), query);
  return listResponse(data, count, query.limit, query.offset);
});

const index_get$D = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$C
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$u = defineValidatedHandler({ body: productInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const { id } = await useTx((tx) => saveProduct(tx, body));
  await audit(event, actor, "product.created", "product", id, { title: body.title });
  await emitEvent("product.created", { id });
  return { product: await getProductDetail(useDb(), id) };
});

const index_post$v = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$u
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$m = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await deletePromotion(useDb(), params.id);
  await audit(event, actor, "promotion.deleted", "promotion", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$n = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$m
}, Symbol.toStringTag, { value: 'Module' }));

const _id__get$6 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { promotion: await getPromotion(useDb(), params.id) };
});

const _id__get$7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$6
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$i = defineValidatedHandler({ params: idParamSchema, body: promotionInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx((tx) => savePromotion(tx, body, params.id));
  await audit(event, actor, "promotion.updated", "promotion", params.id, { status: body.status });
  return { promotion: await getPromotion(useDb(), params.id) };
});

const _id__post$j = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$i
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$A = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), q: z.string().max(60).optional(), status: z.enum(["draft", "active", "inactive"]).optional() }) }, async (event, { query }) => {
  await requireAdmin(event);
  const { data, count } = await listPromotions(useDb(), query);
  return listResponse(data, count, query.limit, query.offset);
});

const index_get$B = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$A
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$s = defineValidatedHandler({ body: promotionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const id = await useTx((tx) => savePromotion(tx, body));
  await audit(event, actor, "promotion.created", "promotion", id, { code: body.code });
  return { promotion: await getPromotion(useDb(), id) };
});

const index_post$t = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$s
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$k = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [isDefault] = await tx.select({ id: store.id }).from(store).where(eq(store.defaultRegionId, params.id));
    if (isDefault) throw conflict("This is the default region. Pick another default in Store settings first.");
    const [row] = await tx.update(region).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(region.id, params.id), isNull(region.deletedAt))).returning({ id: region.id });
    if (!row) throw notFound("Region");
    await tx.update(regionCountry).set({ regionId: null }).where(eq(regionCountry.regionId, params.id));
  });
  await audit(event, actor, "region.deleted", "region", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$l = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$k
}, Symbol.toStringTag, { value: 'Module' }));

const country = z.string().trim().toLowerCase().length(2).refine(isCountryCode, "Unknown country code");
const providerId = z.enum(["paystack", "paystack-momo", "stripe", "manual"]);
const taxRateInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  code: z.string().trim().min(1).max(50),
  /** Basis points: 1500 = 15% */
  rateBps: z.number().int().min(0).max(1e4),
  isDefault: z.boolean().default(true),
  productTypeId: z.string().nullish()
});
const regionInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  currencyCode: z.string().trim().toUpperCase().length(3),
  taxInclusive: z.boolean().default(false),
  automaticTaxes: z.boolean().default(true),
  countries: z.array(country).max(250).default([]),
  paymentProviders: z.array(providerId).max(10).default([]),
  /** Optional default rate created with the region. */
  defaultTaxRate: taxRateInputSchema.omit({ isDefault: true, productTypeId: true }).optional()
});
const salesChannelInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).nullish(),
  isDisabled: z.boolean().default(false)
});
const storeUpdateSchema = z.object({
  name: z.string().trim().min(1).max(100),
  defaultCurrencyCode: z.string().trim().toUpperCase().length(3),
  defaultRegionId: z.string().nullish(),
  defaultLocationId: z.string().nullish(),
  defaultSalesChannelId: z.string().nullish(),
  currencies: z.array(z.string().trim().toUpperCase().length(3)).min(1).max(50)
});

async function saveRegion(tx, input, id) {
  const [cur] = await tx.select({ code: currency.code }).from(currency).where(eq(currency.code, input.currencyCode));
  if (!cur) throw badRequest(`Currency ${input.currencyCode} is not enabled`, [{ path: "currencyCode", message: "Unknown currency" }]);
  const countries = [...new Set(input.countries)];
  if (countries.length) {
    const taken = await tx.select({ iso2: regionCountry.iso2, regionName: region.name }).from(regionCountry).innerJoin(region, eq(region.id, regionCountry.regionId)).where(and(inArray(regionCountry.iso2, countries), isNull(region.deletedAt), id ? ne(regionCountry.regionId, id) : void 0));
    if (taken.length) {
      throw conflict(`${taken.map((x) => `${countryName(x.iso2)} (${x.regionName})`).join(", ")} already belong to another region`, [{ path: "countries", message: "Country already in another region" }]);
    }
  }
  const fields = { name: input.name, currencyCode: input.currencyCode, taxInclusive: input.taxInclusive, automaticTaxes: input.automaticTaxes };
  let regionId = id;
  if (regionId) {
    const [row] = await tx.update(region).set(fields).where(and(eq(region.id, regionId), isNull(region.deletedAt))).returning({ id: region.id });
    if (!row) throw notFound("Region");
  } else {
    regionId = (await tx.insert(region).values(fields).returning({ id: region.id }))[0].id;
  }
  const rid = regionId;
  await tx.update(regionCountry).set({ regionId: null }).where(eq(regionCountry.regionId, rid));
  for (const iso2 of countries) {
    await tx.insert(regionCountry).values({ iso2, name: countryName(iso2), regionId: rid }).onConflictDoUpdate({ target: regionCountry.iso2, set: { regionId: rid } });
  }
  await tx.delete(regionPaymentProvider).where(eq(regionPaymentProvider.regionId, rid));
  if (input.paymentProviders.length) await tx.insert(regionPaymentProvider).values([...new Set(input.paymentProviders)].map((providerId) => ({ regionId: rid, providerId })));
  if (input.defaultTaxRate) await tx.insert(taxRate).values({ ...input.defaultTaxRate, regionId: rid, isDefault: true });
  return rid;
}

const _id__post$g = defineValidatedHandler({ params: idParamSchema, body: regionInputSchema.omit({ defaultTaxRate: true }) }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx((tx) => saveRegion(tx, body, params.id));
  await audit(event, actor, "region.updated", "region", params.id);
  return { region: { id: params.id } };
});

const _id__post$h = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$g
}, Symbol.toStringTag, { value: 'Module' }));

const taxRates_post = defineValidatedHandler({ params: idParamSchema, body: taxRateInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const rate = await useTx(async (tx) => {
    const [r] = await tx.select({ id: region.id }).from(region).where(and(eq(region.id, params.id), isNull(region.deletedAt)));
    if (!r) throw notFound("Region");
    const isDefault = body.isDefault && !body.productTypeId;
    if (isDefault) await tx.update(taxRate).set({ isDefault: false }).where(eq(taxRate.regionId, params.id));
    const [row] = await tx.insert(taxRate).values({ ...body, isDefault, productTypeId: body.productTypeId || null, regionId: params.id }).returning();
    return row;
  });
  await audit(event, actor, "tax_rate.created", "tax_rate", rate.id, { rateBps: body.rateBps });
  return { taxRate: rate };
});

const taxRates_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: taxRates_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$y = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const db = useDb();
  const regions = await db.select().from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt));
  const ids = regions.map((r) => r.id);
  if (!ids.length) return { data: [] };
  const [countries, providers, rates] = await Promise.all([
    db.select().from(regionCountry).where(inArray(regionCountry.regionId, ids)).orderBy(asc(regionCountry.name)),
    db.select().from(regionPaymentProvider).where(inArray(regionPaymentProvider.regionId, ids)),
    db.select().from(taxRate).where(inArray(taxRate.regionId, ids))
  ]);
  return {
    data: regions.map((r) => ({
      ...r,
      countries: countries.filter((c) => c.regionId === r.id).map(({ iso2, name }) => ({ iso2, name })),
      paymentProviders: providers.filter((p) => p.regionId === r.id).map((p) => p.providerId),
      taxRates: rates.filter((x) => x.regionId === r.id && !x.deletedAt)
    }))
  };
});

const index_get$z = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$y
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$q = defineValidatedHandler({ body: regionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const id = await useTx((tx) => saveRegion(tx, body));
  await audit(event, actor, "region.created", "region", id, { name: body.name });
  return { region: { id } };
});

const index_post$r = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$q
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$i = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(returnReason).set({ deletedAt: /* @__PURE__ */ new Date() }).where(eq(returnReason.id, params.id)).returning({ id: returnReason.id });
  if (!row) throw notFound("Return reason");
  await audit(event, actor, "return_reason.deleted", "return_reason", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$j = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$i
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$w = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await useDb().select().from(returnReason).where(isNull(returnReason.deletedAt)).orderBy(asc(returnReason.label)) };
});

const index_get$x = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$w
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$o = defineValidatedHandler({ body: z.object({ label: z.string().trim().min(1).max(100), description: z.string().trim().max(500).nullish() }) }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const value = body.label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const [row] = await useDb().insert(returnReason).values({ value, label: body.label, description: (_a = body.description) != null ? _a : null }).onConflictDoUpdate({ target: returnReason.value, set: { label: body.label, deletedAt: null } }).returning();
  await audit(event, actor, "return_reason.created", "return_reason", row.id);
  return { reason: row };
});

const index_post$p = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$o
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$u = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), status: z.enum(["requested", "received", "canceled"]).optional() }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = query.status ? eq(orderReturn.status, query.status) : void 0;
  const [rows, [total]] = await Promise.all([
    db.select({ id: orderReturn.id, status: orderReturn.status, refundAmount: orderReturn.refundAmount, exchangeId: orderReturn.exchangeId, createdAt: orderReturn.createdAt, receivedAt: orderReturn.receivedAt, orderId: order.id, displayId: order.displayId, currencyCode: order.currencyCode, email: order.email, firstName: customer.firstName, lastName: customer.lastName }).from(orderReturn).innerJoin(order, eq(order.id, orderReturn.orderId)).leftJoin(customer, eq(customer.id, order.customerId)).where(where).orderBy(desc(orderReturn.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(orderReturn).where(where)
  ]);
  const qty = rows.length ? await db.select({ returnId: returnItem.returnId, quantity: returnItem.quantity }).from(returnItem).where(and(inArray(returnItem.returnId, rows.map((r) => r.id)))) : [];
  return listResponse(rows.map((r) => ({ ...r, itemCount: qty.filter((q) => q.returnId === r.id).reduce((a, q) => a + q.quantity, 0) })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

const index_get$v = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$u
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$e = defineValidatedHandler({ params: idParamSchema, body: z.object({ status: z.enum(["pending", "approved", "rejected"]) }) }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().update(productReview).set({ status: body.status }).where(eq(productReview.id, params.id)).returning({ id: productReview.id });
  if (!row) throw notFound("Review");
  await audit(event, actor, `review.${body.status}`, "review", params.id);
  return { id: params.id, status: body.status };
});

const _id__post$f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$e
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$s = defineValidatedHandler({ query: z.object({ status: z.enum(["pending", "approved", "rejected"]).default("pending"), limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = eq(productReview.status, query.status);
  const [rows, [total], counts] = await Promise.all([
    db.select({ r: productReview, productTitle: product.title, productHandle: product.handle }).from(productReview).innerJoin(product, eq(product.id, productReview.productId)).where(where).orderBy(desc(productReview.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(productReview).where(where),
    db.select({ status: productReview.status, n: count() }).from(productReview).groupBy(productReview.status)
  ]);
  return { ...listResponse(rows.map(({ r, productTitle, productHandle }) => ({ ...r, productTitle, productHandle })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset), counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) };
});

const index_get$t = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$s
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$g = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [isDefault] = await tx.select({ id: store.id }).from(store).where(eq(store.defaultSalesChannelId, params.id));
    if (isDefault) throw conflict("The default sales channel can't be deleted");
    const [row] = await tx.update(salesChannel).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(salesChannel.id, params.id), isNull(salesChannel.deletedAt))).returning({ id: salesChannel.id });
    if (!row) throw notFound("Sales channel");
    await tx.delete(productSalesChannel).where(eq(productSalesChannel.salesChannelId, params.id));
    await tx.delete(apiKeySalesChannel).where(eq(apiKeySalesChannel.salesChannelId, params.id));
  });
  await audit(event, actor, "sales_channel.deleted", "sales_channel", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$h = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$g
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$c = defineValidatedHandler({ params: idParamSchema, body: salesChannelInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  if (body.isDisabled) {
    const [isDefault] = await db.select({ id: store.id }).from(store).where(eq(store.defaultSalesChannelId, params.id));
    if (isDefault) throw conflict("The default sales channel can't be disabled");
  }
  const [row] = await db.update(salesChannel).set(body).where(and(eq(salesChannel.id, params.id), isNull(salesChannel.deletedAt))).returning();
  if (!row) throw notFound("Sales channel");
  await audit(event, actor, "sales_channel.updated", "sales_channel", params.id, { isDisabled: body.isDisabled });
  return { salesChannel: row };
});

const _id__post$d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$c
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$q = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({
    id: salesChannel.id,
    name: salesChannel.name,
    description: salesChannel.description,
    isDisabled: salesChannel.isDisabled,
    createdAt: salesChannel.createdAt,
    productCount: count(productSalesChannel.productId)
  }).from(salesChannel).leftJoin(productSalesChannel, eq(productSalesChannel.salesChannelId, salesChannel.id)).where(isNull(salesChannel.deletedAt)).groupBy(salesChannel.id).orderBy(asc(salesChannel.createdAt));
  return { data: rows };
});

const index_get$r = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$q
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$m = defineValidatedHandler({ body: salesChannelInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(salesChannel).values(body).returning();
  await audit(event, actor, "sales_channel.created", "sales_channel", row.id);
  return { salesChannel: row };
});

const index_post$n = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$m
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$e = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().delete(serviceZone).where(eq(serviceZone.id, params.id)).returning({ id: serviceZone.id });
  if (!row) throw notFound("Service zone");
  await audit(event, actor, "service_zone.deleted", "service_zone", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$e
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$a = defineValidatedHandler({ params: idParamSchema, body: serviceZoneInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const zone = await useTx(async (tx) => {
    const [row] = await tx.update(serviceZone).set({ name: body.name }).where(eq(serviceZone.id, params.id)).returning();
    if (!row) throw notFound("Service zone");
    await tx.delete(serviceZoneCountry).where(eq(serviceZoneCountry.serviceZoneId, params.id));
    await tx.insert(serviceZoneCountry).values([...new Set(body.countries)].map((countryCode) => ({ serviceZoneId: params.id, countryCode })));
    return row;
  });
  await audit(event, actor, "service_zone.updated", "service_zone", params.id);
  return { serviceZone: zone };
});

const _id__post$b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$a
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$c = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(shippingOption).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(shippingOption.id, params.id), isNull(shippingOption.deletedAt))).returning({ id: shippingOption.id });
  if (!row) throw notFound("Shipping option");
  await audit(event, actor, "shipping_option.deleted", "shipping_option", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$c
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$8 = defineValidatedHandler({ params: idParamSchema, body: shippingOptionInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const { prices, ...fields } = body;
  const option = await useTx(async (tx) => {
    const [row] = await tx.update(shippingOption).set(fields).where(and(eq(shippingOption.id, params.id), isNull(shippingOption.deletedAt))).returning();
    if (!row) throw notFound("Shipping option");
    await tx.delete(shippingOptionPrice).where(eq(shippingOptionPrice.shippingOptionId, params.id));
    if (prices.length) await tx.insert(shippingOptionPrice).values(prices.map((p) => ({ ...p, regionId: p.regionId || null, shippingOptionId: params.id })));
    return row;
  });
  await audit(event, actor, "shipping_option.updated", "shipping_option", params.id);
  return { shippingOption: option };
});

const _id__post$9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$8
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$o = defineValidatedHandler({ query: z.object({ regionId: z.string() }) }, async (event, { query }) => {
  await requireAdmin(event);
  const db = useDb();
  const [r] = await db.select().from(region).where(eq(region.id, query.regionId));
  if (!r) throw notFound("Region");
  const rows = await db.select({ id: shippingOption.id, name: shippingOption.name, isReturn: shippingOption.isReturn, adminOnly: shippingOption.adminOnly, amount: shippingOptionPrice.amount, priceRegionId: shippingOptionPrice.regionId }).from(shippingOption).innerJoin(shippingOptionPrice, and(eq(shippingOptionPrice.shippingOptionId, shippingOption.id), eq(shippingOptionPrice.currencyCode, r.currencyCode))).where(and(isNull(shippingOption.deletedAt), eq(shippingOption.isReturn, false)));
  const unique = /* @__PURE__ */ new Map();
  for (const row of rows) if (!row.priceRegionId || row.priceRegionId === r.id) {
    if (!unique.has(row.id) || row.priceRegionId) unique.set(row.id, row);
  }
  return { data: [...unique.values()].map(({ priceRegionId: _p, ...o }) => ({ ...o, currencyCode: r.currencyCode })) };
});

const index_get$p = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$o
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$k = defineValidatedHandler({ body: shippingOptionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const { prices, ...fields } = body;
  const option = await useTx(async (tx) => {
    const [row] = await tx.insert(shippingOption).values(fields).returning();
    if (prices.length) await tx.insert(shippingOptionPrice).values(prices.map((p) => ({ ...p, regionId: p.regionId || null, shippingOptionId: row.id })));
    return row;
  });
  await audit(event, actor, "shipping_option.created", "shipping_option", option.id);
  return { shippingOption: option };
});

const index_post$l = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$k
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$a = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  const [profile] = await db.select().from(shippingProfile).where(and(eq(shippingProfile.id, params.id), isNull(shippingProfile.deletedAt)));
  if (!profile) throw notFound("Shipping profile");
  if (profile.type !== "custom") throw conflict(`The ${profile.name} profile is built in and can't be deleted`);
  const [usedByProduct] = await db.select({ id: product.id }).from(product).where(and(eq(product.shippingProfileId, params.id), isNull(product.deletedAt))).limit(1);
  const [usedByOption] = await db.select({ id: shippingOption.id }).from(shippingOption).where(and(eq(shippingOption.shippingProfileId, params.id), isNull(shippingOption.deletedAt))).limit(1);
  if (usedByProduct || usedByOption) throw conflict("Products or shipping options still use this profile");
  await db.update(shippingProfile).set({ deletedAt: /* @__PURE__ */ new Date() }).where(eq(shippingProfile.id, params.id));
  await audit(event, actor, "shipping_profile.deleted", "shipping_profile", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$a
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$m = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await useDb().select().from(shippingProfile).where(isNull(shippingProfile.deletedAt)).orderBy(asc(shippingProfile.createdAt)) };
});

const index_get$n = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$m
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$i = defineValidatedHandler({ body: shippingProfileInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(shippingProfile).values(body).returning();
  await audit(event, actor, "shipping_profile.created", "shipping_profile", row.id);
  return { profile: row };
});

const index_post$j = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$i
}, Symbol.toStringTag, { value: 'Module' }));

const analytics_get = defineValidatedHandler({ query: z.object({ days: z.coerce.number().int().min(7).max(365).default(30) }) }, async (event, { query }) => {
  var _a, _b;
  await requireAdmin(event);
  const db = useDb();
  const [s] = await db.select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  const currency = (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS";
  const since = new Date(Date.now() - query.days * 864e5);
  since.setHours(0, 0, 0, 0);
  const live = and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), eq(order.currencyCode, currency), gte(order.createdAt, since));
  const [daily, products, channels] = await Promise.all([
    db.select({ day: sql`to_char(date_trunc('day', ${order.createdAt}), 'YYYY-MM-DD')`, sales: sql`sum(${order.total} - ${order.refundedTotal})::int`, orders: sql`count(*)::int` }).from(order).where(live).groupBy(sql`1`).orderBy(sql`1`),
    db.select({ productId: orderItem.productId, title: orderItem.title, units: sql`sum(${orderItem.quantity})::int`, revenue: sql`sum(${orderItem.total})::int` }).from(orderItem).innerJoin(order, eq(order.id, orderItem.orderId)).where(live).groupBy(orderItem.productId, orderItem.title).orderBy(desc(sql`4`)).limit(8),
    db.select({ name: salesChannel.name, orders: sql`count(*)::int`, sales: sql`sum(${order.total})::int` }).from(order).innerJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(live).groupBy(salesChannel.name).orderBy(desc(sql`3`))
  ]);
  const series = [];
  for (let d = new Date(since); d <= /* @__PURE__ */ new Date(); d.setDate(d.getDate() + 1)) {
    const key = d.toISOString().slice(0, 10);
    series.push((_b = daily.find((x) => x.day === key)) != null ? _b : { day: key, sales: 0, orders: 0 });
  }
  return { currencyCode: currency, days: query.days, series, topProducts: products, channels };
});

const analytics_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: analytics_get
}, Symbol.toStringTag, { value: 'Module' }));

const nav_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const [row] = await useDb().select({ value: count() }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"])));
  return { unfulfilled: (_a = row == null ? void 0 : row.value) != null ? _a : 0 };
});

const nav_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: nav_get
}, Symbol.toStringTag, { value: 'Module' }));

const orders_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const [s] = await useDb().select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  return orderStats(useDb(), (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS");
});

const orders_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: orders_get
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$8 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  const [isDefault] = await db.select({ id: store.id }).from(store).where(eq(store.defaultLocationId, params.id));
  if (isDefault) throw conflict("This is the default location. Pick another default in Store settings first.");
  const [held] = await db.select({ id: inventoryLevel.id }).from(inventoryLevel).where(and(eq(inventoryLevel.locationId, params.id), or(gt(inventoryLevel.stocked, 0), gt(inventoryLevel.reserved, 0)))).limit(1);
  if (held) throw conflict("This location still holds or reserves stock. Move or zero it first.");
  const [row] = await db.update(stockLocation).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(stockLocation.id, params.id), isNull(stockLocation.deletedAt))).returning({ id: stockLocation.id });
  if (!row) throw notFound("Location");
  await audit(event, actor, "location.deleted", "stock_location", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$8
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$6 = defineValidatedHandler({ params: idParamSchema, body: locationInputSchema }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(stockLocation).set({ name: body.name, address: (_a = body.address) != null ? _a : null }).where(and(eq(stockLocation.id, params.id), isNull(stockLocation.deletedAt))).returning();
  if (!row) throw notFound("Location");
  await audit(event, actor, "location.updated", "stock_location", params.id);
  return { location: row };
});

const _id__post$7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$6
}, Symbol.toStringTag, { value: 'Module' }));

const serviceZones_post = defineValidatedHandler({ params: idParamSchema, body: serviceZoneInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const zone = await useTx(async (tx) => {
    const [loc] = await tx.select({ id: stockLocation.id }).from(stockLocation).where(and(eq(stockLocation.id, params.id), isNull(stockLocation.deletedAt)));
    if (!loc) throw notFound("Location");
    const [row] = await tx.insert(serviceZone).values({ name: body.name, locationId: params.id }).returning();
    await tx.insert(serviceZoneCountry).values([...new Set(body.countries)].map((countryCode) => ({ serviceZoneId: row.id, countryCode })));
    return row;
  });
  await audit(event, actor, "service_zone.created", "service_zone", zone.id);
  return { serviceZone: zone };
});

const serviceZones_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: serviceZones_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$k = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select().from(stockLocation).where(isNull(stockLocation.deletedAt)).orderBy(asc(stockLocation.createdAt));
  return { data: rows };
});

const index_get$l = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$k
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$g = defineValidatedHandler({ body: locationInputSchema }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(stockLocation).values({ name: body.name, address: (_a = body.address) != null ? _a : null }).returning();
  await audit(event, actor, "location.created", "stock_location", row.id);
  return { location: row };
});

const index_post$h = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$g
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$i = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const db = useDb();
  const [row] = await db.select().from(store).where(isNull(store.deletedAt)).limit(1);
  if (!row) throw notFound("Store");
  const currencies = await db.select({ code: currency.code, name: currency.name, symbol: currency.symbol, decimals: currency.decimals, isDefault: storeCurrency.isDefault }).from(storeCurrency).innerJoin(currency, eq(currency.code, storeCurrency.currencyCode)).where(eq(storeCurrency.storeId, row.id)).orderBy(asc(currency.code));
  return { store: { ...row, currencies } };
});

const index_get$j = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$i
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$e = defineValidatedHandler({ body: storeUpdateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const currencies = [.../* @__PURE__ */ new Set([...body.currencies, body.defaultCurrencyCode])];
  await useTx(async (tx) => {
    const [row] = await tx.select({ id: store.id }).from(store).where(isNull(store.deletedAt)).limit(1);
    if (!row) throw notFound("Store");
    const known = await tx.select({ code: currency.code }).from(currency);
    const unknown = currencies.filter((c) => !known.some((k) => k.code === c));
    if (unknown.length) throw badRequest(`Unknown currency: ${unknown.join(", ")}`);
    await tx.update(store).set({
      name: body.name,
      defaultCurrencyCode: body.defaultCurrencyCode,
      defaultRegionId: body.defaultRegionId || null,
      defaultLocationId: body.defaultLocationId || null,
      defaultSalesChannelId: body.defaultSalesChannelId || null
    }).where(eq(store.id, row.id));
    await tx.delete(storeCurrency).where(eq(storeCurrency.storeId, row.id));
    await tx.insert(storeCurrency).values(currencies.map((c) => ({ storeId: row.id, currencyCode: c, isDefault: c === body.defaultCurrencyCode })));
  });
  await audit(event, actor, "store.updated", "store", null);
  return { ok: true };
});

const index_post$f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$e
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$6 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(taxRate).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(taxRate.id, params.id), isNull(taxRate.deletedAt))).returning({ id: taxRate.id });
  if (!row) throw notFound("Tax rate");
  await audit(event, actor, "tax_rate.deleted", "tax_rate", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$6
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post$4 = defineValidatedHandler({ params: idParamSchema, body: taxRateInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const rate = await useTx(async (tx) => {
    const isDefault = body.isDefault && !body.productTypeId;
    const [row] = await tx.update(taxRate).set({ ...body, isDefault, productTypeId: body.productTypeId || null }).where(and(eq(taxRate.id, params.id), isNull(taxRate.deletedAt))).returning();
    if (!row) throw notFound("Tax rate");
    if (isDefault) await tx.update(taxRate).set({ isDefault: false }).where(and(eq(taxRate.regionId, row.regionId), ne(taxRate.id, row.id)));
    return row;
  });
  await audit(event, actor, "tax_rate.updated", "tax_rate", params.id, { rateBps: body.rateBps });
  return { taxRate: rate };
});

const _id__post$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$4
}, Symbol.toStringTag, { value: 'Module' }));

function vercelBlobStorage(token) {
  return {
    id: "vercel-blob",
    async put(pathname, data, contentType) {
      const res = await put(pathname, data, { access: "public", contentType, token, addRandomSuffix: true });
      return { url: res.url, pathname: res.pathname, size: data.byteLength, contentType };
    },
    async delete(url) {
      await del(url, { token });
    }
  };
}
const DATA_URL_MAX_BYTES = 1024 * 1024;
function dataUrlStorage() {
  return {
    id: "data-url",
    async put(pathname, data, contentType) {
      return { url: `data:${contentType};base64,${data.toString("base64")}`, pathname, size: data.byteLength, contentType };
    },
    async delete() {
    }
  };
}

function useFileStorage() {
  const { blobReadWriteToken} = useServerConfig();
  if (blobReadWriteToken) return vercelBlobStorage(blobReadWriteToken);
  return dataUrlStorage();
}
const SIGNATURES = [
  { type: "image/jpeg", ext: "jpg", test: (b) => b[0] === 255 && b[1] === 216 && b[2] === 255 },
  { type: "image/png", ext: "png", test: (b) => b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) },
  { type: "image/gif", ext: "gif", test: (b) => b.subarray(0, 4).toString("ascii") === "GIF8" },
  { type: "image/webp", ext: "webp", test: (b) => b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP" },
  { type: "image/avif", ext: "avif", test: (b) => b.subarray(4, 12).toString("ascii") === "ftypavif" }
];
function sniffImage(data) {
  const hit = SIGNATURES.find((s) => s.test(data));
  return hit ? { type: hit.type, ext: hit.ext } : null;
}

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_FILES = 10;
const index_post$c = defineApiHandler(async (event) => {
  var _a, _b, _c;
  const actor = await requireAdmin(event);
  const length = Number((_a = getHeader(event, "content-length")) != null ? _a : 0);
  if (length > MAX_BYTES * MAX_FILES + 64 * 1024) throw apiError(413, "payload_too_large", "Upload is too large");
  const parts = (_b = await readMultipartFormData(event)) != null ? _b : [];
  const files = parts.filter((p) => p.name === "files" && p.filename);
  if (!files.length) throw badRequest('Attach one or more images in the "files" field');
  if (files.length > MAX_FILES) throw badRequest(`Upload at most ${MAX_FILES} files at once`);
  const storage = useFileStorage();
  const limit = storage.id === "data-url" ? DATA_URL_MAX_BYTES : MAX_BYTES;
  const uploaded = [];
  for (const f of files) {
    if (f.data.byteLength > limit) throw apiError(413, "payload_too_large", `${f.filename} is larger than ${Math.round(limit / 1024 / 1024)}MB`);
    const kind = sniffImage(f.data);
    if (!kind) throw apiError(415, "unsupported_media_type", `${f.filename} is not a JPEG, PNG, WebP, AVIF or GIF image`);
    const base = ((_c = f.filename) != null ? _c : "image").replace(/\.[^.]+$/, "").replace(/[^a-z0-9-]+/gi, "-").toLowerCase().slice(0, 60) || "image";
    uploaded.push(await storage.put(`products/${base}.${kind.ext}`, f.data, kind.type));
  }
  await audit(event, actor, "upload.created", "file", null, { count: uploaded.length, provider: storage.id });
  return { files: uploaded.map(({ url, size, contentType }) => ({ url, size, contentType })) };
});

const index_post$d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$c
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$4 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  if (actor.id === params.id) throw conflict("You can't remove yourself");
  const db = useDb();
  const [target] = await db.select({ role: user.role }).from(user).where(and(eq(user.id, params.id), isNull(user.deletedAt)));
  if (!target) throw notFound("User");
  if (!canAssignRole(actor.role, target.role)) throw apiError(403, "forbidden", `You can't remove a ${target.role}`);
  await db.update(user).set({ deletedAt: /* @__PURE__ */ new Date(), email: `deleted+${params.id}@kola.invalid` }).where(eq(user.id, params.id));
  await audit(event, actor, "user.deleted", "user", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$4
}, Symbol.toStringTag, { value: 'Module' }));

const _id__patch$2 = defineValidatedHandler({ params: idParamSchema, body: userUpdateSchema }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  const [target] = await db.select().from(user).where(and(eq(user.id, params.id), isNull(user.deletedAt)));
  if (!target) throw notFound("User");
  if (!canAssignRole(actor.role, target.role)) throw apiError(403, "forbidden", `You can't modify a ${target.role}`);
  if (body.role && body.role !== target.role) {
    if (!canAssignRole(actor.role, body.role)) throw apiError(403, "forbidden", `You can't assign the ${body.role} role`);
    if (target.role === "owner") {
      const [owners] = await db.select({ value: count() }).from(user).where(and(eq(user.role, "owner"), isNull(user.deletedAt)));
      if (((_a = owners == null ? void 0 : owners.value) != null ? _a : 0) <= 1) throw conflict("The store needs at least one owner");
    }
  }
  const [row] = await db.update(user).set({ role: body.role, firstName: body.firstName, lastName: body.lastName }).where(eq(user.id, params.id)).returning({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role });
  await audit(event, actor, "user.updated", "user", params.id, { role: body.role });
  return { user: row };
});

const _id__patch$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__patch$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$g = defineValidatedHandler({ query: listQuerySchema }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = and(
    isNull(user.deletedAt),
    query.q ? or(ilike(user.email, `%${query.q}%`), ilike(user.firstName, `%${query.q}%`), ilike(user.lastName, `%${query.q}%`)) : void 0
  );
  const [rows, [total]] = await Promise.all([
    db.select({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role, lastLoginAt: user.lastLoginAt, createdAt: user.createdAt }).from(user).where(where).orderBy(asc(user.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(user).where(where)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

const index_get$h = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$g
}, Symbol.toStringTag, { value: 'Module' }));

const me_patch$2 = defineValidatedHandler({ body: profileUpdateSchema }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event);
  if (actor.type !== "user") throw apiError(403, "forbidden", "API keys have no profile");
  const db = useDb();
  const patch = { firstName: body.firstName, lastName: body.lastName };
  if (body.newPassword) {
    await rateLimit(event, "password-change", 5, 900, actor.id);
    const [row2] = await db.select({ passwordHash: user.passwordHash }).from(user).where(eq(user.id, actor.id));
    if (!row2 || !await verifyPassword(row2.passwordHash, (_a = body.currentPassword) != null ? _a : "")) {
      throw apiError(400, "invalid_password", "Current password is incorrect", [{ path: "currentPassword", message: "Current password is incorrect" }]);
    }
    patch.passwordHash = await hashPassword(body.newPassword);
  }
  const [row] = await db.update(user).set(patch).where(eq(user.id, actor.id)).returning({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role });
  const admin = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName), role: row.role };
  await setSessionActor(event, "admin", admin);
  if (body.newPassword) await audit(event, actor, "user.password_changed", "user", actor.id);
  return { user: admin };
});

const me_patch$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: me_patch$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$e = defineValidatedHandler({ query: z.object({ q: z.string().trim().max(100).default(""), limit: z.coerce.number().int().min(1).max(50).default(20) }) }, async (event, { query }) => {
  await requireAdmin(event);
  const like = `%${query.q}%`;
  const rows = await useDb().select({ id: productVariant.id, title: productVariant.title, sku: productVariant.sku, productTitle: product.title, thumbnail: product.thumbnail, handle: product.handle }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(and(isNull(productVariant.deletedAt), isNull(product.deletedAt), query.q ? or(ilike(product.title, like), ilike(productVariant.sku, like), ilike(productVariant.title, like)) : void 0)).orderBy(asc(product.title), asc(productVariant.rank)).limit(query.limit);
  return { data: rows };
});

const index_get$f = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$e
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$2 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(webhookEndpoint).set({ deletedAt: /* @__PURE__ */ new Date(), status: "disabled" }).where(eq(webhookEndpoint.id, params.id)).returning({ id: webhookEndpoint.id });
  if (!row) throw notFound("Webhook");
  await audit(event, actor, "webhook.deleted", "webhook", params.id);
  return { id: params.id, deleted: true };
});

const _id__delete$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$2
}, Symbol.toStringTag, { value: 'Module' }));

const WEBHOOK_EVENTS = [
  "order.placed",
  "order.updated",
  "order.canceled",
  "order.fulfilled",
  "order.shipped",
  "order.delivered",
  "payment.captured",
  "payment.refunded",
  "return.requested",
  "return.received",
  "exchange.created",
  "product.created",
  "product.updated",
  "product.deleted",
  "customer.created",
  "inventory.low_stock"
];

const schema$1 = z.object({
  url: z.string().trim().max(2e3).optional(),
  description: z.string().trim().max(200).nullish(),
  events: z.array(z.enum(["*", ...WEBHOOK_EVENTS])).min(1).max(50).optional(),
  status: z.enum(["enabled", "disabled"]).optional()
});
const _id__post$2 = defineValidatedHandler({ params: idParamSchema, body: schema$1 }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  if (body.url) assertSafeWebhookUrl(body.url, useServerConfig().allowInsecureWebhooks);
  const [row] = await useDb().update(webhookEndpoint).set(body).where(and(eq(webhookEndpoint.id, params.id), isNull(webhookEndpoint.deletedAt))).returning();
  if (!row) throw notFound("Webhook");
  await audit(event, actor, "webhook.updated", "webhook", params.id, { status: body.status });
  const { secretSalt: _s, secretHash: _h, ...safe } = row;
  return { endpoint: safe };
});

const _id__post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post$2
}, Symbol.toStringTag, { value: 'Module' }));

const deliveries_get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const rows = await useDb().select().from(webhookDelivery).where(eq(webhookDelivery.endpointId, params.id)).orderBy(desc(webhookDelivery.createdAt)).limit(50);
  return { data: rows };
});

const deliveries_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: deliveries_get
}, Symbol.toStringTag, { value: 'Module' }));

function webhookKey() {
  const key = useServerConfig().webhookSigningKey;
  return key;
}
const deliverDueWebhooks = (limit = 50) => deliverDue(useDb(), { serverKey: webhookKey(), limit });

const test_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const db = useDb();
  const id = newId("evt");
  const [d] = await db.insert(webhookDelivery).values({ endpointId: params.id, eventId: id, eventName: "ping", payload: { id, type: "ping", created_at: (/* @__PURE__ */ new Date()).toISOString(), data: {} }, nextAttemptAt: /* @__PURE__ */ new Date() }).returning();
  const outcome = await attemptDelivery(db, d, { serverKey: webhookKey() });
  const [row] = await db.select().from(webhookDelivery).where(and(eq(webhookDelivery.id, d.id)));
  return { outcome, delivery: row };
});

const test_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: test_post
}, Symbol.toStringTag, { value: 'Module' }));

const retry_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const db = useDb();
  const [d] = await db.update(webhookDelivery).set({ status: "pending" }).where(eq(webhookDelivery.id, params.id)).returning();
  if (!d) throw notFound("Delivery");
  return { outcome: await attemptDelivery(db, d, { serverKey: webhookKey() }) };
});

const retry_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: retry_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$c = defineApiHandler(async (event) => {
  await requireAdmin(event, "admin");
  const db = useDb();
  const rows = await db.select().from(webhookEndpoint).where(isNull(webhookEndpoint.deletedAt)).orderBy(desc(webhookEndpoint.createdAt));
  const ids = rows.map((r) => r.id);
  const stats = ids.length ? await db.select({ endpointId: webhookDelivery.endpointId, status: webhookDelivery.status, n: sql`count(*)::int` }).from(webhookDelivery).where(and(inArray(webhookDelivery.endpointId, ids), sql`${webhookDelivery.createdAt} > now() - interval '7 days'`)).groupBy(webhookDelivery.endpointId, webhookDelivery.status) : [];
  return {
    data: rows.map(({ secretSalt: _s, secretHash: _h, ...r }) => ({
      ...r,
      last7Days: Object.fromEntries(stats.filter((s) => s.endpointId === r.id).map((s) => [s.status, s.n]))
    }))
  };
});

const index_get$d = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$c
}, Symbol.toStringTag, { value: 'Module' }));

const schema = z.object({
  url: z.string().trim().max(2e3),
  description: z.string().trim().max(200).nullish(),
  events: z.array(z.enum(["*", ...WEBHOOK_EVENTS])).min(1).max(50)
});
const index_post$a = defineValidatedHandler({ body: schema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  assertSafeWebhookUrl(body.url, useServerConfig().allowInsecureWebhooks);
  const { endpoint, secret } = await createEndpoint(useDb(), webhookKey(), body);
  await audit(event, actor, "webhook.created", "webhook", endpoint.id, { url: body.url, events: body.events });
  const { secretSalt: _s, secretHash: _h, ...safe } = endpoint;
  return { endpoint: safe, secret };
});

const index_post$b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$a
}, Symbol.toStringTag, { value: 'Module' }));

function requireCron(event) {
  var _a;
  const secret = useServerConfig().cronSecret;
  const header = (_a = getHeader(event, "authorization")) != null ? _a : "";
  if (!secret || !safeEqual(header, `Bearer ${secret}`)) throw apiError(401, "unauthorized", "Invalid cron credentials");
}
async function runCronJob(event, name, fn) {
  requireCron(event);
  const started = Date.now();
  const result = await fn();
  await audit(event, { type: "system", id: null }, `cron.${name}`, "cron", name, { ...result, ms: Date.now() - started });
  return { job: name, ...result, ms: Date.now() - started };
}

async function releaseStaleReservations(db, now = /* @__PURE__ */ new Date()) {
  const stale = await db.select().from(reservation).where(and(isNull(reservation.orderId), isNotNull(reservation.expiresAt), lt(reservation.expiresAt, now))).limit(500);
  for (const r of stale) {
    const [gone] = await db.delete(reservation).where(eq(reservation.id, r.id)).returning({ id: reservation.id });
    if (gone) await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
  }
  return { released: stale.length };
}
async function expireCarts(db, now = /* @__PURE__ */ new Date()) {
  const expired = await db.select({ id: cart.id }).from(cart).where(and(isNull(cart.completedAt), isNotNull(cart.expiresAt), lt(cart.expiresAt, now))).limit(500);
  if (!expired.length) return { expired: 0 };
  const ids = expired.map((c) => c.id);
  const reservations = await db.select().from(reservation).where(and(inArray(reservation.cartId, ids), isNull(reservation.orderId)));
  for (const r of reservations) {
    const [gone] = await db.delete(reservation).where(eq(reservation.id, r.id)).returning({ id: reservation.id });
    if (gone) await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
  }
  await db.delete(paymentCollection).where(and(inArray(paymentCollection.cartId, ids), isNull(paymentCollection.orderId)));
  await db.delete(cart).where(inArray(cart.id, ids));
  return { expired: ids.length };
}

const cartExpiry_get = defineApiHandler(
  (event) => runCronJob(event, "cart-expiry", async () => {
    const carts = await expireCarts(useDb());
    const reservations = await releaseStaleReservations(useDb());
    return { ...carts, ...reservations };
  })
);

const cartExpiry_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: cartExpiry_get
}, Symbol.toStringTag, { value: 'Module' }));

const reservationRelease_get = defineApiHandler((event) => runCronJob(event, "reservation-release", () => releaseStaleReservations(useDb())));

const reservationRelease_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: reservationRelease_get
}, Symbol.toStringTag, { value: 'Module' }));

const webhookRetry_get = defineApiHandler((event) => runCronJob(event, "webhook-retry", () => deliverDueWebhooks(100)));

const webhookRetry_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: webhookRetry_get
}, Symbol.toStringTag, { value: 'Module' }));

const csv = z.string().max(1e3).transform((v) => v.split(",").map((x) => x.trim()).filter(Boolean));
const storeProductListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).default(0),
  regionId: z.string().optional(),
  q: z.string().trim().max(200).optional(),
  collection: z.string().max(120).optional(),
  category: z.string().max(120).optional(),
  ids: csv.optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  inStock: z.enum(["1", "true"]).optional(),
  options: csv.optional(),
  order: z.enum(["newest", "price_asc", "price_desc", "title"]).default("newest")
});
const regionQuerySchema = z.object({ regionId: z.string().optional() });
const cartCreateSchema = z.object({
  regionId: z.string().optional(),
  email: emailSchema.optional()
});
const cartUpdateSchema = z.object({
  regionId: z.string().optional(),
  email: emailSchema.nullish(),
  shippingAddress: addressSchema.nullish(),
  billingAddress: addressSchema.nullish()
});
const lineItemCreateSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.number().int().min(1).max(999).default(1)
});
const lineItemUpdateSchema = z.object({ quantity: z.number().int().min(0).max(999) });
const promoCodeSchema = z.object({ code: z.string().trim().min(1).max(64) });

const id = (name = "id") => `{${name}}`;
const ops = [
  // Store
  { method: "get", path: "/api/store/regions", summary: "List regions with countries, currency and available payment providers", tag: "Store \xB7 Regions", auth: "store" },
  { method: "get", path: "/api/store/products", summary: "List published products in the key\u2019s sales channels, priced for a region, with facets", tag: "Store \xB7 Products", auth: "store", query: storeProductListQuerySchema },
  { method: "get", path: `/api/store/products/${id("handle")}`, summary: "Product detail by handle with variant prices, stock state and related products", tag: "Store \xB7 Products", auth: "store", query: z.object({ regionId: z.string().optional() }) },
  { method: "get", path: "/api/store/collections", summary: "List collections", tag: "Store \xB7 Products", auth: "store" },
  { method: "get", path: `/api/store/collections/${id("handle")}`, summary: "Collection by handle", tag: "Store \xB7 Products", auth: "store" },
  { method: "get", path: "/api/store/categories", summary: "Active public categories (flat, with parentId)", tag: "Store \xB7 Products", auth: "store" },
  { method: "post", path: "/api/store/carts", summary: "Create a cart", tag: "Store \xB7 Carts", auth: "store", body: cartCreateSchema },
  { method: "get", path: `/api/store/carts/${id()}`, summary: "Get a cart with computed totals", tag: "Store \xB7 Carts", auth: "store" },
  { method: "post", path: `/api/store/carts/${id()}`, summary: "Update email, addresses or region (re-prices lines)", tag: "Store \xB7 Carts", auth: "store", body: cartUpdateSchema },
  { method: "post", path: `/api/store/carts/${id()}/line-items`, summary: "Add a variant (merges with an existing line)", tag: "Store \xB7 Carts", auth: "store", body: lineItemCreateSchema },
  { method: "post", path: `/api/store/carts/${id()}/line-items/${id("lineId")}`, summary: "Change a line\u2019s quantity (0 removes it)", tag: "Store \xB7 Carts", auth: "store", body: lineItemUpdateSchema },
  { method: "delete", path: `/api/store/carts/${id()}/line-items/${id("lineId")}`, summary: "Remove a line", tag: "Store \xB7 Carts", auth: "store" },
  { method: "post", path: `/api/store/carts/${id()}/promotions`, summary: "Apply a promotion code", tag: "Store \xB7 Carts", auth: "store", body: promoCodeSchema },
  { method: "delete", path: `/api/store/carts/${id()}/promotions/${id("code")}`, summary: "Remove a promotion code", tag: "Store \xB7 Carts", auth: "store" },
  { method: "get", path: `/api/store/carts/${id()}/shipping-options`, summary: "Shipping options for the cart\u2019s address", tag: "Store \xB7 Checkout", auth: "store" },
  { method: "post", path: `/api/store/carts/${id()}/shipping-methods`, summary: "Choose a shipping option", tag: "Store \xB7 Checkout", auth: "store", body: z.object({ optionId: z.string() }) },
  { method: "post", path: `/api/store/carts/${id()}/payment-sessions`, summary: "Start payment with a provider (paystack, paystack-momo, stripe, manual)", tag: "Store \xB7 Checkout", auth: "store", body: z.object({ providerId: z.string() }) },
  { method: "post", path: `/api/store/carts/${id()}/complete`, summary: "Complete checkout and create the order. Send Idempotency-Key.", tag: "Store \xB7 Checkout", auth: "store", idempotent: true },
  { method: "post", path: "/api/store/customers", summary: "Register a customer account", tag: "Store \xB7 Customers", auth: "store", body: customerRegisterSchema },
  { method: "post", path: "/api/store/auth/login", summary: "Customer sign in", tag: "Store \xB7 Customers", auth: "store", body: loginSchema },
  { method: "post", path: "/api/store/auth/logout", summary: "Customer sign out", tag: "Store \xB7 Customers", auth: "store" },
  { method: "get", path: "/api/store/customers/me", summary: "Signed-in customer with addresses", tag: "Store \xB7 Customers", auth: "store" },
  { method: "post", path: "/api/store/customers/me/addresses", summary: "Add an address", tag: "Store \xB7 Customers", auth: "store", body: customerAddressSchema },
  { method: "get", path: "/api/store/customers/me/orders", summary: "Order history", tag: "Store \xB7 Customers", auth: "store", query: listQuerySchema },
  { method: "get", path: `/api/store/orders/${id()}`, summary: "Order lookup by id + email (or as the signed-in owner)", tag: "Store \xB7 Orders", auth: "store", query: z.object({ email: emailSchema.optional() }) },
  { method: "post", path: "/api/store/orders/lookup", summary: "Order lookup by display number + email", tag: "Store \xB7 Orders", auth: "store", body: z.object({ displayId: z.number().int(), email: emailSchema }) },
  // Admin
  { method: "post", path: "/api/admin/auth/login", summary: "Admin sign in (sets a session cookie)", tag: "Admin \xB7 Auth", auth: "public", body: loginSchema },
  { method: "post", path: "/api/admin/invites", summary: "Invite a team member (admin+)", tag: "Admin \xB7 Team", auth: "admin", body: inviteCreateSchema },
  { method: "post", path: "/api/admin/invites/accept", summary: "Accept an invite", tag: "Admin \xB7 Team", auth: "public", body: inviteAcceptSchema },
  { method: "get", path: "/api/admin/users", summary: "List users", tag: "Admin \xB7 Team", auth: "admin", query: listQuerySchema },
  { method: "post", path: "/api/admin/api-keys", summary: "Create a publishable or secret key (secret shown once)", tag: "Admin \xB7 Team", auth: "admin", body: apiKeyCreateSchema },
  { method: "get", path: "/api/admin/products", summary: "List products", tag: "Admin \xB7 Catalog", auth: "admin", query: productListQuerySchema },
  { method: "post", path: "/api/admin/products", summary: "Create a product with options, variants, prices and stock", tag: "Admin \xB7 Catalog", auth: "admin", body: productInputSchema },
  { method: "post", path: `/api/admin/products/${id()}`, summary: "Replace a product (full save)", tag: "Admin \xB7 Catalog", auth: "admin", body: productInputSchema },
  { method: "post", path: "/api/admin/collections", summary: "Create a collection", tag: "Admin \xB7 Catalog", auth: "admin", body: collectionInputSchema },
  { method: "post", path: "/api/admin/categories", summary: "Create a category", tag: "Admin \xB7 Catalog", auth: "admin", body: categoryInputSchema },
  { method: "post", path: "/api/admin/uploads", summary: 'Upload images (multipart "files"); JPEG, PNG, WebP, AVIF, GIF up to 5MB', tag: "Admin \xB7 Catalog", auth: "admin" },
  { method: "get", path: "/api/admin/exports/products", summary: "Export products as CSV, one chunk per call", tag: "Admin \xB7 Catalog", auth: "admin", query: z.object({ offset: z.number().int().optional(), limit: z.number().int().optional() }) },
  { method: "post", path: "/api/admin/imports/products", summary: "Import up to 50 products per call (rows grouped by handle)", tag: "Admin \xB7 Catalog", auth: "admin", body: z.object({ products: z.array(z.array(z.record(z.string(), z.string()))), dryRun: z.boolean().optional() }) },
  { method: "post", path: `/api/admin/inventory/${id()}`, summary: "Set or adjust stock levels", tag: "Admin \xB7 Inventory", auth: "admin", body: inventoryItemUpdateSchema },
  { method: "post", path: "/api/admin/stock-locations", summary: "Create a stock location", tag: "Admin \xB7 Inventory", auth: "admin", body: locationInputSchema },
  { method: "post", path: "/api/admin/shipping-options", summary: "Create a shipping option", tag: "Admin \xB7 Inventory", auth: "admin", body: shippingOptionInputSchema },
  { method: "post", path: "/api/admin/regions", summary: "Create a region", tag: "Admin \xB7 Settings", auth: "admin", body: regionInputSchema },
  { method: "post", path: "/api/admin/sales-channels", summary: "Create a sales channel", tag: "Admin \xB7 Settings", auth: "admin", body: salesChannelInputSchema },
  { method: "get", path: "/api/admin/orders", summary: "List orders with tab counts", tag: "Admin \xB7 Orders", auth: "admin", query: adminOrderListQuerySchema },
  { method: "get", path: `/api/admin/orders/${id()}`, summary: "Order detail", tag: "Admin \xB7 Orders", auth: "admin" },
  { method: "get", path: "/api/admin/exports/orders", summary: "Export orders as CSV, one chunk per call", tag: "Admin \xB7 Orders", auth: "admin", query: z.object({ offset: z.number().int().optional(), limit: z.number().int().optional() }) },
  { method: "post", path: `/api/admin/orders/${id()}/capture`, summary: "Capture payment", tag: "Admin \xB7 Orders", auth: "admin", body: captureSchema },
  { method: "post", path: `/api/admin/orders/${id()}/refund`, summary: "Refund (admin+)", tag: "Admin \xB7 Orders", auth: "admin", body: refundSchema },
  { method: "post", path: `/api/admin/orders/${id()}/fulfillments`, summary: "Create a fulfillment", tag: "Admin \xB7 Orders", auth: "admin", body: fulfillmentCreateSchema },
  { method: "post", path: `/api/admin/orders/${id()}/fulfillments/${id("fid")}/ship`, summary: "Mark shipped with tracking", tag: "Admin \xB7 Orders", auth: "admin", body: shipSchema },
  { method: "post", path: `/api/admin/orders/${id()}/fulfillments/${id("fid")}/deliver`, summary: "Mark delivered", tag: "Admin \xB7 Orders", auth: "admin" },
  { method: "post", path: `/api/admin/orders/${id()}/cancel`, summary: "Cancel an unshipped order (admin+)", tag: "Admin \xB7 Orders", auth: "admin" },
  { method: "post", path: `/api/admin/orders/${id()}/returns`, summary: "Request a return", tag: "Admin \xB7 Orders", auth: "admin", body: returnCreateSchema },
  { method: "post", path: `/api/admin/orders/${id()}/returns/${id("rid")}/receive`, summary: "Receive a return, restock and refund", tag: "Admin \xB7 Orders", auth: "admin", body: returnReceiveSchema },
  { method: "post", path: `/api/admin/orders/${id()}/exchanges`, summary: "Create an exchange (admin+)", tag: "Admin \xB7 Orders", auth: "admin", body: exchangeCreateSchema },
  { method: "post", path: `/api/admin/orders/${id()}/edits`, summary: "Propose an order edit (admin+)", tag: "Admin \xB7 Orders", auth: "admin", body: editSchema },
  { method: "post", path: `/api/admin/orders/${id()}/edits/${id("cid")}/confirm`, summary: "Confirm an edit (new order version)", tag: "Admin \xB7 Orders", auth: "admin" },
  { method: "post", path: `/api/admin/orders/${id()}/notes`, summary: "Add a timeline note", tag: "Admin \xB7 Orders", auth: "admin", body: noteSchema },
  { method: "get", path: "/api/admin/stats/orders", summary: "KPI strip: gross sales, orders, AOV, awaiting fulfillment", tag: "Admin \xB7 Orders", auth: "admin" },
  { method: "post", path: "/api/admin/customers", summary: "Create a customer", tag: "Admin \xB7 Customers", auth: "admin", body: customerInputSchema },
  { method: "post", path: "/api/admin/promotions", summary: "Create a promotion", tag: "Admin \xB7 Marketing", auth: "admin", body: promotionInputSchema },
  { method: "post", path: "/api/admin/campaigns", summary: "Create a campaign", tag: "Admin \xB7 Marketing", auth: "admin", body: campaignInputSchema },
  { method: "post", path: "/api/admin/price-lists", summary: "Create a price list", tag: "Admin \xB7 Marketing", auth: "admin", body: priceListInputSchema },
  { method: "post", path: `/api/admin/price-lists/${id()}/prices`, summary: "Set price list prices", tag: "Admin \xB7 Marketing", auth: "admin", body: priceListPricesSchema },
  { method: "post", path: "/api/admin/gift-cards", summary: "Issue a gift card (code shown once)", tag: "Admin \xB7 Marketing", auth: "admin", body: giftCardInputSchema },
  { method: "post", path: "/api/admin/webhooks", summary: "Create an outgoing webhook endpoint (signing secret shown once)", tag: "Admin \xB7 Developer", auth: "admin", body: z.object({ url: z.string(), events: z.array(z.string()), description: z.string().optional() }) },
  { method: "get", path: "/api/admin/payment-settings", summary: "Payment provider settings: key sources (masked), mode, webhook URLs, regions, warnings", tag: "Admin \xB7 Settings", auth: "admin" },
  { method: "post", path: `/api/admin/payment-settings/${id("provider")}`, summary: "Save or remove Stripe/Paystack keys (owner session only; null removes)", tag: "Admin \xB7 Settings", auth: "admin", body: z.record(z.string(), z.string().nullable()) },
  { method: "post", path: `/api/admin/payment-settings/${id("provider")}/test`, summary: "Check the current secret key with a read-only provider call", tag: "Admin \xB7 Settings", auth: "admin" },
  // Platform
  { method: "post", path: "/api/webhooks/paystack", summary: "Paystack events (x-paystack-signature HMAC-SHA512)", tag: "Platform", auth: "signature" },
  { method: "post", path: "/api/webhooks/stripe", summary: "Stripe events (stripe-signature)", tag: "Platform", auth: "signature" },
  { method: "get", path: "/api/cron/cart-expiry", summary: "Expire abandoned carts (Vercel Cron)", tag: "Platform", auth: "cron" },
  { method: "get", path: "/api/cron/reservation-release", summary: "Release stale checkout reservations", tag: "Platform", auth: "cron" },
  { method: "get", path: "/api/cron/webhook-retry", summary: "Deliver due webhook retries", tag: "Platform", auth: "cron" }
];
const toSchema = (s) => z.toJSONSchema(s, { io: "input", unrepresentable: "any" });
const errorSchema = { type: "object", required: ["code", "message"], properties: { code: { type: "string" }, message: { type: "string" }, details: {} } };
function buildOpenApi(serverUrl) {
  var _a, _b, _c, _d;
  const paths = {};
  for (const op of ops) {
    const params = [...op.path.matchAll(/\{(\w+)\}/g)].map((m) => ({ name: m[1], in: "path", required: true, schema: { type: "string" } }));
    if (op.query) {
      const q = toSchema(op.query);
      for (const [name, schema] of Object.entries((_a = q.properties) != null ? _a : {})) params.push({ name, in: "query", required: Boolean((_b = q.required) == null ? void 0 : _b.includes(name)), schema });
    }
    if (op.auth === "store") params.push({ name: "x-publishable-api-key", in: "header", required: true, schema: { type: "string" } });
    if (op.idempotent) params.push({ name: "Idempotency-Key", in: "header", required: false, schema: { type: "string" } });
    (_d = paths[_c = op.path]) != null ? _d : paths[_c] = {};
    paths[op.path][op.method] = {
      summary: op.summary,
      tags: [op.tag],
      security: op.auth === "admin" ? [{ session: [] }, { secretKey: [] }] : op.auth === "cron" ? [{ cron: [] }] : [],
      parameters: params,
      ...op.body ? { requestBody: { required: true, content: { "application/json": { schema: toSchema(op.body) } } } } : {},
      responses: {
        200: { description: "Success" },
        400: { description: "Validation error", content: { "application/json": { schema: errorSchema } } },
        401: { description: "Not authenticated", content: { "application/json": { schema: errorSchema } } },
        403: { description: "Role too low", content: { "application/json": { schema: errorSchema } } },
        404: { description: "Not found", content: { "application/json": { schema: errorSchema } } },
        409: { description: "Conflict (stock, state, duplicates)", content: { "application/json": { schema: errorSchema } } }
      }
    };
  }
  return {
    openapi: "3.1.0",
    info: {
      title: "Kola Commerce API",
      version: "1.0.0",
      description: "Headless commerce API. Store routes need `x-publishable-api-key`. Admin routes accept the admin session cookie or `Authorization: Bearer sk_\u2026`. Money is always integer minor units with a currency code. Lists use `?limit=&offset=&order=&q=` and return `{ data, count, limit, offset }`. Errors return `{ code, message, details }`."
    },
    servers: [{ url: serverUrl }],
    components: {
      securitySchemes: {
        session: { type: "apiKey", in: "cookie", name: "kola-session" },
        secretKey: { type: "http", scheme: "bearer", description: "Secret API key (sk_\u2026)" },
        cron: { type: "http", scheme: "bearer", description: "CRON_SECRET" }
      }
    },
    paths
  };
}

const docs_get = defineApiHandler((event) => {
  setResponseHeader(event, "Cache-Control", "public, max-age=300");
  return buildOpenApi(useServerConfig().storeUrl);
});

const docs_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: docs_get
}, Symbol.toStringTag, { value: 'Module' }));

const login_post = defineValidatedHandler({ body: loginSchema }, async (event, { body }) => {
  await requirePublishableKey(event);
  await rateLimit(event, "customer-login", 10, 300);
  await rateLimit(event, "customer-login-email", 10, 900, body.email);
  const [row] = await useDb().select().from(customer).where(and(eq(customer.email, body.email), eq(customer.hasAccount, true), isNull(customer.deletedAt)));
  const ok = await verifyPasswordConstantTime(row == null ? void 0 : row.passwordHash, body.password);
  if (!row || !ok) throw apiError(401, "invalid_credentials", "Email or password is incorrect");
  const session = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) };
  await setSessionActor(event, "customer", session);
  return { customer: session };
});

const login_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: login_post
}, Symbol.toStringTag, { value: 'Module' }));

const logout_post = defineApiHandler(async (event) => {
  await setSessionActor(event, "customer", null);
  return { ok: true };
});

const logout_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: logout_post
}, Symbol.toStringTag, { value: 'Module' }));

async function defaultRegionId() {
  var _a;
  const db = useDb();
  const [s] = await db.select({ id: store.defaultRegionId }).from(store).where(isNull(store.deletedAt)).limit(1);
  if (s == null ? void 0 : s.id) return s.id;
  const [first] = await db.select({ id: region.id }).from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt)).limit(1);
  return (_a = first == null ? void 0 : first.id) != null ? _a : null;
}
async function resolveRegion(regionId) {
  const id = regionId || await defaultRegionId();
  if (!id) throw apiError(503, "store_not_configured", "The store has no regions yet");
  const [row] = await useDb().select().from(region).where(and(eq(region.id, id), isNull(region.deletedAt)));
  if (!row) throw apiError(400, "invalid_region", "Unknown region");
  return row;
}
async function storeScope(event, regionId) {
  var _a;
  const { salesChannelIds } = await requirePublishableKey(event);
  const r = await resolveRegion(regionId);
  const customer = await getCustomer(event);
  return { salesChannelIds, regionId: r.id, currencyCode: r.currencyCode, customerGroupIds: await customerGroupIds(useDb(), (_a = customer == null ? void 0 : customer.id) != null ? _a : null) };
}
async function storeCart(event, id) {
  const { salesChannelIds } = await requirePublishableKey(event);
  const cart = await loadCart(useDb(), id);
  if (!salesChannelIds.includes(cart.salesChannelId)) throw notFound("Cart");
  if (cart.customerId) {
    const customer = await getCustomer(event);
    if (customer && customer.id !== cart.customerId) throw notFound("Cart");
  }
  return cart;
}

const _id__get$4 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await storeCart(event, params.id);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const _id__get$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$4
}, Symbol.toStringTag, { value: 'Module' }));

const _id__post = defineValidatedHandler({ params: idParamSchema, body: cartUpdateSchema }, async (event, { params, body }) => {
  var _a, _b;
  const current = await storeCart(event, params.id);
  assertOpen(current);
  const db = useDb();
  const patch = {};
  if (body.email !== void 0) patch.email = body.email;
  if (body.shippingAddress !== void 0) patch.shippingAddress = body.shippingAddress;
  if (body.billingAddress !== void 0) patch.billingAddress = body.billingAddress;
  let removed = [];
  const regionChanged = body.regionId && body.regionId !== current.regionId;
  if (regionChanged) {
    const region = await resolveRegion(body.regionId);
    patch.regionId = region.id;
    patch.currencyCode = region.currencyCode;
  }
  const customer = await getCustomer(event);
  if (customer && !current.customerId) {
    patch.customerId = customer.id;
    (_b = patch.email) != null ? _b : patch.email = (_a = current.email) != null ? _a : customer.email;
  }
  const [updated] = await db.update(cart).set(patch).where(eq(cart.id, params.id)).returning();
  if (regionChanged || patch.customerId) {
    removed = await repriceCart(db, updated);
    if (regionChanged) await db.delete(cartShippingMethod).where(eq(cartShippingMethod.cartId, params.id));
  }
  return { cart: publicCart(await getCartView(db, params.id)), removedItems: removed };
});

const _id__post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__post
}, Symbol.toStringTag, { value: 'Module' }));

const LOCK_MS = 6e4;
async function withIdempotency(event, scope, requestFingerprint, fn) {
  const header = getHeader(event, "idempotency-key");
  if (!header) return fn();
  if (header.length > 200) throw badRequest("Idempotency-Key is too long");
  const db = useDb();
  const key = `${scope}:${header}`;
  const requestHash = sha256(requestFingerprint);
  const [claimed] = await db.insert(idempotencyKey).values({ key, scope, requestHash, lockedAt: /* @__PURE__ */ new Date() }).onConflictDoNothing().returning({ key: idempotencyKey.key });
  if (!claimed) {
    const [row] = await db.select().from(idempotencyKey).where(eq(idempotencyKey.key, key));
    if (row && row.requestHash !== requestHash) throw apiError(422, "idempotency_key_reused", "This Idempotency-Key was used for a different request");
    if (row == null ? void 0 : row.responseStatus) {
      setResponseStatus(event, row.responseStatus);
      return row.responseBody;
    }
    const [retaken] = await db.update(idempotencyKey).set({ lockedAt: /* @__PURE__ */ new Date() }).where(and(eq(idempotencyKey.key, key), isNull(idempotencyKey.responseStatus), or(isNull(idempotencyKey.lockedAt), lt(idempotencyKey.lockedAt, new Date(Date.now() - LOCK_MS))))).returning({ key: idempotencyKey.key });
    if (!retaken) throw apiError(409, "request_in_progress", "This request is already being processed");
  }
  try {
    const result = await fn();
    await db.update(idempotencyKey).set({ responseStatus: 200, responseBody: result, lockedAt: null }).where(eq(idempotencyKey.key, key));
    return result;
  } catch (err) {
    await db.delete(idempotencyKey).where(eq(idempotencyKey.key, key));
    throw err;
  }
}

function useCheckoutDeps() {
  const url = useServerConfig().databaseUrl;
  return {
    db: useDb(),
    withTx: (fn) => withTx(url, fn),
    provider: usePaymentProvider,
    emit: (name, data) => emitEvent(name, data)
  };
}

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
class WorkflowError extends Error {
  constructor(step, cause, compensationErrors) {
    super(`Workflow failed at "${step}"`);
    __publicField$1(this, "step", step);
    __publicField$1(this, "cause", cause);
    __publicField$1(this, "compensationErrors", compensationErrors);
  }
}
async function runWorkflow(steps, ctx) {
  const done = [];
  for (const step of steps) {
    try {
      await step.run(ctx);
      done.push(step);
    } catch (err) {
      const compensationErrors = [];
      for (const prev of done.reverse()) {
        if (!prev.compensate) continue;
        try {
          await prev.compensate(ctx);
        } catch (error) {
          compensationErrors.push({ step: prev.name, error });
        }
      }
      throw new WorkflowError(step.name, err, compensationErrors);
    }
  }
  return ctx;
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
async function listShippingOptions(db, view) {
  var _a, _b;
  const profileIds = [...new Set(view.items.map((i) => i.shippingProfileId).filter((x) => Boolean(x)))];
  if (!profileIds.length) return [];
  const country = (_b = (_a = view.shippingAddress) == null ? void 0 : _a.countryCode) == null ? void 0 : _b.toLowerCase();
  const regionCountries = (await db.select({ iso2: regionCountry.iso2 }).from(regionCountry).where(eq(regionCountry.regionId, view.regionId))).map((c) => c.iso2);
  const countries = country ? [country] : regionCountries;
  if (!countries.length) return [];
  const rows = await db.selectDistinct({
    id: shippingOption.id,
    name: shippingOption.name,
    description: shippingOption.description,
    shippingProfileId: shippingOption.shippingProfileId,
    rules: shippingOption.rules,
    locationId: serviceZone.locationId,
    createdAt: shippingOption.createdAt
  }).from(shippingOption).innerJoin(serviceZone, eq(serviceZone.id, shippingOption.serviceZoneId)).innerJoin(serviceZoneCountry, eq(serviceZoneCountry.serviceZoneId, serviceZone.id)).innerJoin(stockLocation, and(eq(stockLocation.id, serviceZone.locationId), isNull(stockLocation.deletedAt))).where(
    and(
      isNull(shippingOption.deletedAt),
      eq(shippingOption.isReturn, false),
      eq(shippingOption.adminOnly, false),
      inArray(shippingOption.shippingProfileId, profileIds),
      inArray(serviceZoneCountry.countryCode, countries)
    )
  ).orderBy(shippingOption.createdAt);
  if (!rows.length) return [];
  const prices = await db.select().from(shippingOptionPrice).where(and(inArray(shippingOptionPrice.shippingOptionId, rows.map((r) => r.id)), eq(shippingOptionPrice.currencyCode, view.currencyCode)));
  const subtotal = view.totals.itemSubtotal;
  return rows.flatMap((r) => {
    const price = prices.filter((p) => p.shippingOptionId === r.id).sort((a, b) => Number(b.regionId === view.regionId) - Number(a.regionId === view.regionId)).find((p) => !p.regionId || p.regionId === view.regionId);
    if (!price) return [];
    const rulesOk = r.rules.every((rule) => {
      if (rule.attribute !== "subtotal") return true;
      const v = Number(rule.value);
      return rule.operator === "gte" ? subtotal >= v : rule.operator === "lte" ? subtotal <= v : subtotal === v;
    });
    if (!rulesOk) return [];
    return [{ id: r.id, name: r.name, description: r.description, amount: price.amount, currencyCode: view.currencyCode, shippingProfileId: r.shippingProfileId, locationId: r.locationId }];
  });
}
async function setShippingMethod(db, cart, optionId) {
  var _a;
  assertOpen(cart);
  const view = await getCartView(db, cart.id);
  const option = (await listShippingOptions(db, view)).find((o) => o.id === optionId);
  if (!option) throw badRequest("This shipping option is not available for your cart", [{ path: "optionId", message: "Unavailable" }]);
  const [region$1] = await db.select({ taxInclusive: region.taxInclusive }).from(region).where(eq(region.id, cart.regionId));
  const existing = await db.select().from(cartShippingMethod).where(eq(cartShippingMethod.cartId, cart.id));
  const replace = existing.filter((m) => {
    var _a2, _b, _c;
    return ((_b = (_a2 = m.data) == null ? void 0 : _a2.shippingProfileId) != null ? _b : null) === option.shippingProfileId || !((_c = m.data) == null ? void 0 : _c.shippingProfileId);
  }).map((m) => m.id);
  if (replace.length) await db.delete(cartShippingMethod).where(inArray(cartShippingMethod.id, replace));
  await db.insert(cartShippingMethod).values({
    cartId: cart.id,
    shippingOptionId: option.id,
    name: option.name,
    amount: option.amount,
    isTaxInclusive: (_a = region$1 == null ? void 0 : region$1.taxInclusive) != null ? _a : false,
    data: { shippingProfileId: option.shippingProfileId, locationId: option.locationId }
  });
}
async function enabledProviders(db, regionId) {
  const rows = await db.select({ id: regionPaymentProvider.providerId }).from(regionPaymentProvider).where(eq(regionPaymentProvider.regionId, regionId));
  return rows.map((r) => r.id);
}
async function activeSession(db, cartId) {
  const [row] = await db.select({ session: paymentSession, collection: paymentCollection }).from(paymentSession).innerJoin(paymentCollection, eq(paymentCollection.id, paymentSession.paymentCollectionId)).where(and(eq(paymentCollection.cartId, cartId), isNull(paymentCollection.orderId), sql`${paymentSession.status} <> 'canceled'`)).orderBy(desc(paymentSession.createdAt)).limit(1);
  return row != null ? row : null;
}
async function createPaymentSession(deps, cartId, providerId) {
  const { db } = deps;
  const cart = await loadCart(db, cartId);
  assertOpen(cart);
  if (!(await enabledProviders(db, cart.regionId)).includes(providerId)) throw badRequest("This payment method is not available in your region");
  const view = await getCartView(db, cartId);
  if (!view.items.length) throw badRequest("Your cart is empty");
  if (!view.email) throw badRequest("Add your email before paying", [{ path: "email", message: "Required" }]);
  const provider = await deps.provider(providerId);
  const prev = await activeSession(db, cartId);
  if (prev) {
    await provider.cancel(prev.session.data).catch(() => void 0);
    await db.update(paymentSession).set({ status: "canceled" }).where(eq(paymentSession.id, prev.session.id));
  }
  const [collection] = prev ? await db.update(paymentCollection).set({ amount: view.totals.total, currencyCode: view.currencyCode, status: "not_paid" }).where(eq(paymentCollection.id, prev.collection.id)).returning() : await db.insert(paymentCollection).values({ cartId, amount: view.totals.total, currencyCode: view.currencyCode }).returning();
  const [session] = await db.insert(paymentSession).values({ paymentCollectionId: collection.id, providerId, amount: view.totals.total, currencyCode: view.currencyCode }).returning();
  const result = await provider.initiate({ amount: view.totals.total, currencyCode: view.currencyCode, email: view.email, reference: session.id, metadata: { cart_id: cartId } });
  const [updated] = await db.update(paymentSession).set({ status: result.status, data: result.data }).where(eq(paymentSession.id, session.id)).returning();
  await db.update(paymentCollection).set({ status: "awaiting" }).where(eq(paymentCollection.id, collection.id));
  return publicSession(updated);
}
function publicSession(s) {
  const d = s.data;
  return { id: s.id, providerId: s.providerId, amount: s.amount, currencyCode: s.currencyCode, status: s.status, data: { accessCode: d.accessCode, reference: d.reference, clientSecret: d.clientSecret } };
}
class PaymentRequiredError extends Error {
  constructor(status, session) {
    super("Payment not completed");
    __publicField(this, "status", status);
    __publicField(this, "session", session);
  }
}
function validate(view, cart) {
  assertOpen(cart);
  const issues = [];
  if (!view.items.length) issues.push({ path: "items", message: "Your cart is empty" });
  if (!view.email) issues.push({ path: "email", message: "Add your email" });
  const needsShipping = view.items.some((i) => i.requiresShipping);
  const a = view.shippingAddress;
  if (needsShipping && (!(a == null ? void 0 : a.address1) || !a.city || !a.countryCode || !a.firstName)) issues.push({ path: "shippingAddress", message: "Add a shipping address" });
  const profiles = new Set(view.items.map((i) => i.shippingProfileId).filter(Boolean));
  const covered = new Set(view.shippingMethods.map((m) => m.shippingProfileId).filter(Boolean));
  for (const p of profiles) if (!covered.has(p)) issues.push({ path: "shippingMethods", message: "Choose a delivery method" });
  if (issues.length) throw apiError(400, "cart_incomplete", issues[0].message, issues);
}
function orderPaymentStatus(providerId, status) {
  if (providerId === "manual") return "awaiting";
  return status === "captured" ? "captured" : "authorized";
}
async function completeCart(deps, cartId) {
  const { db } = deps;
  const cart = await loadCart(db, cartId);
  const [existing] = await db.select({ id: order.id, displayId: order.displayId }).from(order).where(eq(order.cartId, cartId));
  if (existing) return { orderId: existing.id, displayId: existing.displayId, created: false };
  const view = await getCartView(db, cartId);
  validate(view, cart);
  const active = await activeSession(db, cartId);
  if (!active) throw apiError(400, "payment_required", "Choose a payment method");
  if (active.session.amount !== view.totals.total || active.session.currencyCode !== view.currencyCode) {
    throw apiError(409, "payment_session_stale", "Your cart changed. Please confirm payment again.");
  }
  const ctx = { cart, view, session: active.session, collectionId: active.collection.id, provider: await deps.provider(active.session.providerId), reservations: [] };
  try {
    await runWorkflow(
      [
        {
          name: "reserve-inventory",
          run: async (c) => {
            var _a, _b, _c;
            const methods = await db.select({ data: cartShippingMethod.data }).from(cartShippingMethod).where(eq(cartShippingMethod.cartId, c.cart.id));
            const preferredLocation = (_c = (_b = (_a = methods.find((m) => {
              var _a2;
              return (_a2 = m.data) == null ? void 0 : _a2.locationId;
            })) == null ? void 0 : _a.data) == null ? void 0 : _b.locationId) != null ? _c : null;
            const variants = await db.select({ id: productVariant.id, manageInventory: productVariant.manageInventory, allowBackorder: productVariant.allowBackorder, itemId: inventoryItem.id }).from(productVariant).leftJoin(inventoryItem, eq(inventoryItem.variantId, productVariant.id)).where(inArray(productVariant.id, c.view.items.map((i) => i.variantId)));
            for (const line of c.view.items) {
              const v = variants.find((x) => x.id === line.variantId);
              if (!(v == null ? void 0 : v.manageInventory) || !v.itemId) continue;
              const locationId = await reserveAnywhere(db, v.itemId, line.quantity, preferredLocation, v.allowBackorder);
              if (!locationId) throw apiError(409, "insufficient_inventory", `${line.title} (${line.variantTitle}) just sold out`, { lineItemId: line.id });
              const [r] = await db.insert(reservation).values({ inventoryItemId: v.itemId, locationId, quantity: line.quantity, cartId: c.cart.id, lineItemId: line.id, expiresAt: new Date(Date.now() + 15 * 6e4), description: "Checkout" }).returning({ id: reservation.id });
              c.reservations.push({ id: r.id, inventoryItemId: v.itemId, locationId, quantity: line.quantity, lineItemId: line.id });
            }
          },
          compensate: async (c) => {
            for (const r of c.reservations) {
              await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
              await db.delete(reservation).where(eq(reservation.id, r.id));
            }
          }
        },
        {
          name: "authorize-payment",
          run: async (c) => {
            const result = await c.provider.authorize(c.session.data);
            if (result.status !== "authorized" && result.status !== "captured") {
              await db.update(paymentSession).set({ status: result.status }).where(eq(paymentSession.id, c.session.id));
              throw new PaymentRequiredError(result.status, publicSession({ ...c.session, status: result.status }));
            }
            c.payment = result;
          },
          compensate: async (c) => {
            if (!c.payment) return;
            if (c.payment.status === "captured" && c.session.providerId !== "manual") await c.provider.refund({ ...c.session.data, ...c.payment.data }, c.session.amount);
            else await c.provider.cancel({ ...c.session.data, ...c.payment.data });
          }
        },
        {
          name: "create-order",
          run: async (c) => {
            const created = await deps.withTx((tx) => createOrderFromCart(tx, c));
            c.orderId = created.id;
            c.displayId = created.displayId;
          }
        }
      ],
      ctx
    );
  } catch (err) {
    if (err instanceof WorkflowError) {
      for (const ce of err.compensationErrors) console.error(`[checkout] compensation "${ce.step}" failed for cart ${cartId}`, ce.error instanceof Error ? ce.error.message : ce.error);
      const [raced] = await db.select({ id: order.id, displayId: order.displayId }).from(order).where(eq(order.cartId, cartId));
      if (raced) return { orderId: raced.id, displayId: raced.displayId, created: false };
      throw err.cause;
    }
    throw err;
  }
  await deps.emit("order.placed", { id: ctx.orderId, displayId: ctx.displayId, email: view.email, total: view.totals.total, currencyCode: view.currencyCode });
  return { orderId: ctx.orderId, displayId: ctx.displayId, created: true };
}
async function createOrderFromCart(tx, c) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const { view, cart: cart$1, session } = c;
  const payment$1 = c.payment;
  const paymentStatus = orderPaymentStatus(session.providerId, payment$1.status);
  const captured = paymentStatus === "captured";
  let customerId = cart$1.customerId;
  if (!customerId) {
    const [guest] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, view.email), isNull(customer.deletedAt))).orderBy(desc(customer.hasAccount)).limit(1);
    customerId = (_g = guest == null ? void 0 : guest.id) != null ? _g : (await tx.insert(customer).values({ email: view.email, firstName: (_b = (_a = view.shippingAddress) == null ? void 0 : _a.firstName) != null ? _b : null, lastName: (_d = (_c = view.shippingAddress) == null ? void 0 : _c.lastName) != null ? _d : null, phone: (_f = (_e = view.shippingAddress) == null ? void 0 : _e.phone) != null ? _f : null }).returning({ id: customer.id }))[0].id;
  }
  const [order$1] = await tx.insert(order).values({
    status: "pending",
    paymentStatus,
    fulfillmentStatus: "not_fulfilled",
    regionId: cart$1.regionId,
    salesChannelId: cart$1.salesChannelId,
    customerId,
    email: view.email,
    currencyCode: view.currencyCode,
    cartId: cart$1.id,
    shippingAddress: view.shippingAddress,
    billingAddress: (_h = view.billingAddress) != null ? _h : view.shippingAddress,
    isTaxInclusive: view.region.taxInclusive,
    itemSubtotal: view.totals.itemSubtotal,
    subtotal: view.totals.subtotal,
    discountTotal: view.totals.discountTotal,
    shippingTotal: view.totals.shippingTotal,
    taxTotal: view.totals.taxTotal,
    total: view.totals.total,
    paidTotal: captured ? view.totals.total : 0,
    promoCodes: view.promotions.map((p) => p.code)
  }).returning({ id: order.id, displayId: order.displayId });
  const orderId = order$1.id;
  const items = await tx.insert(orderItem).values(
    view.items.map((i) => ({
      orderId,
      variantId: i.variantId,
      productId: i.productId,
      title: i.title,
      subtitle: i.subtitle,
      variantTitle: i.variantTitle,
      sku: i.sku,
      thumbnail: i.thumbnail,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      subtotal: i.subtotal,
      discountTotal: i.discountTotal,
      taxTotal: i.taxTotal,
      total: i.total,
      taxRateBps: i.taxRateBps,
      isTaxInclusive: i.isTaxInclusive,
      requiresShipping: i.requiresShipping,
      isGiftcard: i.isGiftcard,
      metadata: { lineItemId: i.id }
    }))
  ).returning({ id: orderItem.id, metadata: orderItem.metadata });
  const itemIdForLine = new Map(items.map((i) => [String(i.metadata.lineItemId), i.id]));
  if (view.shippingMethods.length) {
    await tx.insert(orderShippingMethod).values(view.shippingMethods.map((m) => ({ orderId, shippingOptionId: m.shippingOptionId, name: m.name, amount: m.amount, discountTotal: m.discountTotal, taxTotal: m.taxTotal })));
  }
  for (const r of c.reservations) {
    await tx.update(reservation).set({ orderId, orderItemId: (_i = itemIdForLine.get(r.lineItemId)) != null ? _i : null, expiresAt: null, description: `Order #${order$1.displayId}` }).where(eq(reservation.id, r.id));
  }
  await tx.update(paymentSession).set({ status: payment$1.status, data: { ...session.data, ...payment$1.data }, authorizedAt: /* @__PURE__ */ new Date() }).where(eq(paymentSession.id, session.id));
  await tx.update(paymentCollection).set({ orderId, status: paymentStatus === "awaiting" ? "awaiting" : captured ? "completed" : "authorized", authorizedAmount: paymentStatus === "awaiting" ? 0 : session.amount, capturedAmount: captured ? session.amount : 0 }).where(eq(paymentCollection.id, c.collectionId));
  const [pay] = await tx.insert(payment).values({
    paymentCollectionId: c.collectionId,
    paymentSessionId: session.id,
    orderId,
    providerId: session.providerId,
    amount: session.amount,
    currencyCode: session.currencyCode,
    capturedAmount: captured ? session.amount : 0,
    providerReference: (_j = payment$1.reference) != null ? _j : null,
    data: { ...session.data, ...payment$1.data },
    capturedAt: captured ? /* @__PURE__ */ new Date() : null
  }).returning({ id: payment.id });
  const transactions = [];
  const events = [{ orderId, type: "order.placed", message: "Order placed", tone: "neutral", actorType: cart$1.customerId ? "customer" : "system", actorId: customerId }];
  if (paymentStatus !== "awaiting") {
    transactions.push({ orderId, paymentId: pay.id, kind: "authorization", amount: session.amount, currencyCode: session.currencyCode, providerId: session.providerId, reference: (_k = payment$1.reference) != null ? _k : null });
    events.push({ orderId, type: "payment.authorized", message: `Payment authorized via ${session.providerId}`, tone: "warn" });
  } else {
    events.push({ orderId, type: "payment.awaiting", message: "Cash on delivery: collect payment on delivery", tone: "warn" });
  }
  if (captured) {
    transactions.push({ orderId, paymentId: pay.id, kind: "capture", amount: session.amount, currencyCode: session.currencyCode, providerId: session.providerId, reference: (_l = payment$1.reference) != null ? _l : null });
    events.push({ orderId, type: "payment.captured", message: "Payment captured", tone: "ok" });
  }
  if (view.promotions.length) events.push({ orderId, type: "promotion.applied", message: `Discount ${view.promotions.map((p) => p.code).join(", ")} applied`, tone: "neutral" });
  if (transactions.length) await tx.insert(orderTransaction).values(transactions);
  await tx.insert(orderEvent).values(events);
  for (const applied of view._promotionResult.applied) {
    const [promo] = await tx.update(promotion).set({ usageCount: sql`${promotion.usageCount} + 1` }).where(eq(promotion.id, applied.promotionId)).returning({ campaignId: promotion.campaignId });
    if (promo == null ? void 0 : promo.campaignId) {
      await tx.update(campaign).set({ budgetUsed: sql`${campaign.budgetUsed} + case when ${campaign.budgetType} = 'spend' then ${applied.amount} when ${campaign.budgetType} = 'usage' then 1 else 0 end` }).where(eq(campaign.id, promo.campaignId));
    }
  }
  await tx.update(cart).set({ completedAt: /* @__PURE__ */ new Date(), customerId }).where(eq(cart.id, cart$1.id));
  return { id: orderId, displayId: order$1.displayId };
}

const complete_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await storeCart(event, params.id);
  await rateLimit(event, "checkout-complete", 20, 600);
  return withIdempotency(event, "cart.complete", params.id, async () => {
    try {
      const { orderId } = await completeCart(useCheckoutDeps(), params.id);
      return { type: "order", order: await getStoreOrder(useDb(), orderId) };
    } catch (err) {
      if (err instanceof PaymentRequiredError) throw apiError(402, "payment_required", "Payment has not been completed", { status: err.status, session: err.session });
      if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
      throw err;
    }
  });
});

const complete_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: complete_post
}, Symbol.toStringTag, { value: 'Module' }));

const _lineId__delete = defineValidatedHandler({ params: z.object({ id: z.string(), lineId: z.string() }) }, async (event, { params }) => {
  const cart = await storeCart(event, params.id);
  await updateLineItem(useDb(), cart, params.lineId, 0);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const _lineId__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _lineId__delete
}, Symbol.toStringTag, { value: 'Module' }));

const _lineId__post = defineValidatedHandler({ params: z.object({ id: z.string(), lineId: z.string() }), body: lineItemUpdateSchema }, async (event, { params, body }) => {
  const cart = await storeCart(event, params.id);
  await updateLineItem(useDb(), cart, params.lineId, body.quantity);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const _lineId__post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _lineId__post
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$8 = defineValidatedHandler({ params: idParamSchema, body: lineItemCreateSchema }, async (event, { params, body }) => {
  const cart = await storeCart(event, params.id);
  await addLineItem(useDb(), cart, body.variantId, body.quantity);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const index_post$9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$8
}, Symbol.toStringTag, { value: 'Module' }));

const paymentSessions_post = defineValidatedHandler({ params: idParamSchema, body: z.object({ providerId: z.string().min(1).max(40) }) }, async (event, { params, body }) => {
  await storeCart(event, params.id);
  await rateLimit(event, "payment-session", 30, 600);
  const creds = await usePaymentCredentials();
  if (!isProviderConfigured(creds, body.providerId)) throw apiError(400, "payment_provider_unavailable", `Payment provider "${body.providerId}" is not available`);
  try {
    const session = await createPaymentSession(useCheckoutDeps(), params.id, body.providerId);
    if (session.providerId === "stripe") return { session: { ...session, data: { ...session.data, publishableKey: creds.stripe.publishableKey.value } } };
    return { session };
  } catch (err) {
    if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
    throw err;
  }
});

const paymentSessions_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: paymentSessions_post
}, Symbol.toStringTag, { value: 'Module' }));

const _code__delete = defineValidatedHandler({ params: z.object({ id: z.string(), code: z.string().max(64) }) }, async (event, { params }) => {
  const cart = await storeCart(event, params.id);
  await removePromotionCode(useDb(), cart, params.code);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const _code__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _code__delete
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$6 = defineValidatedHandler({ params: idParamSchema, body: promoCodeSchema }, async (event, { params, body }) => {
  await rateLimit(event, "promo-code", 20, 300);
  const cart = await storeCart(event, params.id);
  return { cart: publicCart(await addPromotionCode(useDb(), cart, body.code)) };
});

const index_post$7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$6
}, Symbol.toStringTag, { value: 'Module' }));

const shippingMethods_post = defineValidatedHandler({ params: idParamSchema, body: z.object({ optionId: z.string().min(1) }) }, async (event, { params, body }) => {
  const cart = await storeCart(event, params.id);
  await setShippingMethod(useDb(), cart, body.optionId);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

const shippingMethods_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: shippingMethods_post
}, Symbol.toStringTag, { value: 'Module' }));

const shippingOptions_get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await storeCart(event, params.id);
  const view = await getCartView(useDb(), params.id);
  return { data: await listShippingOptions(useDb(), view) };
});

const shippingOptions_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: shippingOptions_get
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$4 = defineValidatedHandler({ body: cartCreateSchema }, async (event, { body }) => {
  var _a, _b, _c;
  const { salesChannelIds } = await requirePublishableKey(event);
  await rateLimit(event, "cart-create", 60, 600);
  const region = await resolveRegion(body.regionId);
  const customer = await getCustomer(event);
  const [row] = await useDb().insert(cart).values({
    regionId: region.id,
    currencyCode: region.currencyCode,
    salesChannelId: salesChannelIds[0],
    customerId: (_a = customer == null ? void 0 : customer.id) != null ? _a : null,
    email: (_c = (_b = body.email) != null ? _b : customer == null ? void 0 : customer.email) != null ? _c : null,
    expiresAt: new Date(Date.now() + CART_TTL_DAYS * 864e5)
  }).returning({ id: cart.id });
  return { cart: publicCart(await getCartView(useDb(), row.id)) };
});

const index_post$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$4
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$a = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const rows = await useDb().select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle, description: productCategory.description, parentId: productCategory.parentId, rank: productCategory.rank }).from(productCategory).where(and(isNull(productCategory.deletedAt), eq(productCategory.isActive, true), eq(productCategory.isInternal, false))).orderBy(asc(productCategory.rank), asc(productCategory.name));
  return { data: rows };
});

const index_get$b = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$a
}, Symbol.toStringTag, { value: 'Module' }));

const _handle__get$2 = defineValidatedHandler({ params: z.object({ handle: z.string().min(1).max(160) }) }, async (event, { params }) => {
  await requirePublishableKey(event);
  const [row] = await useDb().select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle, description: productCollection.description, thumbnail: productCollection.thumbnail }).from(productCollection).where(and(eq(productCollection.handle, params.handle), isNull(productCollection.deletedAt)));
  if (!row) throw notFound("Collection");
  return { collection: row };
});

const _handle__get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _handle__get$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$8 = defineApiHandler(async (event) => {
  const { salesChannelIds } = await requirePublishableKey(event);
  const db = useDb();
  const rows = await db.select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle, description: productCollection.description, thumbnail: productCollection.thumbnail, productCount: count(product.id) }).from(productCollection).leftJoin(
    product,
    and(
      eq(product.collectionId, productCollection.id),
      isNull(product.deletedAt),
      eq(product.status, "published"),
      exists(db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, product.id), inArray(productSalesChannel.salesChannelId, salesChannelIds))))
    )
  ).where(isNull(productCollection.deletedAt)).groupBy(productCollection.id).orderBy(asc(productCollection.title));
  return { data: rows };
});

const index_get$9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$8
}, Symbol.toStringTag, { value: 'Module' }));

const index_post$2 = defineValidatedHandler({ body: customerRegisterSchema }, async (event, { body }) => {
  var _a, _b;
  await requirePublishableKey(event);
  await rateLimit(event, "customer-register", 10, 600);
  const db = useDb();
  const [taken] = await db.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), eq(customer.hasAccount, true), isNull(customer.deletedAt)));
  if (taken) throw conflict("An account with this email already exists");
  const passwordHash = await hashPassword(body.password);
  const [guest] = await db.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), eq(customer.hasAccount, false), isNull(customer.deletedAt))).limit(1);
  const values = { firstName: body.firstName, lastName: (_a = body.lastName) != null ? _a : null, phone: (_b = body.phone) != null ? _b : null, hasAccount: true, passwordHash };
  const [row] = guest ? await db.update(customer).set(values).where(eq(customer.id, guest.id)).returning() : await db.insert(customer).values({ email: body.email, ...values }).returning();
  const session = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) };
  await setSessionActor(event, "customer", session);
  await emitEvent("customer.created", { id: row.id, email: row.email });
  return { customer: session };
});

const index_post$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post$2
}, Symbol.toStringTag, { value: 'Module' }));

const me_get = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const db = useDb();
  const [row] = await db.select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone, createdAt: customer.createdAt }).from(customer).where(eq(customer.id, actor.id));
  const addresses = await db.select().from(customerAddress).where(eq(customerAddress.customerId, actor.id)).orderBy(asc(customerAddress.createdAt));
  return { customer: { ...row, addresses: addresses.filter((a) => !a.deletedAt) } };
});

const me_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: me_get
}, Symbol.toStringTag, { value: 'Module' }));

const me_patch = defineValidatedHandler({ body: customerUpdateSchema }, async (event, { body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const [row] = await useDb().update(customer).set(body).where(eq(customer.id, actor.id)).returning({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone });
  await setSessionActor(event, "customer", { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) });
  return { customer: row };
});

const me_patch$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: me_patch
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const [row] = await useDb().update(customerAddress).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(customerAddress.id, params.id), eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).returning({ id: customerAddress.id });
  if (!row) throw notFound("Address");
  return { id: params.id, deleted: true };
});

const _id__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete
}, Symbol.toStringTag, { value: 'Module' }));

async function clearOtherDefaults(db, customerId, keepId, flags) {
  if (flags.isDefaultShipping) {
    await db.update(customerAddress).set({ isDefaultShipping: false }).where(and(eq(customerAddress.customerId, customerId), ne(customerAddress.id, keepId)));
  }
  if (flags.isDefaultBilling) {
    await db.update(customerAddress).set({ isDefaultBilling: false }).where(and(eq(customerAddress.customerId, customerId), ne(customerAddress.id, keepId)));
  }
}

const _id__patch = defineValidatedHandler({ params: idParamSchema, body: customerAddressSchema.partial() }, async (event, { params, body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const address = await useTx(async (tx) => {
    const [row] = await tx.update(customerAddress).set(body).where(and(eq(customerAddress.id, params.id), eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).returning();
    if (!row) throw notFound("Address");
    await clearOtherDefaults(tx, actor.id, row.id, body);
    return row;
  });
  return { address };
});

const _id__patch$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__patch
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$6 = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const rows = await useDb().select().from(customerAddress).where(and(eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).orderBy(asc(customerAddress.createdAt));
  return { data: rows };
});

const index_get$7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$6
}, Symbol.toStringTag, { value: 'Module' }));

const index_post = defineValidatedHandler({ body: customerAddressSchema }, async (event, { body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const address = await useTx(async (tx) => {
    const [row] = await tx.insert(customerAddress).values({ ...body, customerId: actor.id }).returning();
    await clearOtherDefaults(tx, actor.id, row.id, body);
    return row;
  });
  return { address };
});

const index_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post
}, Symbol.toStringTag, { value: 'Module' }));

async function isOrderOwner(orderId, customerId) {
  const [row] = await useDb().select({ id: order.id }).from(order).where(and(eq(order.id, orderId), eq(order.customerId, customerId)));
  return Boolean(row);
}

const _id__get$2 = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requirePublishableKey(event);
  const customer = await requireCustomer(event);
  if (!await isOrderOwner(params.id, customer.id)) throw notFound("Order");
  return { order: await getStoreOrder(useDb(), params.id) };
});

const _id__get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$4 = defineValidatedHandler({ query: listQuerySchema }, async (event, { query }) => {
  await requirePublishableKey(event);
  const customer = await requireCustomer(event);
  return { data: await listCustomerOrders(useDb(), customer.id, query.limit, query.offset) };
});

const index_get$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$4
}, Symbol.toStringTag, { value: 'Module' }));

const _id__get = defineValidatedHandler({ params: z.object({ id: z.string().min(1).max(64) }), query: z.object({ email: z.string().trim().toLowerCase().max(254).optional() }) }, async (event, { params, query }) => {
  await requirePublishableKey(event);
  await rateLimit(event, "order-lookup", 30, 300);
  const order = await getStoreOrder(useDb(), params.id).catch(() => null);
  const customer = await getCustomer(event);
  const owns = order && customer && await isOrderOwner(order.id, customer.id);
  if (!order || !owns && order.email.toLowerCase() !== query.email) throw notFound("Order");
  return { order };
});

const _id__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get
}, Symbol.toStringTag, { value: 'Module' }));

const lookup_post = defineValidatedHandler({ body: z.object({ displayId: z.coerce.number().int().positive(), email: z.string().trim().toLowerCase().email() }) }, async (event, { body }) => {
  await requirePublishableKey(event);
  await rateLimit(event, "order-lookup", 30, 300);
  const [row] = await useDb().select({ id: order.id, email: order.email }).from(order).where(and(eq(order.displayId, body.displayId), isNull(order.deletedAt), eq(order.isDraft, false)));
  if (!row || row.email.toLowerCase() !== body.email) throw notFound("Order");
  return { order: await getStoreOrder(useDb(), row.id) };
});

const lookup_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: lookup_post
}, Symbol.toStringTag, { value: 'Module' }));

function minBasePrice(scope) {
  return sql`(
    select min(pr.amount) from ${price} pr
    join ${priceSet} ps on ps.id = pr.price_set_id
    join ${productVariant} pv on pv.id = ps.variant_id
    left join ${priceList} pl on pl.id = pr.price_list_id
    where pv.product_id = "product"."id" and pv.deleted_at is null and pr.deleted_at is null
      and pr.currency_code = ${scope.currencyCode}
      and (pr.region_id is null or pr.region_id = ${scope.regionId})
      and (pr.price_list_id is null or (
        pl.deleted_at is null and pl.status = 'active'
        and (pl.starts_at is null or pl.starts_at <= now()) and (pl.ends_at is null or pl.ends_at >= now())
        and not exists (select 1 from ${priceListCustomerGroup} g where g.price_list_id = pl.id)
      ))
  )`;
}
const variantAvailable = sql`(
  ${productVariant.manageInventory} = false or ${productVariant.allowBackorder} = true or exists (
    select 1 from ${inventoryItem} ii join ${inventoryLevel} il on il.inventory_item_id = ii.id
    where ii.variant_id = "product_variant"."id" group by ii.id having sum(il.stocked - il.reserved) > 0
  )
)`;
function baseFilters(db, scope, q) {
  var _a, _b;
  const p = product;
  const f = [
    isNull(p.deletedAt),
    eq(p.status, "published"),
    exists(db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, p.id), inArray(productSalesChannel.salesChannelId, scope.salesChannelIds))))
  ];
  if ((_a = q.ids) == null ? void 0 : _a.length) f.push(inArray(p.id, q.ids));
  if (q.q) {
    const like = `%${q.q.replace(/[%_]/g, "\\$&")}%`;
    f.push(or(ilike(p.title, like), ilike(p.subtitle, like), ilike(p.description, like)));
  }
  if (q.collectionId) f.push(eq(p.collectionId, q.collectionId));
  if ((_b = q.categoryIds) == null ? void 0 : _b.length) {
    f.push(exists(db.select({ x: sql`1` }).from(productCategoryProduct).where(and(eq(productCategoryProduct.productId, p.id), inArray(productCategoryProduct.categoryId, q.categoryIds)))));
  }
  if (q.inStock) {
    f.push(exists(db.select({ x: sql`1` }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt), variantAvailable))));
  }
  if (q.minPrice !== void 0) f.push(gte(minBasePrice(scope), q.minPrice));
  if (q.maxPrice !== void 0) f.push(lte(minBasePrice(scope), q.maxPrice));
  return f;
}
function optionFilter(db, values) {
  return exists(
    db.select({ x: sql`1` }).from(productVariant).innerJoin(variantOptionValue, eq(variantOptionValue.variantId, productVariant.id)).innerJoin(productOptionValue, eq(productOptionValue.id, variantOptionValue.optionValueId)).where(and(eq(productVariant.productId, product.id), isNull(productVariant.deletedAt), inArray(productOptionValue.value, values)))
  );
}
async function toCards(db, scope, rows) {
  if (!rows.length) return [];
  const variants = await db.select({ id: productVariant.id, productId: productVariant.productId, available: sql`${variantAvailable}` }).from(productVariant).where(and(inArray(productVariant.productId, rows.map((r) => r.id)), isNull(productVariant.deletedAt)));
  const prices = await calculatePrices(db, variants.map((v) => v.id), scope);
  return rows.map((r) => {
    var _a;
    const own = variants.filter((v) => v.productId === r.id);
    const priced = own.map((v) => prices.get(v.id)).filter((x) => Boolean(x));
    const cheapest = (_a = priced.sort((a, b) => a.amount - b.amount)[0]) != null ? _a : null;
    return {
      id: r.id,
      title: r.title,
      handle: r.handle,
      subtitle: r.subtitle,
      thumbnail: r.thumbnail,
      collection: r.collectionHandle ? { title: r.collectionTitle, handle: r.collectionHandle } : null,
      price: cheapest,
      priceVaries: new Set(priced.map((x) => x.amount)).size > 1,
      inStock: own.some((v) => v.available)
    };
  });
}
const cardColumns = {
  id: product.id,
  title: product.title,
  handle: product.handle,
  subtitle: product.subtitle,
  thumbnail: product.thumbnail,
  collectionTitle: productCollection.title,
  collectionHandle: productCollection.handle
};
async function listStoreProducts(db, scope, q) {
  var _a, _b, _c, _d, _e, _f;
  const filters = baseFilters(db, scope, q);
  const where = and(...filters, ((_a = q.optionValues) == null ? void 0 : _a.length) ? optionFilter(db, q.optionValues) : void 0);
  const price = minBasePrice(scope);
  const order = {
    newest: [desc(product.createdAt), desc(product.id)],
    title: [asc(product.title)],
    price_asc: [sql`${price} asc nulls last`, asc(product.title)],
    price_desc: [sql`${price} desc nulls last`, asc(product.title)]
  }[q.order];
  const [rows, [total]] = await Promise.all([
    db.select(cardColumns).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).where(where).orderBy(...order).limit(q.limit).offset(q.offset),
    db.select({ value: sql`count(*)::int` }).from(product).where(where)
  ]);
  const facetWhere = and(...filters);
  const [optionFacets, [range]] = await Promise.all([
    db.selectDistinct({ title: productOption.title, value: productOptionValue.value, rank: productOptionValue.rank }).from(productOptionValue).innerJoin(productOption, eq(productOption.id, productOptionValue.optionId)).innerJoin(product, eq(product.id, productOption.productId)).where(facetWhere).orderBy(asc(productOption.title), asc(productOptionValue.rank)),
    db.select({ min: sql`min(${price})`, max: sql`max(${price})` }).from(product).where(and(...baseFilters(db, scope, { ...q, minPrice: void 0, maxPrice: void 0 })))
  ]);
  const options = {};
  for (const f of optionFacets) {
    const list = (_c = options[_b = f.title]) != null ? _c : options[_b] = [];
    if (!list.includes(f.value)) list.push(f.value);
  }
  return {
    data: await toCards(db, scope, rows),
    count: (_d = total == null ? void 0 : total.value) != null ? _d : 0,
    facets: { options, price: { min: (_e = range == null ? void 0 : range.min) != null ? _e : null, max: (_f = range == null ? void 0 : range.max) != null ? _f : null, currencyCode: scope.currencyCode } }
  };
}
async function getStoreProduct(db, scope, handle) {
  var _a;
  const [p] = await db.select().from(product).where(and(eq(product.handle, handle), ...baseFilters(db, scope, {})));
  if (!p) throw notFound("Product");
  const [options, variants, images, collection, categories] = await Promise.all([
    db.select().from(productOption).where(eq(productOption.productId, p.id)).orderBy(asc(productOption.rank)),
    db.select({
      id: productVariant.id,
      title: productVariant.title,
      sku: productVariant.sku,
      manageInventory: productVariant.manageInventory,
      allowBackorder: productVariant.allowBackorder,
      rank: productVariant.rank
    }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select({ url: productImage.url, alt: productImage.alt }).from(productImage).where(eq(productImage.productId, p.id)).orderBy(asc(productImage.rank)),
    p.collectionId ? db.select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle }).from(productCollection).where(eq(productCollection.id, p.collectionId)) : Promise.resolve([]),
    db.select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle, parentId: productCategory.parentId }).from(productCategoryProduct).innerJoin(productCategory, eq(productCategory.id, productCategoryProduct.categoryId)).where(and(eq(productCategoryProduct.productId, p.id), eq(productCategory.isActive, true), eq(productCategory.isInternal, false)))
  ]);
  const variantIds = variants.map((v) => v.id);
  const [values, links, stock, prices] = await Promise.all([
    options.length ? db.select().from(productOptionValue).where(inArray(productOptionValue.optionId, options.map((o) => o.id))).orderBy(asc(productOptionValue.rank)) : Promise.resolve([]),
    variantIds.length ? db.select().from(variantOptionValue).where(inArray(variantOptionValue.variantId, variantIds)) : Promise.resolve([]),
    variantIds.length ? db.select({ variantId: inventoryItem.variantId, threshold: inventoryItem.lowStockThreshold, available: sql`coalesce(sum(${inventoryLevel.stocked} - ${inventoryLevel.reserved}), 0)::int` }).from(inventoryItem).leftJoin(inventoryLevel, eq(inventoryLevel.inventoryItemId, inventoryItem.id)).where(inArray(inventoryItem.variantId, variantIds)).groupBy(inventoryItem.id) : Promise.resolve([]),
    calculatePrices(db, variantIds, scope)
  ]);
  const valueById = new Map(values.map((v) => [v.id, v]));
  const optionById = new Map(options.map((o) => [o.id, o]));
  const shapedVariants = variants.map((v) => {
    var _a2, _b, _c;
    const s = stock.find((x) => x.variantId === v.id);
    const available = v.manageInventory ? Math.max(0, (_a2 = s == null ? void 0 : s.available) != null ? _a2 : 0) : null;
    const inStock = !v.manageInventory || v.allowBackorder || (available != null ? available : 0) > 0;
    const opts = {};
    for (const l of links.filter((x) => x.variantId === v.id)) {
      const val = valueById.get(l.optionValueId);
      const opt = val && optionById.get(val.optionId);
      if (val && opt) opts[opt.title] = val.value;
    }
    return {
      id: v.id,
      title: v.title,
      sku: v.sku,
      options: opts,
      price: (_b = prices.get(v.id)) != null ? _b : null,
      inStock,
      allowBackorder: v.allowBackorder,
      // Only reveal exact counts when stock is low, as a nudge.
      lowStock: available !== null && available > 0 && available <= ((_c = s == null ? void 0 : s.threshold) != null ? _c : 5) ? available : null
    };
  });
  const relatedWhere = and(
    ...baseFilters(db, scope, {}),
    sql`${product.id} <> ${p.id}`,
    or(
      p.collectionId ? eq(product.collectionId, p.collectionId) : void 0,
      categories.length ? exists(db.select({ x: sql`1` }).from(productCategoryProduct).where(and(eq(productCategoryProduct.productId, product.id), inArray(productCategoryProduct.categoryId, categories.map((c) => c.id))))) : void 0
    )
  );
  const relatedRows = p.collectionId || categories.length ? await db.select(cardColumns).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).where(relatedWhere).orderBy(desc(product.createdAt)).limit(4) : [];
  return {
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    handle: p.handle,
    description: p.description,
    thumbnail: p.thumbnail,
    isGiftcard: p.isGiftcard,
    material: p.material,
    weight: p.weight,
    originCountry: p.originCountry,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    images: images.length ? images : p.thumbnail ? [{ url: p.thumbnail, alt: p.title }] : [],
    collection: (_a = collection[0]) != null ? _a : null,
    categories,
    options: options.map((o) => ({ title: o.title, values: values.filter((v) => v.optionId === o.id).map((v) => v.value) })),
    variants: shapedVariants,
    related: await toCards(db, scope, relatedRows)
  };
}
async function categoryWithDescendants(db, rootId) {
  const all = await db.select({ id: productCategory.id, parentId: productCategory.parentId }).from(productCategory).where(and(isNull(productCategory.deletedAt), eq(productCategory.isActive, true)));
  const out = [rootId];
  for (let i = 0; i < out.length; i++) for (const c of all) if (c.parentId === out[i]) out.push(c.id);
  return out;
}

const _handle__get = defineValidatedHandler({ params: z.object({ handle: z.string().min(1).max(160) }), query: regionQuerySchema }, async (event, { params, query }) => {
  const scope = await storeScope(event, query.regionId);
  return { product: await getStoreProduct(useDb(), scope, params.handle) };
});

const _handle__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _handle__get
}, Symbol.toStringTag, { value: 'Module' }));

const reviews_get = defineValidatedHandler({ params: z.object({ handle: z.string().max(160) }) }, async (event, { params }) => {
  var _a, _b;
  await requirePublishableKey(event);
  const db = useDb();
  const [p] = await db.select({ id: product.id }).from(product).where(and(eq(product.handle, params.handle), isNull(product.deletedAt), eq(product.status, "published")));
  if (!p) throw notFound("Product");
  const where = and(eq(productReview.productId, p.id), eq(productReview.status, "approved"));
  const [rows, [summary]] = await Promise.all([
    db.select({ id: productReview.id, authorName: productReview.authorName, rating: productReview.rating, title: productReview.title, body: productReview.body, createdAt: productReview.createdAt }).from(productReview).where(where).orderBy(desc(productReview.createdAt)).limit(20),
    db.select({ count: sql`count(*)::int`, average: sql`round(avg(${productReview.rating})::numeric, 1)::float` }).from(productReview).where(where)
  ]);
  return { data: rows, count: (_a = summary == null ? void 0 : summary.count) != null ? _a : 0, average: (_b = summary == null ? void 0 : summary.average) != null ? _b : null };
});

const reviews_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: reviews_get
}, Symbol.toStringTag, { value: 'Module' }));

const reviews_post = defineValidatedHandler(
  {
    params: z.object({ handle: z.string().max(160) }),
    body: z.object({ authorName: z.string().trim().min(1).max(80), rating: z.number().int().min(1).max(5), title: z.string().trim().max(120).nullish(), body: z.string().trim().max(2e3).nullish() })
  },
  async (event, { params, body }) => {
    var _a, _b, _c;
    await requirePublishableKey(event);
    await rateLimit(event, "review-submit", 5, 3600);
    const [p] = await useDb().select({ id: product.id }).from(product).where(and(eq(product.handle, params.handle), isNull(product.deletedAt), eq(product.status, "published")));
    if (!p) throw notFound("Product");
    const customer = await getCustomer(event);
    await useDb().insert(productReview).values({ productId: p.id, customerId: (_a = customer == null ? void 0 : customer.id) != null ? _a : null, authorName: body.authorName, rating: body.rating, title: (_b = body.title) != null ? _b : null, body: (_c = body.body) != null ? _c : null });
    return { ok: true, status: "pending" };
  }
);

const reviews_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: reviews_post
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$2 = defineValidatedHandler({ query: storeProductListQuerySchema }, async (event, { query }) => {
  const scope = await storeScope(event, query.regionId);
  const db = useDb();
  let collectionId;
  if (query.collection) {
    const [c] = await db.select({ id: productCollection.id }).from(productCollection).where(and(eq(productCollection.handle, query.collection), isNull(productCollection.deletedAt)));
    if (!c) return { data: [], count: 0, limit: query.limit, offset: query.offset, facets: { options: {}, price: { min: null, max: null, currencyCode: scope.currencyCode } } };
    collectionId = c.id;
  }
  let categoryIds;
  if (query.category) {
    const [c] = await db.select({ id: productCategory.id }).from(productCategory).where(and(eq(productCategory.handle, query.category), isNull(productCategory.deletedAt), eq(productCategory.isActive, true)));
    categoryIds = c ? await categoryWithDescendants(db, c.id) : ["__none__"];
  }
  const result = await listStoreProducts(db, scope, {
    limit: query.limit,
    offset: query.offset,
    q: query.q,
    collectionId,
    categoryIds,
    ids: query.ids,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    inStock: Boolean(query.inStock),
    optionValues: query.options,
    order: query.order
  });
  return { ...result, limit: query.limit, offset: query.offset };
});

const index_get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$2
}, Symbol.toStringTag, { value: 'Module' }));

const index_get = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const db = useDb();
  const regions = await db.select({ id: region.id, name: region.name, currencyCode: region.currencyCode, taxInclusive: region.taxInclusive }).from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt));
  const ids = regions.map((r) => r.id);
  const [countries, providers] = ids.length ? await Promise.all([db.select().from(regionCountry).where(inArray(regionCountry.regionId, ids)).orderBy(asc(regionCountry.name)), db.select().from(regionPaymentProvider).where(inArray(regionPaymentProvider.regionId, ids))]) : [[], []];
  const configured = await useConfiguredProviders();
  return {
    defaultRegionId: await defaultRegionId(),
    data: regions.map((r) => ({
      ...r,
      countries: countries.filter((c) => c.regionId === r.id).map(({ iso2, name }) => ({ iso2, name })),
      paymentProviders: providers.filter((p) => p.regionId === r.id && configured(p.providerId)).map((p) => p.providerId)
    }))
  };
});

const index_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get
}, Symbol.toStringTag, { value: 'Module' }));

async function handlePaymentWebhook(deps, providerId, evt) {
  var _a;
  const { db } = deps;
  const key = `webhook:${providerId}:${evt.id}`;
  const [claimed] = await db.insert(idempotencyKey).values({ key, scope: `webhook:${providerId}`, requestHash: evt.id, responseStatus: 200 }).onConflictDoNothing().returning({ key: idempotencyKey.key });
  if (!claimed) return { processed: false, reason: "duplicate" };
  if (evt.type === "ignored") return { processed: false, reason: "ignored" };
  const [session] = evt.sessionId ? await db.select().from(paymentSession).where(eq(paymentSession.id, evt.sessionId)) : evt.providerReference ? await db.select().from(paymentSession).where(sql`${paymentSession.data}->>'paymentIntentId' = ${evt.providerReference} or ${paymentSession.data}->>'reference' = ${evt.providerReference}`) : [];
  if (!session) return { processed: false, reason: "unknown_session" };
  const [collection] = await db.select().from(paymentCollection).where(eq(paymentCollection.id, session.paymentCollectionId));
  if (evt.type === "payment.failed") {
    await db.update(paymentSession).set({ status: "error" }).where(eq(paymentSession.id, session.id));
    return { processed: true };
  }
  if (evt.type === "payment.authorized" || evt.type === "payment.captured") {
    if ((collection == null ? void 0 : collection.cartId) && !collection.orderId) {
      try {
        await completeCart(deps, collection.cartId);
      } catch (err) {
        console.error(`[webhook:${providerId}] could not auto-complete cart ${collection.cartId}`, err instanceof Error ? err.message : err);
        return { processed: true, reason: "cart_not_completable" };
      }
    }
    if (evt.type === "payment.captured") await markCaptured(deps, session.id, (_a = evt.amount) != null ? _a : session.amount);
    return { processed: true };
  }
  if (evt.type === "payment.refunded") {
    const [pay] = await db.select().from(payment).where(eq(payment.paymentSessionId, session.id));
    if (pay == null ? void 0 : pay.orderId) await db.insert(orderEvent).values({ orderId: pay.orderId, type: "payment.refund_confirmed", message: `${providerId} confirmed a refund`, tone: "neutral" });
    return { processed: true };
  }
  return { processed: false };
}
async function markCaptured(deps, sessionId, amount) {
  await deps.withTx(async (tx) => {
    const [pay] = await tx.update(payment).set({ capturedAmount: amount, capturedAt: /* @__PURE__ */ new Date() }).where(and(eq(payment.paymentSessionId, sessionId), sql`${payment.capturedAmount} < ${amount}`)).returning();
    if (!(pay == null ? void 0 : pay.orderId)) return;
    await tx.update(paymentCollection).set({ capturedAmount: amount, status: "completed" }).where(eq(paymentCollection.id, pay.paymentCollectionId));
    await tx.update(order).set({ paymentStatus: "captured", paidTotal: amount }).where(eq(order.id, pay.orderId));
    await tx.insert(orderTransaction).values({ orderId: pay.orderId, paymentId: pay.id, kind: "capture", amount, currencyCode: pay.currencyCode, providerId: pay.providerId, reference: pay.providerReference });
    await tx.insert(orderEvent).values({ orderId: pay.orderId, type: "payment.captured", message: `Payment captured (${pay.providerId} webhook)`, tone: "ok" });
  });
}

const paystack_post = defineEventHandler$1(async (event) => {
  var _a, _b;
  const raw = (_a = await readRawBody(event, "utf8")) != null ? _a : "";
  let provider;
  try {
    provider = await usePaymentProvider("paystack");
  } catch {
    setResponseStatus(event, 503);
    return { code: "provider_not_configured", message: "paystack is not configured" };
  }
  const headers = Object.fromEntries(Object.entries(getRequestHeaders(event)).map(([k, v]) => [k.toLowerCase(), v]));
  const evt = await ((_b = provider.parseWebhook) == null ? void 0 : _b.call(provider, raw, headers));
  if (!evt) {
    setResponseStatus(event, 400);
    return { code: "invalid_signature", message: "Webhook signature verification failed" };
  }
  const result = await handlePaymentWebhook(useCheckoutDeps(), "paystack", evt);
  return { received: true, ...result };
});

const paystack_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: paystack_post
}, Symbol.toStringTag, { value: 'Module' }));

const stripe_post = defineEventHandler$1(async (event) => {
  var _a, _b;
  const raw = (_a = await readRawBody(event, "utf8")) != null ? _a : "";
  let provider;
  try {
    provider = await usePaymentProvider("stripe");
  } catch {
    setResponseStatus(event, 503);
    return { code: "provider_not_configured", message: "stripe is not configured" };
  }
  const headers = Object.fromEntries(Object.entries(getRequestHeaders(event)).map(([k, v]) => [k.toLowerCase(), v]));
  const evt = await ((_b = provider.parseWebhook) == null ? void 0 : _b.call(provider, raw, headers));
  if (!evt) {
    setResponseStatus(event, 400);
    return { code: "invalid_signature", message: "Webhook signature verification failed" };
  }
  const result = await handlePaymentWebhook(useCheckoutDeps(), "stripe", evt);
  return { received: true, ...result };
});

const stripe_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: stripe_post
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/renderer/payload.ts
function renderPayloadResponse(ssrContext, event) {
	return {
		body: encodeForwardSlashes(stringify(splitPayload(ssrContext).payload, ssrContext["~payloadReducers"])) ,
		statusCode: event.res.status,
		statusMessage: event.res.statusText,
		headers: {
			"content-type": "application/json;charset=utf-8" ,
			"x-powered-by": "Nuxt"
		}
	};
}
function renderPayloadJsonScript(opts) {
	const contents = opts.data ? encodeForwardSlashes(stringify(opts.data, opts.ssrContext["~payloadReducers"])) : "";
	warnOnLargePayload(opts.ssrContext, opts.data, contents.length);
	const payload = {
		"type": "application/json",
		"innerHTML": contents,
		"data-nuxt-data": appId,
		"data-ssr": !(opts.ssrContext.noSSR)
	};
	payload.id = "__NUXT_DATA__";
	if (opts.src) payload["data-src"] = opts.src;
	const config = uneval(opts.ssrContext.config);
	return [payload, { innerHTML: `window.__NUXT__={};window.__NUXT__.config=${config}` }];
}
/**
* Encode forward slashes as unicode escape sequences to prevent
* Google from treating them as internal links and trying to crawl them.
* @see https://github.com/nuxt/nuxt/issues/24175
*/
function encodeForwardSlashes(str) {
	return str.replaceAll("/", "\\u002F");
}
const PAYLOAD_SIZE_WARNING_BYTES = 102400;
const warnedPayloadURLs = /* @__PURE__ */ new Set();
function formatPayloadSize(bytes) {
	return `${(bytes / 1024).toFixed(1)} kB`;
}
function getPayloadKeySizes(data, reducers) {
	const sizes = [];
	for (const key in data) try {
		sizes.push([key, stringify(data[key], reducers).length]);
	} catch {}
	return sizes.sort((a, b) => b[1] - a[1]);
}
function warnOnLargePayload(ssrContext, data, size) {
	if (size <= PAYLOAD_SIZE_WARNING_BYTES || warnedPayloadURLs.has(ssrContext.url)) return;
	warnedPayloadURLs.add(ssrContext.url);
	const keys = getPayloadKeySizes(data?.data, ssrContext["~payloadReducers"]).slice(0, 5).map(([key, keySize]) => `\`${key}\` (${formatPayloadSize(keySize)})`).join("\n  - ");
	rendererDiagnostics.NUXT_E8006({
		path: ssrContext.url,
		size: formatPayloadSize(size),
		keys: keys || void 0
	});
}
function splitPayload(ssrContext) {
	const { data, prerenderedAt, prefetchLinks, ...initial } = ssrContext.payload;
	const payload = {
		data,
		prerenderedAt
	};
	if (prefetchLinks?.length) payload.prefetchLinks = prefetchLinks;
	return {
		initial: {
			...initial,
			prerenderedAt
		},
		payload
	};
}

// src/runtime/server/renderer/index.ts
const HAS_APP_TELEPORTS = !!(appTeleportAttrs.id);
const APP_TELEPORT_OPEN_TAG = HAS_APP_TELEPORTS ? `<${appTeleportTag}${propsToString(appTeleportAttrs)}>` : "";
const APP_TELEPORT_CLOSE_TAG = HAS_APP_TELEPORTS ? `</${appTeleportTag}>` : "";
const PAYLOAD_URL_RE = /^[^?]*\/_payload.json(?:\?.*)?$/ ;
const PAYLOAD_FILENAME = "_payload.json" ;
/**
* Create a Nuxt SSR renderer, returning a web-standard handler for the requests a Nuxt
* app serves from its pages.
*
* Everything the renderer reads belongs to the renderer it was created for, so a bundle
* may create as many as it needs. Pass an instance from `createRendererInstance()` to
* render against the artifacts already loaded for another renderer.
*/
function createNuxtRenderer(optionsOrInstance) {
	const instance = "getRenderer" in optionsOrInstance ? optionsOrInstance : createRendererInstance(optionsOrInstance);
	return { fetch: (event) => fetch$1(instance, event) };
}
function fetch$1(instance, event) {
	const runtime = instance.options;
	if (runtime.renderIsland && event.url.pathname.startsWith("/__nuxt_island/")) return Promise.resolve(runtime.renderIsland(event));
	const isErrorRoute = event.url.pathname.startsWith("/__nuxt_error");
	if (isErrorRoute && !getRequestState(event)?.["~rendering-error"]) {
		return Promise.reject(runtime.createError({
			status: 404,
			statusText: "Page Not Found: /__nuxt_error"
		}));
	}
	const ssrError = isErrorRoute ? getQuery(event.url.href) : null;
	const render = () => renderRoute(instance, event, ssrError).then((response) => returnRenderResponse(runtime, event, response));
	const rendering = render();
	return rendering;
}
async function renderRoute(instance, event, ssrError) {
	const runtime = instance.options;
	const hooks = runtime.hooks();
	const hookEvent = appEvent(event);
	runtime.prerender?.payloadCache;
	const ssrContext = createSSRContext(runtime, event);
	ssrContext.head.push(appHead);
	if (ssrError) {
		const status = ssrError.status || ssrError.statusCode;
		if (status) ssrError.status = ssrError.statusCode = Number.parseInt(status);
		if (typeof ssrError.data === "string") try {
			ssrError.data = destr(ssrError.data);
		} catch {}
		if (typeof ssrError.cause === "string") ssrError.cause = destr(ssrError.cause);
		setSSRError(ssrContext, ssrError);
	}
	const routeOptions = runtime.getRouteRules(event);
	const NO_SCRIPTS = !!routeOptions.noScripts;
	if (routeOptions.ssr === false && true) ssrContext.noSSR = true;
	const _PAYLOAD_EXTRACTION = !ssrContext.noSSR && !ssrError && !!((routeOptions.isr || routeOptions.cache));
	const _PAYLOAD_INLINE = !_PAYLOAD_EXTRACTION || NUXT_PAYLOAD_INLINE;
	const isRenderingPayload = (_PAYLOAD_EXTRACTION || routeOptions.prerender) && PAYLOAD_URL_RE.test(ssrContext.url);
	if (isRenderingPayload) {
		ssrContext.url = payloadRequestToRoute(ssrContext.url, PAYLOAD_FILENAME);
		event.url = withRequestPath(event.url, ssrContext.url);
		getPayloadCacheKey(ssrContext.url);
	}
	const payloadURL = _PAYLOAD_EXTRACTION ? buildPayloadURL(ssrContext) : void 0;
	const renderer = await instance.getRenderer(ssrContext);
	const canStream = NUXT_SSR_STREAMING;
	const renderRouteContext = {
		canStream,
		prefersStream: false
	};
	await hooks.callHook("render:route", renderRouteContext, { event: hookEvent });
	const _rendered = await (renderer.renderToString(ssrContext)).catch(async (error) => {
		if ((ssrContext["~renderResponse"] || ssrContext._renderResponse) && error.message === "skipping render") return {};
		const _err = !ssrError && ssrContext.payload?.error || error;
		await ssrContext.nuxt?.hooks.callHook("app:error", _err);
		throw _err;
	});
	const [entryInlinedStyles, componentInlinedStyles] = [[], []];
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult: _rendered
	});
	if (ssrContext["~renderResponse"] || ssrContext._renderResponse) return ssrContext["~renderResponse"] || ssrContext._renderResponse;
	if (ssrContext.payload?.error && !ssrError) throw ssrContext.payload.error;
	if (isRenderingPayload) {
		const response = renderPayloadResponse(ssrContext, event);
		return response;
	}
	if (!ssrError && !ssrContext.error) runtime.onRenderSuccess?.(event);
	const { styles, scripts } = getRequestDependencies(ssrContext, renderer.rendererContext);
	pushNoScriptsHints(ssrContext, NO_SCRIPTS);
	if (_PAYLOAD_EXTRACTION && !_PAYLOAD_INLINE && !NO_SCRIPTS) ssrContext.head.push({ link: [{
		rel: "preload",
		as: "fetch",
		crossorigin: "anonymous",
		href: payloadURL
	} ] });
	if (entryInlinedStyles.length) ssrContext.head.push({ style: entryInlinedStyles });
	const link = [];
	const inlinedHrefs = [];
	for (const resource of Object.values(styles)) {
		if ("inline" in getQuery(resource.file)) continue;
		link.push({
			rel: "stylesheet",
			href: renderer.rendererContext.buildAssetsURL(resource.file),
			crossorigin: ""
		});
	}
	if (link.length) ssrContext.head.push({ link });
	if (componentInlinedStyles.length) ssrContext.head.push({ style: componentInlinedStyles });
	const dependencyOptions = {
		exclude: ssrContext["~lazyHydratedModules"]?.size ? ssrContext["~lazyHydratedModules"] : void 0,
		scripts: !NO_SCRIPTS
	};
	const excludeHrefs = new Set(link.map((l) => l.href));
	for (const href of inlinedHrefs) excludeHrefs.add(href);
	for (const id of ssrContext["~neverHydratedModules"] ?? []) {
		const file = renderer.rendererContext.manifest?.[id]?.file;
		if (file) excludeHrefs.add(renderer.rendererContext.buildAssetsURL(file));
	}
	const hints = [];
	for (const l of getPreloadLinks(ssrContext, renderer.rendererContext, dependencyOptions)) if (!excludeHrefs.has(l.href)) hints.push(l);
	for (const l of getPrefetchLinks(ssrContext, renderer.rendererContext, dependencyOptions)) if (!excludeHrefs.has(l.href)) hints.push(l);
	if (hints.length) ssrContext.head.push({ link: hints });
	if (!NO_SCRIPTS) ssrContext.head.push({ script: _PAYLOAD_INLINE ? renderPayloadJsonScript({
		ssrContext,
		data: stripInlineOnlyPayloadFields(ssrContext.payload)
	})  : renderPayloadJsonScript({
		ssrContext,
		data: splitPayload(ssrContext).initial,
		src: payloadURL
	})  }, {
		tagPosition: "bodyClose",
		tagPriority: "high"
	});
	if (!routeOptions.noScripts) {
		const tagPosition = "head";
		ssrContext.head.push({ script: Object.values(scripts).map((resource) => ({
			type: resource.module ? "module" : null,
			src: renderer.rendererContext.buildAssetsURL(resource.file),
			defer: resource.module ? null : true,
			tagPosition,
			crossorigin: ""
		})) });
	}
	const { headTags, bodyTags, bodyTagsOpen, htmlAttrs, bodyAttrs } = renderSSRHead(ssrContext.head, renderSSRHeadOptions);
	const htmlContext = {
		htmlAttrs: htmlAttrs ? [htmlAttrs] : [],
		head: normalizeChunks([headTags]),
		bodyAttrs: bodyAttrs ? [bodyAttrs] : [],
		bodyPrepend: normalizeChunks([bodyTagsOpen, ssrContext.teleports?.body]),
		body: [replaceIslandTeleports(ssrContext, _rendered.html) , APP_TELEPORT_OPEN_TAG + (HAS_APP_TELEPORTS ? joinTags([ssrContext.teleports?.[`#${appTeleportAttrs.id}`]]) : "") + APP_TELEPORT_CLOSE_TAG],
		bodyAppend: [bodyTags]
	};
	await hooks.callHook("render:html", htmlContext, { event: hookEvent });
	return {
		body: renderHTMLDocument(htmlContext),
		statusCode: event.res.status,
		statusMessage: event.res.statusText,
		headers: {
			"content-type": "text/html;charset=utf-8",
			"x-powered-by": "Nuxt"
		}
	};
}
function getPayloadCacheKey(url) {
	const { pathname, search } = new URL(url, "http://localhost");
	return (pathname === "/" ? "/" : pathname.replace(/\/$/, "")) + (search ? encodeURIComponent(search) : "") + ".json";
}
/**
* Routes served without scripts navigate with full-page loads. This emits the
* declarative navigation hints that speed those up, on both the pages served
* without scripts (a blanket rule over same-origin links) and scripted pages
* that may link to them (rules scoped to the `noScripts` route patterns):
*
* - speculation rules, so supporting browsers prefetch and prerender the
*   target ahead of the navigation;
* - when view transitions are enabled, an opt-in to same-origin cross-document
*   view transitions, animating the navigation without a client runtime (the
*   client-side `startViewTransition` plugin is not shipped).
*
* Both tags are declarative and execute no JavaScript.
*/
function pushNoScriptsHints(ssrContext, noScripts) {
	if (noScripts) pushSpeculationRulesScript(ssrContext, NUXT_PAGE_PATTERNS.length ? NUXT_PAGE_PATTERNS : ["/*"]);
	else if (NUXT_NO_SCRIPTS_PATTERNS.length) pushSpeculationRulesScript(ssrContext, NUXT_NO_SCRIPTS_PATTERNS);
	else return;
}
function pushSpeculationRulesScript(ssrContext, patterns) {
	const rules = patterns.map((href_matches) => ({
		where: { href_matches },
		eagerness: "moderate"
	}));
	ssrContext.head.push({ script: [{
		tagPosition: "head",
		type: "speculationrules",
		innerHTML: {
			prefetch: rules,
			prerender: rules
		}
	}] });
}
function buildPayloadURL(ssrContext) {
	const baseURL = ssrContext.runtimeConfig.app.cdnURL || ssrContext.runtimeConfig.app.baseURL;
	return routeToPayloadURL(baseURL, ssrContext.url, ssrContext.runtimeConfig.app.buildId, PAYLOAD_FILENAME);
}
function normalizeChunks(chunks) {
	const result = [];
	for (const _chunk of chunks) {
		const chunk = _chunk?.trim();
		if (chunk) result.push(chunk);
	}
	return result;
}
function joinTags(tags) {
	return tags.join("");
}
function joinAttrs(chunks) {
	if (chunks.length === 0) return "";
	return " " + chunks.join(" ");
}
function renderHTMLDocument(html) {
	return `<!DOCTYPE html><html${joinAttrs(html.htmlAttrs)}><head>${joinTags(html.head)}</head><body${joinAttrs(html.bodyAttrs)}>${joinTags(html.bodyPrepend)}${joinTags(html.body)}${joinTags(html.bodyAppend)}</body></html>`;
}
function stripInlineOnlyPayloadFields(payload) {
	if (!payload.prefetchLinks) return payload;
	const { prefetchLinks: _, ...rest } = payload;
	return rest;
}

const renderer = createNuxtRenderer(rendererInstance);
const handler = defineRenderHandler(async (event) => {
	const response = await renderer.fetch(toRequestEvent(event));
	for (const [name, value] of response.headers) {
		if (name === "set-cookie") continue;
		setResponseHeader(event, name, value);
	}
	return {
		body: response.body,
		statusCode: response.status,
		statusMessage: response.statusText || void 0,
		headers: createResponseHeaderRecord(event.node.res)
	};
});

const renderer$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: handler
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/dev/peer.ts
/**
* Peer checks shared by the dev-only endpoints that disclose local state.
*
* @module nuxt/internal/dev/peer
*/
/**
* Whether the connected peer is a loopback address.
*
* This inspects the TCP peer address rather than request metadata, so a
* non-browser client cannot make itself look local by choosing its `Host`,
* `Origin`, `Referer` or `Sec-Fetch-*` headers. `x-forwarded-for` is ignored on
* purpose: only the address of the socket we are actually talking to counts.
*/
function isLoopbackAddress(address) {
	if (!address) return false;
	let normalized = address.trim().toLowerCase().replace(/^\[/, "").replace(/\]$/, "");
	const zoneIndex = normalized.indexOf("%");
	if (zoneIndex !== -1) normalized = normalized.slice(0, zoneIndex);
	if (normalized.startsWith("::ffff:")) normalized = normalized.slice(7);
	if (normalized === "::1") return true;
	return /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(normalized);
}

// src/runtime/handlers/error-channel.ts
/**
* Serves the live error channel: the SSE stream, report lookups and "open in editor".
*
* Trust follows the socket, since a request's origin headers are forgeable over a direct
* connection.
*/
var error_channel_default = defineEventHandler$1(async (event) => {
	const channel = await useErrorChannel();
	const trusted = isLoopbackAddress(getRequestIP(event));
	return await channel.fetchHandler(toWebRequest(event), { trusted }) ?? new Response("Not Found", { status: 404 });
});

const errorChannel = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: error_channel_default
}, Symbol.toStringTag, { value: 'Module' }));

const expiry = defineTask({
  meta: { name: "cart:expiry", description: "Delete expired carts and release stale reservations" },
  async run() {
    return { result: { ...await expireCarts(useDb()), ...await releaseStaleReservations(useDb()) } };
  }
});

const expiry$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: expiry
}, Symbol.toStringTag, { value: 'Module' }));

const release = defineTask({
  meta: { name: "reservation:release", description: "Release checkout reservations that expired" },
  async run() {
    return { result: await releaseStaleReservations(useDb()) };
  }
});

const release$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: release
}, Symbol.toStringTag, { value: 'Module' }));

const retry = defineTask({
  meta: { name: "webhook:retry", description: "Deliver due webhook retries" },
  async run() {
    return { result: await deliverDueWebhooks(100) };
  }
});

const retry$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: retry
}, Symbol.toStringTag, { value: 'Module' }));
//# sourceMappingURL=index.mjs.map
