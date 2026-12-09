import { h as hashPassword, v as verifyPassword } from './password2.mjs';

let dummyHash = null;
async function verifyPasswordConstantTime(hash, plain) {
  if (!hash) {
    dummyHash != null ? dummyHash : dummyHash = hashPassword("kola-dummy-password-for-timing");
    await verifyPassword(await dummyHash, plain);
    return false;
  }
  return verifyPassword(hash, plain);
}

export { verifyPasswordConstantTime as v };
//# sourceMappingURL=password.mjs.map
