
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const AdminActivityTimeline: typeof import("../app/components/admin/ActivityTimeline.vue")['default']
export const AdminApiKeys: typeof import("../app/components/admin/ApiKeys.vue")['default']
export const AdminPageHeader: typeof import("../app/components/admin/PageHeader.vue")['default']
export const AdminProductEditor: typeof import("../app/components/admin/ProductEditor.vue")['default']
export const AdminPromotionEditor: typeof import("../app/components/admin/PromotionEditor.vue")['default']
export const AdminSalesChart: typeof import("../app/components/admin/SalesChart.vue")['default']
export const AdminSidebar: typeof import("../app/components/admin/Sidebar.vue")['default']
export const StoreCartDrawer: typeof import("../app/components/store/CartDrawer.vue")['default']
export const StoreCartLines: typeof import("../app/components/store/CartLines.vue")['default']
export const StoreCartTotals: typeof import("../app/components/store/CartTotals.vue")['default']
export const StoreCheckoutStep: typeof import("../app/components/store/CheckoutStep.vue")['default']
export const StoreDeptMark: typeof import("../app/components/store/DeptMark.vue")['default']
export const StoreImage: typeof import("../app/components/store/Image.vue")['default']
export const StoreListing: typeof import("../app/components/store/Listing.vue")['default']
export const StoreOrderView: typeof import("../app/components/store/OrderView.vue")['default']
export const StorePrice: typeof import("../app/components/store/Price.vue")['default']
export const StoreProductCard: typeof import("../app/components/store/ProductCard.vue")['default']
export const StoreProductGrid: typeof import("../app/components/store/ProductGrid.vue")['default']
export const StoreQuantityStepper: typeof import("../app/components/store/QuantityStepper.vue")['default']
export const StoreQuickAdd: typeof import("../app/components/store/QuickAdd.vue")['default']
export const StoreRegionSelect: typeof import("../app/components/store/RegionSelect.vue")['default']
export const StoreReviews: typeof import("../app/components/store/Reviews.vue")['default']
export const StoreSiteFooter: typeof import("../app/components/store/SiteFooter.vue")['default']
export const StoreSiteHeader: typeof import("../app/components/store/SiteHeader.vue")['default']
export const UiAvatar: typeof import("../app/components/ui/Avatar.vue")['default']
export const UiBadge: typeof import("../app/components/ui/Badge.vue")['default']
export const UiButton: typeof import("../app/components/ui/Button.vue")['default']
export const UiCard: typeof import("../app/components/ui/Card.vue")['default']
export const UiCheckbox: typeof import("../app/components/ui/Checkbox.vue")['default']
export const UiDialog: typeof import("../app/components/ui/Dialog.vue")['default']
export const UiDrawer: typeof import("../app/components/ui/Drawer.vue")['default']
export const UiEmptyState: typeof import("../app/components/ui/EmptyState.vue")['default']
export const UiInput: typeof import("../app/components/ui/Input.vue")['default']
export const UiKpiStrip: typeof import("../app/components/ui/KpiStrip.vue")['default']
export const UiMenu: typeof import("../app/components/ui/Menu.vue")['default']
export const UiMoney: typeof import("../app/components/ui/Money.vue")['default']
export const UiPagination: typeof import("../app/components/ui/Pagination.vue")['default']
export const UiSelect: typeof import("../app/components/ui/Select.vue")['default']
export const UiStatusBadge: typeof import("../app/components/ui/StatusBadge.vue")['default']
export const UiTable: typeof import("../app/components/ui/Table.vue")['default']
export const UiTabs: typeof import("../app/components/ui/Tabs.vue")['default']
export const UiTextarea: typeof import("../app/components/ui/Textarea.vue")['default']
export const UiThumb: typeof import("../app/components/ui/Thumb.vue")['default']
export const UiToast: typeof import("../app/components/ui/Toast.vue")['default']
export const AuthState: typeof import("../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']
/**
 * Displays the welcome screen used by new Nuxt projects.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
 */
export const NuxtWelcome: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/welcome.vue")['default']
/**
 * Renders the selected layout around pages or error content.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
 */
export const NuxtLayout: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
/**
 * Catches client-side errors from its default slot and renders an error slot.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
 */
export const NuxtErrorBoundary: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
/**
 * Renders its default slot only on the client, with an optional server fallback.
 *
 * @see https://nuxt.com/docs/4.x/api/components/client-only
 */
export const ClientOnly: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/client-only")['default']
/**
 * Renders its content only during development.
 *
 * @see https://nuxt.com/docs/4.x/api/components/dev-only
 */
export const DevOnly: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/server-placeholder")['default']
/**
 * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
 */
export const NuxtLink: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-link")['default']
/**
 * Displays a progress bar during page navigation.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
 */
export const NuxtLoadingIndicator: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
/**
 * Formats dates and times consistently across server and client using the user's locale.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
 */
export const NuxtTime: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
/**
 * Announces route changes to assistive technologies using the current page title.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
 */
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
/**
 * Announces dynamic content changes to assistive technologies.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
 */
export const NuxtAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
export const NuxtImg: typeof import("../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
export const NuxtPicture: typeof import("../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
/**
 * Renders the current page from the `pages/` directory.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
 */
export const NuxtPage: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Body']
/**
 * Renders a non-interactive server component without shipping client-side JavaScript.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
 */
export const NuxtIsland: typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAdminActivityTimeline: LazyComponent<typeof import("../app/components/admin/ActivityTimeline.vue")['default']>
export const LazyAdminApiKeys: LazyComponent<typeof import("../app/components/admin/ApiKeys.vue")['default']>
export const LazyAdminPageHeader: LazyComponent<typeof import("../app/components/admin/PageHeader.vue")['default']>
export const LazyAdminProductEditor: LazyComponent<typeof import("../app/components/admin/ProductEditor.vue")['default']>
export const LazyAdminPromotionEditor: LazyComponent<typeof import("../app/components/admin/PromotionEditor.vue")['default']>
export const LazyAdminSalesChart: LazyComponent<typeof import("../app/components/admin/SalesChart.vue")['default']>
export const LazyAdminSidebar: LazyComponent<typeof import("../app/components/admin/Sidebar.vue")['default']>
export const LazyStoreCartDrawer: LazyComponent<typeof import("../app/components/store/CartDrawer.vue")['default']>
export const LazyStoreCartLines: LazyComponent<typeof import("../app/components/store/CartLines.vue")['default']>
export const LazyStoreCartTotals: LazyComponent<typeof import("../app/components/store/CartTotals.vue")['default']>
export const LazyStoreCheckoutStep: LazyComponent<typeof import("../app/components/store/CheckoutStep.vue")['default']>
export const LazyStoreDeptMark: LazyComponent<typeof import("../app/components/store/DeptMark.vue")['default']>
export const LazyStoreImage: LazyComponent<typeof import("../app/components/store/Image.vue")['default']>
export const LazyStoreListing: LazyComponent<typeof import("../app/components/store/Listing.vue")['default']>
export const LazyStoreOrderView: LazyComponent<typeof import("../app/components/store/OrderView.vue")['default']>
export const LazyStorePrice: LazyComponent<typeof import("../app/components/store/Price.vue")['default']>
export const LazyStoreProductCard: LazyComponent<typeof import("../app/components/store/ProductCard.vue")['default']>
export const LazyStoreProductGrid: LazyComponent<typeof import("../app/components/store/ProductGrid.vue")['default']>
export const LazyStoreQuantityStepper: LazyComponent<typeof import("../app/components/store/QuantityStepper.vue")['default']>
export const LazyStoreQuickAdd: LazyComponent<typeof import("../app/components/store/QuickAdd.vue")['default']>
export const LazyStoreRegionSelect: LazyComponent<typeof import("../app/components/store/RegionSelect.vue")['default']>
export const LazyStoreReviews: LazyComponent<typeof import("../app/components/store/Reviews.vue")['default']>
export const LazyStoreSiteFooter: LazyComponent<typeof import("../app/components/store/SiteFooter.vue")['default']>
export const LazyStoreSiteHeader: LazyComponent<typeof import("../app/components/store/SiteHeader.vue")['default']>
export const LazyUiAvatar: LazyComponent<typeof import("../app/components/ui/Avatar.vue")['default']>
export const LazyUiBadge: LazyComponent<typeof import("../app/components/ui/Badge.vue")['default']>
export const LazyUiButton: LazyComponent<typeof import("../app/components/ui/Button.vue")['default']>
export const LazyUiCard: LazyComponent<typeof import("../app/components/ui/Card.vue")['default']>
export const LazyUiCheckbox: LazyComponent<typeof import("../app/components/ui/Checkbox.vue")['default']>
export const LazyUiDialog: LazyComponent<typeof import("../app/components/ui/Dialog.vue")['default']>
export const LazyUiDrawer: LazyComponent<typeof import("../app/components/ui/Drawer.vue")['default']>
export const LazyUiEmptyState: LazyComponent<typeof import("../app/components/ui/EmptyState.vue")['default']>
export const LazyUiInput: LazyComponent<typeof import("../app/components/ui/Input.vue")['default']>
export const LazyUiKpiStrip: LazyComponent<typeof import("../app/components/ui/KpiStrip.vue")['default']>
export const LazyUiMenu: LazyComponent<typeof import("../app/components/ui/Menu.vue")['default']>
export const LazyUiMoney: LazyComponent<typeof import("../app/components/ui/Money.vue")['default']>
export const LazyUiPagination: LazyComponent<typeof import("../app/components/ui/Pagination.vue")['default']>
export const LazyUiSelect: LazyComponent<typeof import("../app/components/ui/Select.vue")['default']>
export const LazyUiStatusBadge: LazyComponent<typeof import("../app/components/ui/StatusBadge.vue")['default']>
export const LazyUiTable: LazyComponent<typeof import("../app/components/ui/Table.vue")['default']>
export const LazyUiTabs: LazyComponent<typeof import("../app/components/ui/Tabs.vue")['default']>
export const LazyUiTextarea: LazyComponent<typeof import("../app/components/ui/Textarea.vue")['default']>
export const LazyUiThumb: LazyComponent<typeof import("../app/components/ui/Thumb.vue")['default']>
export const LazyUiToast: LazyComponent<typeof import("../app/components/ui/Toast.vue")['default']>
export const LazyAuthState: LazyComponent<typeof import("../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtWelcome>`.
 *
 * Displays the welcome screen used by new Nuxt projects.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
 */
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtLayout>`.
 *
 * Renders the selected layout around pages or error content.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
 */
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
/**
 * Lazy-loaded version of `<NuxtErrorBoundary>`.
 *
 * Catches client-side errors from its default slot and renders an error slot.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
 */
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
/**
 * Lazy-loaded version of `<ClientOnly>`.
 *
 * Renders its default slot only on the client, with an optional server fallback.
 *
 * @see https://nuxt.com/docs/4.x/api/components/client-only
 */
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/client-only")['default']>
/**
 * Lazy-loaded version of `<DevOnly>`.
 *
 * Renders its content only during development.
 *
 * @see https://nuxt.com/docs/4.x/api/components/dev-only
 */
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
/**
 * Lazy-loaded version of `<NuxtLink>`.
 *
 * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
 */
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
/**
 * Lazy-loaded version of `<NuxtLoadingIndicator>`.
 *
 * Displays a progress bar during page navigation.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
 */
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
/**
 * Lazy-loaded version of `<NuxtTime>`.
 *
 * Formats dates and times consistently across server and client using the user's locale.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
 */
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
 *
 * Announces route changes to assistive technologies using the current page title.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
 */
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
/**
 * Lazy-loaded version of `<NuxtAnnouncer>`.
 *
 * Announces dynamic content changes to assistive technologies.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
 */
export const LazyNuxtAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtPage>`.
 *
 * Renders the current page from the `pages/` directory.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
 */
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Body']>
/**
 * Lazy-loaded version of `<NuxtIsland>`.
 *
 * Renders a non-interactive server component without shipping client-side JavaScript.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
 */
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
