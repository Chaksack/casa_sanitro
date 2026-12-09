import { y as defineEventHandler, z as getRouterParams, A as getQuery, B as readBody, C as ApiError, D as isError, E as setResponseStatus } from '../nitro/nitro.mjs';
import { ZodError } from 'zod';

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
  return defineEventHandler(async (event) => {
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
      query: schemas.query ? schemas.query.parse(getQuery(event)) : void 0,
      params: schemas.params ? schemas.params.parse(getRouterParams(event, { decode: true })) : void 0
    };
    return fn(event, input);
  });
}
function listResponse(data, count, limit, offset) {
  return { data, count, limit, offset };
}

export { defineValidatedHandler as a, defineApiHandler as d, listResponse as l };
//# sourceMappingURL=api.mjs.map
