import { z } from 'zod';
import { U as USER_ROLES } from './roles.mjs';
import { a as addressSchema, e as emailSchema, p as passwordSchema } from './common.mjs';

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

export { apiKeyUpdateSchema as a, apiKeyCreateSchema as b, inviteCreateSchema as c, customerRegisterSchema as d, customerAddressSchema as e, customerUpdateSchema as f, inviteAcceptSchema as i, loginSchema as l, profileUpdateSchema as p, userUpdateSchema as u };
//# sourceMappingURL=auth2.mjs.map
