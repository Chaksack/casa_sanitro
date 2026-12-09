declare global {
  const ApiError: typeof import('../../server/utils/api').ApiError
  const CREDENTIAL_PROVIDERS: typeof import('../../shared/utils/payment-credentials').CREDENTIAL_PROVIDERS
  const CREDENTIAL_PROVIDER_IDS: typeof import('../../shared/utils/payment-credentials').CREDENTIAL_PROVIDER_IDS
  const H3Error: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').H3Error
  const H3Event: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').H3Event
  const ID_PREFIX: typeof import('../../shared/utils/id').ID_PREFIX
  const PAYMENT_PROVIDERS: typeof import('../../shared/utils/providers').PAYMENT_PROVIDERS
  const USER_ROLES: typeof import('../../shared/utils/roles').USER_ROLES
  const USER_SESSION_COOKIE_NAME: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').USER_SESSION_COOKIE_NAME
  const WEBHOOK_EVENTS: typeof import('../../shared/utils/webhook-events').WEBHOOK_EVENTS
  const __buildAssetsURL: typeof import('../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths').buildAssetsURL
  const __publicAssetsURL: typeof import('../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths').publicAssetsURL
  const allCountries: typeof import('../../shared/utils/countries').allCountries
  const allocate: typeof import('../../shared/utils/money').allocate
  const apiError: typeof import('../../server/utils/api').apiError
  const appendCorsHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendCorsHeaders
  const appendCorsPreflightHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendCorsPreflightHeaders
  const appendHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendHeader
  const appendHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendHeaders
  const appendResponseHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendResponseHeader
  const appendResponseHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendResponseHeaders
  const applyBps: typeof import('../../shared/utils/money').applyBps
  const assertMethod: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').assertMethod
  const assertMinor: typeof import('../../shared/utils/money').assertMinor
  const audit: typeof import('../../server/utils/audit').audit
  const badRequest: typeof import('../../server/utils/api').badRequest
  const cachedEventHandler: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/cache').cachedEventHandler
  const cachedFunction: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/cache').cachedFunction
  const callNodeListener: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').callNodeListener
  const canAssignRole: typeof import('../../shared/utils/roles').canAssignRole
  const clearOtherDefaults: typeof import('../../server/utils/addresses').clearOtherDefaults
  const clearResponseHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').clearResponseHeaders
  const clearSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').clearSession
  const clearUserSession: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').clearUserSession
  const configValue: typeof import('../../shared/utils/config').configValue
  const conflict: typeof import('../../server/utils/api').conflict
  const countryName: typeof import('../../shared/utils/countries').countryName
  const createApp: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createApp
  const createAppEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createAppEventHandler
  const createError: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createError
  const createEvent: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createEvent
  const createEventStream: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createEventStream
  const createRouter: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createRouter
  const credentialHint: typeof import('../../shared/utils/payment-credentials').credentialHint
  const currencyDecimals: typeof import('../../shared/utils/money').currencyDecimals
  const defaultContentType: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defaultContentType
  const defaultRegionId: typeof import('../../server/utils/store').defaultRegionId
  const defineApiHandler: typeof import('../../server/utils/api').defineApiHandler
  const defineAppConfig: typeof import('../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/config').defineAppConfig
  const defineCachedEventHandler: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/cache').defineCachedEventHandler
  const defineCachedFunction: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/cache').defineCachedFunction
  const defineEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineEventHandler
  const defineLazyEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineLazyEventHandler
  const defineNitroErrorHandler: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/error/utils').defineNitroErrorHandler
  const defineNitroPlugin: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/plugin').defineNitroPlugin
  const defineNodeListener: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineNodeListener
  const defineNodeMiddleware: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineNodeMiddleware
  const defineOAuthAppleEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/apple').defineOAuthAppleEventHandler
  const defineOAuthAtlassianEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/atlassian').defineOAuthAtlassianEventHandler
  const defineOAuthAuth0EventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/auth0').defineOAuthAuth0EventHandler
  const defineOAuthAuthentikEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/authentik').defineOAuthAuthentikEventHandler
  const defineOAuthAzureB2CEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/azureb2c').defineOAuthAzureB2CEventHandler
  const defineOAuthBattledotnetEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/battledotnet').defineOAuthBattledotnetEventHandler
  const defineOAuthBoxEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/box').defineOAuthBoxEventHandler
  const defineOAuthCloudflareEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cloudflare').defineOAuthCloudflareEventHandler
  const defineOAuthCognitoEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cognito').defineOAuthCognitoEventHandler
  const defineOAuthDiscordEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/discord').defineOAuthDiscordEventHandler
  const defineOAuthDropboxEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/dropbox').defineOAuthDropboxEventHandler
  const defineOAuthFacebookEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/facebook').defineOAuthFacebookEventHandler
  const defineOAuthGitHubEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/github').defineOAuthGitHubEventHandler
  const defineOAuthGitLabEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitlab').defineOAuthGitLabEventHandler
  const defineOAuthGiteaEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitea').defineOAuthGiteaEventHandler
  const defineOAuthGoogleEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/google').defineOAuthGoogleEventHandler
  const defineOAuthHerokuEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/heroku').defineOAuthHerokuEventHandler
  const defineOAuthHubspotEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/hubspot').defineOAuthHubspotEventHandler
  const defineOAuthInstagramEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/instagram').defineOAuthInstagramEventHandler
  const defineOAuthKeycloakEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/keycloak').defineOAuthKeycloakEventHandler
  const defineOAuthKickEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/kick').defineOAuthKickEventHandler
  const defineOAuthLineEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/line').defineOAuthLineEventHandler
  const defineOAuthLinearEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linear').defineOAuthLinearEventHandler
  const defineOAuthLinkedInEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linkedin').defineOAuthLinkedInEventHandler
  const defineOAuthLiveChatEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/livechat').defineOAuthLiveChatEventHandler
  const defineOAuthMastodonEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/mastodon').defineOAuthMastodonEventHandler
  const defineOAuthMicrosoftEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/microsoft').defineOAuthMicrosoftEventHandler
  const defineOAuthOidcEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/oidc').defineOAuthOidcEventHandler
  const defineOAuthOktaEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/okta').defineOAuthOktaEventHandler
  const defineOAuthOryEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/ory').defineOAuthOryEventHandler
  const defineOAuthOsuEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/osu').defineOAuthOsuEventHandler
  const defineOAuthPaypalEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/paypal').defineOAuthPaypalEventHandler
  const defineOAuthPolarEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/polar').defineOAuthPolarEventHandler
  const defineOAuthRiotGamesEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/riotgames').defineOAuthRiotGamesEventHandler
  const defineOAuthRobloxEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/roblox').defineOAuthRobloxEventHandler
  const defineOAuthSalesforceEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/salesforce').defineOAuthSalesforceEventHandler
  const defineOAuthSeznamEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/seznam').defineOAuthSeznamEventHandler
  const defineOAuthShopifyCustomerEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/shopifyCustomer').defineOAuthShopifyCustomerEventHandler
  const defineOAuthSlackEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/slack').defineOAuthSlackEventHandler
  const defineOAuthSpotifyEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/spotify').defineOAuthSpotifyEventHandler
  const defineOAuthSteamEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/steam').defineOAuthSteamEventHandler
  const defineOAuthStravaEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/strava').defineOAuthStravaEventHandler
  const defineOAuthTikTokEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/tiktok').defineOAuthTikTokEventHandler
  const defineOAuthTwitchEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/twitch').defineOAuthTwitchEventHandler
  const defineOAuthVKEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/vk').defineOAuthVKEventHandler
  const defineOAuthWechatEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/wechat').defineOAuthWechatEventHandler
  const defineOAuthWorkOSEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/workos').defineOAuthWorkOSEventHandler
  const defineOAuthXEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/x').defineOAuthXEventHandler
  const defineOAuthXSUAAEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/xsuaa').defineOAuthXSUAAEventHandler
  const defineOAuthYandexEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/yandex').defineOAuthYandexEventHandler
  const defineOAuthZendeskEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zendesk').defineOAuthZendeskEventHandler
  const defineOAuthZitadelEventHandler: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zitadel').defineOAuthZitadelEventHandler
  const defineRenderHandler: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/renderer').defineRenderHandler
  const defineRequestMiddleware: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineRequestMiddleware
  const defineResponseMiddleware: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineResponseMiddleware
  const defineRouteMeta: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/meta').defineRouteMeta
  const defineTask: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/task').defineTask
  const defineValidatedHandler: typeof import('../../server/utils/api').defineValidatedHandler
  const defineWebSocket: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineWebSocket
  const defineWebSocketHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineWebSocketHandler
  const deleteCookie: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').deleteCookie
  const deliverDueWebhooks: typeof import('../../server/utils/webhooks').deliverDueWebhooks
  const deriveSecretKey: typeof import('../../server/utils/secret-box').deriveSecretKey
  const describePromotion: typeof import('../../shared/utils/promotions').describePromotion
  const divRound: typeof import('../../shared/utils/money').divRound
  const dynamicEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').dynamicEventHandler
  const emitEvent: typeof import('../../server/utils/events').emitEvent
  const eventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').eventHandler
  const fetchWithEvent: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fetchWithEvent
  const formatMoney: typeof import('../../shared/utils/money').formatMoney
  const fromMinor: typeof import('../../shared/utils/money').fromMinor
  const fromNodeMiddleware: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromNodeMiddleware
  const fromPlainHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromPlainHandler
  const fromWebHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromWebHandler
  const fullName: typeof import('../../server/utils/auth').fullName
  const getAtprotoClientMetadata: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/atproto').getAtprotoClientMetadata
  const getCookie: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getCookie
  const getCustomer: typeof import('../../server/utils/auth').getCustomer
  const getHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getHeader
  const getHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getHeaders
  const getMethod: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getMethod
  const getProxyRequestHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getProxyRequestHeaders
  const getQuery: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getQuery
  const getRequestFingerprint: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestFingerprint
  const getRequestHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHeader
  const getRequestHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHeaders
  const getRequestHost: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHost
  const getRequestIP: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestIP
  const getRequestPath: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestPath
  const getRequestProtocol: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestProtocol
  const getRequestURL: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestURL
  const getRequestWebStream: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestWebStream
  const getResponseHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseHeader
  const getResponseHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseHeaders
  const getResponseStatus: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseStatus
  const getResponseStatusText: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseStatusText
  const getRouteRules: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/route-rules').getRouteRules
  const getRouterParam: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRouterParam
  const getRouterParams: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRouterParams
  const getSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getSession
  const getUserSession: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').getUserSession
  const getValidatedQuery: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getValidatedQuery
  const getValidatedRouterParams: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getValidatedRouterParams
  const handleCacheHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').handleCacheHeaders
  const handleCors: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').handleCors
  const hasRole: typeof import('../../shared/utils/roles').hasRole
  const hashPassword: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/password').hashPassword
  const hmacSha256Hex: typeof import('../../server/utils/crypto').hmacSha256Hex
  const inclusiveTax: typeof import('../../shared/utils/money').inclusiveTax
  const isCorsOriginAllowed: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isCorsOriginAllowed
  const isCountryCode: typeof import('../../shared/utils/countries').isCountryCode
  const isCredentialProvider: typeof import('../../shared/utils/payment-credentials').isCredentialProvider
  const isError: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isError
  const isEvent: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isEvent
  const isEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isEventHandler
  const isMethod: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isMethod
  const isOrderOwner: typeof import('../../server/utils/orders').isOrderOwner
  const isPreflightRequest: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isPreflightRequest
  const isStream: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isStream
  const isWebResponse: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isWebResponse
  const keyMode: typeof import('../../shared/utils/payment-credentials').keyMode
  const lazyEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').lazyEventHandler
  const listResponse: typeof import('../../server/utils/api').listResponse
  const newId: typeof import('../../shared/utils/id').newId
  const nitroPlugin: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/plugin').nitroPlugin
  const notFound: typeof import('../../server/utils/api').notFound
  const onDomainEvent: typeof import('../../server/utils/events').onDomainEvent
  const openSecret: typeof import('../../server/utils/secret-box').openSecret
  const parseCookies: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').parseCookies
  const parseCsv: typeof import('../../shared/utils/csv').parseCsv
  const parseCsvObjects: typeof import('../../shared/utils/csv').parseCsvObjects
  const passwordNeedsReHash: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/password').passwordNeedsReHash
  const paymentCredentialContext: typeof import('../../server/utils/payments').paymentCredentialContext
  const paymentCredentialKey: typeof import('../../server/utils/payments').paymentCredentialKey
  const promisifyNodeListener: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').promisifyNodeListener
  const providerLabel: typeof import('../../shared/utils/providers').providerLabel
  const proxyRequest: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').proxyRequest
  const randomToken: typeof import('../../server/utils/crypto').randomToken
  const rateLimit: typeof import('../../server/utils/rate-limit').rateLimit
  const readBody: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readBody
  const readFormData: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readFormData
  const readMultipartFormData: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readMultipartFormData
  const readRawBody: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readRawBody
  const readValidatedBody: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readValidatedBody
  const redact: typeof import('../../server/utils/crypto').redact
  const removeResponseHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').removeResponseHeader
  const replaceUserSession: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').replaceUserSession
  const requireAdmin: typeof import('../../server/utils/auth').requireAdmin
  const requireCron: typeof import('../../server/utils/cron').requireCron
  const requireCustomer: typeof import('../../server/utils/auth').requireCustomer
  const requirePublishableKey: typeof import('../../server/utils/auth').requirePublishableKey
  const requireUserSession: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').requireUserSession
  const resolveRegion: typeof import('../../server/utils/store').resolveRegion
  const runCronJob: typeof import('../../server/utils/cron').runCronJob
  const runOrderAction: typeof import('../../server/utils/order-actions').runOrderAction
  const runTask: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/task').runTask
  const safeEqual: typeof import('../../server/utils/crypto').safeEqual
  const sanitizeStatusCode: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sanitizeStatusCode
  const sanitizeStatusMessage: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sanitizeStatusMessage
  const sealSecret: typeof import('../../server/utils/secret-box').sealSecret
  const sealSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sealSession
  const send: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').send
  const sendEmail: typeof import('../../server/utils/notifications').sendEmail
  const sendError: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendError
  const sendIterable: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendIterable
  const sendNoContent: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendNoContent
  const sendProxy: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendProxy
  const sendRedirect: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendRedirect
  const sendStream: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendStream
  const sendWebResponse: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendWebResponse
  const serveStatic: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').serveStatic
  const sessionHooks: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').sessionHooks
  const setCookie: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setCookie
  const setHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setHeader
  const setHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setHeaders
  const setResponseHeader: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseHeader
  const setResponseHeaders: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseHeaders
  const setResponseStatus: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseStatus
  const setSessionActor: typeof import('../../server/utils/auth').setSessionActor
  const setUserSession: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session').setUserSession
  const sha256: typeof import('../../server/utils/crypto').sha256
  const sniffImage: typeof import('../../server/utils/storage').sniffImage
  const splitCookiesString: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').splitCookiesString
  const statusLabel: typeof import('../../shared/utils/status').statusLabel
  const statusTone: typeof import('../../shared/utils/status').statusTone
  const storeCart: typeof import('../../server/utils/store').storeCart
  const storeCurrencies: typeof import('../../server/utils/currencies').storeCurrencies
  const storeScope: typeof import('../../server/utils/store').storeScope
  const stringifyCsv: typeof import('../../shared/utils/csv').stringifyCsv
  const sumMinor: typeof import('../../shared/utils/money').sumMinor
  const toCsvCell: typeof import('../../shared/utils/csv').toCsvCell
  const toErrorBody: typeof import('../../server/utils/api').toErrorBody
  const toEventHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toEventHandler
  const toMinor: typeof import('../../shared/utils/money').toMinor
  const toNodeListener: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toNodeListener
  const toPlainHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toPlainHandler
  const toWebHandler: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toWebHandler
  const toWebRequest: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toWebRequest
  const uniqueHandle: typeof import('../../server/utils/handles').uniqueHandle
  const unsealSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').unsealSession
  const updateSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').updateSession
  const useAppConfig: typeof import('../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/app-config').useAppConfig
  const useBase: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').useBase
  const useCheckoutDeps: typeof import('../../server/utils/checkout').useCheckoutDeps
  const useConfiguredProviders: typeof import('../../server/utils/payments').useConfiguredProviders
  const useDb: typeof import('../../server/utils/db').useDb
  const useEvent: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/context').useEvent
  const useFileStorage: typeof import('../../server/utils/storage').useFileStorage
  const useImage: typeof import('../../node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/server/utils/image.legacy').useImage
  const useNitroApp: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/app').useNitroApp
  const useNotificationProvider: typeof import('../../server/utils/notifications').useNotificationProvider
  const usePaymentCredentials: typeof import('../../server/utils/payments').usePaymentCredentials
  const usePaymentProvider: typeof import('../../server/utils/payments').usePaymentProvider
  const useRuntimeConfig: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/config').useRuntimeConfig
  const useServerConfig: typeof import('../../server/utils/config').useServerConfig
  const useSession: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').useSession
  const useStorage: typeof import('../../node_modules/.pnpm/nitropack@2.13.6_@vercel+blob@2.9.0_bare-buffer@3.7.3_drizzle-orm@0.45.4_@neondatabase+_25267f0b4ea4c0268d995040839c0593/node_modules/nitropack/dist/runtime/internal/storage').useStorage
  const useTx: typeof import('../../server/utils/db').useTx
  const verifyPassword: typeof import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/password').verifyPassword
  const verifyPasswordConstantTime: typeof import('../../server/utils/password').verifyPasswordConstantTime
  const webhookKey: typeof import('../../server/utils/webhooks').webhookKey
  const withIdempotency: typeof import('../../server/utils/idempotency').withIdempotency
  const writeEarlyHints: typeof import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').writeEarlyHints
}
// for type re-export
declare global {
  // @ts-ignore
  export type { EventHandler, EventHandlerRequest, EventHandlerResponse, EventHandlerObject, H3EventContext } from '../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index'
  import('../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index')
  // @ts-ignore
  export type { CredentialFieldDef, CredentialProviderDef, CredentialProvider } from '../../shared/utils/payment-credentials'
  import('../../shared/utils/payment-credentials')
  // @ts-ignore
  export type { PromotionSummaryInput } from '../../shared/utils/promotions'
  import('../../shared/utils/promotions')
  // @ts-ignore
  export type { PaymentProviderId } from '../../shared/utils/providers'
  import('../../shared/utils/providers')
  // @ts-ignore
  export type { UserRole } from '../../shared/utils/roles'
  import('../../shared/utils/roles')
  // @ts-ignore
  export type { StatusTone } from '../../shared/utils/status'
  import('../../shared/utils/status')
  // @ts-ignore
  export type { WebhookEventName } from '../../shared/utils/webhook-events'
  import('../../shared/utils/webhook-events')
  // @ts-ignore
  export type { OAuthAppleConfig, OAuthAppleTokens, OAuthAppleUser } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/apple.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/apple.d')
  // @ts-ignore
  export type { OAuthAtlassianConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/atlassian.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/atlassian.d')
  // @ts-ignore
  export type { OAuthAuth0Config } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/auth0.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/auth0.d')
  // @ts-ignore
  export type { OAuthAuthentikConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/authentik.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/authentik.d')
  // @ts-ignore
  export type { OAuthAzureB2CConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/azureb2c.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/azureb2c.d')
  // @ts-ignore
  export type { OAuthBattledotnetConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/battledotnet.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/battledotnet.d')
  // @ts-ignore
  export type { OAuthBoxConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/box.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/box.d')
  // @ts-ignore
  export type { OAuthCloudflareConfig, CloudflareUser, CloudflareTokens } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cloudflare.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cloudflare.d')
  // @ts-ignore
  export type { OAuthCognitoConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cognito.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cognito.d')
  // @ts-ignore
  export type { OAuthDiscordConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/discord.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/discord.d')
  // @ts-ignore
  export type { OAuthDropboxConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/dropbox.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/dropbox.d')
  // @ts-ignore
  export type { OAuthFacebookConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/facebook.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/facebook.d')
  // @ts-ignore
  export type { OAuthGiteaConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitea.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitea.d')
  // @ts-ignore
  export type { OAuthGitHubConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/github.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/github.d')
  // @ts-ignore
  export type { OAuthGitLabConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitlab.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitlab.d')
  // @ts-ignore
  export type { OAuthGoogleConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/google.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/google.d')
  // @ts-ignore
  export type { OAuthHerokuConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/heroku.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/heroku.d')
  // @ts-ignore
  export type { OAuthHubspotConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/hubspot.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/hubspot.d')
  // @ts-ignore
  export type { OAuthInstagramConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/instagram.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/instagram.d')
  // @ts-ignore
  export type { OAuthKeycloakConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/keycloak.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/keycloak.d')
  // @ts-ignore
  export type { OAuthKickConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/kick.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/kick.d')
  // @ts-ignore
  export type { OAuthLineConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/line.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/line.d')
  // @ts-ignore
  export type { OAuthLinearConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linear.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linear.d')
  // @ts-ignore
  export type { OAuthLinkedInConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linkedin.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linkedin.d')
  // @ts-ignore
  export type { LiveChatTokens, LiveChatUser, LiveChatConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/livechat.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/livechat.d')
  // @ts-ignore
  export type { OAuthMastodonConfig, OAuthMastodonUser } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/mastodon.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/mastodon.d')
  // @ts-ignore
  export type { OAuthMicrosoftConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/microsoft.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/microsoft.d')
  // @ts-ignore
  export type { OAuthOidcConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/oidc.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/oidc.d')
  // @ts-ignore
  export type { OpenIdConfig, OAuthConfigExt, OAuthOktaConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/okta.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/okta.d')
  // @ts-ignore
  export type { OAuthOryConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/ory.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/ory.d')
  // @ts-ignore
  export type { OAuthOsuConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/osu.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/osu.d')
  // @ts-ignore
  export type { OAuthPaypalConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/paypal.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/paypal.d')
  // @ts-ignore
  export type { OAuthPolarConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/polar.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/polar.d')
  // @ts-ignore
  export type { OAuthRiotGamesConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/riotgames.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/riotgames.d')
  // @ts-ignore
  export type { OAuthRobloxConfig, OAuthRobloxUser } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/roblox.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/roblox.d')
  // @ts-ignore
  export type { OAuthSalesforceConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/salesforce.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/salesforce.d')
  // @ts-ignore
  export type { OAuthSeznamConfig, OAuthSeznamUser } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/seznam.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/seznam.d')
  // @ts-ignore
  export type { OAuthShopifyCustomerConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/shopifyCustomer.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/shopifyCustomer.d')
  // @ts-ignore
  export type { OAuthSlackConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/slack.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/slack.d')
  // @ts-ignore
  export type { OAuthSpotifyConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/spotify.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/spotify.d')
  // @ts-ignore
  export type { OAuthSteamConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/steam.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/steam.d')
  // @ts-ignore
  export type { OAuthStravaConfig, OAuthStravaUser, OAuthStravaTokens } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/strava.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/strava.d')
  // @ts-ignore
  export type { OAuthTikTokConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/tiktok.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/tiktok.d')
  // @ts-ignore
  export type { OAuthTwitchConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/twitch.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/twitch.d')
  // @ts-ignore
  export type { OAuthVKConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/vk.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/vk.d')
  // @ts-ignore
  export type { OAuthWechatConfig, WechatOAuthTokens, WechatOAuthUser } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/wechat.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/wechat.d')
  // @ts-ignore
  export type { OAuthWorkOSConfig, OAuthWorkOSUser, OAuthWorkOSAuthenticationMethod, OAuthWorkOSAuthenticateResponse, OAuthWorkOSTokens } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/workos.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/workos.d')
  // @ts-ignore
  export type { OAuthXConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/x.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/x.d')
  // @ts-ignore
  export type { OAuthXSUAAConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/xsuaa.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/xsuaa.d')
  // @ts-ignore
  export type { OAuthYandexConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/yandex.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/yandex.d')
  // @ts-ignore
  export type { OAuthZendeskConfig, ZendeskUser, ZendeskTokens } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zendesk.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zendesk.d')
  // @ts-ignore
  export type { OAuthZitadelConfig } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zitadel.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zitadel.d')
  // @ts-ignore
  export type { SessionHooks } from '../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session.d'
  import('../../node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session.d')
  // @ts-ignore
  export type { ValidatedInput } from '../../server/utils/api'
  import('../../server/utils/api')
  // @ts-ignore
  export type { AdminActor, CustomerActor, PublishableScope } from '../../server/utils/auth'
  import('../../server/utils/auth')
  // @ts-ignore
  export type { Db, Tx, DbLike } from '../../server/utils/db'
  import('../../server/utils/db')
  // @ts-ignore
  export type { DomainEventName, DomainEvent } from '../../server/utils/events'
  import('../../server/utils/events')
}
export { H3Event, H3Error, appendCorsHeaders, appendCorsPreflightHeaders, appendHeader, appendHeaders, appendResponseHeader, appendResponseHeaders, assertMethod, callNodeListener, clearResponseHeaders, clearSession, createApp, createAppEventHandler, createError, createEvent, createEventStream, createRouter, defaultContentType, defineEventHandler, defineLazyEventHandler, defineNodeListener, defineNodeMiddleware, defineRequestMiddleware, defineResponseMiddleware, defineWebSocket, defineWebSocketHandler, deleteCookie, dynamicEventHandler, eventHandler, fetchWithEvent, fromNodeMiddleware, fromPlainHandler, fromWebHandler, getCookie, getHeader, getHeaders, getMethod, getProxyRequestHeaders, getQuery, getRequestFingerprint, getRequestHeader, getRequestHeaders, getRequestHost, getRequestIP, getRequestPath, getRequestProtocol, getRequestURL, getRequestWebStream, getResponseHeader, getResponseHeaders, getResponseStatus, getResponseStatusText, getRouterParam, getRouterParams, getSession, getValidatedQuery, getValidatedRouterParams, handleCacheHeaders, handleCors, isCorsOriginAllowed, isError, isEvent, isEventHandler, isMethod, isPreflightRequest, isStream, isWebResponse, lazyEventHandler, parseCookies, promisifyNodeListener, proxyRequest, readBody, readFormData, readMultipartFormData, readRawBody, readValidatedBody, removeResponseHeader, sanitizeStatusCode, sanitizeStatusMessage, sealSession, send, sendError, sendIterable, sendNoContent, sendProxy, sendRedirect, sendStream, sendWebResponse, serveStatic, setCookie, setHeader, setHeaders, setResponseHeader, setResponseHeaders, setResponseStatus, splitCookiesString, toEventHandler, toNodeListener, toPlainHandler, toWebHandler, toWebRequest, unsealSession, updateSession, useBase, useSession, writeEarlyHints } from 'h3';
export { useNitroApp } from 'nitropack/runtime/internal/app';
export { useRuntimeConfig } from 'nitropack/runtime/internal/config';
export { defineNitroPlugin, nitroPlugin } from 'nitropack/runtime/internal/plugin';
export { defineCachedFunction, defineCachedEventHandler, cachedFunction, cachedEventHandler } from 'nitropack/runtime/internal/cache';
export { useStorage } from 'nitropack/runtime/internal/storage';
export { defineRenderHandler } from 'nitropack/runtime/internal/renderer';
export { defineRouteMeta } from 'nitropack/runtime/internal/meta';
export { getRouteRules } from 'nitropack/runtime/internal/route-rules';
export { useEvent } from 'nitropack/runtime/internal/context';
export { defineTask, runTask } from 'nitropack/runtime/internal/task';
export { defineNitroErrorHandler } from 'nitropack/runtime/internal/error/utils';
export { buildAssetsURL as __buildAssetsURL, publicAssetsURL as __publicAssetsURL } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths';
export { defineAppConfig } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/config';
export { useAppConfig } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_21732e76eadc2210c150b05ea5858227/node_modules/@nuxt/nitro-server/dist/runtime/utils/app-config';
export { useImage } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/@nuxt+image@2.2.1_@nuxt+schema@4.6.4_@types+node@26.6.6_confbox@0.3.2_dotenv@18.0.10_gi_100e32d00d76df50927c3db6b603b05c/node_modules/@nuxt/image/dist/runtime/server/utils/image';
export { configValue } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/config';
export { allCountries, countryName, isCountryCode } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/countries';
export { toCsvCell, stringifyCsv, parseCsv, parseCsvObjects } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/csv';
export { newId, ID_PREFIX } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/id';
export { currencyDecimals, assertMinor, divRound, applyBps, inclusiveTax, allocate, toMinor, fromMinor, formatMoney, sumMinor } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/money';
export { CREDENTIAL_PROVIDERS, CREDENTIAL_PROVIDER_IDS, isCredentialProvider, keyMode, credentialHint } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/payment-credentials';
export { describePromotion } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/promotions';
export { PAYMENT_PROVIDERS, providerLabel } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/providers';
export { USER_ROLES, hasRole, canAssignRole } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/roles';
export { statusTone, statusLabel } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/status';
export { WEBHOOK_EVENTS } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared/utils/webhook-events';
export { defineOAuthAppleEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/apple';
export { defineOAuthAtlassianEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/atlassian';
export { defineOAuthAuth0EventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/auth0';
export { defineOAuthAuthentikEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/authentik';
export { defineOAuthAzureB2CEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/azureb2c';
export { defineOAuthBattledotnetEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/battledotnet';
export { defineOAuthBoxEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/box';
export { defineOAuthCloudflareEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cloudflare';
export { defineOAuthCognitoEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/cognito';
export { defineOAuthDiscordEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/discord';
export { defineOAuthDropboxEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/dropbox';
export { defineOAuthFacebookEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/facebook';
export { defineOAuthGiteaEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitea';
export { defineOAuthGitHubEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/github';
export { defineOAuthGitLabEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/gitlab';
export { defineOAuthGoogleEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/google';
export { defineOAuthHerokuEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/heroku';
export { defineOAuthHubspotEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/hubspot';
export { defineOAuthInstagramEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/instagram';
export { defineOAuthKeycloakEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/keycloak';
export { defineOAuthKickEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/kick';
export { defineOAuthLineEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/line';
export { defineOAuthLinearEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linear';
export { defineOAuthLinkedInEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/linkedin';
export { defineOAuthLiveChatEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/livechat';
export { defineOAuthMastodonEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/mastodon';
export { defineOAuthMicrosoftEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/microsoft';
export { defineOAuthOidcEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/oidc';
export { defineOAuthOktaEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/okta';
export { defineOAuthOryEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/ory';
export { defineOAuthOsuEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/osu';
export { defineOAuthPaypalEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/paypal';
export { defineOAuthPolarEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/polar';
export { defineOAuthRiotGamesEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/riotgames';
export { defineOAuthRobloxEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/roblox';
export { defineOAuthSalesforceEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/salesforce';
export { defineOAuthSeznamEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/seznam';
export { defineOAuthShopifyCustomerEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/shopifyCustomer';
export { defineOAuthSlackEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/slack';
export { defineOAuthSpotifyEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/spotify';
export { defineOAuthSteamEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/steam';
export { defineOAuthStravaEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/strava';
export { defineOAuthTikTokEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/tiktok';
export { defineOAuthTwitchEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/twitch';
export { defineOAuthVKEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/vk';
export { defineOAuthWechatEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/wechat';
export { defineOAuthWorkOSEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/workos';
export { defineOAuthXEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/x';
export { defineOAuthXSUAAEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/xsuaa';
export { defineOAuthYandexEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/yandex';
export { defineOAuthZendeskEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zendesk';
export { defineOAuthZitadelEventHandler } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/lib/oauth/zitadel';
export { getAtprotoClientMetadata } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/atproto';
export { hashPassword, verifyPassword, passwordNeedsReHash } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/password';
export { sessionHooks, getUserSession, setUserSession, replaceUserSession, clearUserSession, requireUserSession, USER_SESSION_COOKIE_NAME } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/server/utils/session';
export { clearOtherDefaults } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/addresses';
export { toErrorBody, defineApiHandler, defineValidatedHandler, listResponse, ApiError, apiError, badRequest, conflict, notFound } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/api';
export { audit } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/audit';
export { requireAdmin, getCustomer, requireCustomer, requirePublishableKey, fullName, setSessionActor } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/auth';
export { useCheckoutDeps } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/checkout';
export { useServerConfig } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/config';
export { requireCron, runCronJob } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/cron';
export { sha256, hmacSha256Hex, randomToken, safeEqual, redact } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/crypto';
export { storeCurrencies } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/currencies';
export { useDb, useTx } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/db';
export { onDomainEvent, emitEvent } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/events';
export { uniqueHandle } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/handles';
export { withIdempotency } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/idempotency';
export { useNotificationProvider, sendEmail } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/notifications';
export { runOrderAction } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/order-actions';
export { isOrderOwner } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/orders';
export { verifyPasswordConstantTime } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/password';
export { paymentCredentialKey, paymentCredentialContext, usePaymentCredentials, useConfiguredProviders, usePaymentProvider } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/payments';
export { rateLimit } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/rate-limit';
export { deriveSecretKey, sealSecret, openSecret } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/secret-box';
export { useFileStorage, sniffImage } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/storage';
export { defaultRegionId, resolveRegion, storeScope, storeCart } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/store';
export { webhookKey, deliverDueWebhooks } from '/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/server/utils/webhooks';