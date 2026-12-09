import { u as useDb, g as auditLog, L as getRequestIP } from '../nitro/nitro.mjs';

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

export { audit as a };
//# sourceMappingURL=audit.mjs.map
