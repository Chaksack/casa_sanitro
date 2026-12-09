import { describe, expect, it } from 'vitest'
import { Client, hasServer } from './client'
import { adminClient, publishableKey } from './helpers'

interface Card {
  handle: string
  title: string
  price: { amount: number; currencyCode: string } | null
  inStock: boolean
}
interface StoreProduct {
  id: string
  title: string
  options: { title: string; values: string[] }[]
  variants: { id: string; title: string; options: Record<string, string>; price: { amount: number; originalAmount: number } | null; inStock: boolean }[]
  related: Card[]
}
interface Cart {
  id: string
  currencyCode: string
  items: { id: string; variantId: string; quantity: number; unitPrice: number; total: number; discountTotal: number }[]
  promotions: { code: string; amount: number }[]
  totals: { itemSubtotal: number; discountTotal: number; taxTotal: number; total: number; itemCount: number }
}

async function store() {
  return new Client({ 'x-publishable-api-key': await publishableKey() })
}
async function regions(c: Client) {
  return (await c.get<{ defaultRegionId: string; data: { id: string; name: string; currencyCode: string }[] }>('/api/store/regions')).body
}

describe.skipIf(!hasServer)('store catalog', () => {
  it('lists only published products in the key’s channels, priced in the default region', async () => {
    const c = await store()
    const res = await c.get<{ data: Card[]; count: number; facets: { options: Record<string, string[]>; price: { min: number; max: number } } }>('/api/store/products?limit=50')
    expect(res.status).toBe(200)
    const mixer = res.body.data.find((p) => p.handle === 'basin-mixer-tap')!
    expect(mixer.price).toMatchObject({ amount: 45000, currencyCode: 'GHS' })
    expect(res.body.facets.options.Colour).toEqual(expect.arrayContaining(['White', 'Black', 'Grey', 'Gold']))

    // Drafts created by other tests are never listed
    const admin = await adminClient()
    const draft = await admin.post<{ product: { handle: string } }>('/api/admin/products', { title: `Hidden draft ${Date.now()}` })
    const again = await c.get<{ data: Card[] }>('/api/store/products?limit=100')
    expect(again.body.data.some((p) => p.handle === draft.body.product.handle)).toBe(false)
    expect((await c.get(`/api/store/products/${draft.body.product.handle}`)).status).toBe(404)
  })

  it('filters by collection, category tree, option, price and sorts by price', async () => {
    const c = await store()
    const byCollection = await c.get<{ data: Card[] }>('/api/store/products?collection=home-comfort')
    expect(byCollection.body.data.map((p) => p.handle).sort()).toEqual(['chest-freezer', 'inverter-split-ac', 'microwave-oven-25l', 'standing-fan'])
    const byParentCategory = await c.get<{ data: Card[] }>('/api/store/products?category=plumbing')
    expect(byParentCategory.body.data.map((p) => p.handle).sort()).toEqual(['basin-mixer-tap', 'booster-water-pump', 'close-coupled-wc', 'instant-shower-heater', 'ppr-pipe-4m'])
    // Departments are top-level categories; filtering by one includes every level beneath it.
    const casaSanitro = await c.get<{ data: Card[] }>('/api/store/products?category=casa-sanitro&limit=50')
    expect(casaSanitro.body.data.map((p) => p.handle).sort()).toEqual(['basin-mixer-tap', 'booster-water-pump', 'close-coupled-wc', 'consumer-unit-rcd', 'instant-shower-heater', 'led-panel-light-18w', 'ppr-pipe-4m', 'smart-touch-switch', 'twin-earth-cable-100m'])
    const electrowe = await c.get<{ data: Card[] }>('/api/store/products?category=electrowe&limit=50')
    expect(electrowe.body.data.map((p) => p.handle).sort()).toEqual(['chest-freezer', 'full-hd-monitor', 'inverter-split-ac', 'microwave-oven-25l', 'mono-laser-printer', 'smart-tv-55', 'standing-fan', 'surge-protector-6way', 'ups-1500va', 'voltage-stabiliser'])
    const byOption = await c.get<{ data: Card[] }>('/api/store/products?options=4000K')
    expect(byOption.body.data.map((p) => p.handle)).toEqual(['led-panel-light-18w'])
    const cheap = await c.get<{ data: Card[] }>('/api/store/products?maxPrice=12000')
    expect(cheap.body.data.every((p) => (p.price?.amount ?? 0) <= 12000)).toBe(true)
    const sorted = await c.get<{ data: Card[] }>('/api/store/products?order=price_asc&collection=trade-essentials')
    const amounts = sorted.body.data.map((p) => p.price!.amount)
    expect([...amounts].sort((a, b) => a - b)).toEqual(amounts)
  })

  it('returns product detail with variant prices, sale prices and related products', async () => {
    const c = await store()
    const res = await c.get<{ product: StoreProduct }>('/api/store/products/instant-shower-heater')
    expect(res.status).toBe(200)
    const v = res.body.product.variants[0]!
    // Seeded "Year-end deals" price list: 15% off shower heaters
    expect(v.price).toMatchObject({ amount: 44200, originalAmount: 52000 })
    expect(res.body.product.related.length).toBeGreaterThan(0)
    const usd = (await regions(c)).data.find((r) => r.currencyCode === 'USD')!
    const inUsd = await c.get<{ product: StoreProduct }>(`/api/store/products/basin-mixer-tap?regionId=${usd.id}`)
    expect(inUsd.body.product.variants[0]!.price!.amount).toBe(3900)
  })
})

describe.skipIf(!hasServer)('store cart', () => {
  it('create → add → update → promo → region change → remove', async () => {
    const c = await store()
    const created = await c.post<{ cart: Cart }>('/api/store/carts', {})
    expect(created.status).toBe(200)
    const cartId = created.body.cart.id
    expect(created.body.cart.currencyCode).toBe('GHS')

    const mixer = (await c.get<{ product: StoreProduct }>('/api/store/products/basin-mixer-tap')).body.product
    const added = await c.post<{ cart: Cart }>(`/api/store/carts/${cartId}/line-items`, { variantId: mixer.variants[0]!.id, quantity: 1 })
    expect(added.status).toBe(200)
    expect(added.body.cart.items[0]).toMatchObject({ unitPrice: 45000, quantity: 1 })
    // Adding the same variant merges lines
    const merged = await c.post<{ cart: Cart }>(`/api/store/carts/${cartId}/line-items`, { variantId: mixer.variants[0]!.id, quantity: 1 })
    expect(merged.body.cart.items).toHaveLength(1)
    expect(merged.body.cart.items[0]!.quantity).toBe(2)
    // GHS is 15% VAT inclusive: 90000 gross contains 11739 tax
    expect(merged.body.cart.totals).toMatchObject({ itemSubtotal: 90000, taxTotal: 11739, total: 90000, itemCount: 2 })

    const tooMany = await c.post(`/api/store/carts/${cartId}/line-items/${merged.body.cart.items[0]!.id}`, { quantity: 500 })
    expect(tooMany.status).toBe(409)
    expect(tooMany.body).toMatchObject({ code: 'insufficient_inventory' })

    const bad = await c.post(`/api/store/carts/${cartId}/promotions`, { code: 'NOPE' })
    expect(bad.status).toBe(400)
    const promo = await c.post<{ cart: Cart }>(`/api/store/carts/${cartId}/promotions`, { code: 'parwani10' })
    expect(promo.status).toBe(200)
    expect(promo.body.cart.promotions).toEqual([expect.objectContaining({ code: 'PARWANI10', amount: 9000 })])
    expect(promo.body.cart.totals.total).toBe(81000)
    const draftPromo = await c.post(`/api/store/carts/${cartId}/promotions`, { code: 'STAFF20' })
    expect(draftPromo.status).toBe(400)
    expect(draftPromo.body).toMatchObject({ code: 'promotion_not_applicable' })

    const usd = (await regions(c)).data.find((r) => r.currencyCode === 'USD')!
    const moved = await c.post<{ cart: Cart }>(`/api/store/carts/${cartId}`, { regionId: usd.id, email: 'shopper@example.com' })
    expect(moved.body.cart.currencyCode).toBe('USD')
    expect(moved.body.cart.items[0]!.unitPrice).toBe(3900)

    const removed = await c.delete<{ cart: Cart }>(`/api/store/carts/${cartId}/line-items/${moved.body.cart.items[0]!.id}`)
    expect(removed.body.cart.items).toHaveLength(0)
    expect(removed.body.cart.totals.total).toBe(0)
  })

  it('refuses carts from another key’s channel and unknown variants', async () => {
    const c = await store()
    const cart = (await c.post<{ cart: Cart }>('/api/store/carts', {})).body.cart
    expect((await c.post(`/api/store/carts/${cart.id}/line-items`, { variantId: 'variant_nope', quantity: 1 })).status).toBe(404)
    expect((await new Client().get(`/api/store/carts/${cart.id}`)).status).toBe(401)
  })
})

describe.skipIf(!hasServer)('anonymous store requests', () => {
  it('never receive a session cookie', async () => {
    const c = await store()
    const res = await c.post<{ cart: Cart }>('/api/store/carts', {})
    expect(res.headers.getSetCookie()).toEqual([])
    const list = await c.get('/api/store/products?limit=1')
    expect(list.headers.getSetCookie()).toEqual([])
  })
})
