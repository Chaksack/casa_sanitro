<template>
  <div class="site">
    <a href="#main" class="skip-link">Skip to content</a>
    <StoreSiteHeader />
    <main id="main" class="site-main">
      <slot />
    </main>
    <StoreSiteFooter />
    <StoreCartDrawer />
    <StoreQuickAdd />
  </div>
</template>

<style scoped>
/*
 * Storefront theme: a near-black stage with smoky glass panels, pale key-like actions and
 * concentrated red light. The shared tokens are re-pointed here, so every storefront component
 * (inputs, drawers, badges) follows without its own dark variant; admin keeps the light tokens.
 */
.site {
  /* Black and white. Red appears only on deals (badges, sale prices, the deals heading and promo). */
  /* Ink */
  --ink: #0a0a0a;
  --ink-2: #474747; /* body copy and navigation */
  --ink-3: #6b6b6b; /* support lines and captions (5.3:1 on white) */
  --ink-60: rgba(10, 10, 10, 0.6);
  /* Surfaces */
  --canvas: #ffffff;
  --paper: #ffffff;
  --putty: #f5f5f5;
  --putty-inset: #ededed;
  --control: #e5e5e5;
  --stage-warm: #f5f5f5;
  --stage-stone: #f5f5f5;
  --stage-sage: #f5f5f5;
  --stage-blue: #f5f5f5;
  /* Lines */
  --rule: #e8e8e8;
  --rule-strong: #d4d4d4;
  --outline: #d4d4d4;
  --hairline: rgba(10, 10, 10, 0.08);
  --wash: rgba(10, 10, 10, 0.04);
  --wash-edge: rgba(10, 10, 10, 0.08);
  --hover-wash: rgba(10, 10, 10, 0.05);
  /* Glass and shells */
  --glass-bg: linear-gradient(137deg, rgba(255, 255, 255, 0.86) 4.87%, rgba(255, 255, 255, 0.94) 75.88%);
  --glass-shadow: inset 0 1px 0 0 #ffffff, 0 10px 30px rgba(0, 0, 0, 0.07);
  --shell-bg: #ffffff;
  --shell-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  /* Keys: black keycaps */
  --key: #0a0a0a;
  --key-hover: #2a2a2a;
  --key-active: #000000;
  --key-text: #ffffff;
  --key-shadow: 0 0 0 1px rgba(0, 0, 0, 0.8), 0 2px 10px 0 rgba(0, 0, 0, 0.16), inset 0 -1px 0.4px 0 rgba(0, 0, 0, 0.4), inset 0 1px 0.4px 0 rgba(255, 255, 255, 0.28);
  --secondary-bg: linear-gradient(#ffffff, #f4f4f4);
  --secondary-ring: inset 0 1px 0 0 #ffffff, 0 0 0 1px rgba(10, 10, 10, 0.16), inset 0 -1px 0 0 rgba(10, 10, 10, 0.06);
  --secondary-ring-hover: inset 0 1px 0 0 #ffffff, 0 0 0 1px rgba(10, 10, 10, 0.45), inset 0 -1px 0 0 rgba(10, 10, 10, 0.06);
  /* Deals: the only colour */
  --deal: #d1202f; /* 5.3:1 on white; white text on it passes too */
  --deal-tint: rgba(209, 32, 47, 0.07);
  --coral: #d1202f;
  --orange: #0a0a0a;
  --orange-text: #0a0a0a;
  /* Departments are told apart by name and icon, not colour */
  --sanitro: #0a0a0a;
  --sanitro-mark: #0a0a0a;
  --sanitro-mark-fg: #ffffff;
  --sanitro-tint: #f5f5f5;
  --electrowe: #0a0a0a;
  --electrowe-mark: #0a0a0a;
  --electrowe-mark-fg: #ffffff;
  --electrowe-tint: #f5f5f5;
  /* Status, in greys; errors keep red so they can't be missed */
  --ok: #0a0a0a;
  --ok-text: #0a0a0a;
  --warn: #0a0a0a;
  --warn-text: #0a0a0a;
  --info: #474747;
  --neutral-dot: #a3a3a3;
  /* Depth */
  --shadow-float: 0 0 0 1px rgba(11, 12, 14, 0.06), 0 16px 40px rgba(15, 16, 20, 0.12);
  --radius: 8px;
  --font-utility: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  --font-label: 'JetBrains Mono', Menlo, Monaco, monospace;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--canvas);
  color: var(--ink);
  font-feature-settings: 'calt', 'kern', 'liga', 'ss03';
  font-weight: 500;
  letter-spacing: 0.014em;
  color-scheme: light;
}
.site :deep(::selection) {
  background: rgba(10, 10, 10, 0.14);
}
.site-main {
  flex: 1;
  width: 100%;
  max-width: 1252px;
  margin: 0 auto;
  padding: 0 24px;
}
.skip-link {
  position: absolute;
  left: -9999px;
}
.skip-link:focus {
  left: 12px;
  top: 12px;
  z-index: 100;
  background: var(--key);
  color: var(--key-text);
  padding: 8px 12px;
  border-radius: 8px;
}

/* Page titles: modest weight, the light does the work. */
.site :deep(h1.section-heading),
.site :deep(h1.display) {
  font-weight: 600;
  letter-spacing: -0.02em;
}
.site :deep(.eyebrow) {
  font-family: var(--font-label);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  color: var(--ink-3);
}

/* Actions: illuminated keys. */
.site :deep(.ui-btn) {
  border-radius: 8px;
  font-weight: 500;
  letter-spacing: 0.014em;
}
.site :deep(.ui-btn--primary) {
  background: var(--key);
  color: var(--key-text);
  border-color: transparent;
  box-shadow: var(--key-shadow);
}
.site :deep(.ui-btn--primary:hover:not(:disabled)) {
  background: var(--key-hover);
}
.site :deep(.ui-btn--primary:active:not(:disabled)) {
  background: var(--key-active);
}
.site :deep(.ui-btn--secondary) {
  background: var(--secondary-bg);
  color: var(--ink);
  border-color: transparent;
  box-shadow: var(--secondary-ring);
}
.site :deep(.ui-btn--secondary:hover:not(:disabled)) {
  background: var(--secondary-bg);
  box-shadow: var(--secondary-ring-hover);
}
.site :deep(:focus-visible) {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
</style>
