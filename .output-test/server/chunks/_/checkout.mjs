import { ay as useServerConfig, S as emitEvent, az as withTx, u as useDb } from '../nitro/nitro.mjs';
import { u as usePaymentProvider } from './payments.mjs';

function useCheckoutDeps() {
  const url = useServerConfig().databaseUrl;
  return {
    db: useDb(),
    withTx: (fn) => withTx(url, fn),
    provider: usePaymentProvider,
    emit: (name, data) => emitEvent(name, data)
  };
}

export { useCheckoutDeps as u };
//# sourceMappingURL=checkout.mjs.map
