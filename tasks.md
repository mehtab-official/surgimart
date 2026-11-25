# SurgiMart Tasks

## TODO Tasks

*(All tasks completed — see Completed Tasks below)*

## Completed Tasks

- [x] TASK-1: Fix TypeScript types, strict safety, and mapping bugs (B-02, B-03, B-04, B-09)
  - Add `createdAt?: string` to `Product` interface in `src/types/index.ts` ✅
  - Remove `as any` casts in `src/app/shop/ShopClient.tsx` ✅
  - Type `mapDbProduct` in `src/lib/products.ts` without `any` ✅
  - Fix `error: any` and `(result as any).isExisting` in `src/server/controllers/order.controller.ts` ✅
  - Remove debug `console.log` in `src/app/actions/search.ts` ✅
  - Fix `src/server/services/product.service.ts` TS errors (images type, null vs undefined, category nullable guard) ✅

- [x] TASK-2: Fix Component logic, hydration, accessibility & slideshow bugs (B-01, B-05, B-06, B-07, B-08, B-10)
  - Change `NewsletterSection.tsx` input type to `'email'` ✅
  - Guard `ProductGrid.tsx` currency store read with `useHasMounted()` to fix hydration mismatch ✅
  - Fix `Hero.tsx` autoplay `useEffect` dependencies by removing `currentSlide` ✅
  - Fix `Hero.tsx` modal backdrop close button accessibility ✅
  - Add Escape key listener, `role="dialog"`, `aria-modal="true"` to `FeaturedProducts.tsx` video modal ✅
  - Remove duplicate link in `Footer.tsx` (LinkedIn appears in both social bar + contact block by design) ✅

- [x] TASK-3: Apply Performance Optimisations (O-01, O-03, O-04, O-05, O-07)
  - Remove unnecessary `force-dynamic` from `src/app/page.tsx` ✅
  - Memoize / optimize currency conversion in `ProductGrid.tsx` ✅
  - Hoist `BANNER_SLIDES` outside component in `ShopClient.tsx` ✅
  - Remove unnecessary `'use client'` from `TrustStrip.tsx` ✅

- [x] TASK-4: Fix Media Queries & Mobile Responsiveness (MQ-01, MQ-02, MQ-03, MQ-04, MQ-05, MQ-06, MQ-07, MQ-08)
  - `TrustStrip.tsx`: responsive grid `grid-cols-1 sm:grid-cols-2 md:grid-cols-4` ✅
  - `Hero.tsx`: responsive heading typography on small mobile (`text-3xl sm:text-5xl xl:text-6xl`) and container `max-h-[70vh]` ✅
  - `ShopClient.tsx`: horizontal scrolling / clean wrap for category pills ✅
  - `Footer.tsx`: add `sm:grid-cols-2` breakpoint ✅
  - `ProductCard.tsx`: touch-friendly wishlist heart visibility ✅
  - `client.tsx` (ProductDetailClient): scrollable tab bar on 320px ✅
  - `Navbar.tsx`: max-width constraint on mega menu ✅

- [x] TASK-5: UI Polish & Enhancements (UI-03, UI-04, UI-05, UI-06, UI-07, UI-10, UI-11)
  - `ProductCard.tsx`: visual stock indicator badge ✅
  - `ShopClient.tsx`: fix empty state contrast to match light theme ✅
  - `Navbar.tsx`: add `aria-label` to search close button; auto-close mobile drawer on route change ✅
  - `FeaturedProducts.tsx`: user-friendly slide indicator text — dot pips + "X/Y" counter added ✅
  - `Footer.tsx`: clean typography classes on headers ✅
  - `globals.css`: add cross-browser Firefox scrollbar rules ✅
  - Lint clean-up: removed all unused imports across 18 files (64 → 0 lint errors) ✅
