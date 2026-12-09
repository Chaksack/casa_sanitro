import { X as executeAsync, a as defineNuxtRouteMiddleware, s as navigateTo } from "./error-DLiBjqnw.js";
import { o as useUserSession } from "../server.mjs";
// app/middleware/admin-auth.ts
var admin_auth_default = defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	const { session, fetch } = useUserSession();
	if (!session.value?.admin) [__temp, __restore] = executeAsync(() => fetch()), __temp = await __temp, __restore();
	if (!session.value?.admin) return navigateTo({
		path: "/admin/login",
		query: to.fullPath !== "/admin" ? { redirect: to.fullPath } : {}
	});
}, 1);
export { admin_auth_default as default };

//# sourceMappingURL=admin-auth-DNiDBxOL.js.map