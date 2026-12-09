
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

interface _GlobalComponents {
  AdminActivityTimeline: typeof import("../../app/components/admin/ActivityTimeline.vue")['default']
  AdminApiKeys: typeof import("../../app/components/admin/ApiKeys.vue")['default']
  AdminPageHeader: typeof import("../../app/components/admin/PageHeader.vue")['default']
  AdminProductEditor: typeof import("../../app/components/admin/ProductEditor.vue")['default']
  AdminPromotionEditor: typeof import("../../app/components/admin/PromotionEditor.vue")['default']
  AdminSalesChart: typeof import("../../app/components/admin/SalesChart.vue")['default']
  AdminSidebar: typeof import("../../app/components/admin/Sidebar.vue")['default']
  StoreCartDrawer: typeof import("../../app/components/store/CartDrawer.vue")['default']
  StoreCartLines: typeof import("../../app/components/store/CartLines.vue")['default']
  StoreCartTotals: typeof import("../../app/components/store/CartTotals.vue")['default']
  StoreCheckoutStep: typeof import("../../app/components/store/CheckoutStep.vue")['default']
  StoreDeptMark: typeof import("../../app/components/store/DeptMark.vue")['default']
  StoreImage: typeof import("../../app/components/store/Image.vue")['default']
  StoreListing: typeof import("../../app/components/store/Listing.vue")['default']
  StoreOrderView: typeof import("../../app/components/store/OrderView.vue")['default']
  StorePrice: typeof import("../../app/components/store/Price.vue")['default']
  StoreProductCard: typeof import("../../app/components/store/ProductCard.vue")['default']
  StoreProductGrid: typeof import("../../app/components/store/ProductGrid.vue")['default']
  StoreQuantityStepper: typeof import("../../app/components/store/QuantityStepper.vue")['default']
  StoreQuickAdd: typeof import("../../app/components/store/QuickAdd.vue")['default']
  StoreRegionSelect: typeof import("../../app/components/store/RegionSelect.vue")['default']
  StoreReviews: typeof import("../../app/components/store/Reviews.vue")['default']
  StoreSiteFooter: typeof import("../../app/components/store/SiteFooter.vue")['default']
  StoreSiteHeader: typeof import("../../app/components/store/SiteHeader.vue")['default']
  UiAvatar: typeof import("../../app/components/ui/Avatar.vue")['default']
  UiBadge: typeof import("../../app/components/ui/Badge.vue")['default']
  UiButton: typeof import("../../app/components/ui/Button.vue")['default']
  UiCard: typeof import("../../app/components/ui/Card.vue")['default']
  UiCheckbox: typeof import("../../app/components/ui/Checkbox.vue")['default']
  UiDialog: typeof import("../../app/components/ui/Dialog.vue")['default']
  UiDrawer: typeof import("../../app/components/ui/Drawer.vue")['default']
  UiEmptyState: typeof import("../../app/components/ui/EmptyState.vue")['default']
  UiInput: typeof import("../../app/components/ui/Input.vue")['default']
  UiKpiStrip: typeof import("../../app/components/ui/KpiStrip.vue")['default']
  UiMenu: typeof import("../../app/components/ui/Menu.vue")['default']
  UiMoney: typeof import("../../app/components/ui/Money.vue")['default']
  UiPagination: typeof import("../../app/components/ui/Pagination.vue")['default']
  UiSelect: typeof import("../../app/components/ui/Select.vue")['default']
  UiStatusBadge: typeof import("../../app/components/ui/StatusBadge.vue")['default']
  UiTable: typeof import("../../app/components/ui/Table.vue")['default']
  UiTabs: typeof import("../../app/components/ui/Tabs.vue")['default']
  UiTextarea: typeof import("../../app/components/ui/Textarea.vue")['default']
  UiThumb: typeof import("../../app/components/ui/Thumb.vue")['default']
  UiToast: typeof import("../../app/components/ui/Toast.vue")['default']
  AuthState: typeof import("../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']
  /**
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  NuxtWelcome: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  /**
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  NuxtLayout: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  /**
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  NuxtErrorBoundary: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  /**
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  ClientOnly: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/client-only")['default']
  /**
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  DevOnly: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  /**
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  NuxtLink: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  /**
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  NuxtLoadingIndicator: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  /**
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  NuxtTime: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  /**
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  NuxtRouteAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  /**
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  NuxtAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
  NuxtImg: typeof import("../../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
  NuxtPicture: typeof import("../../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
  /**
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  NuxtPage: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Body']
  /**
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  NuxtIsland: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAdminActivityTimeline: LazyComponent<typeof import("../../app/components/admin/ActivityTimeline.vue")['default']>
  LazyAdminApiKeys: LazyComponent<typeof import("../../app/components/admin/ApiKeys.vue")['default']>
  LazyAdminPageHeader: LazyComponent<typeof import("../../app/components/admin/PageHeader.vue")['default']>
  LazyAdminProductEditor: LazyComponent<typeof import("../../app/components/admin/ProductEditor.vue")['default']>
  LazyAdminPromotionEditor: LazyComponent<typeof import("../../app/components/admin/PromotionEditor.vue")['default']>
  LazyAdminSalesChart: LazyComponent<typeof import("../../app/components/admin/SalesChart.vue")['default']>
  LazyAdminSidebar: LazyComponent<typeof import("../../app/components/admin/Sidebar.vue")['default']>
  LazyStoreCartDrawer: LazyComponent<typeof import("../../app/components/store/CartDrawer.vue")['default']>
  LazyStoreCartLines: LazyComponent<typeof import("../../app/components/store/CartLines.vue")['default']>
  LazyStoreCartTotals: LazyComponent<typeof import("../../app/components/store/CartTotals.vue")['default']>
  LazyStoreCheckoutStep: LazyComponent<typeof import("../../app/components/store/CheckoutStep.vue")['default']>
  LazyStoreDeptMark: LazyComponent<typeof import("../../app/components/store/DeptMark.vue")['default']>
  LazyStoreImage: LazyComponent<typeof import("../../app/components/store/Image.vue")['default']>
  LazyStoreListing: LazyComponent<typeof import("../../app/components/store/Listing.vue")['default']>
  LazyStoreOrderView: LazyComponent<typeof import("../../app/components/store/OrderView.vue")['default']>
  LazyStorePrice: LazyComponent<typeof import("../../app/components/store/Price.vue")['default']>
  LazyStoreProductCard: LazyComponent<typeof import("../../app/components/store/ProductCard.vue")['default']>
  LazyStoreProductGrid: LazyComponent<typeof import("../../app/components/store/ProductGrid.vue")['default']>
  LazyStoreQuantityStepper: LazyComponent<typeof import("../../app/components/store/QuantityStepper.vue")['default']>
  LazyStoreQuickAdd: LazyComponent<typeof import("../../app/components/store/QuickAdd.vue")['default']>
  LazyStoreRegionSelect: LazyComponent<typeof import("../../app/components/store/RegionSelect.vue")['default']>
  LazyStoreReviews: LazyComponent<typeof import("../../app/components/store/Reviews.vue")['default']>
  LazyStoreSiteFooter: LazyComponent<typeof import("../../app/components/store/SiteFooter.vue")['default']>
  LazyStoreSiteHeader: LazyComponent<typeof import("../../app/components/store/SiteHeader.vue")['default']>
  LazyUiAvatar: LazyComponent<typeof import("../../app/components/ui/Avatar.vue")['default']>
  LazyUiBadge: LazyComponent<typeof import("../../app/components/ui/Badge.vue")['default']>
  LazyUiButton: LazyComponent<typeof import("../../app/components/ui/Button.vue")['default']>
  LazyUiCard: LazyComponent<typeof import("../../app/components/ui/Card.vue")['default']>
  LazyUiCheckbox: LazyComponent<typeof import("../../app/components/ui/Checkbox.vue")['default']>
  LazyUiDialog: LazyComponent<typeof import("../../app/components/ui/Dialog.vue")['default']>
  LazyUiDrawer: LazyComponent<typeof import("../../app/components/ui/Drawer.vue")['default']>
  LazyUiEmptyState: LazyComponent<typeof import("../../app/components/ui/EmptyState.vue")['default']>
  LazyUiInput: LazyComponent<typeof import("../../app/components/ui/Input.vue")['default']>
  LazyUiKpiStrip: LazyComponent<typeof import("../../app/components/ui/KpiStrip.vue")['default']>
  LazyUiMenu: LazyComponent<typeof import("../../app/components/ui/Menu.vue")['default']>
  LazyUiMoney: LazyComponent<typeof import("../../app/components/ui/Money.vue")['default']>
  LazyUiPagination: LazyComponent<typeof import("../../app/components/ui/Pagination.vue")['default']>
  LazyUiSelect: LazyComponent<typeof import("../../app/components/ui/Select.vue")['default']>
  LazyUiStatusBadge: LazyComponent<typeof import("../../app/components/ui/StatusBadge.vue")['default']>
  LazyUiTable: LazyComponent<typeof import("../../app/components/ui/Table.vue")['default']>
  LazyUiTabs: LazyComponent<typeof import("../../app/components/ui/Tabs.vue")['default']>
  LazyUiTextarea: LazyComponent<typeof import("../../app/components/ui/Textarea.vue")['default']>
  LazyUiThumb: LazyComponent<typeof import("../../app/components/ui/Thumb.vue")['default']>
  LazyUiToast: LazyComponent<typeof import("../../app/components/ui/Toast.vue")['default']>
  LazyAuthState: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtWelcome>`.
   *
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtLayout>`.
   *
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  /**
   * Lazy-loaded version of `<NuxtErrorBoundary>`.
   *
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  /**
   * Lazy-loaded version of `<ClientOnly>`.
   *
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/client-only")['default']>
  /**
   * Lazy-loaded version of `<DevOnly>`.
   *
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  /**
   * Lazy-loaded version of `<NuxtLink>`.
   *
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  /**
   * Lazy-loaded version of `<NuxtLoadingIndicator>`.
   *
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  /**
   * Lazy-loaded version of `<NuxtTime>`.
   *
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
   *
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  /**
   * Lazy-loaded version of `<NuxtAnnouncer>`.
   *
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  LazyNuxtAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtPage>`.
   *
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/components")['Body']>
  /**
   * Lazy-loaded version of `<NuxtIsland>`.
   *
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
