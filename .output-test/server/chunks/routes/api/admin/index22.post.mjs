import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { ay as useServerConfig, a as apiError, I as getHeader, aR as readMultipartFormData, e as badRequest } from '../../../nitro/nitro.mjs';
import { del, put } from '@vercel/blob';
import { a as audit } from '../../../_/audit.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../_/roles.mjs';
import 'unhead/server';
import 'vue';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'nostics';
import 'uint8array-extras';
import '@neondatabase/serverless';
import 'drizzle-orm/neon-http';
import 'drizzle-orm/neon-serverless';
import 'drizzle-orm/node-postgres';
import 'pg';
import 'ws';
import 'drizzle-orm/pg-core';
import 'ulid';
import 'resend';
import 'node:url';
import 'ipx';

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
  const { blobReadWriteToken, allowDataUrlUploads } = useServerConfig();
  if (blobReadWriteToken) return vercelBlobStorage(blobReadWriteToken);
  if (allowDataUrlUploads) return dataUrlStorage();
  throw apiError(503, "storage_not_configured", "File storage is not configured (set BLOB_READ_WRITE_TOKEN)");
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
const index_post = defineApiHandler(async (event) => {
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

export { index_post as default };
//# sourceMappingURL=index22.post.mjs.map
