import { X as executeAsync, a as defineNuxtRouteMiddleware, s as navigateTo } from "./error-DLiBjqnw.js";
import { o as useUserSession } from "../server.mjs";
// app/middleware/customer-auth.ts
var customer_auth_default = defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	const { session, fetch } = useUserSession();
	if (!session.value?.customer) [__temp, __restore] = executeAsync(() => fetch()), __temp = await __temp, __restore();
	if (!session.value?.customer) return navigateTo({
		path: "/account/login",
		query: { redirect: to.fullPath }
	});
}, 1);
export { customer_auth_default as default };

//# sourceMappingURL=customer-auth-WUgT9ODy.js.map