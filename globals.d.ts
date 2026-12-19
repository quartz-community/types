import type { ContentIndex, FullSlug } from "./dist/index.js";

declare global {
  interface CustomEventMap {
    nav: CustomEvent<{ url: FullSlug }>;
    prenav: CustomEvent<undefined>;
    themechange: CustomEvent<{ theme: "light" | "dark" }>;
    readermodechange: CustomEvent<{ mode: "on" | "off" }>;
    render: CustomEvent<object>;
    /**
     * Quartz 5.6+, with popovers on: a popover preview was added to the page (`element` is the
     * `.popover`, a child of `<body>`). Fired once per preview, after its content is in place and
     * before it is shown. Set up content inside `element` only; a preview stays in the page
     * across SPA navigations and is shown again without another event. Previews nest: a link
     * inside one opens another, which fires its own event.
     */
    popover: CustomEvent<{ element: HTMLElement }>;
  }

  interface Document {
    addEventListener<K extends keyof CustomEventMap>(
      type: K,
      listener: (this: Document, ev: CustomEventMap[K]) => void,
    ): void;
    removeEventListener<K extends keyof CustomEventMap>(
      type: K,
      listener: (this: Document, ev: CustomEventMap[K]) => void,
    ): void;
    dispatchEvent<K extends keyof CustomEventMap>(
      ev: CustomEventMap[K] | UIEvent,
    ): void;
  }

  /** A page fetched ahead by Quartz's prefetching (`url` is where it came from, after redirects). */
  interface PrefetchedPage {
    url: string;
    contentType: string;
    /** The HTML; missing when the link turned out not to be a page. */
    text?: string;
  }

  interface Window {
    addCleanup(fn: (...args: unknown[]) => void): void;
    spaNavigate?(url: URL, isBack: boolean): Promise<void>;
    /**
     * Absolute URL of the site's `static/` folder (ends in `/`), valid across SPA navigations.
     * Plugin assets shipped with `externalResources().assets` live under `static/plugins/<to>`.
     */
    quartzStaticUrl?: string;
    /**
     * Quartz 5.1+, unless `configuration.prefetch` is "off": the page at `url` from the prefetch
     * cache, or fetched now and kept (undefined if it could not be fetched). Use it instead of
     * `fetch()` when a script loads another page of the site, so it is fetched once.
     */
    quartzPrefetch?: {
      load(url: URL): Promise<PrefetchedPage | undefined>;
    };
    /**
     * Quartz 5.6+: `true` on a site built with `--offline` (opened from disk, without a server):
     * no SPA navigation, popovers or prefetching, and links point to `.html` files.
     */
    quartzOffline?: boolean;
  }

  const fetchData: Promise<ContentIndex>;
}
