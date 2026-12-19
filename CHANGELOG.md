# @quartz-community/types

## 1.8.0

### Minor Changes

- a05baa9: Browser globals for Quartz 5.6: the `popover` event (`CustomEvent<{ element: HTMLElement }>`, fired when a popover preview is added) and `window.quartzOffline`. Scripts can listen with `document.addEventListener("popover", (e) => setUp(e.detail.element))` without casting.

## 1.7.0

### Minor Changes

- 42c4cd5: `PageFrame.slots` (and the `PageFrameSlot` type): a page frame can declare the layout slots it renders, so Quartz's layout report (`quartz build --verbose`) can say which components a page type doesn't show.

## 1.6.0

### Minor Changes

- fea32fd: `QuartzComponent.icons`: a component can declare the drawings of the icons it renders as `<svg data-icon="<name>">`, so that Quartz can serve them from one shared, cached file instead of inlining them in every page.

## 1.5.0

### Minor Changes

- 421e863: Transformers can declare `renderTransforms` (Quartz 5.2+): transforms of a page's content when it is rendered, `before` transclusions are inlined and page types' `treeTransforms` run, and `after` them, on the finished content. New type `RenderTransforms`.

## 1.4.0

### Minor Changes

- 75a77ce: Add `QuartzAsyncTransformerPlugin` and the other `QuartzAsync*Plugin` types: factories that return a promise, which Quartz 5.2 awaits.

## 1.3.1

### Patch Changes

- 1c91249: `globals.d.ts` declares `window.quartzStaticUrl` (absolute URL of the site's `static/` folder, for plugin assets) and `window.quartzPrefetch` (Quartz 5.1's prefetch cache, with the `PrefetchedPage` type), so client scripts can use them without their own declarations.

## 1.3.0

### Minor Changes

- 4a96520: Add `virtualPageHtmlPlugins` to transformer instances (rehype plugins Quartz 5.1+ runs on the rendered body of pages that page types render from files, such as `.base` and `.canvas` pages) and `file.data.referencedBy` (the published pages that link to such a page, set before the site's filters see it).

## 1.2.0

### Minor Changes

- 19f09ca: `PageGenerator` may return a promise of its virtual pages (`VirtualPage[] | Promise<VirtualPage[]>`): Quartz 5.1+ awaits it, so a page type can do async work (run the transformers, bundle with esbuild) in `generate` (jackyzha0/quartz#2575).

## 1.1.0

### Minor Changes

- 0158888: Types for Quartz's built-in processing: `GlobalConfiguration.frontmatter` / `links` / `drafts` / `contentIndex`, and the optional `extendContentIndex` hook on plugin instances that adds fields to `contentIndex.json` entries (`ContentDetails` now allows extra fields). `BuildCtx.contentIndex` types the shared content index emitters can reuse.
- 897233c: `PageFrameProps.sidebars` and `SidebarMode`: the sidebar modes from `layout.sidebars` (Quartz 5.1+), for custom frames to put on their sidebar elements as `data-sidebar-mode`.
- f5f6d5f: `StaticResources.assets` (`StaticAsset { from, to }`): files or directories a plugin ships with the site, copied by Quartz 5.1+ to `static/plugins/<to>` and addressed from client scripts via `window.quartzStaticUrl`.

## 1.0.0

### Major Changes

- Stable 1.0 release. All `@quartz-community/*` dependencies now use `^1.0.0` ranges.

  Pre-1.0 caret ranges pinned the minor version (`^0.2.1` means `>=0.2.1 <0.3.0`), so
  published fixes to shared packages could never be resolved by dependents. Moving the
  ecosystem to 1.0 makes caret ranges behave conventionally.

## 0.3.0

### Minor Changes

- 201e021: Update `PageFrameProps.footer` from `QuartzComponent` to `QuartzComponent[]` to support configurable footer positioning in the unified layout slot architecture.
