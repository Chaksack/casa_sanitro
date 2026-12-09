import type { ComputedRef, MaybeRef } from "vue";
import type { ComponentProps } from "../../node_modules/.pnpm/vue-component-type-helpers@3.3.14/node_modules/vue-component-type-helpers/index.js";

declare module 'nuxt/app' {
  interface NuxtLayouts {
    admin: ComponentProps<typeof import("/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/app/layouts/admin.vue").default>
    auth: ComponentProps<typeof import("/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/app/layouts/auth.vue").default>
    default: ComponentProps<typeof import("/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/app/layouts/default.vue").default>
    settings: ComponentProps<typeof import("/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/app/layouts/settings.vue").default>
  }
  export type LayoutKey = keyof NuxtLayouts extends never ? string : keyof NuxtLayouts
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false> | {
      [K in LayoutKey]: {
        name?: MaybeRef<K | false> | ComputedRef<K | false>
        props?: NuxtLayouts[K]
      }
    }[LayoutKey]
  }
}