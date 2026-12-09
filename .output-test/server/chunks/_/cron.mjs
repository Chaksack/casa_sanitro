import { ay as useServerConfig, I as getHeader, a as apiError } from '../nitro/nitro.mjs';
import { b as safeEqual } from './crypto.mjs';
import { a as audit } from './audit.mjs';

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

export { runCronJob as r };
//# sourceMappingURL=cron.mjs.map
