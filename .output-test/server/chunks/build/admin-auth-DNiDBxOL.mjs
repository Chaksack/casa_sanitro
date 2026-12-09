import { d as defineNuxtRouteMiddleware, u as useUserSession, e as executeAsync, n as navigateTo } from '../virtual/entry.mjs';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import 'vue';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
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
import 'drizzle-orm';
import 'resend';
import 'ipx';
import 'vue-router';
import 'vue/server-renderer';
import 'pinia';

var admin_auth_default = defineNuxtRouteMiddleware(async (to) => {
  var _a, _b;
  let __temp, __restore;
  const { session, fetch } = useUserSession();
  if (!((_a = session.value) == null ? void 0 : _a.admin)) [__temp, __restore] = executeAsync(() => fetch()), __temp = await __temp, __restore();
  if (!((_b = session.value) == null ? void 0 : _b.admin)) return navigateTo({
    path: "/admin/login",
    query: to.fullPath !== "/admin" ? { redirect: to.fullPath } : {}
  });
});

export { admin_auth_default as default };
//# sourceMappingURL=admin-auth-DNiDBxOL.mjs.map
