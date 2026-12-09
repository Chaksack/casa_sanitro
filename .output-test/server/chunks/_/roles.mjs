const USER_ROLES = ["owner", "admin", "member"];
const RANK = { member: 1, admin: 2, owner: 3 };
function hasRole(role, min) {
  return RANK[role] >= RANK[min];
}
function canAssignRole(actor, target) {
  if (actor === "owner") return true;
  if (actor === "admin") return target !== "owner";
  return false;
}

export { USER_ROLES as U, canAssignRole as c, hasRole as h };
//# sourceMappingURL=roles.mjs.map
