/**
 * `pnpm db:deals`: puts products on sale through one "Weekly deals" price list. Safe to run again:
 * each run rebuilds that list (other price lists and regular prices are never touched).
 *
 *   DATABASE_URL=… pnpm db:deals --dry-run                 # show what would change, write nothing
 *   DATABASE_URL=… pnpm db:deals                           # default deals below, live for 14 days
 *   DATABASE_URL=… pnpm db:deals basin-mixer-tap=20 standing-fan=15 --days=7
 *   DATABASE_URL=… pnpm db:deals --end                     # end the deals now (prices go back)
 *
 * Each deal discounts every variant's regular price, in every currency the variant is priced in.
 * Handles that aren't in the target store are skipped with a warning.
 */
import 'dotenv/config'
import { and, eq, inArray, isNull } from 'drizzle-orm'
import { closeDb, withTx } from './client'
import * as t from './schema'

const LIST_TITLE = 'Weekly deals'

/** Default deals: product handle → percent off. */
const DEFAULT_DEALS: Record<string, number> = {
  'basin-mixer-tap': 15,
  'led-panel-light-18w': 20,
  'twin-earth-cable-100m': 10,
  'consumer-unit-rcd': 12,
  'standing-fan': 20,
  'microwave-oven-25l': 15,
  'full-hd-monitor': 10,
  'smart-tv-55': 8,
}

const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL is required')

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const endNow = args.includes('--end')
const days = Number(args.find((a) => a.startsWith('--days='))?.split('=')[1] ?? 14)
if (!Number.isFinite(days) || days <= 0) throw new Error('--days must be a positive number')

const custom = args.filter((a) => !a.startsWith('--'))
const deals: Record<string, number> = custom.length ? {} : { ...DEFAULT_DEALS }
for (const a of custom) {
  const [handle, pct] = a.split('=')
  const off = Number(pct)
  if (!handle || !Number.isInteger(off) || off < 1 || off > 90) throw new Error(`Expected handle=percent (1–90), got "${a}"`)
  deals[handle] = off
}

class DryRun extends Error {}

async function run() {
  await withTx(url!, async (tx) => {
    const now = new Date()
    const endsAt = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)

    // Find or create the list.
    let [list] = await tx.select().from(t.priceList).where(and(eq(t.priceList.title, LIST_TITLE), eq(t.priceList.type, 'sale')))
    if (endNow) {
      if (!list) {
        console.log(`No "${LIST_TITLE}" price list found; nothing to end.`)
        return
      }
      await tx.update(t.priceList).set({ status: 'draft', endsAt: now }).where(eq(t.priceList.id, list.id))
      console.log(`Ended "${LIST_TITLE}". Products show their regular prices again.`)
      if (dryRun) throw new DryRun()
      return
    }

    const description = `Up to ${Math.max(...Object.values(deals))}% off selected products`
    if (list) {
      await tx.update(t.priceList).set({ status: 'active', startsAt: now, endsAt, description }).where(eq(t.priceList.id, list.id))
      await tx.delete(t.price).where(eq(t.price.priceListId, list.id))
    } else {
      ;[list] = await tx.insert(t.priceList).values({ title: LIST_TITLE, description, type: 'sale', status: 'active', startsAt: now, endsAt }).returning()
    }

    const products = await tx
      .select({ id: t.product.id, handle: t.product.handle, title: t.product.title, isGiftcard: t.product.isGiftcard })
      .from(t.product)
      .where(and(inArray(t.product.handle, Object.keys(deals)), isNull(t.product.deletedAt)))
    const byHandle = new Map(products.map((p) => [p.handle, p]))

    let written = 0
    for (const [handle, off] of Object.entries(deals)) {
      const p = byHandle.get(handle)
      if (!p) {
        console.warn(`  skip ${handle}: not in this store`)
        continue
      }
      if (p.isGiftcard) {
        console.warn(`  skip ${handle}: gift cards can't be discounted`)
        continue
      }
      // Regular prices = prices on the variant's price set that belong to no price list.
      const base = await tx
        .select({ priceSetId: t.price.priceSetId, amount: t.price.amount, currencyCode: t.price.currencyCode, regionId: t.price.regionId })
        .from(t.price)
        .innerJoin(t.priceSet, eq(t.priceSet.id, t.price.priceSetId))
        .innerJoin(t.productVariant, eq(t.productVariant.id, t.priceSet.variantId))
        .where(and(eq(t.productVariant.productId, p.id), isNull(t.productVariant.deletedAt), isNull(t.price.priceListId), isNull(t.price.minQuantity)))
      if (!base.length) {
        console.warn(`  skip ${handle}: no regular prices`)
        continue
      }
      const rows = base.map((b) => ({
        priceSetId: b.priceSetId,
        priceListId: list!.id,
        currencyCode: b.currencyCode,
        regionId: b.regionId,
        amount: Math.round((b.amount * (100 - off)) / 100),
      }))
      await tx.insert(t.price).values(rows)
      written += rows.length
      const ghs = base.find((b) => b.currencyCode === 'GHS')
      const example = ghs ? ` (GHS ${(ghs.amount / 100).toFixed(2)} → ${(Math.round((ghs.amount * (100 - off)) / 100) / 100).toFixed(2)})` : ''
      console.log(`  ${String(off).padStart(2)}% off  ${p.title}${example}`)
    }

    console.log(`\n"${LIST_TITLE}": ${written} sale prices, active until ${endsAt.toISOString().slice(0, 10)}.`)
    if (dryRun) throw new DryRun()
  })
}

run()
  .then(() => console.log('Done. Product pages refresh within 5 minutes (ISR).'))
  .catch((err) => {
    if (err instanceof DryRun) {
      console.log('\nDry run: rolled back, nothing was written.')
      return
    }
    console.error(err)
    process.exitCode = 1
  })
  .finally(() => closeDb())
