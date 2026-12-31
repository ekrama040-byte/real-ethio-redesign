"use client";

import { useEffect } from "react";

// The site's own scripts, in the page's order: the ones that belong to a section
// are at the bottom of its component, page-wide ones in components/site/,
// library and builder files in public/. They start after React has rendered the
// page, so the markup they look up (by its original class names and ids) is there.
// off: true skips a script (to try your own version of what it does in its place).
const SCRIPTS: {
  src?: string;
  module?: boolean;
  code?: string;
  defer?: boolean;
  head?: boolean;
  run?: () => unknown;
  setup?: string;
  parent?: string;
  off?: boolean;
  attrs?: Record<string, string>;
}[] = [
  {
    code: '\n(function(d, w) {\n  d.classList.add("js");\n  try {\n    var first = /[?&]entrance=(first|hold)(&|$)/.test(w.location.search);\n    if (first) w.sessionStorage.removeItem("lv-booted");\n    else if (w.sessionStorage.getItem("lv-booted") === "1") {\n      d.classList.add("lv-return");\n      var covered = +w.sessionStorage.getItem("lv-covered");\n      if (covered && Date.now() - covered < 15e3) d.classList.add("lv-covered");\n      w.sessionStorage.removeItem("lv-covered");\n    }\n  } catch (e) {\n  }\n  w.__lvRevealFailsafe = setTimeout(function() {\n    d.classList.add("reveal-failsafe");\n  }, 2500);\n  d.classList.add("has-scrollbar");\n  w.__lvScrollbarFailsafe = setTimeout(function() {\n    if (!w.__lvScrollbarMounted) d.classList.remove("has-scrollbar");\n  }, 4e3);\n})(document.documentElement, window);\n',
    head: true,
  },
  {
    code: "(function(){var d=document,h=d.documentElement,done=false;function go(){if(done)return;done=true;var list=d.querySelectorAll('script[data-lv-defer-src]');for(var i=0;i<list.length;i++){var o=list[i],n=d.createElement('script');for(var a=0;a<o.attributes.length;a++){var at=o.attributes[a];if(at.name!=='data-lv-defer-src')n.setAttribute(at.name,at.value);}n.async=true;n.src=o.getAttribute('data-lv-defer-src');o.parentNode.replaceChild(n,o);}}function check(){if(h.classList.contains('is-loaded')){go();return true;}return false;}if(!check()){var mo=new MutationObserver(function(){if(check())mo.disconnect();});mo.observe(h,{attributes:true,attributeFilter:['class']});}setTimeout(go,12000);d.addEventListener('DOMContentLoaded',function(){if(done){var l=d.querySelectorAll('script[data-lv-defer-src]');if(l.length){done=false;go();}}});})();",
    head: true,
  },
  {
    src: "/wp-content/themes/lavida/assets/main.js?ver=064ffcd677",
    module: true,
    defer: true,
    attrs: { id: "lavida-js-module" },
  },
  {
    code: '\nwindow._googlesitekit = window._googlesitekit || {};\nwindow._googlesitekit.contentEvents = {"postID":47,"isReadableSinglePost":false,"hasVimeoEmbed":false,"wordCount":0,"estimatedReadTimeSeconds":0,"isLastPageOfMultiPagePost":false,"readTimeThresholdPercent":85,"minimumReadTimeSeconds":5};\n//# sourceURL=googlesitekit-events-provider-content-events-js-before\n',
  },
  {
    src: "/wp-content/plugins/google-site-kit/dist/assets/js/googlesitekit-events-provider-content-events-90bacb156ab34fa090db.js",
    defer: true,
    attrs: { id: "googlesitekit-events-provider-content-events-js" },
  },
];

// true: the site's scripts can't send visitor data out (analytics, beacons, tracker
// requests); they get an empty answer instead, so nothing breaks. false: as on the site.
const BLOCK_TRACKING = true;
const TRACKER = new RegExp(
  "\\.netlify\\/scripts\\/rum|googletagmanager|google-analytics|gtag\\/js|doubleclick|googleadservices|googlesyndication|hotjar|clarity\\.ms|segment\\.(com|io)|connect\\.facebook|fbevents|plausible|umami|usefathom\\.com|vercel\\/insights|vitals\\.vercel|cloudflareinsights|intercom|hs-scripts|hs-analytics|hubspot|cookiebot|onetrust|cookieyes|termly|iubenda|sentry|datadog|newrelic|mixpanel|mxpnl|amplitude|posthog|heapanalytics|fullstory|logrocket|mouseflow|smartlook|luckyorange|matomo|piwik|tiktok|linkedin\\.com\\/px|snap\\.licdn|twitter\\.com\\/i\\/adsct|ads-twitter\\.com|bat\\.bing\\.com|pinimg\\.com\\/ct|redditstatic\\.com\\/ads|criteo|taboola|outbrain|adroll|quantserve",
  "i",
);

/** Requests the site's scripts make to report visits: answered with nothing instead of sent. */
function blockTracking() {
  // Beacons are only ever used to report visits and events.
  if (navigator.sendBeacon) navigator.sendBeacon = () => true;
  const realFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    // keepalive: a request meant to outlive the page, which is how visit reports go out.
    const keepalive = init?.keepalive ?? (input instanceof Request && input.keepalive);
    if (TRACKER.test(url) || keepalive) return Promise.resolve(new Response(null, { status: 204 }));
    return realFetch(input, init);
  };
  const open = XMLHttpRequest.prototype.open as (this: XMLHttpRequest, ...args: unknown[]) => void;
  XMLHttpRequest.prototype.open = function (
    this: XMLHttpRequest,
    method: string,
    url: string | URL,
    ...rest: unknown[]
  ) {
    open.call(this, method, TRACKER.test(String(url)) ? "data:text/plain," : url, ...rest);
  } as typeof XMLHttpRequest.prototype.open;
  // Tracker scripts the site's scripts add to the page (analytics loaders): an empty script instead.
  const quiet = (node: Node) => {
    if (node instanceof HTMLScriptElement && TRACKER.test(node.src)) node.src = "data:text/javascript,";
    return node;
  };
  const append = Node.prototype.appendChild;
  const insert = Node.prototype.insertBefore;
  Node.prototype.appendChild = function <T extends Node>(this: Node, node: T): T {
    return append.call(this, quiet(node)) as T;
  };
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, child: Node | null): T {
    return insert.call(this, quiet(node), child) as T;
  };
}

let started = false;
/** Cleanups the scripts' setup functions returned. */
const cleanups: (() => void)[] = [];

/** Undoes what the rewritten scripts set up (setup functions return a cleanup; the site's own scripts can't be undone). */
export function stopSiteScripts() {
  cleanups.splice(0).forEach((cleanup) => cleanup());
}

type Listener = { target: EventTarget; type: string; listener: EventListenerOrEventListenerObject };

/**
 * The site's scripts were written to run while the page is still loading: many
 * check document.readyState and wait for DOMContentLoaded or load, by which time
 * the libraries further down the page have loaded too. Here React has rendered
 * the page and those events are long over, so the page plays that part again for
 * them: document.readyState reads "loading" while the scripts run, "interactive"
 * with DOMContentLoaded once they all have, then "complete" with load. Only the
 * listeners the scripts add get these events; the rest of the page doesn't.
 */
function replayPageLoad() {
  let state: DocumentReadyState = "loading";
  Object.defineProperty(document, "readyState", { configurable: true, get: () => state });
  const PAGE_EVENTS = new Set(["DOMContentLoaded", "load", "readystatechange"]);
  const listeners: Listener[] = [];
  const call = ({ target, listener }: Listener, event: Event) => {
    try {
      if (typeof listener === "function") listener.call(target, event);
      else listener.handleEvent(event);
    } catch (error) {
      console.error(error);
    }
  };
  for (const target of [window, document] as EventTarget[]) {
    const add = target.addEventListener.bind(target);
    target.addEventListener = (
      type: string,
      listener: EventListenerOrEventListenerObject | null,
      options?: boolean | AddEventListenerOptions,
    ) => {
      if (!listener || !PAGE_EVENTS.has(type)) return add(type, listener, options);
      // Added after the replay (a module imported later): that event is over, so it comes right away.
      if (state === "complete") return void setTimeout(() => call({ target, type, listener }, new Event(type)));
      listeners.push({ target, type, listener });
    };
  }
  const fire = (target: EventTarget, type: string) => {
    const event = new Event(type);
    listeners.filter((l) => l.target === target && l.type === type).forEach((l) => call(l, event));
    const handler = (target as unknown as Record<string, unknown>)["on" + type.toLowerCase()];
    if (typeof handler === "function") call({ target, type, listener: handler as EventListener }, event);
  };
  return {
    /** Every script has run: the document is parsed. */
    ready() {
      state = "interactive";
      fire(document, "readystatechange");
      fire(document, "DOMContentLoaded");
      fire(window, "DOMContentLoaded");
    },
    /** Fonts and images are in: the page has loaded. */
    loaded() {
      state = "complete";
      fire(document, "readystatechange");
      fire(window, "load");
    },
  };
}

/** Runs one script and waits until it has (a src script runs once it has loaded). */
function run(s: {
  src?: string;
  module?: boolean;
  code?: string;
  run?: () => unknown;
  setup?: string;
  parent?: string;
  attrs?: Record<string, string>;
}): Promise<void> {
  if (s.run) {
    // A script moved into its component: called as the page ran it (this is window).
    try {
      const cleanup = s.run.call(window);
      if (typeof cleanup === "function") cleanups.push(cleanup as () => void);
    } catch (error) {
      console.error(error);
    }
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const el = document.createElement("script");
    if (s.module) el.type = "module";
    // Its id and data- attributes, as on the site: scripts find themselves by them.
    for (const [k, v] of Object.entries(s.attrs ?? {})) el.setAttribute(k, v);
    if (s.src) {
      el.src = s.src;
      el.onload = () => resolve();
      el.onerror = () => {
        // Without main.js nothing removes the loading screen or lays out the pinned sections: see app/globals.css.
        if (s.module) document.documentElement.classList.add("no-engine");
        resolve();
      };
    } else el.textContent = s.code ?? "";
    // Where it sat on the site (scripts can read it: document.currentScript.parentElement).
    const parent = (s.parent && document.querySelector(s.parent)) || document.body;
    parent.appendChild(el);
    if (!s.src) resolve();
  });
}

/** Images still loading, which the load event waits for (a few seconds at most). */
function imagesLoaded(): Promise<void> {
  const pending = [...document.images].filter((img) => !img.complete && img.loading !== "lazy");
  const each = pending.map(
    (img) =>
      new Promise<void>((resolve) => {
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      }),
  );
  return Promise.race([Promise.all(each).then(() => {}), new Promise<void>((resolve) => setTimeout(resolve, 4000))]);
}

export default function SiteEngine() {
  useEffect(() => {
    // Once per page load (React runs effects twice in development).
    if (started) return;
    started = true;
    if (BLOCK_TRACKING) blockTracking();
    const page = replayPageLoad();
    (async () => {
      // In the page's order (later scripts use what earlier ones set up), deferred ones last, as a browser runs them.
      for (const s of SCRIPTS.filter((x) => !x.defer && !x.off)) await run(s);
      for (const s of SCRIPTS.filter((x) => x.defer && !x.off)) await run(s);
      page.ready();
      await Promise.all([document.fonts.ready, imagesLoaded()]);
      page.loaded();
    })();
  }, []);
  return null;
}
