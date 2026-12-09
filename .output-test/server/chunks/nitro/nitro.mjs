import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { createHead as createHead$1 } from 'unhead/server';
import { isRef, toValue } from 'vue';
import { DeprecationsPlugin } from 'unhead/legacy';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin } from 'unhead/plugins';
import Bt, { Server as Server$1 } from 'node:http';
import zs, { Server } from 'node:https';
import { EventEmitter } from 'node:events';
import { Buffer as Buffer$1 } from 'node:buffer';
import { promises, existsSync } from 'node:fs';
import { resolve as resolve$1, dirname as dirname$1, join } from 'node:path';
import { createHash, randomBytes, createHmac } from 'node:crypto';
import { defineDiagnostics, createConsoleReporter } from 'nostics';
import { base64ToUint8Array, uint8ArrayToBase64, uint8ArrayToHex } from 'uint8array-extras';
import { neonConfig, Pool, neon } from '@neondatabase/serverless';
import { drizzle as drizzle$1 } from 'drizzle-orm/neon-http';
import { drizzle } from 'drizzle-orm/neon-serverless';
import { drizzle as drizzle$2 } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import ws from 'ws';
import { timestamp, text, pgTable, integer, jsonb, boolean, primaryKey, index, uniqueIndex, pgSequence } from 'drizzle-orm/pg-core';
import { ulid } from 'ulid';
import { sql, relations, and, eq, isNull, asc, inArray, desc, or, lte } from 'drizzle-orm';
import { Resend } from 'resend';
import { fileURLToPath } from 'node:url';
import { ipxFSStorage, ipxHttpStorage, createIPX, WEB_INPUT_FORMATS, createIPXFetchHandler, parseIPXURL } from 'ipx';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE$1 = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE$1 = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE$1, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE$1, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode$2(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$2(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$2(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$2(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = /* @__PURE__ */ Object.create(null);
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map(
      (_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`
    ).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/");
  }
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/") ? input : input + "/";
  }
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") {
      return input;
    }
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const nextChar = input[_base.length];
  if (nextChar && nextChar !== "/" && nextChar !== "?") {
    return input;
  }
  const trimmed = input.slice(_base.length).replace(/^\/+/, "");
  return "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery$1(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}
function joinRelativeURL(..._input) {
  const JOIN_SEGMENT_SPLIT_RE = /\/(?!\/)/;
  const input = _input.filter(Boolean);
  const segments = [];
  let segmentsDepth = 0;
  for (const i of input) {
    if (!i || i === "/") {
      continue;
    }
    for (const [sindex, s] of i.split(JOIN_SEGMENT_SPLIT_RE).entries()) {
      if (!s || s === ".") {
        continue;
      }
      if (s === "..") {
        if (segments.length === 1 && hasProtocol(segments[0])) {
          continue;
        }
        segments.pop();
        segmentsDepth--;
        continue;
      }
      if (sindex === 1 && segments[segments.length - 1]?.endsWith(":/")) {
        segments[segments.length - 1] += "/" + s;
        continue;
      }
      segments.push(s);
      segmentsDepth++;
    }
  }
  let url = segments.join("/");
  if (segmentsDepth >= 0) {
    if (input[0]?.startsWith("/") && !url.startsWith("/")) {
      url = "/" + url;
    } else if (input[0]?.startsWith("./") && !url.startsWith("./")) {
      url = "./" + url;
    }
  } else {
    url = "../".repeat(-1 * segmentsDepth) + url;
  }
  if (input[input.length - 1]?.endsWith("/") && !url.endsWith("/")) {
    url += "/";
  }
  return url;
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

const NullObject$1 = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse$2(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = new NullObject$1();
  const opt = {};
  const dec = opt.decode || decode$1;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode$1(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function o(n){throw new Error(`${n} is not implemented yet!`)}let i$1 = class i extends EventEmitter{__unenv__={};readableEncoding=null;readableEnded=true;readableFlowing=false;readableHighWaterMark=0;readableLength=0;readableObjectMode=false;readableAborted=false;readableDidRead=false;closed=false;errored=null;readable=false;destroyed=false;static from(e,t){return new i(t)}constructor(e){super();}_read(e){}read(e){}setEncoding(e){return this}pause(){return this}resume(){return this}isPaused(){return  true}unpipe(e){return this}unshift(e,t){}wrap(e){return this}push(e,t){return  false}_destroy(e,t){this.removeAllListeners();}destroy(e){return this.destroyed=true,this._destroy(e),this}pipe(e,t){return {}}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return this.destroy(),Promise.resolve()}async*[Symbol.asyncIterator](){throw o("Readable.asyncIterator")}iterator(e){throw o("Readable.iterator")}map(e,t){throw o("Readable.map")}filter(e,t){throw o("Readable.filter")}forEach(e,t){throw o("Readable.forEach")}reduce(e,t,r){throw o("Readable.reduce")}find(e,t){throw o("Readable.find")}findIndex(e,t){throw o("Readable.findIndex")}some(e,t){throw o("Readable.some")}toArray(e){throw o("Readable.toArray")}every(e,t){throw o("Readable.every")}flatMap(e,t){throw o("Readable.flatMap")}drop(e,t){throw o("Readable.drop")}take(e,t){throw o("Readable.take")}asIndexedPairs(e){throw o("Readable.asIndexedPairs")}};let l$1 = class l extends EventEmitter{__unenv__={};writable=true;writableEnded=false;writableFinished=false;writableHighWaterMark=0;writableLength=0;writableObjectMode=false;writableCorked=0;closed=false;errored=null;writableNeedDrain=false;writableAborted=false;destroyed=false;_data;_encoding="utf8";constructor(e){super();}pipe(e,t){return {}}_write(e,t,r){if(this.writableEnded){r&&r();return}if(this._data===void 0)this._data=e;else {const s=typeof this._data=="string"?Buffer$1.from(this._data,this._encoding||t||"utf8"):this._data,a=typeof e=="string"?Buffer$1.from(e,t||this._encoding||"utf8"):e;this._data=Buffer$1.concat([s,a]);}this._encoding=t,r&&r();}_writev(e,t){}_destroy(e,t){}_final(e){}write(e,t,r){const s=typeof t=="string"?this._encoding:"utf8",a=typeof t=="function"?t:typeof r=="function"?r:void 0;return this._write(e,s,a),true}setDefaultEncoding(e){return this}end(e,t,r){const s=typeof e=="function"?e:typeof t=="function"?t:typeof r=="function"?r:void 0;if(this.writableEnded)return s&&s(),this;const a=e===s?void 0:e;if(a){const u=t===s?void 0:t;this.write(a,u);}return this.writableEnded=true,this.writableFinished=true,this.emit("close"),this.emit("finish"),s&&s(),this}cork(){}uncork(){}destroy(e){return this.destroyed=true,delete this._data,this.removeAllListeners(),this}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return Promise.resolve()}};const c=class{allowHalfOpen=true;_destroy;constructor(e=new i$1,t=new l$1){Object.assign(this,e),Object.assign(this,t),this._destroy=m(e._destroy,t._destroy);}};function _(){return Object.assign(c.prototype,i$1.prototype),Object.assign(c.prototype,l$1.prototype),c}function m(...n){return function(...e){for(const t of n)t(...e);}}const g=_();class A extends g{__unenv__={};bufferSize=0;bytesRead=0;bytesWritten=0;connecting=false;destroyed=false;pending=false;localAddress="";localPort=0;remoteAddress="";remoteFamily="";remotePort=0;autoSelectFamilyAttemptedAddresses=[];readyState="readOnly";constructor(e){super();}write(e,t,r){return  false}connect(e,t,r){return this}end(e,t,r){return this}setEncoding(e){return this}pause(){return this}resume(){return this}setTimeout(e,t){return this}setNoDelay(e){return this}setKeepAlive(e,t){return this}address(){return {}}unref(){return this}ref(){return this}destroySoon(){this.destroy();}resetAndDestroy(){const e=new Error("ERR_SOCKET_CLOSED");return e.code="ERR_SOCKET_CLOSED",this.destroy(e),this}}class y extends i$1{aborted=false;httpVersion="1.1";httpVersionMajor=1;httpVersionMinor=1;complete=true;connection;socket;headers={};trailers={};method="GET";url="/";statusCode=200;statusMessage="";closed=false;errored=null;readable=false;constructor(e){super(),this.socket=this.connection=e||new A;}get rawHeaders(){const e=this.headers,t=[];for(const r in e)if(Array.isArray(e[r]))for(const s of e[r])t.push(r,s);else t.push(r,e[r]);return t}get rawTrailers(){return []}setTimeout(e,t){return this}get headersDistinct(){return p(this.headers)}get trailersDistinct(){return p(this.trailers)}}function p(n){const e={};for(const[t,r]of Object.entries(n))t&&(e[t]=(Array.isArray(r)?r:[r]).filter(Boolean));return e}class w extends l$1{statusCode=200;statusMessage="";upgrading=false;chunkedEncoding=false;shouldKeepAlive=false;useChunkedEncodingByDefault=false;sendDate=false;finished=false;headersSent=false;strictContentLength=false;connection=null;socket=null;req;_headers={};constructor(e){super(),this.req=e;}assignSocket(e){e._httpMessage=this,this.socket=e,this.connection=e,this.emit("socket",e),this._flush();}_flush(){this.flushHeaders();}detachSocket(e){}writeContinue(e){}writeHead(e,t,r){e&&(this.statusCode=e),typeof t=="string"&&(this.statusMessage=t,t=void 0);const s=r||t;if(s&&!Array.isArray(s))for(const a in s)this.setHeader(a,s[a]);return this.headersSent=true,this}writeProcessing(){}setTimeout(e,t){return this}appendHeader(e,t){e=e.toLowerCase();const r=this._headers[e],s=[...Array.isArray(r)?r:[r],...Array.isArray(t)?t:[t]].filter(Boolean);return this._headers[e]=s.length>1?s:s[0],this}setHeader(e,t){return this._headers[e.toLowerCase()]=t,this}setHeaders(e){for(const[t,r]of Object.entries(e))this.setHeader(t,r);return this}getHeader(e){return this._headers[e.toLowerCase()]}getHeaders(){return this._headers}getHeaderNames(){return Object.keys(this._headers)}hasHeader(e){return e.toLowerCase()in this._headers}removeHeader(e){delete this._headers[e.toLowerCase()];}addTrailers(e){}flushHeaders(){}writeEarlyHints(e,t){typeof t=="function"&&t();}}const E=(()=>{const n=function(){};return n.prototype=Object.create(null),n})();function R(n={}){const e=new E,t=Array.isArray(n)||H(n)?n:Object.entries(n);for(const[r,s]of t)if(s){if(e[r]===void 0){e[r]=s;continue}e[r]=[...Array.isArray(e[r])?e[r]:[e[r]],...Array.isArray(s)?s:[s]];}return e}function H(n){return typeof n?.entries=="function"}function v(n={}){if(n instanceof Headers)return n;const e=new Headers;for(const[t,r]of Object.entries(n))if(r!==void 0){if(Array.isArray(r)){for(const s of r)e.append(t,String(s));continue}e.set(t,String(r));}return e}const S=new Set([101,204,205,304]);async function b(n,e){const t=new y,r=new w(t);t.url=e.url?.toString()||"/";let s;if(!t.url.startsWith("/")){const d=new URL(t.url);s=d.host,t.url=d.pathname+d.search+d.hash;}t.method=e.method||"GET",t.headers=R(e.headers||{}),t.headers.host||(t.headers.host=e.host||s||"localhost"),t.connection.encrypted=t.connection.encrypted||e.protocol==="https",t.body=e.body||null,t.__unenv__=e.context,await n(t,r);let a=r._data;(S.has(r.statusCode)||t.method.toUpperCase()==="HEAD")&&(a=null,delete r._headers["content-length"]);const u={status:r.statusCode,statusText:r.statusMessage,headers:r._headers,body:a};return t.destroy(),r.destroy(),u}async function C$1(n,e,t={}){try{const r=await b(n,{url:e,...t});return new Response(r.body,{status:r.status,statusText:r.statusText,headers:v(r.headers)})}catch(r){return new Response(r.toString(),{status:Number.parseInt(r.statusCode||r.code)||500,statusText:r.statusText})}}

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError$3(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError(error) ? error : createError$3(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}

function parse$1(multipartBodyBuffer, boundary) {
  let lastline = "";
  let state = 0 /* INIT */;
  let buffer = [];
  const allParts = [];
  let currentPartHeaders = [];
  for (let i = 0; i < multipartBodyBuffer.length; i++) {
    const prevByte = i > 0 ? multipartBodyBuffer[i - 1] : null;
    const currByte = multipartBodyBuffer[i];
    const newLineChar = currByte === 10 || currByte === 13;
    if (!newLineChar) {
      lastline += String.fromCodePoint(currByte);
    }
    const newLineDetected = currByte === 10 && prevByte === 13;
    if (0 /* INIT */ === state && newLineDetected) {
      if ("--" + boundary === lastline) {
        state = 1 /* READING_HEADERS */;
      }
      lastline = "";
    } else if (1 /* READING_HEADERS */ === state && newLineDetected) {
      if (lastline.length > 0) {
        const i2 = lastline.indexOf(":");
        if (i2 > 0) {
          const name = lastline.slice(0, i2).toLowerCase();
          const value = lastline.slice(i2 + 1).trim();
          currentPartHeaders.push([name, value]);
        }
      } else {
        state = 2 /* READING_DATA */;
        buffer = [];
      }
      lastline = "";
    } else if (2 /* READING_DATA */ === state) {
      if (lastline.length > boundary.length + 4) {
        lastline = "";
      }
      if ("--" + boundary === lastline) {
        const j = buffer.length - lastline.length;
        const part = buffer.slice(0, j - 1);
        allParts.push(process$1(part, currentPartHeaders));
        buffer = [];
        currentPartHeaders = [];
        lastline = "";
        state = 3 /* READING_PART_SEPARATOR */;
      } else {
        buffer.push(currByte);
      }
      if (newLineDetected) {
        lastline = "";
      }
    } else if (3 /* READING_PART_SEPARATOR */ === state && newLineDetected) {
      state = 1 /* READING_HEADERS */;
    }
  }
  return allParts;
}
function process$1(data, headers) {
  const dataObj = {};
  const contentDispositionHeader = headers.find((h) => h[0] === "content-disposition")?.[1] || "";
  for (const i of contentDispositionHeader.split(";")) {
    const s = i.split("=");
    if (s.length !== 2) {
      continue;
    }
    const key = (s[0] || "").trim();
    if (key === "name" || key === "filename") {
      const _value = (s[1] || "").trim().replace(/"/g, "");
      dataObj[key] = Buffer.from(_value, "latin1").toString("utf8");
    }
  }
  const contentType = headers.find((h) => h[0] === "content-type")?.[1] || "";
  if (contentType) {
    dataObj.type = contentType;
  }
  dataObj.data = Buffer.from(data);
  return dataObj;
}

function getQuery(event) {
  return getQuery$1(event.path || "");
}
function getRouterParams(event, opts = {}) {
  let params = event.context.params || {};
  if (opts.decode) {
    params = { ...params };
    for (const key in params) {
      params[key] = decode$2(params[key]);
    }
  }
  return params;
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$3({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
const getHeader = getRequestHeader;
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const _header = event.node.req.headers["x-forwarded-host"];
    const xForwardedHost = (_header || "").split(",").shift()?.trim();
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}
function toWebRequest(event) {
  return event.web?.request || new Request(getRequestURL(event), {
    // @ts-ignore Undici option
    duplex: "half",
    method: event.method,
    headers: event.headers,
    body: getRequestWebStream(event)
  });
}
function getRequestIP(event, opts = {}) {
  if (event.context.clientAddress) {
    return event.context.clientAddress;
  }
  if (opts.xForwardedFor) {
    const xForwardedFor = getRequestHeader(event, "x-forwarded-for")?.split(",").shift()?.trim();
    if (xForwardedFor) {
      return xForwardedFor;
    }
  }
  if (event.node.req.socket.remoteAddress) {
    return event.node.req.socket.remoteAddress;
  }
}

const RawBodySymbol = Symbol.for("h3RawBody");
const ParsedBodySymbol = Symbol.for("h3ParsedBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      if (_resolved instanceof FormData) {
        return new Response(_resolved).bytes().then((uint8arr) => Buffer.from(uint8arr));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(
    String(event.node.req.headers["transfer-encoding"] ?? "")
  )) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
async function readBody(event, options = {}) {
  const request = event.node.req;
  if (hasProp(request, ParsedBodySymbol)) {
    return request[ParsedBodySymbol];
  }
  const contentType = request.headers["content-type"] || "";
  const body = await readRawBody(event);
  let parsed;
  if (contentType === "application/json") {
    parsed = _parseJSON(body, options.strict ?? true);
  } else if (contentType.startsWith("application/x-www-form-urlencoded")) {
    parsed = _parseURLEncodedBody(body);
  } else if (contentType.startsWith("text/")) {
    parsed = body;
  } else {
    parsed = _parseJSON(body, options.strict ?? false);
  }
  request[ParsedBodySymbol] = parsed;
  return parsed;
}
async function readMultipartFormData(event) {
  const contentType = getRequestHeader(event, "content-type");
  if (!contentType || !contentType.startsWith("multipart/form-data")) {
    return;
  }
  const boundary = contentType.match(/boundary=([^;]*)(;|$)/i)?.[1];
  if (!boundary) {
    return;
  }
  const body = await readRawBody(event, false);
  if (!body) {
    return;
  }
  return parse$1(body, boundary);
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}
function _parseJSON(body = "", strict) {
  if (!body) {
    return void 0;
  }
  try {
    return destr(body, { strict });
  } catch {
    throw createError$3({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid JSON body"
    });
  }
}
function _parseURLEncodedBody(body) {
  const form = new URLSearchParams(body);
  const parsedForm = /* @__PURE__ */ Object.create(null);
  for (const [key, value] of form.entries()) {
    if (hasProp(parsedForm, key)) {
      if (!Array.isArray(parsedForm[key])) {
        parsedForm[key] = [parsedForm[key]];
      }
      parsedForm[key].push(value);
    } else {
      parsedForm[key] = value;
    }
  }
  return parsedForm;
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function parseCookies(event) {
  return parse$2(event.node.req.headers.cookie || "");
}
function getCookie$2(event, name) {
  return parseCookies(event)[name];
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
function appendResponseHeader(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
const noop = () => {
};
function writeEarlyHints(event, hints, cb = noop) {
  if (!event.node.res.socket) {
    cb();
    return;
  }
  if (typeof hints === "string" || Array.isArray(hints)) {
    hints = { link: hints };
  }
  if (hints.link) {
    hints.link = Array.isArray(hints.link) ? hints.link : hints.link.split(",");
  }
  const headers = Object.entries(hints).map(
    (e) => [e[0].toLowerCase(), e[1]]
  );
  if (headers.length === 0) {
    cb();
    return;
  }
  let hint = "HTTP/1.1 103 Early Hints";
  if (hints.link) {
    hint += `\r
Link: ${hints.link.join(", ")}`;
  }
  for (const [header, value] of headers) {
    if (header === "link") {
      continue;
    }
    hint += `\r
${header}: ${value}`;
  }
  if (event.node.res.socket) {
    event.node.res.socket.write(
      `${hint}\r
\r
`,
      "utf8",
      cb
    );
  } else {
    cb();
  }
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "accept-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event, { host: target.startsWith("/") }),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$3({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event, opts) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name) || name === "host" && opts?.host) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event, {
        host: typeof req === "string" && req.startsWith("/")
      }),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    const entries = Array.isArray(input) ? input : typeof input.entries === "function" ? input.entries() : Object.entries(input);
    for (const [key, value] of entries) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

class H3Event {
  "__is_event__" = true;
  // Context
  node;
  // Node
  web;
  // Web
  context = {};
  // Shared
  // Request
  _method;
  _path;
  _headers;
  _requestBody;
  // Response
  _handled = false;
  // Hooks
  _onBeforeResponseCalled;
  _onAfterResponseCalled;
  constructor(req, res) {
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler$1(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler$1;
function isEventHandler(input) {
  return hasProp(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _rawReqUrl = event.node.req.url || "/";
    const _reqPath = _decodePath(event._path || _rawReqUrl);
    event._path = _reqPath;
    const _needsRawUrl = _reqPath !== _rawReqUrl;
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _needsRawUrl ? layer.route.length > 1 ? _rawReqUrl.slice(layer.route.length) || "/" : _rawReqUrl : _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$3({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$3(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
  }
  throw createError$3({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function _decodePath(url) {
  const qIndex = url.indexOf("?");
  const path = qIndex === -1 ? url : url.slice(0, qIndex);
  const query = qIndex === -1 ? "" : url.slice(qIndex);
  const decodedPath = path.includes("%25") ? decodePath(path.replace(/%25/g, "%2525")) : decodePath(path);
  return decodedPath + query;
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$3({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$3({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$3(_error);
      if (!isError(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}
function fromWebHandler(handler) {
  return eventHandler((event) => handler(toWebRequest(event), event.context));
}

function flatHooks$1(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks$1(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask$1 = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller$1(hooks, args) {
  const name = args.shift();
  const task = createTask$1(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller$1(hooks, args) {
  const name = args.shift();
  const task = createTask$1(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith$1(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

let Hookable$1 = class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks$1(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks$1(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller$1, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller$1, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith$1(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith$1(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith$1(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
};
function createHooks$1() {
  return new Hookable$1();
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  if (value instanceof FormData || value instanceof URLSearchParams) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (contentType === "text/event-stream") {
    return "stream";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks$1(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks$1(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) {
        context.options.headers = new Headers(
          context.options.headers || {}
          /* compat */
        );
      }
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") {
          context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(
            context.options.body
          ).toString() : JSON.stringify(context.options.body);
        }
        if (!contentType) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks$1(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks$1(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks$1(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new Bt.Agent(agentOptions);
  const httpsAgent = new zs.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch$1 = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
createFetch({ fetch: fetch$1, Headers: Headers$1, AbortController: AbortController$1 });

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c) => c.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}

const storageKeyProperties = [
  "has",
  "hasItem",
  "get",
  "getItem",
  "getItemRaw",
  "set",
  "setItem",
  "setItemRaw",
  "del",
  "remove",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
const nonItemKeyProperties = /* @__PURE__ */ new Set([
  "getKeys",
  "clear",
  "mount",
  "unmount"
]);
function prefixStorage(storage, base) {
  if (base?.includes("?")) {
    throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
  }
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const itemKey = (key) => {
    if (!normalizeKey$1(key)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return base + key;
  };
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = nonItemKeyProperties.has(property) ? (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    ) : async (key = "", ...args) => (
      // @ts-ignore
      storage[property](itemKey(key), ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  nsStorage.keys = nsStorage.getKeys;
  nsStorage.getItems = async (items, commonOptions) => {
    const prefixedItems = items.map(
      (item) => typeof item === "string" ? itemKey(item) : { ...item, key: itemKey(item.key) }
    );
    const results = await storage.getItems(prefixedItems, commonOptions);
    return results.map((entry) => ({
      key: entry.key.slice(base.length),
      value: entry.value
    }));
  };
  nsStorage.setItems = async (items, commonOptions) => {
    const prefixedItems = items.map((item) => ({
      key: itemKey(item.key),
      value: item.value,
      options: item.options
    }));
    return storage.setItems(prefixedItems, commonOptions);
  };
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
  return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base) {
  if (base) {
    return key.startsWith(base) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const normalizeItemKey = (key) => {
    const normalizedKey = normalizeKey$1(key);
    if (!normalizedKey || hasDotSegment(normalizedKey)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return normalizedKey;
  };
  const normalizeBase = (base) => {
    const normalizedBase = normalizeBaseKey(base);
    if (hasDotSegment(normalizedBase)) {
      throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
    }
    return normalizedBase;
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeItemKey(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    async hasItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    async getItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    async getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    async getItemRaw(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    async setMeta(key, value, opts = {}) {
      return this.setItem(normalizeItemKey(key) + "$", value, opts);
    },
    async removeMeta(key, opts = {}) {
      return this.removeItem(normalizeItemKey(key) + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBase(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base)
      );
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBase(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBase(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]?.();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {

};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
};

const assets$1 = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError$2(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(err, createError$2);
  }
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError$2(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError$2(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding ?? null).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore, maxDepth) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        if (maxDepth === void 0 || maxDepth > 0) {
          const dirFiles = await readdirRecursive(
            entryPath,
            ignore,
            maxDepth === void 0 ? void 0 : maxDepth - 1
          );
          files.push(...dirFiles.map((f) => entry.name + "/" + f));
        }
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$1(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError$2(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    flags: {
      maxDepth: true
    },
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys(_base, topts) {
      return readdirRecursive(r("."), opts.ignore, topts?.maxDepth);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const fastHash = /*@__PURE__*/ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
const algorithm = "sha256";
const encoding = "base64url";
function digest(data) {
	if (fastHash) return fastHash(algorithm, data, encoding);
	const h = createHash(algorithm).update(data);
	return globalThis.process?.versions?.webcontainer ? h.digest().toString(encoding) : h.digest(encoding);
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
function serialize$1(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize$1(value)).replace(/[-_]/g, "").slice(0, 10);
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

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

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
    "buildId": "141ff124-7258-4027-b939-aabacf5c93e8",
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
      "/wishlist": {
        "ssr": false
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
      "/_nuxt/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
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
      "secure": true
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
      "dir": "../public"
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

function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) {
      throw new Error("Context conflict");
    }
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    if (_AsyncLocalStorage) {
      als = new _AsyncLocalStorage();
    } else {
      console.warn("[unctx] `AsyncLocalStorage` is not provided.");
    }
  }
  const _getCurrentInstance = () => {
    if (als) {
      const instance = als.getStore();
      if (instance !== void 0) {
        return instance;
      }
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) {
        throw new Error("Context is not available");
      }
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance();
    },
    set: (instance, replace) => {
      if (!replace) {
        checkConflict(instance);
      }
      currentInstance = instance;
      isSingleton = true;
    },
    unset: () => {
      currentInstance = void 0;
      isSingleton = false;
    },
    call: (instance, callback) => {
      checkConflict(instance);
      currentInstance = instance;
      try {
        return als ? als.run(instance, callback) : callback();
      } finally {
        if (!isSingleton) {
          currentInstance = void 0;
        }
      }
    },
    async callAsync(instance, callback) {
      currentInstance = instance;
      const onRestore = () => {
        currentInstance = instance;
      };
      const onLeave = () => currentInstance === instance ? onRestore : void 0;
      asyncHandlers.add(onLeave);
      try {
        const r = als ? als.run(instance, callback) : callback();
        if (!isSingleton) {
          currentInstance = void 0;
        }
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return {
    get(key, opts = {}) {
      if (!contexts[key]) {
        contexts[key] = createContext({ ...defaultOpts, ...opts });
      }
      return contexts[key];
    }
  };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());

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
    return path.includes("?") ? withQuery(to, getQuery$1(path)) : to;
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
  createRouter$1({ routes: config.nitro.routeRules })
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
        throw createError$3({ statusCode: 400 });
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
      return withQuery(to, getQuery$1(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError$3({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError$3({ statusCode: 400 });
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
	if (DOT_SEGMENT_RE.test(queryIndex === -1 ? event.path : event.path.slice(0, queryIndex))) throw createError$3({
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
const NUXT_PAGE_PATTERNS = ["/admin/products/import","/admin/products/new","/admin/promotions/new","/admin/settings/locations","/admin/settings/payments","/admin/settings/product-types","/admin/settings/profile","/admin/settings/publishable-keys","/admin/settings/regions","/admin/settings/return-reasons","/admin/settings/sales-channels","/admin/settings/secret-keys","/admin/settings/store","/admin/settings/tax-regions","/admin/settings/users","/admin/settings/webhooks","/admin/settings/workflows","/account/orders/:id","/admin/customers/:id","/admin/orders/:id","/admin/price-lists/:id","/admin/products/:id","/admin/promotions/:id","/order/confirmed/:id","/account/login","/account/register","/admin/_kit","/admin/analytics","/admin/categories","/admin/collections","/admin/customers","/admin/draft-orders","/admin/exchanges","/admin/gift-cards","/admin/inventory","/admin/invite","/admin/login","/admin/orders","/admin/price-lists","/admin/products","/admin/promotions","/admin/returns","/admin/reviews","/admin/settings","/order/lookup","/collections/:handle","/products/:handle","/categories/*","/about","/account","/admin","/cart","/checkout","/collections","/shop","/wishlist","/"];
const NUXT_PAYLOAD_INLINE = false;
const NUXT_SSR_STREAMING = false;
const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"}],"link":[{"rel":"preconnect","href":"https://fonts.googleapis.com"},{"rel":"preconnect","href":"https://fonts.gstatic.com","crossorigin":""},{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"}],"style":[],"script":[],"noscript":[],"htmlAttrs":{"lang":"en"}};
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
	let errorCause;
	if (isJsonRequest(event)) {
		return;
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: false
	});
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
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
		...errorCause !== void 0
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		const { template } = await import('../_/error-template.mjs');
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
	return send(event, html);
};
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
  function defaultNitroErrorHandler(error, event) {
    const res = defaultHandler(error, event);
    setResponseHeaders(event, res.headers);
    setResponseStatus(event, res.status, res.statusText);
    return send(event, JSON.stringify(res.body, null, 2));
  }
);
function defaultHandler(error, event, opts) {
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
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.method}] ${url}
`, error);
  }
  const headers = {
    "content-type": "application/json",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  setResponseStatus(event, statusCode, statusMessage);
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    statusCode,
    statusMessage,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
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
		matcher = toRouteMatcher(createRouter$1({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu({}, ...matchAllRouteRules((path) => getMatcher().matchAll(normalizeRouteRulePath(path)), path).reverse());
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

/**
* E8xxx
* Nitro server runtime (dev server) diagnostics, sharing the range with the
* SSR renderer.
*/
const docsBase = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const serverDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase,
	reporters: [/* @__PURE__ */ createConsoleReporter(void 0)],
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

// ../nuxt/src/app/error.ts
const NUXT_ERROR_SIGNATURE$1 = "__nuxt_error";

// src/runtime/utils/paths.ts
function baseURL() {
	return useRuntimeConfig$1().app.baseURL;
}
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
	const nuxtError = createError$3(error ?? {});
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

function flatHooks(configHooks, hooks = {}, parentName) {
	for (const key in configHooks) {
		const subHook = configHooks[key];
		const name = parentName ? `${parentName}:${key}` : key;
		if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
		else if (typeof subHook === "function") hooks[name] = subHook;
	}
	return hooks;
}
const createTask = /* @__PURE__ */ (() => {
	if (console.createTask) return console.createTask;
	const defaultTask = { run: (fn) => fn() };
	return () => defaultTask;
})();
function callHooks(hooks, args, startIndex, task) {
	for (let i = startIndex; i < hooks.length; i += 1) try {
		const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
		if (result && typeof result.then === "function") return Promise.resolve(result).then(() => callHooks(hooks, args, i + 1, task));
	} catch (error) {
		return Promise.reject(error);
	}
}
function serialTaskCaller(hooks, args, name) {
	if (hooks.length > 0) return callHooks(hooks, args, 0, createTask(name));
}
function parallelTaskCaller(hooks, args, name) {
	if (hooks.length > 0) {
		const task = createTask(name);
		return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
	}
}
function callEachWith(callbacks, arg0) {
	for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
	_hooks;
	_before;
	_after;
	_deprecatedHooks;
	_deprecatedMessages;
	constructor() {
		this._hooks = {};
		this._before = void 0;
		this._after = void 0;
		this._deprecatedMessages = void 0;
		this._deprecatedHooks = {};
		this.hook = this.hook.bind(this);
		this.callHook = this.callHook.bind(this);
		this.callHookWith = this.callHookWith.bind(this);
	}
	hook(name, function_, options = {}) {
		if (!name || typeof function_ !== "function") return () => {};
		const originalName = name;
		let dep;
		while (this._deprecatedHooks[name]) {
			dep = this._deprecatedHooks[name];
			name = dep.to;
		}
		if (dep && !options.allowDeprecated) {
			let message = dep.message;
			if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
			if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
			if (!this._deprecatedMessages.has(message)) {
				console.warn(message);
				this._deprecatedMessages.add(message);
			}
		}
		if (!function_.name) try {
			Object.defineProperty(function_, "name", {
				get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
				configurable: true
			});
		} catch {}
		this._hooks[name] = this._hooks[name] || [];
		this._hooks[name].push(function_);
		return () => {
			if (function_) {
				this.removeHook(name, function_);
				function_ = void 0;
			}
		};
	}
	hookOnce(name, function_) {
		let _unreg;
		let _function = (...arguments_) => {
			if (typeof _unreg === "function") _unreg();
			_unreg = void 0;
			_function = void 0;
			return function_(...arguments_);
		};
		_unreg = this.hook(name, _function);
		return _unreg;
	}
	removeHook(name, function_) {
		const hooks = this._hooks[name];
		if (hooks) {
			const index = hooks.indexOf(function_);
			if (index !== -1) hooks.splice(index, 1);
			if (hooks.length === 0) this._hooks[name] = void 0;
		}
	}
	clearHook(name) {
		this._hooks[name] = void 0;
	}
	deprecateHook(name, deprecated) {
		this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
		const _hooks = this._hooks[name] || [];
		this._hooks[name] = void 0;
		for (const hook of _hooks) this.hook(name, hook);
	}
	deprecateHooks(deprecatedHooks) {
		for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
	}
	addHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
		return () => {
			for (const unreg of removeFns) unreg();
			removeFns.length = 0;
		};
	}
	removeHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		for (const key in hooks) this.removeHook(key, hooks[key]);
	}
	removeAllHooks() {
		this._hooks = {};
	}
	callHook(name, ...args) {
		return this.callHookWith(serialTaskCaller, name, args);
	}
	callHookParallel(name, ...args) {
		return this.callHookWith(parallelTaskCaller, name, args);
	}
	callHookWith(caller, name, args) {
		const event = this._before || this._after ? {
			name,
			args,
			context: {}
		} : void 0;
		if (this._before) callEachWith(this._before, event);
		const result = caller(this._hooks[name] ? [...this._hooks[name]] : [], args, name);
		if (result instanceof Promise) return result.finally(() => {
			if (this._after && event) callEachWith(this._after, event);
		});
		if (this._after && event) callEachWith(this._after, event);
		return result;
	}
	beforeEach(function_) {
		this._before = this._before || [];
		this._before.push(function_);
		return () => {
			if (this._before !== void 0) {
				const index = this._before.indexOf(function_);
				if (index !== -1) this._before.splice(index, 1);
			}
		};
	}
	afterEach(function_) {
		this._after = this._after || [];
		this._after.push(function_);
		return () => {
			if (this._after !== void 0) {
				const index = this._after.indexOf(function_);
				if (index !== -1) this._after.splice(index, 1);
			}
		};
	}
};
function createHooks() {
	return new Hookable();
}

// src/server/secret.ts
const MIN_LENGTH = 32;
const SALT = new TextEncoder().encode("nuxt");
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

/* @ts-self-types="./index.d.ts" */
function losslessJsonStringify(data) {
	try {
		if (isJson(data)) {
			let stringified = JSON.stringify(data);
			if (stringified) return stringified;
		}
	} catch {}
	throw Error("Data is not JSON serializable");
}
function jsonParse(string) {
	try {
		return JSON.parse(string);
	} catch (err) {
		throw Error("Failed parsing sealed object JSON: " + err.message);
	}
}
function isJson(val) {
	let stack = [], seen = /* @__PURE__ */ new WeakSet(), check = (val$1) => val$1 === null || typeof val$1 == "string" || typeof val$1 == "boolean" ? true : typeof val$1 == "number" ? Number.isFinite(val$1) : typeof val$1 == "object" ? seen.has(val$1) ? true : (seen.add(val$1), stack.push(val$1), true) : false;
	if (!check(val)) return false;
	for (; stack.length;) {
		let obj = stack.pop();
		if (Array.isArray(obj)) {
			let i$1 = obj.length;
			for (; i$1--;) if (!check(obj[i$1])) return false;
			continue;
		}
		let proto = Reflect.getPrototypeOf(obj);
		if (proto !== null && proto !== Object.prototype) return false;
		let keys = Reflect.ownKeys(obj), i = keys.length;
		for (; i--;) {
			let key = keys[i];
			if (typeof key != "string" || Reflect.getOwnPropertyDescriptor(obj, key)?.enumerable === false) return false;
			let val$1 = obj[key];
			if (val$1 !== void 0 && !check(val$1)) return false;
		}
	}
	return true;
}
const enc = /* @__PURE__ */ new TextEncoder(), dec = /* @__PURE__ */ new TextDecoder(), jsBase64Enabled = /* @__PURE__ */ (() => typeof Uint8Array.fromBase64 == "function" && typeof Uint8Array.prototype.toBase64 == "function" && typeof Uint8Array.prototype.toHex == "function")();
function b64ToU8(str) {
	return jsBase64Enabled ? Uint8Array.fromBase64(str, { alphabet: "base64url" }) : base64ToUint8Array(str);
}
function u8ToB64(arr) {
	return arr = arr instanceof ArrayBuffer ? new Uint8Array(arr) : arr, jsBase64Enabled ? arr.toBase64({
		alphabet: "base64url",
		omitPadding: true
	}) : uint8ArrayToBase64(arr, { urlSafe: true });
}
function u8ToHex(arr) {
	return arr = arr instanceof ArrayBuffer ? new Uint8Array(arr) : arr, jsBase64Enabled ? arr.toHex() : uint8ArrayToHex(arr);
}
const defaults = /* @__PURE__ */ Object.freeze({
	encryption: /* @__PURE__ */ Object.freeze({
		algorithm: "aes-256-cbc",
		saltBits: 256,
		iterations: 1,
		minPasswordlength: 32
	}),
	integrity: /* @__PURE__ */ Object.freeze({
		algorithm: "sha256",
		saltBits: 256,
		iterations: 1,
		minPasswordlength: 32
	}),
	ttl: 0,
	timestampSkewSec: 60,
	localtimeOffsetMsec: 0
});
const algorithms = /* @__PURE__ */ Object.freeze({
	"aes-128-ctr": /* @__PURE__ */ Object.freeze({
		keyBits: 128,
		ivBits: 128,
		name: "AES-CTR"
	}),
	"aes-256-cbc": /* @__PURE__ */ Object.freeze({
		keyBits: 256,
		ivBits: 128,
		name: "AES-CBC"
	}),
	sha256: /* @__PURE__ */ Object.freeze({
		keyBits: 256,
		ivBits: void 0,
		name: "SHA-256"
	})
}), macPrefix = "Fe26.2";
function randomBits(bits) {
	return crypto.getRandomValues(new Uint8Array(bits / 8));
}
async function generateKey(password, options) {
	if (!password || !password.length) throw Error("Empty password");
	if (!options || typeof options != "object") throw Error("Bad options");
	let algorithm = algorithms[options.algorithm];
	if (!algorithm) throw Error("Unknown algorithm: " + options.algorithm);
	let isHmac = algorithm.name === "SHA-256", id = isHmac ? {
		name: "HMAC",
		hash: algorithm.name,
		length: algorithm.keyBits
	} : {
		name: algorithm.name,
		length: algorithm.keyBits
	}, usages = isHmac ? ["sign", "verify"] : ["encrypt", "decrypt"], iv = options.iv || (algorithm.ivBits ? randomBits(algorithm.ivBits) : void 0);
	if (typeof password == "string") {
		if (password.length < options.minPasswordlength) throw Error("Password string too short (min " + options.minPasswordlength + " characters required)");
		let salt = options.salt;
		if (!salt) {
			if (!options.saltBits) throw Error("Missing salt and saltBits options");
			salt = u8ToHex(randomBits(options.saltBits));
		}
		let baseKey = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]), algorithm$1 = {
			name: "PBKDF2",
			salt: enc.encode(salt),
			iterations: options.iterations,
			hash: "SHA-1"
		};
		return {
			key: await crypto.subtle.deriveKey(algorithm$1, baseKey, id, false, usages),
			iv,
			salt
		};
	}
	if (password.length < algorithm.keyBits / 8) throw Error("Key buffer (password) too small");
	return {
		key: await crypto.subtle.importKey("raw", password.slice(), id, false, usages),
		iv,
		salt: ""
	};
}
function getEncryptParams(algorithm, key, data) {
	return [
		algorithm === "aes-128-ctr" ? {
			name: "AES-CTR",
			counter: key.iv,
			length: 128
		} : {
			name: "AES-CBC",
			iv: key.iv
		},
		key.key,
		typeof data == "string" ? enc.encode(data) : data.slice()
	];
}
async function encrypt(password, options, data) {
	let key = await generateKey(password, options), encrypted = await crypto.subtle.encrypt(...getEncryptParams(options.algorithm, key, data));
	return {
		encrypted: new Uint8Array(encrypted),
		key
	};
}
async function decrypt(password, options, data) {
	let key = await generateKey(password, options), decrypted = await crypto.subtle.decrypt(...getEncryptParams(options.algorithm, key, data));
	return dec.decode(decrypted);
}
async function hmacWithPassword(password, options, data) {
	let key = await generateKey(password, options);
	return {
		digest: u8ToB64(await crypto.subtle.sign("HMAC", key.key, enc.encode(data))),
		salt: key.salt
	};
}
function normalizePassword(password) {
	let normalized = typeof password == "string" || password instanceof Uint8Array ? {
		encryption: password,
		integrity: password
	} : password && typeof password == "object" ? "secret" in password ? {
		id: password.id,
		encryption: password.secret,
		integrity: password.secret
	} : {
		id: password.id,
		encryption: password.encryption,
		integrity: password.integrity
	} : void 0;
	if (!normalized || !normalized.encryption || normalized.encryption.length === 0 || !normalized.integrity || normalized.integrity.length === 0) throw Error("Empty password");
	return normalized;
}
async function seal$1(object, password, options) {
	let now = Date.now() + (options.localtimeOffsetMsec || 0), { id = "", encryption, integrity } = normalizePassword(password);
	if (id && !/^\w+$/.test(id)) throw Error("Invalid password id");
	let { encrypted, key } = await encrypt(encryption, options.encryption, (options.encode || losslessJsonStringify)(object)), expiration = options.ttl ? now + options.ttl : "", macBaseString = macPrefix + "*" + id + "*" + key.salt + "*" + u8ToB64(key.iv) + "*" + u8ToB64(encrypted) + "*" + expiration, mac = await hmacWithPassword(integrity, options.integrity, macBaseString);
	return macBaseString + "*" + mac.salt + "*" + mac.digest;
}
async function unseal$1(sealed, password, options) {
	let now = Date.now() + (options.localtimeOffsetMsec || 0), parts = sealed.split("*");
	if (parts.length !== 8) throw Error("Incorrect number of sealed components");
	let [prefix, passwordId, encryptionSalt, ivB64, encryptedB64, expiration, hmacSalt, hmacDigestB64] = parts;
	if (prefix !== macPrefix) throw Error("Wrong mac prefix");
	if (expiration) {
		if (!/^[1-9]\d*$/.test(expiration)) throw Error("Invalid expiration");
		if (Number.parseInt(expiration, 10) <= now - options.timestampSkewSec * 1e3) throw Error("Expired seal");
	}
	let pass;
	if (typeof password == "string" || password instanceof Uint8Array) pass = password;
	else if (typeof password == "object" && password) {
		let passwordIdKey = passwordId || "default";
		if (pass = password[passwordIdKey], !pass) throw Error("Cannot find password: " + passwordIdKey);
	}
	pass = normalizePassword(pass);
	let key = await generateKey(pass.integrity, {
		...options.integrity,
		salt: hmacSalt
	}), macBaseString = prefix + "*" + passwordId + "*" + encryptionSalt + "*" + ivB64 + "*" + encryptedB64 + "*" + expiration;
	if (!await crypto.subtle.verify("HMAC", key.key, b64ToU8(hmacDigestB64), enc.encode(macBaseString))) throw Error("Bad hmac value");
	let decryptedString = await decrypt(pass.encryption, {
		...options.encryption,
		salt: encryptionSalt,
		iv: b64ToU8(ivB64)
	}, b64ToU8(encryptedB64));
	return (options.decode || jsonParse)(decryptedString);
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
		...defaults});
}

const COOKIE_MAX_AGE_LIMIT = 3456e4;
function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
	const index = str.indexOf("=", min);
	return index < max ? index : -1;
}
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
const NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
function parse(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = decode;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === -1) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		const val = dec(valueSlice(str, eqIdx + 1, endIdx));
		if (obj[key] === void 0) obj[key] = val;
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
function decode(str) {
	if (!str.includes("%")) return str;
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
}
const cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
const cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
const domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
const pathValueRegExp = /^[\u0020-\u003A\u003C-\u007E]*$/;
const __toString = Object.prototype.toString;
function serialize(_a0, _a1, _a2) {
	const isObj = typeof _a0 === "object" && _a0 !== null;
	const options = isObj ? _a1 : _a2;
	const stringify = options?.stringify || JSON.stringify;
	const cookie = isObj ? _a0 : {
		..._a2,
		name: _a0,
		value: _a1 == void 0 ? "" : typeof _a1 === "string" ? _a1 : stringify(_a1)
	};
	const enc = options?.encode || encodeURIComponent;
	if (!cookieNameRegExp.test(cookie.name)) throw new TypeError(`argument name is invalid: ${cookie.name}`);
	const value = cookie.value ? enc(cookie.value) : "";
	if (!cookieValueRegExp.test(value)) throw new TypeError(`argument val is invalid: ${cookie.value}`);
	if (!cookie.secure) {
		if (cookie.partitioned) throw new TypeError(`Partitioned cookies must have the Secure attribute`);
		if (cookie.sameSite && String(cookie.sameSite).toLowerCase() === "none") throw new TypeError(`SameSite=None cookies must have the Secure attribute`);
		if (cookie.name.length > 9 && cookie.name.charCodeAt(0) === 95 && cookie.name.charCodeAt(1) === 95) {
			const nameLower = cookie.name.toLowerCase();
			if (nameLower.startsWith("__secure-") || nameLower.startsWith("__host-")) throw new TypeError(`${cookie.name} cookies must have the Secure attribute`);
		}
	}
	if (cookie.name.length > 7 && cookie.name.charCodeAt(0) === 95 && cookie.name.charCodeAt(1) === 95 && cookie.name.toLowerCase().startsWith("__host-")) {
		if (cookie.path !== "/") throw new TypeError(`__Host- cookies must have Path=/`);
		if (cookie.domain) throw new TypeError(`__Host- cookies must not have a Domain attribute`);
	}
	let str = cookie.name + "=" + value;
	if (cookie.maxAge !== void 0) {
		if (!Number.isInteger(cookie.maxAge)) throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
		str += "; Max-Age=" + Math.max(0, Math.min(cookie.maxAge, COOKIE_MAX_AGE_LIMIT));
	}
	if (cookie.domain) {
		if (!domainValueRegExp.test(cookie.domain)) throw new TypeError(`option domain is invalid: ${cookie.domain}`);
		str += "; Domain=" + cookie.domain;
	}
	if (cookie.path) {
		if (!pathValueRegExp.test(cookie.path)) throw new TypeError(`option path is invalid: ${cookie.path}`);
		str += "; Path=" + cookie.path;
	}
	if (cookie.expires) {
		if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) throw new TypeError(`option expires is invalid: ${cookie.expires}`);
		str += "; Expires=" + cookie.expires.toUTCString();
	}
	if (cookie.httpOnly) str += "; HttpOnly";
	if (cookie.secure) str += "; Secure";
	if (cookie.partitioned) str += "; Partitioned";
	if (cookie.priority) switch (typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0) {
		case "low":
			str += "; Priority=Low";
			break;
		case "medium":
			str += "; Priority=Medium";
			break;
		case "high":
			str += "; Priority=High";
			break;
		default: throw new TypeError(`option priority is invalid: ${cookie.priority}`);
	}
	if (cookie.sameSite) switch (typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite) {
		case true:
		case "strict":
			str += "; SameSite=Strict";
			break;
		case "lax":
			str += "; SameSite=Lax";
			break;
		case "none":
			str += "; SameSite=None";
			break;
		default: throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
	}
	return str;
}
function isDate(val) {
	return __toString.call(val) === "[object Date]";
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
	event.res.headers.append("set-cookie", serialize(name, value, {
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
	const size = serialize(name, sealed, options).length;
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
	if (typeof input === "string") return withSignature(createError$3(input));
	const { status, statusText, ...rest } = input;
	return withSignature(createError$3({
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
    webhookSigningKey: configValue(c.webhookSigningKey) || configValue(c.cronSecret) || (""),
    allowInsecureWebhooks: Boolean(c.allowInsecureWebhooks),
    emailFrom: c.emailFrom,
    allowDataUrlUploads: Boolean(c.allowDataUrlUploads),
    storeUrl: configValue(c.public.storeUrl) || "http://localhost:3000",
    publishableKey: configValue(c.public.publishableKey)
  };
}

function newId(prefix) {
  return `${prefix}_${ulid()}`;
}

const id = (prefix) => text("id").primaryKey().$defaultFn(() => newId(prefix));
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
  id: id("store"),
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
  id: id("reg"),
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
    id: id("txr"),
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
  id: id("sc"),
  name: text("name").notNull(),
  description: text("description"),
  isDisabled: boolean("is_disabled").notNull().default(false),
  ...timestamps
});
const apiKey = pgTable(
  "api_key",
  {
    id: id("apk"),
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

const PRODUCT_STATUSES = ["draft", "proposed", "published", "rejected"];
const productType = pgTable("product_type", {
  id: id("ptyp"),
  value: text("value").notNull().unique(),
  ...timestamps
});
const productTag = pgTable("product_tag", {
  id: id("ptag"),
  value: text("value").notNull().unique(),
  ...timestamps
});
const productCollection = pgTable("product_collection", {
  id: id("pcol"),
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
    id: id("pcat"),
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
    id: id("prod"),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    handle: text("handle").notNull(),
    description: text("description"),
    status: text("status", { enum: PRODUCT_STATUSES }).notNull().default("draft"),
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
    id: id("opt"),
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
    id: id("optval"),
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
    id: id("variant"),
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
    id: id("img"),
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
    id: id("rev"),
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
  id: id("pset"),
  variantId: text("variant_id").notNull().unique().references(() => productVariant.id, { onDelete: "cascade" }),
  ...timestamps
});
const priceList = pgTable("price_list", {
  id: id("plist"),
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
    id: id("price"),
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
  id: id("sloc"),
  name: text("name").notNull(),
  address: jsonb("address").$type(),
  ...timestamps
});
const inventoryItem = pgTable("inventory_item", {
  id: id("iitem"),
  variantId: text("variant_id").notNull().unique().references(() => productVariant.id, { onDelete: "cascade" }),
  sku: text("sku"),
  requiresShipping: boolean("requires_shipping").notNull().default(true),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
  ...timestamps
});
const inventoryLevel = pgTable(
  "inventory_level",
  {
    id: id("ilev"),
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
    id: id("resitem"),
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
  id: id("sp"),
  name: text("name").notNull(),
  type: text("type", { enum: ["default", "gift_card", "custom"] }).notNull().default("default"),
  ...timestamps
});
const serviceZone = pgTable("service_zone", {
  id: id("serzo"),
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
    id: id("so"),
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
    id: id("sop"),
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
    id: id("ful"),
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
    id: id("fulit"),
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
  id: id("trk"),
  fulfillmentId: text("fulfillment_id").notNull().references(() => fulfillment.id, { onDelete: "cascade" }),
  trackingNumber: text("tracking_number").notNull(),
  trackingUrl: text("tracking_url"),
  carrier: text("carrier"),
  ...timestamps
});

const customer = pgTable(
  "customer",
  {
    id: id("cus"),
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
    id: id("caddr"),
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
  id: id("cusgroup"),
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
    id: id("cart"),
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
    id: id("cali"),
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
  id: id("casm"),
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
    id: id("paycol"),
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
    id: id("payses"),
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
    id: id("pay"),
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
    id: id("order"),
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
    id: id("ordli"),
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
  id: id("ordsm"),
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
    id: id("ordtrx"),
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
    id: id("ordch"),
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
    id: id("ordver"),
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
    id: id("ordev"),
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
  id: id("rr"),
  value: text("value").notNull().unique(),
  label: text("label").notNull(),
  description: text("description"),
  ...timestamps
});
const orderReturn = pgTable(
  "return",
  {
    id: id("ret"),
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
  id: id("retitem"),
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
    id: id("exc"),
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
  id: id("excitem"),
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
    id: id("claim"),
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
  id: id("claimitem"),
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
    id: id("ref"),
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
  id: id("gift"),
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
  id: id("camp"),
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
    id: id("promo"),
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
    id: id("prorul"),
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

const USER_ROLES = ["owner", "admin", "member"];
const user = pgTable("user", {
  id: id("user"),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  role: text("role", { enum: USER_ROLES }).notNull().default("member"),
  passwordHash: text("password_hash").notNull(),
  avatarUrl: text("avatar_url"),
  lastLoginAt: ts("last_login_at"),
  ...timestamps
});
const invite = pgTable("invite", {
  id: id("invite"),
  email: text("email").notNull(),
  role: text("role", { enum: USER_ROLES }).notNull().default("member"),
  tokenHash: text("token_hash").notNull().unique(),
  invitedBy: text("invited_by"),
  expiresAt: ts("expires_at").notNull(),
  acceptedAt: ts("accepted_at"),
  ...timestamps
});

const webhookEndpoint = pgTable("webhook_endpoint", {
  id: id("wh"),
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
    id: id("whd"),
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
    id: id("audit"),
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
  id: id("noti"),
  to: text("to").notNull(),
  channel: text("channel").notNull().default("email"),
  template: text("template").notNull(),
  providerId: text("provider_id").notNull(),
  status: text("status", { enum: ["sent", "failed"] }).notNull(),
  resourceId: text("resource_id"),
  error: text("error"),
  ...timestamps
});
const rateLimit = pgTable("rate_limit", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow()
});
const domainEvent = pgTable(
  "domain_event",
  {
    id: id("evt"),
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

const schema = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  FULFILLMENT_STATUSES: FULFILLMENT_STATUSES,
  ORDER_STATUSES: ORDER_STATUSES,
  PAYMENT_COLLECTION_STATUSES: PAYMENT_COLLECTION_STATUSES,
  PAYMENT_SESSION_STATUSES: PAYMENT_SESSION_STATUSES,
  PAYMENT_STATUSES: PAYMENT_STATUSES,
  PRODUCT_STATUSES: PRODUCT_STATUSES,
  PROMOTION_RULE_ATTRIBUTES: PROMOTION_RULE_ATTRIBUTES,
  USER_ROLES: USER_ROLES,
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
  rateLimit: rateLimit,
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
  db = isNeonUrl(url) ? drizzle$1({ client: neon(url), schema }) : drizzle$2({ client: nodePool(url), schema });
  httpClients.set(url, db);
  return db;
}
async function withTx(url, fn) {
  if (!isNeonUrl(url)) return createDb(url).transaction(fn);
  if (typeof globalThis.WebSocket === "undefined") neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  try {
    const db = drizzle({ client: pool, schema });
    return await db.transaction(fn);
  } finally {
    await pool.end();
  }
}

function databaseUrl() {
  const url = useServerConfig().databaseUrl;
  if (!url) throw createError$3({ statusCode: 500, message: "DATABASE_URL is not configured" });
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

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class ApiError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    __publicField(this, "statusCode", statusCode);
    __publicField(this, "code", code);
    __publicField(this, "details", details);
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
  if (url.protocol !== "https:" && !(allowInsecure && url.protocol === "http:")) throw badRequest("Webhook URLs must use https", [{ path: "url", message: "Use https" }]);
  if (allowInsecure) return;
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  const privateHost = host === "localhost" || host.endsWith(".localhost") || host.endsWith(".internal") || host === "0.0.0.0" || host === "::1" || /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^169\.254\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host) || /^f[cd][0-9a-f]{2}:/.test(host) || /^fe80:/.test(host);
  if (privateHost) throw badRequest("Webhook URLs must be publicly reachable", [{ path: "url", message: "Private address" }]);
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

const plugins = [
  route_rules_default,
_hgr10CrcjnMeUJuQgQUdtaqMnIl4SWADOcpetrlUpak,
_xcQ0Z3by717vQBHQZ09L_IDUR00APJBDsR9wEcpKBDY,
_5bOcaqSRVvXJdfxb1c55_zeR65X2GrHx0spcCd49IIM
];

const assets = {
  "/images/casa.jpg": {
    "type": "image/jpeg",
    "etag": "\"627d-A3Y8DMgu2XtOKaAMN3nBwgeD+68\"",
    "mtime": "2026-12-09T19:37:35.080Z",
    "size": 25213,
    "path": "../public/images/casa.jpg"
  },
  "/images/casa.svg": {
    "type": "image/svg+xml",
    "etag": "\"c17b-ONPOFuAqau5ZQu3dqqO6y2tTk+E\"",
    "mtime": "2026-12-09T19:37:35.081Z",
    "size": 49531,
    "path": "../public/images/casa.svg"
  },
  "/images/parwani.jpg": {
    "type": "image/jpeg",
    "etag": "\"b2db-CsIfObm4lxYmalJo3cf1jiWep34\"",
    "mtime": "2026-12-09T19:37:35.084Z",
    "size": 45787,
    "path": "../public/images/parwani.jpg"
  },
  "/images/parwani.svg": {
    "type": "image/svg+xml",
    "etag": "\"7e6c-XyqBnCCUFcsha7S+fCnR3XP6Bes\"",
    "mtime": "2026-12-09T19:37:35.082Z",
    "size": 32364,
    "path": "../public/images/parwani.svg"
  },
  "/images/electro-we-flat.svg": {
    "type": "image/svg+xml",
    "etag": "\"34bdb-Qok9FZTlMN+B0Vh5pZQw6hHHMtg\"",
    "mtime": "2026-12-09T19:37:35.081Z",
    "size": 216027,
    "path": "../public/images/electro-we-flat.svg"
  },
  "/_nuxt/1hVrBOHM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b2-8RsnUmnak/wh6AQ2gmev/hEDJns\"",
    "mtime": "2026-12-09T19:37:35.017Z",
    "size": 690,
    "path": "../public/_nuxt/1hVrBOHM.js"
  },
  "/_nuxt/7aEGGtp3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1dcf-d9cN6/0F8RTy3FkRt6YR/k+axU0\"",
    "mtime": "2026-12-09T19:37:35.017Z",
    "size": 7631,
    "path": "../public/_nuxt/7aEGGtp3.js"
  },
  "/_nuxt/5xBx1cYa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a4-LA50lmnrRkuRXN4vr05ujedEzlE\"",
    "mtime": "2026-12-09T19:37:35.017Z",
    "size": 676,
    "path": "../public/_nuxt/5xBx1cYa.js"
  },
  "/_nuxt/Aaz17Rds.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e7-n6kbcj25bO7Cix0qEvpgRyOXEfE\"",
    "mtime": "2026-12-09T19:37:35.017Z",
    "size": 1255,
    "path": "../public/_nuxt/Aaz17Rds.js"
  },
  "/_nuxt/9VrfxKMe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2fd6-5WPlNDhWQUeplCCx/45mayJCE/o\"",
    "mtime": "2026-12-09T19:37:35.018Z",
    "size": 12246,
    "path": "../public/_nuxt/9VrfxKMe.js"
  },
  "/_nuxt/ApiKeys.OveHJktl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"97-FLwI3gHlxHa2lRwyTCw+dhGAqzc\"",
    "mtime": "2026-12-09T19:37:35.018Z",
    "size": 151,
    "path": "../public/_nuxt/ApiKeys.OveHJktl.css"
  },
  "/_nuxt/Avatar.C-gA_kv3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-D/WykpvyrlCyeRA6LTPcw3xMy7c\"",
    "mtime": "2026-12-09T19:37:35.018Z",
    "size": 180,
    "path": "../public/_nuxt/Avatar.C-gA_kv3.css"
  },
  "/_nuxt/B5qm8s7E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10a2-I8GPPJjwPPimoW2yl73fsauUKXw\"",
    "mtime": "2026-12-09T19:37:35.018Z",
    "size": 4258,
    "path": "../public/_nuxt/B5qm8s7E.js"
  },
  "/_nuxt/B8yCGa4l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a27-C4hknCX9xXSG2l2uBFmTJtE6plo\"",
    "mtime": "2026-12-09T19:37:35.019Z",
    "size": 2599,
    "path": "../public/_nuxt/B8yCGa4l.js"
  },
  "/_nuxt/BDNMzG2s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"54-MasMfSk/A98C3Gn9uIOxtFxkWNw\"",
    "mtime": "2026-12-09T19:37:35.019Z",
    "size": 84,
    "path": "../public/_nuxt/BDNMzG2s.js"
  },
  "/_nuxt/BDYkeFWD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fe9-OIOUCEUftpUwZJfynTirNRhkH8I\"",
    "mtime": "2026-12-09T19:37:35.019Z",
    "size": 4073,
    "path": "../public/_nuxt/BDYkeFWD.js"
  },
  "/_nuxt/BEa-YKxE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a5-PpRtLwDde489RFLf01gy6S5QW6I\"",
    "mtime": "2026-12-09T19:37:35.020Z",
    "size": 1957,
    "path": "../public/_nuxt/BEa-YKxE.js"
  },
  "/_nuxt/BEmiNZqF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4758-GO4eKKsIQecNaWL5e79tOxXcY+w\"",
    "mtime": "2026-12-09T19:37:35.020Z",
    "size": 18264,
    "path": "../public/_nuxt/BEmiNZqF.js"
  },
  "/_nuxt/BFMA70zN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"923-bLMSuTpOuNDgOKaOq1znNo+zzhE\"",
    "mtime": "2026-12-09T19:37:35.020Z",
    "size": 2339,
    "path": "../public/_nuxt/BFMA70zN.js"
  },
  "/_nuxt/BGKGzpnt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5e4-+hNGHRmr09Gon2m47nOIQgH3oHQ\"",
    "mtime": "2026-12-09T19:37:35.020Z",
    "size": 1508,
    "path": "../public/_nuxt/BGKGzpnt.js"
  },
  "/_nuxt/BGsxawYm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f9-5xMmcs35gKd3ldM0NF0bzzdtBeY\"",
    "mtime": "2026-12-09T19:37:35.021Z",
    "size": 249,
    "path": "../public/_nuxt/BGsxawYm.js"
  },
  "/images/electro-we.svg": {
    "type": "image/svg+xml",
    "etag": "\"34cb4-TDhT2P8KjFOHb02weysUxsAdNJU\"",
    "mtime": "2026-12-09T19:37:35.083Z",
    "size": 216244,
    "path": "../public/images/electro-we.svg"
  },
  "/_nuxt/BKi5C33V.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3aa4-uAskmZaPl2Ty++sZrUJfEj0FJEo\"",
    "mtime": "2026-12-09T19:37:35.021Z",
    "size": 15012,
    "path": "../public/_nuxt/BKi5C33V.js"
  },
  "/_nuxt/BGYeQuYC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2421-w4atSsYSShdN4ASii/X6ZNGwTHo\"",
    "mtime": "2026-12-09T19:37:35.020Z",
    "size": 9249,
    "path": "../public/_nuxt/BGYeQuYC.js"
  },
  "/images/electro-we.png": {
    "type": "image/png",
    "etag": "\"1193aa-UMavMqK7AJ72vO7IhOqvJGmYTNc\"",
    "mtime": "2026-12-09T19:37:35.087Z",
    "size": 1151914,
    "path": "../public/images/electro-we.png"
  },
  "/_nuxt/BL7UT_w2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd0-G2StKUYFcEXmexNVagyJ/MZjDVo\"",
    "mtime": "2026-12-09T19:37:35.022Z",
    "size": 3536,
    "path": "../public/_nuxt/BL7UT_w2.js"
  },
  "/_nuxt/BKuhc6mG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7dc-3Qn2jAK0FfHOXyxJodkph2ppilA\"",
    "mtime": "2026-12-09T19:37:35.021Z",
    "size": 2012,
    "path": "../public/_nuxt/BKuhc6mG.js"
  },
  "/_nuxt/BLWTBFde.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"668-psMkoKBN2333oVZaQ4sesdWHURU\"",
    "mtime": "2026-12-09T19:37:35.022Z",
    "size": 1640,
    "path": "../public/_nuxt/BLWTBFde.js"
  },
  "/_nuxt/BLtre0ug.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8df-qYXxoQDFca/1X9Z6zFbuIEL5ldg\"",
    "mtime": "2026-12-09T19:37:35.021Z",
    "size": 2271,
    "path": "../public/_nuxt/BLtre0ug.js"
  },
  "/_nuxt/BOvrxogm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16b3-06usO0V4EL8XnLNnXjLORW1dZ0Q\"",
    "mtime": "2026-12-09T19:37:35.023Z",
    "size": 5811,
    "path": "../public/_nuxt/BOvrxogm.js"
  },
  "/_nuxt/BST0dcCH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"161-eaQwsar8UevXrEpHBIsyLdziLbk\"",
    "mtime": "2026-12-09T19:37:35.022Z",
    "size": 353,
    "path": "../public/_nuxt/BST0dcCH.js"
  },
  "/_nuxt/BSv6nJPf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"199d-znbZvpuLRXlozM9zquYOHBVNdXQ\"",
    "mtime": "2026-12-09T19:37:35.023Z",
    "size": 6557,
    "path": "../public/_nuxt/BSv6nJPf.js"
  },
  "/_nuxt/BToD0eKM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"229-uvMW9zzfAvoFzHDzr3YFcQwAdbQ\"",
    "mtime": "2026-12-09T19:37:35.023Z",
    "size": 553,
    "path": "../public/_nuxt/BToD0eKM.js"
  },
  "/_nuxt/BWZm6gEG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16-FzYxTd29nY4xPkuo/7GwcK1zlQI\"",
    "mtime": "2026-12-09T19:37:35.023Z",
    "size": 22,
    "path": "../public/_nuxt/BWZm6gEG.js"
  },
  "/_nuxt/BXsL9_f8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e60-gmTh6CFrbPHC0Sz8nPh8ZlQnhlY\"",
    "mtime": "2026-12-09T19:37:35.024Z",
    "size": 15968,
    "path": "../public/_nuxt/BXsL9_f8.js"
  },
  "/_nuxt/BYHR7qqC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b7d-K4DrdTWlTfCIfBoW9r5rlaRcHWM\"",
    "mtime": "2026-12-09T19:37:35.023Z",
    "size": 2941,
    "path": "../public/_nuxt/BYHR7qqC.js"
  },
  "/_nuxt/BYV2O_6h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"139-JVgiB7Hc1PXqiVaDkwGjsowYGgw\"",
    "mtime": "2026-12-09T19:37:35.024Z",
    "size": 313,
    "path": "../public/_nuxt/BYV2O_6h.js"
  },
  "/_nuxt/BZO1_ma4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"567-dj8A1HCW2RBaRRHwEhjHu+rQDxs\"",
    "mtime": "2026-12-09T19:37:35.024Z",
    "size": 1383,
    "path": "../public/_nuxt/BZO1_ma4.js"
  },
  "/_nuxt/BcVCcaXZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e84-cy9jUAdLJtNhcNPig58CIS20uRs\"",
    "mtime": "2026-12-09T19:37:35.024Z",
    "size": 3716,
    "path": "../public/_nuxt/BcVCcaXZ.js"
  },
  "/_nuxt/Bevdzvtq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12ff-jrzg3naKcgSX2ljefsY7v2amVsE\"",
    "mtime": "2026-12-09T19:37:35.025Z",
    "size": 4863,
    "path": "../public/_nuxt/Bevdzvtq.js"
  },
  "/_nuxt/Badge.Dm9suI-G.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-vDR4SzED6OKJu6f3croqp7IWZfo\"",
    "mtime": "2026-12-09T19:37:35.024Z",
    "size": 249,
    "path": "../public/_nuxt/Badge.Dm9suI-G.css"
  },
  "/_nuxt/BfUmMsyJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"34a-OnDVagnafT8aFNRVnhH3gjltN4k\"",
    "mtime": "2026-12-09T19:37:35.025Z",
    "size": 842,
    "path": "../public/_nuxt/BfUmMsyJ.js"
  },
  "/_nuxt/Bk6FK4CD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"192-D9orcg8I5J1uhS94BpIoH07ijAE\"",
    "mtime": "2026-12-09T19:37:35.025Z",
    "size": 402,
    "path": "../public/_nuxt/Bk6FK4CD.js"
  },
  "/_nuxt/BlvvSTqs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"89e-uWGIruUmtUJ8kdBPrRsg5U+b1aM\"",
    "mtime": "2026-12-09T19:37:35.025Z",
    "size": 2206,
    "path": "../public/_nuxt/BlvvSTqs.js"
  },
  "/_nuxt/Bv5QYKLn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27c-yieaTqoJg9MQNSYtW426Uzd/p0o\"",
    "mtime": "2026-12-09T19:37:35.025Z",
    "size": 636,
    "path": "../public/_nuxt/Bv5QYKLn.js"
  },
  "/_nuxt/Bv_NGbyo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9ff-Tevr7PvKgjcwNgZZKRajiLgs7dw\"",
    "mtime": "2026-12-09T19:37:35.026Z",
    "size": 2559,
    "path": "../public/_nuxt/Bv_NGbyo.js"
  },
  "/_nuxt/BvqexCQc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"849-OEV4b2r5HQKp+kIyq33r61dRiJE\"",
    "mtime": "2026-12-09T19:37:35.027Z",
    "size": 2121,
    "path": "../public/_nuxt/BvqexCQc.js"
  },
  "/_nuxt/BwS7ZX__.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-+R/5jkLzwQfFRNKaasDa/VaQfmk\"",
    "mtime": "2026-12-09T19:37:35.026Z",
    "size": 1118,
    "path": "../public/_nuxt/BwS7ZX__.js"
  },
  "/_nuxt/BxOh3Zqn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a77-Cw5meXDzCu4A1tVufavUlsYzJYM\"",
    "mtime": "2026-12-09T19:37:35.026Z",
    "size": 2679,
    "path": "../public/_nuxt/BxOh3Zqn.js"
  },
  "/_nuxt/BxXVpEe1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1060-D4Y3Z7OtAiJIyCJObvvFmWG6RYs\"",
    "mtime": "2026-12-09T19:37:35.026Z",
    "size": 4192,
    "path": "../public/_nuxt/BxXVpEe1.js"
  },
  "/_nuxt/Bxd_t9eT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"599-Mi9r/8HDlkAU+aIM1bqPvwa1MGw\"",
    "mtime": "2026-12-09T19:37:35.027Z",
    "size": 1433,
    "path": "../public/_nuxt/Bxd_t9eT.js"
  },
  "/_nuxt/ByZVzptA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e48-9X+eRBEfoELO3EWBQLPSZEGirWw\"",
    "mtime": "2026-12-09T19:37:35.027Z",
    "size": 3656,
    "path": "../public/_nuxt/ByZVzptA.js"
  },
  "/_nuxt/C2EoJ9ne.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e2-A1OpB8w/MhseV9vqmifWSodiyBg\"",
    "mtime": "2026-12-09T19:37:35.027Z",
    "size": 1250,
    "path": "../public/_nuxt/C2EoJ9ne.js"
  },
  "/_nuxt/C-jwT2yh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1482b-DblOxzFXw869HVTr3pH/N4CqfLY\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 84011,
    "path": "../public/_nuxt/C-jwT2yh.js"
  },
  "/_nuxt/C2FwRqQG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e0e-epIQb+SfTOk2nhEZP0LXZ9Ek+qc\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 7694,
    "path": "../public/_nuxt/C2FwRqQG.js"
  },
  "/_nuxt/C5h_jxTp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10c-jf434gbIot4edod5HZujPfIFAck\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 268,
    "path": "../public/_nuxt/C5h_jxTp.js"
  },
  "/_nuxt/C7T-JZqM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b0e-4bSZ5TPuNtbyIev0k7rEEEyLoY4\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 2830,
    "path": "../public/_nuxt/C7T-JZqM.js"
  },
  "/_nuxt/C8K1uReo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6f3-qKwX9ufyouAzuAJ0P6Y4V/ciqfo\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 1779,
    "path": "../public/_nuxt/C8K1uReo.js"
  },
  "/_nuxt/C9e3UZRI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14b-5V7wy3BXMfviuvul5ywehurcM8M\"",
    "mtime": "2026-12-09T19:37:35.028Z",
    "size": 331,
    "path": "../public/_nuxt/C9e3UZRI.js"
  },
  "/_nuxt/CCV6RIkP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12a-+UcPX0tSkG591dl78Y+bGh7pE6Q\"",
    "mtime": "2026-12-09T19:37:35.029Z",
    "size": 298,
    "path": "../public/_nuxt/CCV6RIkP.js"
  },
  "/_nuxt/CGPSEvxQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f71-ngnp3FsD9KnR5BI5bugBkkvMHkA\"",
    "mtime": "2026-12-09T19:37:35.029Z",
    "size": 12145,
    "path": "../public/_nuxt/CGPSEvxQ.js"
  },
  "/_nuxt/CIxWOFnU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"24bb-/kwqVHzd3kPF8sTWY/Tk8qH33ds\"",
    "mtime": "2026-12-09T19:37:35.030Z",
    "size": 9403,
    "path": "../public/_nuxt/CIxWOFnU.js"
  },
  "/_nuxt/CKi9vqDw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba-83PXz8GY1iSoaOpAUZI8TvJmQJg\"",
    "mtime": "2026-12-09T19:37:35.030Z",
    "size": 186,
    "path": "../public/_nuxt/CKi9vqDw.js"
  },
  "/_nuxt/CLOdbXRp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"138-bgqHgTlgJ3UzPaaRziAoJEFM77I\"",
    "mtime": "2026-12-09T19:37:35.030Z",
    "size": 312,
    "path": "../public/_nuxt/CLOdbXRp.js"
  },
  "/_nuxt/CLfq2F_F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2982-PuoAKCOtzqE+bMrK7N2puy4Um3Q\"",
    "mtime": "2026-12-09T19:37:35.030Z",
    "size": 10626,
    "path": "../public/_nuxt/CLfq2F_F.js"
  },
  "/_nuxt/CMLSM-ou.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"108-H9Nd1AVsNLeimsdUBgD2IRcm3NQ\"",
    "mtime": "2026-12-09T19:37:35.031Z",
    "size": 264,
    "path": "../public/_nuxt/CMLSM-ou.js"
  },
  "/_nuxt/CMVcmauC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3ce-44yD4nChxTiediJ/FGxL25tbhOY\"",
    "mtime": "2026-12-09T19:37:35.031Z",
    "size": 974,
    "path": "../public/_nuxt/CMVcmauC.js"
  },
  "/_nuxt/CNPLlbOs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4d-P4a5AS4ST/VbntiaS9du5zM+Va8\"",
    "mtime": "2026-12-09T19:37:35.031Z",
    "size": 77,
    "path": "../public/_nuxt/CNPLlbOs.js"
  },
  "/_nuxt/CP8C6Ew_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9ef-VWpzI9YD2Lz9jaOEoSMR0Fj4THo\"",
    "mtime": "2026-12-09T19:37:35.031Z",
    "size": 2543,
    "path": "../public/_nuxt/CP8C6Ew_.js"
  },
  "/_nuxt/CTQj4FEd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a5-R732Ef6hmUb9Z6yPFApf1kwFgyI\"",
    "mtime": "2026-12-09T19:37:35.032Z",
    "size": 933,
    "path": "../public/_nuxt/CTQj4FEd.js"
  },
  "/_nuxt/CWAmu27F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"17bd-ht5S0rWOWM/vBFNqVPnA5inIrPk\"",
    "mtime": "2026-12-09T19:37:35.032Z",
    "size": 6077,
    "path": "../public/_nuxt/CWAmu27F.js"
  },
  "/_nuxt/CYYhAt1x.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"54f-ukDO/hz+PpukrmZC0isV4D92Hcs\"",
    "mtime": "2026-12-09T19:37:35.033Z",
    "size": 1359,
    "path": "../public/_nuxt/CYYhAt1x.js"
  },
  "/_nuxt/Card.D-hQbvPF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"977-3JYQh8eqfBkIp8LLoy5mOD5skKc\"",
    "mtime": "2026-12-09T19:37:35.032Z",
    "size": 2423,
    "path": "../public/_nuxt/Card.D-hQbvPF.css"
  },
  "/_nuxt/CartLines.DN3wPnbF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"359-98oAc4TWfCzpsvUFckIlv69Zh1M\"",
    "mtime": "2026-12-09T19:37:35.032Z",
    "size": 857,
    "path": "../public/_nuxt/CartLines.DN3wPnbF.css"
  },
  "/_nuxt/Cdu5GLyK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10a-UKH0nbhA/jv2GEN0dprBMczb2Os\"",
    "mtime": "2026-12-09T19:37:35.033Z",
    "size": 266,
    "path": "../public/_nuxt/Cdu5GLyK.js"
  },
  "/_nuxt/Cdz8Hmol.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"196-gszpABE8nAVtiw/3hwt5DY66cVo\"",
    "mtime": "2026-12-09T19:37:35.033Z",
    "size": 406,
    "path": "../public/_nuxt/Cdz8Hmol.js"
  },
  "/_nuxt/CfB8z4FQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2201-Chnk9t7cUe/YsL3srSHGWNcVVSY\"",
    "mtime": "2026-12-09T19:37:35.033Z",
    "size": 8705,
    "path": "../public/_nuxt/CfB8z4FQ.js"
  },
  "/_nuxt/Checkbox.D59hLKky.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"341-bKj0eg+dY++QKwGcu9+7SDT/xPk\"",
    "mtime": "2026-12-09T19:37:35.034Z",
    "size": 833,
    "path": "../public/_nuxt/Checkbox.D59hLKky.css"
  },
  "/_nuxt/CiHEfNgc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2213-4n/i71tZ8duQq1ZR6gljvTdquqU\"",
    "mtime": "2026-12-09T19:37:35.034Z",
    "size": 8723,
    "path": "../public/_nuxt/CiHEfNgc.js"
  },
  "/_nuxt/Cm2_6CUm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"481-Qt+Hr4nCTwA6jxRC8CuKWplEju8\"",
    "mtime": "2026-12-09T19:37:35.034Z",
    "size": 1153,
    "path": "../public/_nuxt/Cm2_6CUm.js"
  },
  "/_nuxt/CnfDt0GV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7dfd-+AnPabwxUSe3saUJHku0PuZ8UZg\"",
    "mtime": "2026-12-09T19:37:35.034Z",
    "size": 32253,
    "path": "../public/_nuxt/CnfDt0GV.js"
  },
  "/_nuxt/Cq9CN11M.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1996-lQaJ64sCTBksfkI+/mpsF10ZpVg\"",
    "mtime": "2026-12-09T19:37:35.035Z",
    "size": 6550,
    "path": "../public/_nuxt/Cq9CN11M.js"
  },
  "/_nuxt/Cr4sNxnt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"64c-PsOhAdSoUhELnzZkhXKDSNKvXwU\"",
    "mtime": "2026-12-09T19:37:35.034Z",
    "size": 1612,
    "path": "../public/_nuxt/Cr4sNxnt.js"
  },
  "/_nuxt/CwfoyZ-c.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4829-T6Kwifk8sVWC0ovT+Rdk4paVa+U\"",
    "mtime": "2026-12-09T19:37:35.035Z",
    "size": 18473,
    "path": "../public/_nuxt/CwfoyZ-c.js"
  },
  "/_nuxt/D0KwwADO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ba-4/Y0dQLtLMnAEKaQMIEVjyQol2o\"",
    "mtime": "2026-12-09T19:37:35.035Z",
    "size": 698,
    "path": "../public/_nuxt/D0KwwADO.js"
  },
  "/_nuxt/D2es0qP_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"23e-5V/x+uf55+yRq951UISV0vk+crs\"",
    "mtime": "2026-12-09T19:37:35.035Z",
    "size": 574,
    "path": "../public/_nuxt/D2es0qP_.js"
  },
  "/_nuxt/D4hc3UAy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1670-J75pIJ04KBSFiLcn2DPoiEnEQCc\"",
    "mtime": "2026-12-09T19:37:35.036Z",
    "size": 5744,
    "path": "../public/_nuxt/D4hc3UAy.js"
  },
  "/_nuxt/D3qgf64W.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"114-nZX4hJMFiK921zbmaygWNPwmyUs\"",
    "mtime": "2026-12-09T19:37:35.036Z",
    "size": 276,
    "path": "../public/_nuxt/D3qgf64W.js"
  },
  "/_nuxt/D6Xfk3D-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bf0-qM8NrSiEogUseT3pUT/NooA0qaE\"",
    "mtime": "2026-12-09T19:37:35.036Z",
    "size": 7152,
    "path": "../public/_nuxt/D6Xfk3D-.js"
  },
  "/_nuxt/D8eaO257.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2936-yDgWV/1V/+lYCwWi1SYXDzK5Rlk\"",
    "mtime": "2026-12-09T19:37:35.036Z",
    "size": 10550,
    "path": "../public/_nuxt/D8eaO257.js"
  },
  "/_nuxt/DAa6kXw0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"36e-OG5UR6yick8ZEfEYnGetvuB/mFU\"",
    "mtime": "2026-12-09T19:37:35.037Z",
    "size": 878,
    "path": "../public/_nuxt/DAa6kXw0.js"
  },
  "/_nuxt/DAjWEhjo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"32b-0mO72Wbz2GqFCeGw4iSUpvgYKVU\"",
    "mtime": "2026-12-09T19:37:35.037Z",
    "size": 811,
    "path": "../public/_nuxt/DAjWEhjo.js"
  },
  "/_nuxt/DBCg5Bku.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bbe-MYCPTCY/S7sOd9VKJXV4HHbM+a4\"",
    "mtime": "2026-12-09T19:37:35.038Z",
    "size": 7102,
    "path": "../public/_nuxt/DBCg5Bku.js"
  },
  "/_nuxt/DEIYUOEV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9a5-nxnnzRZyQXzpiVWXpafY8DYJeAA\"",
    "mtime": "2026-12-09T19:37:35.038Z",
    "size": 2469,
    "path": "../public/_nuxt/DEIYUOEV.js"
  },
  "/_nuxt/DGG1P0wK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1cfb-BGHCRXB67qst15TRjfrPDhosX0w\"",
    "mtime": "2026-12-09T19:37:35.038Z",
    "size": 7419,
    "path": "../public/_nuxt/DGG1P0wK.js"
  },
  "/_nuxt/DHiS3pRj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"238-psdYxVXVhaegYkiimMByBAKOFZY\"",
    "mtime": "2026-12-09T19:37:35.039Z",
    "size": 568,
    "path": "../public/_nuxt/DHiS3pRj.js"
  },
  "/_nuxt/DJcCiAXc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a89-M/mCXTU0IWY5pTeaYm0e2sN3AB0\"",
    "mtime": "2026-12-09T19:37:35.038Z",
    "size": 2697,
    "path": "../public/_nuxt/DJcCiAXc.js"
  },
  "/_nuxt/DKRhH7IX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"162a-BdwSZBtj6njBlJZQg+3vzJZ9HNk\"",
    "mtime": "2026-12-09T19:37:35.039Z",
    "size": 5674,
    "path": "../public/_nuxt/DKRhH7IX.js"
  },
  "/_nuxt/DNeCy1Oi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"37e5-OoLd6oD23ym9USSVf3yiaNddtBo\"",
    "mtime": "2026-12-09T19:37:35.039Z",
    "size": 14309,
    "path": "../public/_nuxt/DNeCy1Oi.js"
  },
  "/_nuxt/DNyYaDsu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7b-p5SrddGicsKoxvR4H8jalO8rKew\"",
    "mtime": "2026-12-09T19:37:35.040Z",
    "size": 123,
    "path": "../public/_nuxt/DNyYaDsu.js"
  },
  "/_nuxt/DQev-Q07.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6f6-fBYI8FbhoiISeDtl17nowlouwg8\"",
    "mtime": "2026-12-09T19:37:35.039Z",
    "size": 1782,
    "path": "../public/_nuxt/DQev-Q07.js"
  },
  "/_nuxt/DQgYd-FS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"26d-xpwHNxk6U5zIHEJqq3caTce6pow\"",
    "mtime": "2026-12-09T19:37:35.040Z",
    "size": 621,
    "path": "../public/_nuxt/DQgYd-FS.js"
  },
  "/_nuxt/DSrPWAHv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"374-EJ5yeOfkRNEw8VIlhhxmna0SrhI\"",
    "mtime": "2026-12-09T19:37:35.040Z",
    "size": 884,
    "path": "../public/_nuxt/DSrPWAHv.js"
  },
  "/_nuxt/DVKYRwVk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a49-iXtuLXKjK2B60daYOGRQ076bZXE\"",
    "mtime": "2026-12-09T19:37:35.041Z",
    "size": 2633,
    "path": "../public/_nuxt/DVKYRwVk.js"
  },
  "/_nuxt/D_qTIwmU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1aa0-ne1scsU2bixWRBHHsDDjp8sO0NA\"",
    "mtime": "2026-12-09T19:37:35.041Z",
    "size": 6816,
    "path": "../public/_nuxt/D_qTIwmU.js"
  },
  "/_nuxt/D_lAQdGl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13d9d-2Vtp5WPkorp82l/7VU5m7KBHQWo\"",
    "mtime": "2026-12-09T19:37:35.042Z",
    "size": 81309,
    "path": "../public/_nuxt/D_lAQdGl.js"
  },
  "/_nuxt/DdLIPARM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"163f-gVbjHDM7sYK8xRpxEXPeXmTpEFU\"",
    "mtime": "2026-12-09T19:37:35.042Z",
    "size": 5695,
    "path": "../public/_nuxt/DdLIPARM.js"
  },
  "/_nuxt/De-aW1Jq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"eb4-JExJ+aR9iS1nF02tPHeDDICL/Cc\"",
    "mtime": "2026-12-09T19:37:35.042Z",
    "size": 3764,
    "path": "../public/_nuxt/De-aW1Jq.js"
  },
  "/_nuxt/DeptMark.CGr4JBwm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"16d-LmD6JFITwQV8Fb6L3JbzNi1VqZA\"",
    "mtime": "2026-12-09T19:37:35.042Z",
    "size": 365,
    "path": "../public/_nuxt/DeptMark.CGr4JBwm.css"
  },
  "/_nuxt/Df4VXFki.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c01-FUOSSu0Y/vHcfXUTtRbKNTcrukQ\"",
    "mtime": "2026-12-09T19:37:35.042Z",
    "size": 3073,
    "path": "../public/_nuxt/Df4VXFki.js"
  },
  "/_nuxt/DfcG1_Zc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3785-AvxpkNSjqupTAf/pNWWb1/XsQW8\"",
    "mtime": "2026-12-09T19:37:35.044Z",
    "size": 14213,
    "path": "../public/_nuxt/DfcG1_Zc.js"
  },
  "/_nuxt/Dgx9Oaie.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3345-zFbAbVK1P3HewYduiEjK4rUpADo\"",
    "mtime": "2026-12-09T19:37:35.043Z",
    "size": 13125,
    "path": "../public/_nuxt/Dgx9Oaie.js"
  },
  "/_nuxt/Dialog.Cww7ZlBf.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ea-pzjyfvgnOctxBz8RuZX45CO/hIg\"",
    "mtime": "2026-12-09T19:37:35.043Z",
    "size": 746,
    "path": "../public/_nuxt/Dialog.Cww7ZlBf.css"
  },
  "/_nuxt/DllPmo_y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70f-/JMdKL2NTZfcXD5qrRlXdGLWC2M\"",
    "mtime": "2026-12-09T19:37:35.044Z",
    "size": 1807,
    "path": "../public/_nuxt/DllPmo_y.js"
  },
  "/_nuxt/Dmmpuf5W.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c94-iCebRA2M1SWbSXZZu0kjq4kxf4I\"",
    "mtime": "2026-12-09T19:37:35.044Z",
    "size": 3220,
    "path": "../public/_nuxt/Dmmpuf5W.js"
  },
  "/_nuxt/Dq5WTnD3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"48a0-m2xqhlYXpYHqzamYXjgrORHA4+0\"",
    "mtime": "2026-12-09T19:37:35.046Z",
    "size": 18592,
    "path": "../public/_nuxt/Dq5WTnD3.js"
  },
  "/_nuxt/DqVb2_nl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1055-Riuf8sGWIkw3WWwhgzmT16DszE8\"",
    "mtime": "2026-12-09T19:37:35.045Z",
    "size": 4181,
    "path": "../public/_nuxt/DqVb2_nl.js"
  },
  "/_nuxt/DrO_ROvF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"42b-361yDh6jWiWMIKyn7yAxfQnwnH4\"",
    "mtime": "2026-12-09T19:37:35.045Z",
    "size": 1067,
    "path": "../public/_nuxt/DrO_ROvF.js"
  },
  "/_nuxt/Drawer.BghzRrum.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"55f-x9gZ8g3uvhP9lWarwhhIqWczhuk\"",
    "mtime": "2026-12-09T19:37:35.045Z",
    "size": 1375,
    "path": "../public/_nuxt/Drawer.BghzRrum.css"
  },
  "/_nuxt/Drbt3YlY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1629-O490F37JnfCHKhoN2/LGkbSzrQ8\"",
    "mtime": "2026-12-09T19:37:35.046Z",
    "size": 5673,
    "path": "../public/_nuxt/Drbt3YlY.js"
  },
  "/_nuxt/DuuuLavK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"24e-/tqeSKOkQp5W0puZr2P/RZ7Blg8\"",
    "mtime": "2026-12-09T19:37:35.046Z",
    "size": 590,
    "path": "../public/_nuxt/DuuuLavK.js"
  },
  "/_nuxt/EmptyState.gFzNwhpN.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"111-auOXhkIqIEooP67h1VvslIU29KU\"",
    "mtime": "2026-12-09T19:37:35.046Z",
    "size": 273,
    "path": "../public/_nuxt/EmptyState.gFzNwhpN.css"
  },
  "/_nuxt/Er6RC8KV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"889-DDbwB6am9yJEhBGh7r3V30tp9CY\"",
    "mtime": "2026-12-09T19:37:35.047Z",
    "size": 2185,
    "path": "../public/_nuxt/Er6RC8KV.js"
  },
  "/_nuxt/IVgkutay.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bb-dGDxAuv277hCtBaSeGpVAseI0Xc\"",
    "mtime": "2026-12-09T19:37:35.047Z",
    "size": 443,
    "path": "../public/_nuxt/IVgkutay.js"
  },
  "/_nuxt/IjGad2s0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b1-3aab03Z01RpU82HZMk0yL0zCI3c\"",
    "mtime": "2026-12-09T19:37:35.047Z",
    "size": 433,
    "path": "../public/_nuxt/IjGad2s0.js"
  },
  "/_nuxt/Image.W54O5BsL.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"158-qpgVBaT2+wzkIRrinU/fGNNSqOE\"",
    "mtime": "2026-12-09T19:37:35.047Z",
    "size": 344,
    "path": "../public/_nuxt/Image.W54O5BsL.css"
  },
  "/_nuxt/Input.BN5F1if8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"422-MqFUN9ECBnjcCpXTSGDkdhoLW6M\"",
    "mtime": "2026-12-09T19:37:35.048Z",
    "size": 1058,
    "path": "../public/_nuxt/Input.BN5F1if8.css"
  },
  "/_nuxt/IrwVdfgV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"774-3pUM937a/lBnzfCaHYZx/22e5Ns\"",
    "mtime": "2026-12-09T19:37:35.048Z",
    "size": 1908,
    "path": "../public/_nuxt/IrwVdfgV.js"
  },
  "/_nuxt/KpiStrip.DrSYfSXI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"22f-Fkr5C2ZLkYYETIh2vE8vltyB0tc\"",
    "mtime": "2026-12-09T19:37:35.048Z",
    "size": 559,
    "path": "../public/_nuxt/KpiStrip.DrSYfSXI.css"
  },
  "/_nuxt/Listing.uvUTgwg4.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"900-DL8iYBSVh/1Y8A5kW3pJ5qGFq1M\"",
    "mtime": "2026-12-09T19:37:35.048Z",
    "size": 2304,
    "path": "../public/_nuxt/Listing.uvUTgwg4.css"
  },
  "/_nuxt/LznyzN1T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b7-MDqF5UVsnZvMkxRFFyodPXSQ/mA\"",
    "mtime": "2026-12-09T19:37:35.048Z",
    "size": 439,
    "path": "../public/_nuxt/LznyzN1T.js"
  },
  "/_nuxt/OLZr5yeo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"65b-DekhjB058WzveVSg+eEnVSK6usQ\"",
    "mtime": "2026-12-09T19:37:35.049Z",
    "size": 1627,
    "path": "../public/_nuxt/OLZr5yeo.js"
  },
  "/_nuxt/Menu.C2BG1VBx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32d-7Gv4zGRophuNh5X/c/i0spxP70U\"",
    "mtime": "2026-12-09T19:37:35.049Z",
    "size": 813,
    "path": "../public/_nuxt/Menu.C2BG1VBx.css"
  },
  "/_nuxt/OrderView.DgdJirDv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"345-4XLb2SL2hBSiHLK1fPn1XQ3msF0\"",
    "mtime": "2026-12-09T19:37:35.049Z",
    "size": 837,
    "path": "../public/_nuxt/OrderView.DgdJirDv.css"
  },
  "/_nuxt/P_AxaG8u.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"23b-kA+nhzjH8jSOqhuVzHXgZ8pn128\"",
    "mtime": "2026-12-09T19:37:35.049Z",
    "size": 571,
    "path": "../public/_nuxt/P_AxaG8u.js"
  },
  "/_nuxt/Pagination.FfjmDJnM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-HjKzPBkTD2GL5iJ7n76+FYTIQmE\"",
    "mtime": "2026-12-09T19:37:35.050Z",
    "size": 169,
    "path": "../public/_nuxt/Pagination.FfjmDJnM.css"
  },
  "/_nuxt/ProductCard.BoM84UP2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b8b-sZM0ErEhe8XjcVXFlLon5EUsaVk\"",
    "mtime": "2026-12-09T19:37:35.050Z",
    "size": 2955,
    "path": "../public/_nuxt/ProductCard.BoM84UP2.css"
  },
  "/_nuxt/ProductEditor.Dea9dsXK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"7d8-qtzh248nPni+d+aVz+3RYkLdY40\"",
    "mtime": "2026-12-09T19:37:35.050Z",
    "size": 2008,
    "path": "../public/_nuxt/ProductEditor.Dea9dsXK.css"
  },
  "/_nuxt/ProductGrid.B3tSRjnQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"14b-xGtXwU9fiAy2eK1zF/OQ/FS/DIc\"",
    "mtime": "2026-12-09T19:37:35.050Z",
    "size": 331,
    "path": "../public/_nuxt/ProductGrid.B3tSRjnQ.css"
  },
  "/_nuxt/PromotionEditor.DdQ7BqA-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"194-wcZxTwwnzh5Agol6yJuTUrCVa4w\"",
    "mtime": "2026-12-09T19:37:35.050Z",
    "size": 404,
    "path": "../public/_nuxt/PromotionEditor.DdQ7BqA-.css"
  },
  "/_nuxt/QuantityStepper.D5IXf2xY.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2c9-rxwqOhyKwAr93nLYh+o8EYIAI8A\"",
    "mtime": "2026-12-09T19:37:35.051Z",
    "size": 713,
    "path": "../public/_nuxt/QuantityStepper.D5IXf2xY.css"
  },
  "/_nuxt/Select.bcLR7h11.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"313-gxC3HbLjH9ev3MKt0QyJF5dps98\"",
    "mtime": "2026-12-09T19:37:35.051Z",
    "size": 787,
    "path": "../public/_nuxt/Select.bcLR7h11.css"
  },
  "/_nuxt/StatusBadge.Ufe3UB6p.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"293-vbc1T7BqiUNNbMvpAt635G9Fxb8\"",
    "mtime": "2026-12-09T19:37:35.051Z",
    "size": 659,
    "path": "../public/_nuxt/StatusBadge.Ufe3UB6p.css"
  },
  "/_nuxt/Table.D0D2ZPr0.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32d-ae0igRut5vH9Qye7SI0hrHwilg8\"",
    "mtime": "2026-12-09T19:37:35.051Z",
    "size": 813,
    "path": "../public/_nuxt/Table.D0D2ZPr0.css"
  },
  "/_nuxt/Tabs.C2t1Ic4Y.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"268-776E8SloX2ySYFDvcOj0HDcghsE\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 616,
    "path": "../public/_nuxt/Tabs.C2t1Ic4Y.css"
  },
  "/_nuxt/Textarea.BKYbm_dy.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"19e-7acMNEEMKCf3Z/ggnsg+QXpEgUE\"",
    "mtime": "2026-12-09T19:37:35.051Z",
    "size": 414,
    "path": "../public/_nuxt/Textarea.BKYbm_dy.css"
  },
  "/_nuxt/Thumb.BE3qTGUj.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"c1-rtN5hiWpS7lkWgwPp0/Q5CzF4o4\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 193,
    "path": "../public/_nuxt/Thumb.BE3qTGUj.css"
  },
  "/_nuxt/_...nHtsCrOb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"30f-2nP2hmzaFG5AY+rlynCx4D61e10\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 783,
    "path": "../public/_nuxt/_...nHtsCrOb.css"
  },
  "/_nuxt/_handle_.MMYZhOLM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"15fa-1Jatfig6s4b9elbLIMfmYq1f/mI\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 5626,
    "path": "../public/_nuxt/_handle_.MMYZhOLM.css"
  },
  "/_nuxt/_id_.BlVc1Upx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4d6-KKvB2rAcZMqQ9JhLqzsl2p9SF1o\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 1238,
    "path": "../public/_nuxt/_id_.BlVc1Upx.css"
  },
  "/_nuxt/_id_.C9uhLpt2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"20b-9+DMkqaa+cfLHFD+0NrFBqcOjxg\"",
    "mtime": "2026-12-09T19:37:35.052Z",
    "size": 523,
    "path": "../public/_nuxt/_id_.C9uhLpt2.css"
  },
  "/_nuxt/_id_.CdPaRipG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"67-awdimddSlj+FeZ0/37nUh2bNrrs\"",
    "mtime": "2026-12-09T19:37:35.053Z",
    "size": 103,
    "path": "../public/_nuxt/_id_.CdPaRipG.css"
  },
  "/_nuxt/_id_.CCXY3j25.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"cf-aK9t1exilmmhulDX3RlaCa/FOrM\"",
    "mtime": "2026-12-09T19:37:35.053Z",
    "size": 207,
    "path": "../public/_nuxt/_id_.CCXY3j25.css"
  },
  "/_nuxt/_id_.DQdfocws.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"ddc-5tm5t3sKGhy9ABrbe2/gI7G/eF8\"",
    "mtime": "2026-12-09T19:37:35.053Z",
    "size": 3548,
    "path": "../public/_nuxt/_id_.DQdfocws.css"
  },
  "/_nuxt/about.O0g95pMw.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"238-bSthfp2pqjuK0MWNXhaMx8wizLA\"",
    "mtime": "2026-12-09T19:37:35.053Z",
    "size": 568,
    "path": "../public/_nuxt/about.O0g95pMw.css"
  },
  "/_nuxt/account.CWwCy0PH.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"376-biuiTrjxLNdzTnK7D0hnQIo5Pks\"",
    "mtime": "2026-12-09T19:37:35.054Z",
    "size": 886,
    "path": "../public/_nuxt/account.CWwCy0PH.css"
  },
  "/_nuxt/admin.B1KO1jP4.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"d4b-QU4pohfoQjqDTMEgsLYCWaSu3J8\"",
    "mtime": "2026-12-09T19:37:35.054Z",
    "size": 3403,
    "path": "../public/_nuxt/admin.B1KO1jP4.css"
  },
  "/_nuxt/analytics.WcrK5YqI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"76a-UzlRZbLdl1ZKZvqFzYmxCFz0W8s\"",
    "mtime": "2026-12-09T19:37:35.054Z",
    "size": 1898,
    "path": "../public/_nuxt/analytics.WcrK5YqI.css"
  },
  "/_nuxt/auth.EWKK8F_i.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ac-WFQ34jVJ5qqpMRg7jw2YmIrs4Bs\"",
    "mtime": "2026-12-09T19:37:35.054Z",
    "size": 684,
    "path": "../public/_nuxt/auth.EWKK8F_i.css"
  },
  "/_nuxt/b7ReU5oy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f34-E/vnWQid053KxkJmoE/Iw5L0xcs\"",
    "mtime": "2026-12-09T19:37:35.055Z",
    "size": 7988,
    "path": "../public/_nuxt/b7ReU5oy.js"
  },
  "/_nuxt/cart.9ZL1CJZS.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4c4-7BKxL2UAfsXmYhoRZnHM886DHiI\"",
    "mtime": "2026-12-09T19:37:35.055Z",
    "size": 1220,
    "path": "../public/_nuxt/cart.9ZL1CJZS.css"
  },
  "/_nuxt/categories.BsldKXHC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1c3-3ghkQyDa9cl5I+womVQ9lxNSz8Q\"",
    "mtime": "2026-12-09T19:37:35.055Z",
    "size": 451,
    "path": "../public/_nuxt/categories.BsldKXHC.css"
  },
  "/_nuxt/checkout.6VDCtOr_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a80-B90bHwfhFzJLAoIot+avSbzullk\"",
    "mtime": "2026-12-09T19:37:35.055Z",
    "size": 2688,
    "path": "../public/_nuxt/checkout.6VDCtOr_.css"
  },
  "/_nuxt/collections.BZIeleXg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"271-82fMbJsS+lkZfSv46VHS8K7eeM0\"",
    "mtime": "2026-12-09T19:37:35.055Z",
    "size": 625,
    "path": "../public/_nuxt/collections.BZIeleXg.css"
  },
  "/_nuxt/customers.C6YwNvQ-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9d-NdKD18u8NW8KsmWdQvRIF/pElbk\"",
    "mtime": "2026-12-09T19:37:35.056Z",
    "size": 157,
    "path": "../public/_nuxt/customers.C6YwNvQ-.css"
  },
  "/_nuxt/default.BBklOjBv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"31cf-+dqZfuYgiXr5sNyFhSnP9FaQBsY\"",
    "mtime": "2026-12-09T19:37:35.056Z",
    "size": 12751,
    "path": "../public/_nuxt/default.BBklOjBv.css"
  },
  "/_nuxt/entry.DrxRY9Vz.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ccc-qMx2b11rZHBwKFCwGxhRWqduI+U\"",
    "mtime": "2026-12-09T19:37:35.057Z",
    "size": 7372,
    "path": "../public/_nuxt/entry.DrxRY9Vz.css"
  },
  "/_nuxt/draft-orders.CPDMotke.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"343-+qoBDR5xK9sYTgv8d2bYlzuoklw\"",
    "mtime": "2026-12-09T19:37:35.057Z",
    "size": 835,
    "path": "../public/_nuxt/draft-orders.CPDMotke.css"
  },
  "/_nuxt/fvcssGXz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ef9-hyZtCh7rweAh0/NajnhjZAgcZDk\"",
    "mtime": "2026-12-09T19:37:35.057Z",
    "size": 7929,
    "path": "../public/_nuxt/fvcssGXz.js"
  },
  "/_nuxt/hDWaSPZl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7f6-bwXuFlEguvILFYVzWG+9ZC5kxi4\"",
    "mtime": "2026-12-09T19:37:35.057Z",
    "size": 2038,
    "path": "../public/_nuxt/hDWaSPZl.js"
  },
  "/_nuxt/hlXLrdij.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"420-59K/uyYeaeH5HBuNEfPm0+ybTDg\"",
    "mtime": "2026-12-09T19:37:35.057Z",
    "size": 1056,
    "path": "../public/_nuxt/hlXLrdij.js"
  },
  "/_nuxt/iTSI1FU2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f4-rBHHU6tRlMAgkS8gtz0jHNKgB2g\"",
    "mtime": "2026-12-09T19:37:35.058Z",
    "size": 756,
    "path": "../public/_nuxt/iTSI1FU2.js"
  },
  "/_nuxt/import.Dy6hKr9f.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ba-zJSrGg6stlMJNvBr0Md4xc+tbqQ\"",
    "mtime": "2026-12-09T19:37:35.058Z",
    "size": 442,
    "path": "../public/_nuxt/import.Dy6hKr9f.css"
  },
  "/_nuxt/inventory.BYMoI0BT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"337-2KbqE5LucY4OEbL47s5OIq80XVk\"",
    "mtime": "2026-12-09T19:37:35.058Z",
    "size": 823,
    "path": "../public/_nuxt/inventory.BYMoI0BT.css"
  },
  "/_nuxt/j1Lli2AH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1cea-TlEI0+dfqFkBgWoZ5h5tf71M1Pg\"",
    "mtime": "2026-12-09T19:37:35.058Z",
    "size": 7402,
    "path": "../public/_nuxt/j1Lli2AH.js"
  },
  "/_nuxt/locations.DxND6EmU.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5a1-SxM6SoMKvCWqmqHTTRLJdQUYhqQ\"",
    "mtime": "2026-12-09T19:37:35.059Z",
    "size": 1441,
    "path": "../public/_nuxt/locations.DxND6EmU.css"
  },
  "/_nuxt/login.DlegNqxc.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"67-Ux0GCYmmj5LzD803B69y7vX7D4A\"",
    "mtime": "2026-12-09T19:37:35.059Z",
    "size": 103,
    "path": "../public/_nuxt/login.DlegNqxc.css"
  },
  "/_nuxt/lookup.AYBAZSMM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"121-d2aKCSvAd7DW0cDRtg9W6I6JqMc\"",
    "mtime": "2026-12-09T19:37:35.060Z",
    "size": 289,
    "path": "../public/_nuxt/lookup.AYBAZSMM.css"
  },
  "/_nuxt/m7nkYe_j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2062-5CptBD+ALHXnvOo6ppxn4m8Nfms\"",
    "mtime": "2026-12-09T19:37:35.060Z",
    "size": 8290,
    "path": "../public/_nuxt/m7nkYe_j.js"
  },
  "/_nuxt/oQenv-i5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2434-O+TIe2VJn4UOnHgYbeLOmQBVnPQ\"",
    "mtime": "2026-12-09T19:37:35.061Z",
    "size": 9268,
    "path": "../public/_nuxt/oQenv-i5.js"
  },
  "/_nuxt/oY4iUhhL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"eb-5uIK0Mp3bFOPnVJuQtqG3n6MvOw\"",
    "mtime": "2026-12-09T19:37:35.060Z",
    "size": 235,
    "path": "../public/_nuxt/oY4iUhhL.js"
  },
  "/_nuxt/orders.B5H6KqUH.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ed-QJx1h7XnwLn6Fk4VuUojAFwDPy0\"",
    "mtime": "2026-12-09T19:37:35.061Z",
    "size": 493,
    "path": "../public/_nuxt/orders.B5H6KqUH.css"
  },
  "/_nuxt/pages.Dm279IAM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"22e5-Z+QeyZSK4GP8OdvtgeA9nPBvUNE\"",
    "mtime": "2026-12-09T19:37:35.061Z",
    "size": 8933,
    "path": "../public/_nuxt/pages.Dm279IAM.css"
  },
  "/_nuxt/payments.C-G8He97.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ae-dnyZsY0CtqZqSlbfRWlX2B5JOzc\"",
    "mtime": "2026-12-09T19:37:35.062Z",
    "size": 686,
    "path": "../public/_nuxt/payments.C-G8He97.css"
  },
  "/_nuxt/product-types.CnCwJ_cS.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2a4-jT+dV7PKTLsZukLW53lnjX3QiZI\"",
    "mtime": "2026-12-09T19:37:35.062Z",
    "size": 676,
    "path": "../public/_nuxt/product-types.CnCwJ_cS.css"
  },
  "/_nuxt/products.CYUtRMBT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"d4-JPhxmVQG0jUYKsMxnK7ONRW1Bm0\"",
    "mtime": "2026-12-09T19:37:35.062Z",
    "size": 212,
    "path": "../public/_nuxt/products.CYUtRMBT.css"
  },
  "/_nuxt/quick-add.DJdORHnl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"e7-vFQtoXTgHMmh68xrQzKK5CHZzmk\"",
    "mtime": "2026-12-09T19:37:35.062Z",
    "size": 231,
    "path": "../public/_nuxt/quick-add.DJdORHnl.css"
  },
  "/_nuxt/r6JvN1uT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"866f-Wsx3hjWgnvQ9c+hJCyzpqtUsjus\"",
    "mtime": "2026-12-09T19:37:35.063Z",
    "size": 34415,
    "path": "../public/_nuxt/r6JvN1uT.js"
  },
  "/_nuxt/rVA4PbwU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"482-ZK9/UT0ctKnZFddJBg9fE7aqgm4\"",
    "mtime": "2026-12-09T19:37:35.063Z",
    "size": 1154,
    "path": "../public/_nuxt/rVA4PbwU.js"
  },
  "/_nuxt/regions.yMSaIJZA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3a2-u/MLe/wrLEFk0Xb7kURwEEiEqJc\"",
    "mtime": "2026-12-09T19:37:35.063Z",
    "size": 930,
    "path": "../public/_nuxt/regions.yMSaIJZA.css"
  },
  "/_nuxt/register.DAIld1YF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"67-YIzLPdyJ1xNXA/oMNaM9EBSOF9s\"",
    "mtime": "2026-12-09T19:37:35.063Z",
    "size": 103,
    "path": "../public/_nuxt/register.DAIld1YF.css"
  },
  "/_nuxt/return-reasons.tU86Efyq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"109-vqF58kvRIMqOmgJwJdmuhkU2TPU\"",
    "mtime": "2026-12-09T19:37:35.063Z",
    "size": 265,
    "path": "../public/_nuxt/return-reasons.tU86Efyq.css"
  },
  "/_nuxt/reviews.BAt4WcAK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1b4-2Tyxtbuk9eBHBfzu/K/oDKjpsmw\"",
    "mtime": "2026-12-09T19:37:35.064Z",
    "size": 436,
    "path": "../public/_nuxt/reviews.BAt4WcAK.css"
  },
  "/_nuxt/settings.FHhQmN4O.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4aa-GKSj2dhOzXKRr2wj+i1PIVJa8Mk\"",
    "mtime": "2026-12-09T19:37:35.064Z",
    "size": 1194,
    "path": "../public/_nuxt/settings.FHhQmN4O.css"
  },
  "/_nuxt/tax-regions.D9lm3JHk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"25b-9W2M6Yw8Bg8iZbfqAbP1HYcwEaM\"",
    "mtime": "2026-12-09T19:37:35.064Z",
    "size": 603,
    "path": "../public/_nuxt/tax-regions.D9lm3JHk.css"
  },
  "/_nuxt/webhooks.Cg4T8P-j.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"270-wAg0MzSNow2BnmNib7+ztKIIErw\"",
    "mtime": "2026-12-09T19:37:35.064Z",
    "size": 624,
    "path": "../public/_nuxt/webhooks.Cg4T8P-j.css"
  },
  "/_nuxt/tm0k6aZp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1631b-BFjrDeS+FHFjbjxrCunMCMgWOko\"",
    "mtime": "2026-12-09T19:37:35.065Z",
    "size": 90907,
    "path": "../public/_nuxt/tm0k6aZp.js"
  },
  "/_nuxt/wishlist.B68NYKsE.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"340-AUxiIkFOScDCbIULyThn9MfukiQ\"",
    "mtime": "2026-12-09T19:37:35.065Z",
    "size": 832,
    "path": "../public/_nuxt/wishlist.B68NYKsE.css"
  },
  "/_nuxt/workflows.C3d6MzMk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"253-Zjuw4SbBjqVtMyGIROO949JlaCE\"",
    "mtime": "2026-12-09T19:37:35.065Z",
    "size": 595,
    "path": "../public/_nuxt/workflows.C3d6MzMk.css"
  },
  "/_nuxt/xwozJItl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e2-3bpDAY83QtcF7/LYOSwUzCrXvmg\"",
    "mtime": "2026-12-09T19:37:35.065Z",
    "size": 994,
    "path": "../public/_nuxt/xwozJItl.js"
  },
  "/images/products/basin-mixer-tap.svg": {
    "type": "image/svg+xml",
    "etag": "\"1232-T9R6VQDrvC2C/KRN6MsyaEgWZeY\"",
    "mtime": "2026-12-09T19:37:35.080Z",
    "size": 4658,
    "path": "../public/images/products/basin-mixer-tap.svg"
  },
  "/images/products/booster-water-pump.svg": {
    "type": "image/svg+xml",
    "etag": "\"1482-DSsX40NTK+AMYkloPh2dHwttIxU\"",
    "mtime": "2026-12-09T19:37:35.087Z",
    "size": 5250,
    "path": "../public/images/products/booster-water-pump.svg"
  },
  "/images/products/chest-freezer.svg": {
    "type": "image/svg+xml",
    "etag": "\"12f2-fVfzSSMDqbbx0DME6IPjEmOg7Po\"",
    "mtime": "2026-12-09T19:37:35.085Z",
    "size": 4850,
    "path": "../public/images/products/chest-freezer.svg"
  },
  "/images/products/close-coupled-wc.svg": {
    "type": "image/svg+xml",
    "etag": "\"12ba-kIb6MzhW/vT63NN3GNPRDu+GN3U\"",
    "mtime": "2026-12-09T19:37:35.084Z",
    "size": 4794,
    "path": "../public/images/products/close-coupled-wc.svg"
  },
  "/images/products/consumer-unit-rcd.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a98-6rk2dTcZPt/8xGYuhz3CocoAAx8\"",
    "mtime": "2026-12-09T19:37:35.085Z",
    "size": 6808,
    "path": "../public/images/products/consumer-unit-rcd.svg"
  },
  "/images/products/full-hd-monitor.svg": {
    "type": "image/svg+xml",
    "etag": "\"1368-BZJV1QQYJAJZSycqOP+EamULimc\"",
    "mtime": "2026-12-09T19:37:35.086Z",
    "size": 4968,
    "path": "../public/images/products/full-hd-monitor.svg"
  },
  "/images/products/instant-shower-heater.svg": {
    "type": "image/svg+xml",
    "etag": "\"1526-VA5sWXgB7Ip9eyUH4fTv3jm2kyM\"",
    "mtime": "2026-12-09T19:37:35.087Z",
    "size": 5414,
    "path": "../public/images/products/instant-shower-heater.svg"
  },
  "/images/products/inverter-split-ac.svg": {
    "type": "image/svg+xml",
    "etag": "\"1582-oAHEUqD53Y3qeSqiUUvUuNLclng\"",
    "mtime": "2026-12-09T19:37:35.085Z",
    "size": 5506,
    "path": "../public/images/products/inverter-split-ac.svg"
  },
  "/images/products/led-panel-light-18w.svg": {
    "type": "image/svg+xml",
    "etag": "\"12fd-RWn6vYKMggwc1zkywAeRD2CC2jI\"",
    "mtime": "2026-12-09T19:37:35.087Z",
    "size": 4861,
    "path": "../public/images/products/led-panel-light-18w.svg"
  },
  "/images/products/mono-laser-printer.svg": {
    "type": "image/svg+xml",
    "etag": "\"1334-xlNYAD4bHaOG8gr1gwzm0PpyiAw\"",
    "mtime": "2026-12-09T19:37:35.088Z",
    "size": 4916,
    "path": "../public/images/products/mono-laser-printer.svg"
  },
  "/images/products/microwave-oven-25l.svg": {
    "type": "image/svg+xml",
    "etag": "\"147a-ll3d6nUEw6aEdE/Q1lNMDCzPi8o\"",
    "mtime": "2026-12-09T19:37:35.088Z",
    "size": 5242,
    "path": "../public/images/products/microwave-oven-25l.svg"
  },
  "/images/products/parwani-gift-card.svg": {
    "type": "image/svg+xml",
    "etag": "\"1222-yJ5Necl7lyEsUeb3f71658Ad7e8\"",
    "mtime": "2026-12-09T19:37:35.089Z",
    "size": 4642,
    "path": "../public/images/products/parwani-gift-card.svg"
  },
  "/images/products/ppr-pipe-4m.svg": {
    "type": "image/svg+xml",
    "etag": "\"1374-RxPRKuITg86bF56rRfNA4samrf0\"",
    "mtime": "2026-12-09T19:37:35.089Z",
    "size": 4980,
    "path": "../public/images/products/ppr-pipe-4m.svg"
  },
  "/images/products/smart-touch-switch.svg": {
    "type": "image/svg+xml",
    "etag": "\"11eb-qV869pxE5Ph7J8UhT1PKHLCQImY\"",
    "mtime": "2026-12-09T19:37:35.089Z",
    "size": 4587,
    "path": "../public/images/products/smart-touch-switch.svg"
  },
  "/images/products/smart-tv-55.svg": {
    "type": "image/svg+xml",
    "etag": "\"1200-vC3OrdXTGrfLcDYIZUysewUs0Rs\"",
    "mtime": "2026-12-09T19:37:35.090Z",
    "size": 4608,
    "path": "../public/images/products/smart-tv-55.svg"
  },
  "/images/products/standing-fan.svg": {
    "type": "image/svg+xml",
    "etag": "\"1e86-wr3Sy/3QFs9Q5X+31U1Vk6I2y+I\"",
    "mtime": "2026-12-09T19:37:35.089Z",
    "size": 7814,
    "path": "../public/images/products/standing-fan.svg"
  },
  "/images/products/surge-protector-6way.svg": {
    "type": "image/svg+xml",
    "etag": "\"1ba8-hoWF85zZbxxjYN6XOO9f2lYW/uM\"",
    "mtime": "2026-12-09T19:37:35.091Z",
    "size": 7080,
    "path": "../public/images/products/surge-protector-6way.svg"
  },
  "/images/products/twin-earth-cable-100m.svg": {
    "type": "image/svg+xml",
    "etag": "\"1675-eRnee/34T+GQpgBDzbWapuB1N2c\"",
    "mtime": "2026-12-09T19:37:35.090Z",
    "size": 5749,
    "path": "../public/images/products/twin-earth-cable-100m.svg"
  },
  "/images/products/ups-1500va.svg": {
    "type": "image/svg+xml",
    "etag": "\"1318-oGrR8DqtO1eP1ZzlvqTAqkxKNAM\"",
    "mtime": "2026-12-09T19:37:35.091Z",
    "size": 4888,
    "path": "../public/images/products/ups-1500va.svg"
  },
  "/images/products/voltage-stabiliser.svg": {
    "type": "image/svg+xml",
    "etag": "\"1527-+6TAH812vF6C+372erZb4qBi5w8\"",
    "mtime": "2026-12-09T19:37:35.092Z",
    "size": 5415,
    "path": "../public/images/products/voltage-stabiliser.svg"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-r27LH3ubyi8NTRSzvR7yb/J+h3g\"",
    "mtime": "2026-12-09T19:37:34.951Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/builds/meta/141ff124-7258-4027-b939-aabacf5c93e8.json": {
    "type": "application/json",
    "etag": "\"58-QrLpJWhTKuNQAQ7EQb0GlcCpOv4\"",
    "mtime": "2026-12-09T19:37:34.943Z",
    "size": 88,
    "path": "../public/_nuxt/builds/meta/141ff124-7258-4027-b939-aabacf5c93e8.json"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
const _ROOT_FOLDER_RE = /^\/([A-Za-z]:)?$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const relative = function(from, to) {
  const _from = resolve(from).replace(_ROOT_FOLDER_RE, "$1").split("/");
  const _to = resolve(to).replace(_ROOT_FOLDER_RE, "$1").split("/");
  if (_to[0][1] === ":" && _from[0][1] === ":" && _from[0] !== _to[0]) {
    return _to.join("/");
  }
  const _fromCopy = [..._from];
  for (const segment of _fromCopy) {
    if (_to[0] !== segment) {
      break;
    }
    _from.shift();
    _to.shift();
  }
  return [..._from.map(() => ".."), ..._to].join("/");
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1},"/_nuxt/":{"maxAge":31536000}};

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
      throw createError$3({ statusCode: 404 });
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
    throw createError$3({ statusCode: 404 });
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
  const { password: _password, ...finalConfig } = defu(config, runtimeConfig.session, { name: USER_SESSION_COOKIE_NAME });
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

const _SxA8c9 = defineEventHandler$1(() => {});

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

const _lazy_we0pBI = () => import('../routes/api/_...path_.mjs');
const _lazy_BQQUHg = () => import('../routes/api/admin/api-keys/_id_.delete.mjs');
const _lazy_ltOOI0 = () => import('../routes/api/admin/api-keys/_id_.patch.mjs');
const _lazy_qtPUzf = () => import('../routes/api/admin/api-keys/_id/revoke.post.mjs');
const _lazy_0eD5I8 = () => import('../routes/api/admin/index.get.mjs');
const _lazy_Xle_Kh = () => import('../routes/api/admin/index.post.mjs');
const _lazy_gvUUsb = () => import('../routes/api/admin/index2.get.mjs');
const _lazy_3G0Nrr = () => import('../routes/api/admin/auth/login.post.mjs');
const _lazy_k9vOrR = () => import('../routes/api/admin/auth/logout.post.mjs');
const _lazy_T1euxx = () => import('../routes/api/admin/auth/me.get.mjs');
const _lazy_bnlIy7 = () => import('../routes/api/admin/campaigns/_id_.delete.mjs');
const _lazy_ACh_jl = () => import('../routes/api/admin/campaigns/_id_.post.mjs');
const _lazy_YMr1s5 = () => import('../routes/api/admin/index3.get.mjs');
const _lazy_2Iqz5U = () => import('../routes/api/admin/index2.post.mjs');
const _lazy_Ce5pch = () => import('../routes/api/admin/categories/_id_.delete.mjs');
const _lazy_1LOjc0 = () => import('../routes/api/admin/categories/_id_.post.mjs');
const _lazy_MI2Agr = () => import('../routes/api/admin/index4.get.mjs');
const _lazy_hU1YbI = () => import('../routes/api/admin/index3.post.mjs');
const _lazy_fFFweM = () => import('../routes/api/admin/collections/_id_.delete.mjs');
const _lazy_iUl0cz = () => import('../routes/api/admin/collections/_id_.post.mjs');
const _lazy_tWHXln = () => import('../routes/api/admin/index5.get.mjs');
const _lazy_pn4knD = () => import('../routes/api/admin/index4.post.mjs');
const _lazy_1Tw4gP = () => import('../routes/api/admin/index6.get.mjs');
const _lazy_SoDqA8 = () => import('../routes/api/admin/index7.get.mjs');
const _lazy_qgdT0s = () => import('../routes/api/admin/customer-groups/_id_.delete.mjs');
const _lazy_YyWxld = () => import('../routes/api/admin/customer-groups/_id_.post.mjs');
const _lazy_QC9ods = () => import('../routes/api/admin/customer-groups/_id/customers.post.mjs');
const _lazy_TeDX8c = () => import('../routes/api/admin/index8.get.mjs');
const _lazy_9sd3zi = () => import('../routes/api/admin/index5.post.mjs');
const _lazy_0y4HxL = () => import('../routes/api/admin/customers/_id_.delete.mjs');
const _lazy_sNP2km = () => import('../routes/api/admin/customers/_id_.get.mjs');
const _lazy_jpAm6K = () => import('../routes/api/admin/customers/_id_.post.mjs');
const _lazy_QOVmXU = () => import('../routes/api/admin/index9.get.mjs');
const _lazy_ZhJnzS = () => import('../routes/api/admin/index6.post.mjs');
const _lazy_oI4yJe = () => import('../routes/api/admin/draft-orders/_id_.delete.mjs');
const _lazy_mpZWld = () => import('../routes/api/admin/draft-orders/_id/convert.post.mjs');
const _lazy_jF475Z = () => import('../routes/api/admin/index10.get.mjs');
const _lazy_nY2yLN = () => import('../routes/api/admin/index7.post.mjs');
const _lazy_LN44es = () => import('../routes/api/admin/index11.get.mjs');
const _lazy_xy7AiW = () => import('../routes/api/admin/exports/orders.get.mjs');
const _lazy_vN5hoY = () => import('../routes/api/admin/exports/products.get.mjs');
const _lazy_goE6S4 = () => import('../routes/api/admin/fulfillment/setup.get.mjs');
const _lazy_6AdnPb = () => import('../routes/api/admin/gift-cards/_id_.post.mjs');
const _lazy_q2U9LZ = () => import('../routes/api/admin/index12.get.mjs');
const _lazy_WndTwm = () => import('../routes/api/admin/index8.post.mjs');
const _lazy_6TLK3M = () => import('../routes/api/admin/imports/products.post.mjs');
const _lazy_AMDZvI = () => import('../routes/api/admin/inventory/_id_.post.mjs');
const _lazy_26ufiP = () => import('../routes/api/admin/index13.get.mjs');
const _lazy_z6FF1W = () => import('../routes/api/admin/invites/_id_.delete.mjs');
const _lazy_Wwl2Y4 = () => import('../routes/api/admin/invites/accept.post.mjs');
const _lazy_FHcX3T = () => import('../routes/api/admin/index14.get.mjs');
const _lazy_GbC_op = () => import('../routes/api/admin/index9.post.mjs');
const _lazy_Ijy8mT = () => import('../routes/api/admin/invites/lookup.get.mjs');
const _lazy_ecqiUh = () => import('../routes/api/admin/orders/_id_.get.mjs');
const _lazy_2cTxXk = () => import('../routes/api/admin/orders/_id/allocate.post.mjs');
const _lazy_EA5mxL = () => import('../routes/api/admin/orders/_id/cancel.post.mjs');
const _lazy_4S0Li0 = () => import('../routes/api/admin/orders/_id/capture.post.mjs');
const _lazy_vhdt5V = () => import('../routes/api/admin/orders/_id/edits/_cid/confirm.post.mjs');
const _lazy__gRv2L = () => import('../routes/api/admin/orders/_id/edits/_cid/decline.post.mjs');
const _lazy_6hwayV = () => import('../routes/api/admin/orders/_id/index.post.mjs');
const _lazy_K2gXVt = () => import('../routes/api/admin/orders/_id/exchanges.post.mjs');
const _lazy_MYx8FW = () => import('../routes/api/admin/orders/_id/fulfillments/_fid/cancel.post.mjs');
const _lazy_yREyXD = () => import('../routes/api/admin/orders/_id/fulfillments/_fid/deliver.post.mjs');
const _lazy_SpJ7By = () => import('../routes/api/admin/orders/_id/fulfillments/_fid/ship.post.mjs');
const _lazy_s0ssxL = () => import('../routes/api/admin/orders/_id/index2.post.mjs');
const _lazy_iZljsj = () => import('../routes/api/admin/orders/_id/notes.post.mjs');
const _lazy_tDnBqG = () => import('../routes/api/admin/orders/_id/payments.post.mjs');
const _lazy_Zemryh = () => import('../routes/api/admin/orders/_id/refund.post.mjs');
const _lazy_F73lru = () => import('../routes/api/admin/orders/_id/returns/_rid/cancel.post.mjs');
const _lazy_2JYMWJ = () => import('../routes/api/admin/orders/_id/returns/_rid/receive.post.mjs');
const _lazy_tOxTtP = () => import('../routes/api/admin/orders/_id/index3.post.mjs');
const _lazy_3Qbd94 = () => import('../routes/api/admin/index15.get.mjs');
const _lazy_4NKDmr = () => import('../routes/api/admin/index16.get.mjs');
const _lazy_R3NqAD = () => import('../routes/api/admin/payment-settings/_provider_.post.mjs');
const _lazy_uCIdUN = () => import('../routes/api/admin/payment-settings/_provider/test.post.mjs');
const _lazy_hW7jsG = () => import('../routes/api/admin/index17.get.mjs');
const _lazy_bDAGam = () => import('../routes/api/admin/price-lists/_id_.delete.mjs');
const _lazy_54TYRa = () => import('../routes/api/admin/price-lists/_id_.get.mjs');
const _lazy_eHRkv0 = () => import('../routes/api/admin/price-lists/_id_.post.mjs');
const _lazy_V8dwp6 = () => import('../routes/api/admin/price-lists/_id/prices/_priceId_.delete.mjs');
const _lazy_ruNEp0 = () => import('../routes/api/admin/price-lists/_id/index.post.mjs');
const _lazy_4vuVsB = () => import('../routes/api/admin/index18.get.mjs');
const _lazy_T7k4mx = () => import('../routes/api/admin/index10.post.mjs');
const _lazy_xaDrmk = () => import('../routes/api/admin/product-tags/_id_.delete.mjs');
const _lazy_iVQWuA = () => import('../routes/api/admin/index19.get.mjs');
const _lazy_gqp74C = () => import('../routes/api/admin/index11.post.mjs');
const _lazy_vN9Vdm = () => import('../routes/api/admin/product-types/_id_.delete.mjs');
const _lazy_9GyftF = () => import('../routes/api/admin/index20.get.mjs');
const _lazy_HEvBkp = () => import('../routes/api/admin/index12.post.mjs');
const _lazy_QxMySk = () => import('../routes/api/admin/products/_id_.delete.mjs');
const _lazy_8HwMdl = () => import('../routes/api/admin/products/_id_.get.mjs');
const _lazy_FPV6uE = () => import('../routes/api/admin/products/_id_.post.mjs');
const _lazy_I7gnhV = () => import('../routes/api/admin/index21.get.mjs');
const _lazy_6TRPl9 = () => import('../routes/api/admin/index13.post.mjs');
const _lazy_NmpPi4 = () => import('../routes/api/admin/promotions/_id_.delete.mjs');
const _lazy_ttf3GD = () => import('../routes/api/admin/promotions/_id_.get.mjs');
const _lazy_QiXd1m = () => import('../routes/api/admin/promotions/_id_.post.mjs');
const _lazy_ftjSbJ = () => import('../routes/api/admin/index22.get.mjs');
const _lazy_Tm4tzv = () => import('../routes/api/admin/index14.post.mjs');
const _lazy_3ROWfv = () => import('../routes/api/admin/regions/_id_.delete.mjs');
const _lazy_ZB9alS = () => import('../routes/api/admin/regions/_id_.post.mjs');
const _lazy_u53ybW = () => import('../routes/api/admin/regions/_id/tax-rates.post.mjs');
const _lazy_AZSROa = () => import('../routes/api/admin/index23.get.mjs');
const _lazy_g2wvDg = () => import('../routes/api/admin/index15.post.mjs');
const _lazy_CWsxNZ = () => import('../routes/api/admin/return-reasons/_id_.delete.mjs');
const _lazy_Rebu4B = () => import('../routes/api/admin/index24.get.mjs');
const _lazy_JwO0GC = () => import('../routes/api/admin/index16.post.mjs');
const _lazy_gboKYp = () => import('../routes/api/admin/index25.get.mjs');
const _lazy_dy3y84 = () => import('../routes/api/admin/reviews/_id_.post.mjs');
const _lazy_i7o_Bw = () => import('../routes/api/admin/index26.get.mjs');
const _lazy_9t6Z5_ = () => import('../routes/api/admin/sales-channels/_id_.delete.mjs');
const _lazy_RsYpwW = () => import('../routes/api/admin/sales-channels/_id_.post.mjs');
const _lazy_mXSrMq = () => import('../routes/api/admin/index27.get.mjs');
const _lazy_0A7opi = () => import('../routes/api/admin/index17.post.mjs');
const _lazy_HkZC9h = () => import('../routes/api/admin/service-zones/_id_.delete.mjs');
const _lazy_aWBoPW = () => import('../routes/api/admin/service-zones/_id_.post.mjs');
const _lazy_lpR6LH = () => import('../routes/api/admin/shipping-options/_id_.delete.mjs');
const _lazy_K0gX8s = () => import('../routes/api/admin/shipping-options/_id_.post.mjs');
const _lazy_MWMKDZ = () => import('../routes/api/admin/index28.get.mjs');
const _lazy_VAicSB = () => import('../routes/api/admin/index18.post.mjs');
const _lazy_KifU3L = () => import('../routes/api/admin/shipping-profiles/_id_.delete.mjs');
const _lazy_TlK4Tb = () => import('../routes/api/admin/index29.get.mjs');
const _lazy_MDqf6a = () => import('../routes/api/admin/index19.post.mjs');
const _lazy_GmrRjt = () => import('../routes/api/admin/stats/analytics.get.mjs');
const _lazy_sNQALx = () => import('../routes/api/admin/stats/nav.get.mjs');
const _lazy_9vzLia = () => import('../routes/api/admin/stats/orders.get.mjs');
const _lazy_rlBMMu = () => import('../routes/api/admin/stock-locations/_id_.delete.mjs');
const _lazy_t4bx3C = () => import('../routes/api/admin/stock-locations/_id_.post.mjs');
const _lazy_KtOk9M = () => import('../routes/api/admin/stock-locations/_id/service-zones.post.mjs');
const _lazy_v4ELpa = () => import('../routes/api/admin/index30.get.mjs');
const _lazy_yiJ9It = () => import('../routes/api/admin/index20.post.mjs');
const _lazy_aZKlbp = () => import('../routes/api/admin/index31.get.mjs');
const _lazy_Pdmuia = () => import('../routes/api/admin/index21.post.mjs');
const _lazy_qCLomH = () => import('../routes/api/admin/tax-rates/_id_.delete.mjs');
const _lazy_yxuujB = () => import('../routes/api/admin/tax-rates/_id_.post.mjs');
const _lazy_BAUsoF = () => import('../routes/api/admin/index22.post.mjs');
const _lazy_1IIxH2 = () => import('../routes/api/admin/users/_id_.delete.mjs');
const _lazy_bStELb = () => import('../routes/api/admin/users/_id_.patch.mjs');
const _lazy_pVAZvD = () => import('../routes/api/admin/index32.get.mjs');
const _lazy_CSR2j3 = () => import('../routes/api/admin/users/me.patch.mjs');
const _lazy_BxycQQ = () => import('../routes/api/admin/index33.get.mjs');
const _lazy_plitkW = () => import('../routes/api/admin/webhooks/_id_.delete.mjs');
const _lazy_QCXsMv = () => import('../routes/api/admin/webhooks/_id_.post.mjs');
const _lazy_cgapVo = () => import('../routes/api/admin/webhooks/_id/deliveries.get.mjs');
const _lazy_FoFt44 = () => import('../routes/api/admin/webhooks/_id/test.post.mjs');
const _lazy_qI798Q = () => import('../routes/api/admin/webhooks/deliveries/_id/retry.post.mjs');
const _lazy_Ndljpl = () => import('../routes/api/admin/index34.get.mjs');
const _lazy_AkOJt4 = () => import('../routes/api/admin/index23.post.mjs');
const _lazy_cqKxD7 = () => import('../routes/api/cron/cart-expiry.get.mjs');
const _lazy_2ACG7P = () => import('../routes/api/cron/reservation-release.get.mjs');
const _lazy_i4F83f = () => import('../routes/api/cron/webhook-retry.get.mjs');
const _lazy_ukijGj = () => import('../routes/api/docs.get.mjs');
const _lazy_STDx9c = () => import('../routes/api/store/auth/login.post.mjs');
const _lazy_hZkJnt = () => import('../routes/api/store/auth/logout.post.mjs');
const _lazy_0MTa__ = () => import('../routes/api/store/carts/_id_.get.mjs');
const _lazy_ImL0_U = () => import('../routes/api/store/carts/_id_.post.mjs');
const _lazy_SKDj8y = () => import('../routes/api/store/carts/_id/complete.post.mjs');
const _lazy_Sk5nMO = () => import('../routes/api/store/carts/_id/line-items/_lineId_.delete.mjs');
const _lazy_UriSOm = () => import('../routes/api/store/carts/_id/line-items/_lineId_.post.mjs');
const _lazy_7J8wxb = () => import('../routes/api/store/carts/_id/index.post.mjs');
const _lazy_lwLNZB = () => import('../routes/api/store/carts/_id/payment-sessions.post.mjs');
const _lazy_q9SpzG = () => import('../routes/api/store/carts/_id/promotions/_code_.delete.mjs');
const _lazy_SWRMdb = () => import('../routes/api/store/carts/_id/index2.post.mjs');
const _lazy_1am7gN = () => import('../routes/api/store/carts/_id/shipping-methods.post.mjs');
const _lazy_lUmwQY = () => import('../routes/api/store/carts/_id/shipping-options.get.mjs');
const _lazy_gVpF9D = () => import('../routes/api/store/index.post.mjs');
const _lazy_Ei6Ted = () => import('../routes/api/store/index.get.mjs');
const _lazy_2sSQ7o = () => import('../routes/api/store/collections/_handle_.get.mjs');
const _lazy_LWIhzQ = () => import('../routes/api/store/index2.get.mjs');
const _lazy_p8Ke2V = () => import('../routes/api/store/index2.post.mjs');
const _lazy_2hUkHo = () => import('../routes/api/store/customers/me.get.mjs');
const _lazy_trUS8_ = () => import('../routes/api/store/customers/me.patch.mjs');
const _lazy_4qhvqI = () => import('../routes/api/store/customers/me/addresses/_id_.delete.mjs');
const _lazy_8JjEQx = () => import('../routes/api/store/customers/me/addresses/_id_.patch.mjs');
const _lazy_oMPJuJ = () => import('../routes/api/store/customers/me/index.get.mjs');
const _lazy_NWcFyb = () => import('../routes/api/store/customers/me/index.post.mjs');
const _lazy_rJQjew = () => import('../routes/api/store/customers/me/orders/_id_.get.mjs');
const _lazy_JAcbdn = () => import('../routes/api/store/customers/me/index2.get.mjs');
const _lazy_Zm5zN1 = () => import('../routes/api/store/orders/_id_.get.mjs');
const _lazy_42ysNN = () => import('../routes/api/store/orders/lookup.post.mjs');
const _lazy_ebkSir = () => import('../routes/api/store/products/_handle_.get.mjs');
const _lazy_Z1EC78 = () => import('../routes/api/store/products/_handle/reviews.get.mjs');
const _lazy_hS_gM9 = () => import('../routes/api/store/products/_handle/reviews.post.mjs');
const _lazy_p9zUJC = () => import('../routes/api/store/index3.get.mjs');
const _lazy_kq6NSE = () => import('../routes/api/store/index4.get.mjs');
const _lazy_Uqs_Oj = () => import('../routes/api/webhooks/paystack.post.mjs');
const _lazy_psSSE1 = () => import('../routes/api/webhooks/stripe.post.mjs');
const _lazy_6Yth8Y = () => import('../routes/renderer.mjs');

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
  { route: '/api/_auth/session', handler: _szpR27, lazy: false, middleware: false, method: "delete" },
  { route: '/api/_auth/session', handler: _ZFdThv, lazy: false, middleware: false, method: "get" },
  { route: '/__nuxt_island/**', handler: _SxA8c9, lazy: false, middleware: false, method: undefined },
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
    debug: destr(false),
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
  const router = createRouter({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => b(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return C$1(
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

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    debug("received shut down signal", signal);
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((error) => {
      debug("server shut down error occurred", error);
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof Bt.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    debug("Destroy Connections : " + (force ? "forced close" : "close"));
    let counter = 0;
    let secureCounter = 0;
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        counter++;
        destroy(socket);
      }
    }
    debug("Connections destroyed : " + counter);
    debug("Connection Counter    : " + connectionCounter);
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        secureCounter++;
        destroy(socket);
      }
    }
    debug("Secure Connections destroyed : " + secureCounter);
    debug("Secure Connection Counter    : " + secureConnectionCounter);
  }
  server.on("request", (req, res) => {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", () => {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", () => {
    debug("closed");
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      debug("Close http server");
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    debug("shutdown signal - " + sig);
    if (options.development) {
      debug("DEV-Mode - immediate forceful shutdown");
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          debug("executing finally()");
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      debug(`waitForReadyToShutDown... ${totalNumInterval}`);
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        debug("All connections closed. Continue to shutting down");
        return Promise.resolve(false);
      }
      debug("Schedule the next waitForReadyToShutdown");
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    debug("shutting down");
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      debug("Do onShutdown now");
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((error) => {
      const errString = typeof error === "string" ? error : JSON.stringify(error);
      debug(errString);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT || "", 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((error) => {
          console.error(error);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
const server = cert && key ? new Server({ key, cert }, toNodeListener(nitroApp.h3App)) : new Server$1(toNodeListener(nitroApp.h3App));
const _port = destr(process.env.NITRO_PORT || process.env.PORT);
const port = _port === 0 ? 0 : _port || 3e3;
const host = process.env.NITRO_HOST || process.env.HOST;
const path = process.env.NITRO_UNIX_SOCKET;
const listener = server.listen(path ? { path } : { port, host }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  const protocol = cert && key ? "https" : "http";
  const addressInfo = listener.address();
  if (typeof addressInfo === "string") {
    console.log(`Listening on unix socket ${addressInfo}`);
    return;
  }
  const baseURL = (useRuntimeConfig$1().app.baseURL || "").replace(/\/$/, "");
  const url = `${protocol}://${addressInfo.family === "IPv6" ? `[${addressInfo.address}]` : addressInfo.address}:${addressInfo.port}${baseURL}`;
  console.log(`Listening on ${url}`);
});
trapUnhandledNodeErrors();
setupGracefulShutdown(listener, nitroApp);
const nodeServer = {};

export { taxRate as $, getQuery as A, readBody as B, ApiError as C, isError as D, setResponseStatus as E, getUserSession as F, clearUserSession as G, replaceUserSession as H, getHeader as I, useRuntimeConfig$1 as J, getCookie$2 as K, getRequestIP as L, rateLimit as M, setResponseHeader as N, useRuntimeConfig as O, customerAddress as P, order as Q, store as R, emitEvent as S, orderItem as T, productVariant as U, inventoryItem as V, reservation as W, paymentCollection as X, payment as Y, orderTransaction as Z, orderEvent as _, apiError as a, paymentSession as a$, shippingOption as a0, shippingOptionPrice as a1, orderShippingMethod as a2, allocate as a3, applyBps as a4, cartLineItem as a5, cartShippingMethod as a6, cartPromotion as a7, productSalesChannel as a8, cart as a9, invite as aA, sendEmail as aB, inviteEmail as aC, fulfillment as aD, orderReturn as aE, refund as aF, orderChange as aG, fulfillmentItem as aH, fulfillmentTracking as aI, returnItem as aJ, exchangeItem as aK, returnReason as aL, orderVersion as aM, divRound as aN, paymentCredential as aO, regionPaymentProvider as aP, productReview as aQ, readMultipartFormData as aR, webhookEndpoint as aS, assertSafeWebhookUrl as aT, webhookDelivery as aU, newId as aV, attemptDelivery as aW, deliverDue as aX, createEndpoint as aY, idempotencyKey as aZ, getStoreOrder as a_, promotionRule as aa, inventoryLevel as ab, priceList as ac, price as ad, priceSet as ae, sumMinor as af, assertMinor as ag, inclusiveTax as ah, exchange as ai, productType as aj, productTag as ak, productTagLink as al, productOption as am, productOptionValue as an, variantOptionValue as ao, fromMinor as ap, toMinor as aq, productImage as ar, shippingProfile as as, storeCurrency as at, stockLocation as au, serviceZone as av, serviceZoneCountry as aw, giftCard as ax, useServerConfig as ay, withTx as az, apiKey as b, listCustomerOrders as b0, readRawBody as b1, getRequestHeaders as b2, appRootTag as b3, appRootAttrs as b4, appSpaLoaderTag as b5, appSpaLoaderAttrs as b6, buildAssetsURL as b7, publicAssetsURL as b8, writeEarlyHints as b9, createError$3 as ba, useNitroApp as bb, getRouteRules as bc, createHead as bd, NUXT_PRERENDER_NO_SSR_ROUTES as be, unheadOptions as bf, appId as bg, getQuery$1 as bh, appHead as bi, destr as bj, NUXT_SSR_STREAMING as bk, renderSSRHeadOptions as bl, appTeleportAttrs as bm, NUXT_NO_SCRIPTS_PATTERNS as bn, relative as bo, joinURL as bp, NUXT_PAYLOAD_INLINE as bq, appTeleportTag as br, NUXT_PAGE_PATTERNS as bs, defineRenderHandler as bt, toRequestEvent as bu, baseURL as bv, formatMoney as bw, configValue as bx, nodeServer as by, conflict as c, useTx as d, badRequest as e, apiKeySalesChannel as f, auditLog as g, user as h, campaign as i, productCategory as j, productCategoryProduct as k, productCollection as l, product as m, notFound as n, regionCountry as o, promotion as p, currency as q, region as r, salesChannel as s, customerGroup as t, useDb as u, priceListCustomerGroup as v, customerGroupMember as w, customer as x, defineEventHandler$1 as y, getRouterParams as z };
//# sourceMappingURL=nitro.mjs.map
