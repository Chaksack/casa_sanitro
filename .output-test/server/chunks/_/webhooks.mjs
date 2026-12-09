import { ay as useServerConfig, a as apiError, aX as deliverDue, u as useDb } from '../nitro/nitro.mjs';

function webhookKey() {
  const key = useServerConfig().webhookSigningKey;
  if (!key) throw apiError(503, "webhooks_not_configured", "Set WEBHOOK_SIGNING_KEY (or CRON_SECRET) to send webhooks");
  return key;
}
const deliverDueWebhooks = (limit = 50) => deliverDue(useDb(), { serverKey: webhookKey(), limit });

export { deliverDueWebhooks as d, webhookKey as w };
//# sourceMappingURL=webhooks.mjs.map
