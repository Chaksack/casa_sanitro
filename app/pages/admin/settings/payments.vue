<script setup lang="ts">
definePageMeta({ layout: 'settings', middleware: 'admin-auth' })
useSeoMeta({ title: 'Payments · Settings' })

interface Field {
  key: string
  label: string
  env: string
  secret: boolean
  required: boolean
  placeholder: string
  help: string
  source: 'env' | 'saved' | null
  hint: string | null
  unreadable: boolean
  updatedAt: string | null
}
interface Provider {
  id: 'stripe' | 'paystack'
  label: string
  configured: boolean
  mode: 'test' | 'live' | null
  webhookUrl: string
  webhookEvents: string[]
  regions: { id: string; name: string }[]
  fields: Field[]
  warnings: string[]
}
interface Settings {
  canEdit: boolean
  encryptionReady: boolean
  data: Provider[]
}

const toast = useToast()
const copy = useClipboard()
const { data, refresh, error } = await useFetch<Settings>('/api/admin/payment-settings', { server: false, default: () => ({ canEdit: false, encryptionReady: true, data: [] }) })

// Drafts hold only what the owner typed; saved secrets never come back from the API.
const drafts = reactive<Record<string, Record<string, string>>>({})
const fieldErrors = reactive<Record<string, Record<string, string>>>({})
const saving = ref<string | null>(null)
const testing = ref<string | null>(null)
const results = reactive<Record<string, { ok: boolean; detail: string; livemode?: boolean } | null>>({})
const draft = (p: string) => (drafts[p] ??= {})
const errorsFor = (p: string) => (fieldErrors[p] ??= {})
const dirty = (p: string) => Object.values(drafts[p] ?? {}).some((v) => v.trim())

async function save(p: Provider, updates?: Record<string, string | null>) {
  const body = updates ?? Object.fromEntries(Object.entries(draft(p.id)).filter(([, v]) => v.trim()))
  if (!Object.keys(body).length) return
  saving.value = p.id
  fieldErrors[p.id] = {}
  try {
    await api(`/api/admin/payment-settings/${p.id}`, { method: 'POST', body })
    drafts[p.id] = {}
    results[p.id] = null
    await refresh()
    toast.success(updates ? `${p.label} key removed` : `${p.label} keys saved`)
  } catch (err) {
    fieldErrors[p.id] = apiFieldErrors(err)
    toast.error(apiErrorMessage(err))
  } finally {
    saving.value = null
  }
}

async function test(p: Provider) {
  testing.value = p.id
  try {
    results[p.id] = await api<{ ok: boolean; detail: string; livemode?: boolean }>(`/api/admin/payment-settings/${p.id}/test`, { method: 'POST' })
  } catch (err) {
    results[p.id] = { ok: false, detail: apiErrorMessage(err) }
  } finally {
    testing.value = null
  }
}

function fieldHint(f: Field): string {
  if (f.source === 'env') return `Set by the ${f.env} environment variable (${f.hint}). Change it in your hosting settings.`
  if (f.unreadable) return 'The saved value can’t be read. Enter it again.'
  if (f.source === 'saved') return `Saved: ${f.hint}${f.updatedAt ? ` · updated ${fmt(f.updatedAt)}` : ''}. Leave blank to keep it.`
  return f.help
}
const fmt = (d: string) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
</script>

<template>
  <div class="page-stack">
    <AdminPageHeader
      :crumbs="[{ label: 'Settings', to: '/admin/settings' }, { label: 'Payments' }]"
      title="Payments"
      subtitle="Connect Stripe and Paystack. Keys are encrypted before they're stored and are never shown again in full. Environment variables, if set, take priority."
      :search="false"
    />
    <p v-if="error" class="meta">Only admins can view payment settings.</p>
    <template v-else>
      <p v-if="!data.canEdit" class="meta">Only the store owner can change payment keys. You can still test the connection.</p>
      <p v-if="!data.encryptionReady" class="text-danger" role="alert">NUXT_APP_SECRET isn't set, so keys can't be saved here. Set it in your environment and redeploy.</p>

      <UiCard v-for="p in data.data" :key="p.id" :title="p.label">
        <template #actions>
          <UiBadge v-if="p.mode" :class="p.mode === 'live' ? 'badge-live' : 'badge-test'">{{ p.mode === 'live' ? 'Live mode' : 'Test mode' }}</UiBadge>
          <span class="status" :class="p.configured ? 'text-ok' : 'meta'">{{ p.configured ? '● Connected' : '○ Not set up' }}</span>
        </template>

        <form class="stack" style="--stack-gap: 16px" @submit.prevent="save(p)">
          <ul v-if="p.warnings.length" class="warnings" role="status">
            <li v-for="w in p.warnings" :key="w">{{ w }}</li>
          </ul>

          <div v-for="f in p.fields" :key="f.key" class="field-row">
            <UiInput
              v-model="draft(p.id)[f.key]"
              :label="f.required ? f.label : `${f.label} (optional)`"
              :type="f.secret ? 'password' : 'text'"
              mono
              autocomplete="off"
              :placeholder="f.source ? f.hint ?? '' : f.placeholder"
              :hint="fieldHint(f)"
              :error="errorsFor(p.id)[f.key]"
              :disabled="!data.canEdit || !data.encryptionReady || f.source === 'env'"
            />
            <UiButton v-if="data.canEdit && f.source === 'saved'" size="sm" variant="ghost" :loading="saving === p.id" @click="save(p, { [f.key]: null })">Remove</UiButton>
          </div>

          <div class="stack" style="--stack-gap: 6px">
            <p class="field-label">Webhook endpoint</p>
            <div class="row" style="--row-gap: 8px">
              <code class="mono webhook">{{ p.webhookUrl }}</code>
              <UiButton size="sm" variant="secondary" @click="copy(p.webhookUrl, 'Webhook URL copied')">Copy</UiButton>
            </div>
            <p class="meta">
              Add this URL in the {{ p.label }} dashboard<template v-if="p.id === 'stripe'"> (Developers › Webhooks) and subscribe to: <span class="mono">{{ p.webhookEvents.join(', ') }}</span>. Then paste its signing secret above.</template
              ><template v-else> (Settings › API Keys &amp; Webhooks › Webhook URL). Events are signed with your secret key.</template>
            </p>
          </div>

          <p class="meta">
            <template v-if="p.regions.length">Offered in: {{ p.regions.map((r) => r.name).join(', ') }}. </template>
            <template v-else>Not enabled on any region. </template>
            <NuxtLink to="/admin/settings/regions">Manage regions</NuxtLink>
          </p>

          <p v-if="results[p.id]" :class="results[p.id]!.ok ? 'text-ok' : 'text-danger'" role="status">
            {{ results[p.id]!.ok ? '✓' : '✕' }} {{ results[p.id]!.detail }}<template v-if="results[p.id]!.ok && results[p.id]!.livemode !== undefined"> · {{ results[p.id]!.livemode ? 'live' : 'test' }} mode</template>
          </p>

          <div class="row" style="--row-gap: 8px">
            <UiButton v-if="data.canEdit" type="submit" variant="primary" :loading="saving === p.id" :disabled="!dirty(p.id) || !data.encryptionReady">Save {{ p.label }} keys</UiButton>
            <UiButton variant="secondary" :loading="testing === p.id" :disabled="!p.fields.some((f) => f.key === 'secretKey' && f.source)" @click="test(p)">Test connection</UiButton>
          </div>
        </form>
      </UiCard>
    </template>
  </div>
</template>

<style scoped>
.field-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.field-row > :first-child {
  flex: 1;
  min-width: 0;
}
.field-row > .ui-btn {
  margin-top: 26px;
}
.status {
  font-size: var(--fs-ui);
}
.warnings {
  margin: 0;
  padding: 10px 12px 10px 28px;
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background: var(--putty);
  color: var(--ink-2);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.webhook {
  padding: 6px 8px;
  border-radius: var(--radius);
  background: var(--putty-inset);
  overflow-wrap: anywhere;
}
.badge-live {
  color: var(--ok-text);
}
.badge-test {
  color: var(--ink-2);
}
</style>
