<script setup lang="ts">
import type { QuickAddVariant } from '~/stores/quick-add'

/** Option picker for "Add to cart" on product cards; opened by the quick-add store. */
const quick = useQuickAddStore()
const cartStore = useCartStore()
const { regionQuery } = useRegion()

const selected = ref<Record<string, string>>({})
const adding = ref(false)
const error = ref('')

const product = computed(() => quick.product)
watch(product, (p) => {
  error.value = ''
  const first: QuickAddVariant | undefined = p?.variants.find((v) => v.inStock) ?? p?.variants[0]
  selected.value = first ? { ...first.options } : {}
})

const variant = computed(() => product.value?.variants.find((v) => product.value!.options.every((o) => v.options[o.title] === selected.value[o.title])))
function valueState(title: string, value: string): 'available' | 'sold_out' | 'none' {
  const p = product.value
  if (!p) return 'none'
  const matches = p.variants.filter((v) => v.options[title] === value && p.options.every((o) => o.title === title || v.options[o.title] === selected.value[o.title]))
  if (!matches.length) return 'none'
  return matches.some((v) => v.inStock) ? 'available' : 'sold_out'
}

async function add() {
  if (!variant.value) return
  adding.value = true
  error.value = ''
  try {
    await cartStore.add(variant.value.id, 1, regionQuery.value)
    quick.open = false
  } catch (err) {
    error.value = apiErrorMessage(err, 'Could not add to cart')
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <UiDialog v-model:open="quick.open" :title="product ? `Choose options: ${product.title}` : 'Choose options'" width="440px">
    <div v-if="product" class="qa">
      <div class="qa__head">
        <StoreImage :src="product.thumbnail" :alt="product.title" :seed="product.handle" ratio="1" sizes="80px" class="qa__img" />
        <div>
          <p class="qa__title">{{ product.title }}</p>
          <p class="qa__price"><StorePrice :price="variant?.price ?? null" /></p>
        </div>
      </div>
      <fieldset v-for="o in product.options" :key="o.title" class="qa__opt">
        <legend>{{ o.title }}</legend>
        <div class="qa__values" role="radiogroup" :aria-label="o.title">
          <button
            v-for="v in o.values"
            :key="v"
            type="button"
            role="radio"
            class="qa__value"
            :class="{ 'is-selected': selected[o.title] === v, 'is-soldout': valueState(o.title, v) === 'sold_out' }"
            :aria-checked="selected[o.title] === v"
            :disabled="valueState(o.title, v) === 'none'"
            @click="selected[o.title] = v"
          >
            {{ v }}
          </button>
        </div>
      </fieldset>
      <p v-if="error" class="qa__error" role="alert">{{ error }}</p>
    </div>
    <template #footer>
      <UiButton :to="product ? `/products/${product.handle}` : undefined" @click="quick.open = false">View details</UiButton>
      <UiButton variant="primary" :loading="adding" :disabled="!variant || !variant.inStock || !variant.price" @click="add">
        {{ !variant ? 'Unavailable' : !variant.inStock ? 'Sold out' : 'Add to cart' }}
      </UiButton>
    </template>
  </UiDialog>
</template>

<style scoped>
.qa {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.qa__head {
  display: flex;
  align-items: center;
  gap: 14px;
}
.qa__img {
  width: 72px;
  flex: none;
}
.qa__title {
  font-size: 15px;
  color: var(--ink);
}
.qa__price {
  margin-top: 2px;
  font-size: 15px;
  font-weight: 600;
}
.qa__price :deep(.price__sale) {
  color: var(--deal);
}
.qa__price :deep(.price__was) {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-3);
}
.qa__opt {
  border: 0;
  margin: 0;
  padding: 0;
}
.qa__opt legend {
  padding: 0;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--ink-2);
}
.qa__values {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.qa__value {
  min-height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid var(--rule-strong);
  background: var(--paper);
  color: var(--ink);
  font-size: 13px;
  cursor: pointer;
}
.qa__value:hover:not(:disabled) {
  border-color: var(--ink);
}
.qa__value.is-selected {
  background: var(--key);
  border-color: var(--key);
  color: var(--key-text);
}
.qa__value.is-soldout:not(.is-selected) {
  color: var(--ink-3);
  text-decoration: line-through;
}
.qa__value:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.qa__error {
  color: var(--danger-text);
  font-size: 13px;
}
</style>
