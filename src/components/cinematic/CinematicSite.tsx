'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CINEMATIC_HTML_B64, CINEMATIC_JS_B64 } from '@/lib/rawCinematic'
import HnwiLeadForm from '@/components/forms/HnwiLeadForm'
import MaenamLocationMap from '@/components/location/MaenamLocationMap'

/**
 * Decodes a base64 payload as UTF-8 text.
 *
 * `atob()` alone returns a Latin-1 "binary string" — every byte becomes one
 * char — which mangles multi-byte UTF-8 characters (·, —, →, ') into
 * mojibake ("Â·") and tofu boxes. Decoding the bytes through TextDecoder
 * restores the original characters exactly.
 */
function decodeB64Utf8(b64: string): string {
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return new TextDecoder('utf-8').decode(bytes)
}

export type MediaOverride = { originalUrl: string; newUrl: string }
export type TextOverride = { target: string; originalText: string; newText: string }

/**
 * Escapes a string so it can be safely spliced inside a JavaScript single-,
 * double-, or backtick-quoted string literal without terminating the literal
 * or interpolating template expressions.
 */
export function escapeJsStringLiteral(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/['"`]/g, (m) => '\\' + m)
    .replace(/\$/g, '\\$')
    .replace(/\r?\n/g, '\\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u2028\u2029]/g, '')
}

/**
 * Applies CMS text overrides to the freshly injected cinematic DOM.
 *
 * Every override carries a target scope: "s1"…"s13" (a slide), "global"
 * (header, sunpath dock, dossier drawer, lightbox, enquiry form, footer),
 * or "js" (handled earlier by string replacement on the controller source).
 *
 * Matching is done on the TRIMMED value of each text node and the node is
 * rewritten via nodeValue — the new text is never parsed as HTML, so an
 * override can only ever change words, never structure or scripts.
 */
function applyTextOverrides(container: HTMLElement, overrides: TextOverride[]) {
  const domOverrides = overrides.filter(
    (o) => o.target !== 'js' && o.originalText && o.newText
  )
  if (!domOverrides.length) return

  const scopeOf = (el: Node | null): string => {
    let p: HTMLElement | null = el instanceof HTMLElement ? el : el?.parentElement ?? null
    while (p && p !== container) {
      if (p.tagName === 'SECTION' && p.classList.contains('slide')) {
        return p.id || 'global'
      }
      p = p.parentElement
    }
    return 'global'
  }

  const byScope = new Map<string, TextOverride[]>()
  for (const o of domOverrides) {
    const list = byScope.get(o.target) || []
    list.push(o)
    byScope.set(o.target, list)
  }

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement
      if (!parent) return NodeFilter.FILTER_REJECT
      const tag = parent.tagName
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEMPLATE') {
        return NodeFilter.FILTER_REJECT
      }
      return NodeFilter.FILTER_ACCEPT
    },
  })

  const nodes: Text[] = []
  let current = walker.nextNode()
  while (current) {
    nodes.push(current as Text)
    current = walker.nextNode()
  }

  for (const node of nodes) {
    const trimmed = (node.nodeValue || '').trim()
    if (!trimmed) continue
    const list = byScope.get(scopeOf(node.parentElement))
    if (!list) continue
    for (const o of list) {
      if (trimmed === o.originalText) {
        // Preserve any leading/trailing whitespace around the text.
        node.nodeValue = (node.nodeValue || '').replace(trimmed, o.newText)
      }
    }
  }
}

/**
 * Renders the full cinematic Indigo Maenam main page (the 13-scene
 * horizontal-scroll "one day" experience) and bootstraps the IM controller
 * script that drives the sunpath navigation, sky/orb transitions, 60fps 3D
 * virtual walkthrough engine, gallery lightbox, dossier modals, and the
 * two-step enquiry form.
 *
 * The original markup and JavaScript were lifted verbatim from the
 * WordPress/Elementor template (`indigo-maenam-final.php`) and embedded as
 * base64 payloads. The only patch is the enquiry form's POST endpoint,
 * which has been redirected from `/wp-json/indigo/v1/lead` to the Next.js
 * API route `/api/lead` (see `src/app/api/lead/route.ts`).
 *
 * Media overrides: before injection, any image URL overrides saved through
 * the CMS media manager (/admin/media) are applied to both the HTML and the
 * JS controller source via plain string replacement — this covers hero
 * banners, feature cards, gallery tiles, and the 3D walkthrough frames.
 *
 * A small enhancer script is injected after the IM controller. It keeps the
 * mobile sunpath dock's progress bar in sync with the current scene, and it
 * runs the SpaceGuard: runtime reserved-space triggers that measure the
 * rendered layout (after fonts load, scenes change, or the viewport resizes)
 * and compact the topbar / caption or re-anchor the scroll cue whenever
 * anything would overlap or be clipped on a mobile viewport.
 */
export default function CinematicSite({
  initialMediaOverrides,
  initialTextOverrides,
}: {
  initialMediaOverrides?: MediaOverride[]
  initialTextOverrides?: TextOverride[]
} = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const scriptElRef = useRef<HTMLScriptElement | null>(null)
  const enhancerElRef = useRef<HTMLScriptElement | null>(null)
  const [formMountEl, setFormMountEl] = useState<HTMLElement | null>(null)
  const [locationMapMountEl, setLocationMapMountEl] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let cancelled = false
    document.documentElement.classList.add('im-cinematic-active')
    document.body.classList.add('im-cinematic-active')

    async function boot() {
      // 1. Decode the template payloads as proper UTF-8.
      let html = decodeB64Utf8(CINEMATIC_HTML_B64)
      let js = decodeB64Utf8(CINEMATIC_JS_B64)

      // 2. Apply CMS overrides — image URLs and text — from server props first
      //    (eliminating client-side waterfall and public diff exposure), falling
      //    back to the override endpoints only if server props were not passed.
      let mediaOverrides: MediaOverride[] = initialMediaOverrides ?? []
      let textOverrides: TextOverride[] = initialTextOverrides ?? []

      if (!initialMediaOverrides || !initialTextOverrides) {
        const [mediaRes, textRes] = await Promise.allSettled([
          initialMediaOverrides ? Promise.resolve(null) : fetch('/api/media/overrides'),
          initialTextOverrides ? Promise.resolve(null) : fetch('/api/content/overrides'),
        ])
        if (!initialMediaOverrides && mediaRes.status === 'fulfilled' && mediaRes.value?.ok) {
          const data = (await mediaRes.value.json()) as { overrides?: MediaOverride[] }
          mediaOverrides = data.overrides || []
        }
        if (!initialTextOverrides && textRes.status === 'fulfilled' && textRes.value?.ok) {
          const data = (await textRes.value.json()) as { overrides?: TextOverride[] }
          textOverrides = data.overrides || []
        }
      }

      const validMediaOverrides = mediaOverrides.filter(
        (o) => o.originalUrl && o.newUrl && o.originalUrl !== o.newUrl
      )
      for (const o of validMediaOverrides) {
        // Replace every occurrence in both the markup and the controller
        // source (the walkthrough frames live inside the JS arrays).
        const relOriginal = o.originalUrl.replace(
          /^https?:\/\/(?:www\.)?indigomaenam\.com\/wp-content\/uploads\//,
          '/wp-content/uploads/'
        )
        html = html.split(o.originalUrl).join(o.newUrl)
        js = js.split(o.originalUrl).join(escapeJsStringLiteral(o.newUrl))
        if (relOriginal !== o.originalUrl) {
          html = html.split(relOriginal).join(o.newUrl)
          js = js.split(relOriginal).join(escapeJsStringLiteral(o.newUrl))
        }
      }

      // Self-hosted media: rewrite remaining WordPress media URLs to load
      // directly from our bundled public/wp-content/uploads/ directory.
      html = html.replace(
        /https?:\/\/(?:www\.)?indigomaenam\.com\/wp-content\/uploads\//g,
        '/wp-content/uploads/'
      )
      js = js.replace(
        /https?:\/\/(?:www\.)?indigomaenam\.com\/wp-content\/uploads\//g,
        '/wp-content/uploads/'
      )

      textOverrides = textOverrides.filter(
        (o) => o.target && o.originalText && o.newText
      )
      // "js"-scoped overrides live in the controller's data arrays (3D
      // walkthrough zone/shot labels, per-plot dossier blurbs) — escape
      // string literal metacharacters before splicing into the JS source.
      for (const o of textOverrides) {
        if (o.target === 'js') {
          js = js.split(o.originalText).join(escapeJsStringLiteral(o.newText))
        }
      }
      if (cancelled) return

      // 3. Inject the HTML body into the container.
      if (containerRef.current) {
        containerRef.current.innerHTML = html

        // 3.1 Inject the site-wide page menu (Villas · Journal) into the
        //     topbar, directly next to the Enquire button — mirroring the
        //     blog header menu so the Journal is reachable from the home
        //     page. The links are styled by `.topnav-links` in
        //     indigo-fixes.css. "Villas" restarts the day at scene 1 (same
        //     as the logo) instead of reloading the page; "Journal" is a
        //     plain link to /blog.
        const right = containerRef.current.querySelector('#topbar .right')
        const enq = right?.querySelector('.enq')
        if (right && enq && !right.querySelector('.topnav-links')) {
          const nav = document.createElement('nav')
          nav.className = 'topnav-links'
          nav.setAttribute('aria-label', 'Site pages')
          const villas = document.createElement('a')
          villas.href = '/'
          villas.textContent = 'Villas'
          villas.addEventListener('click', (e) => {
            e.preventDefault()
            const w = window as unknown as { IM?: { go?: (n: number) => void } }
            if (typeof w.IM?.go === 'function') w.IM.go(1)
          })
          const journal = document.createElement('a')
          journal.href = '/blog'
          journal.textContent = 'Journal'
          nav.appendChild(villas)
          nav.appendChild(journal)
          right.insertBefore(nav, enq)
        }

        // 3.2 Inject the navband — the backdrop of the reserved arrow band.
        //     On mobile (see #navband in indigo-fixes.css) the scene arrows
        //     live in a reserved strip directly above the sunpath dock. The
        //     band gives that strip the same dark glass treatment as the
        //     dock so the two read as ONE bottom navigation surface and
        //     scrolling fold content can never appear to collide with the
        //     buttons — it simply slides beneath the bar, the standard
        //     fixed-bottom-nav pattern. Hidden entirely on desktop.
        if (containerRef.current && !containerRef.current.querySelector('#navband')) {
          const band = document.createElement('div')
          band.id = 'navband'
          band.setAttribute('aria-hidden', 'true')
          containerRef.current.insertBefore(band, containerRef.current.firstChild)
        }

        // 3.5 Apply text overrides to the freshly injected DOM (before the
        // controller boots, so it reads the edited copy from the start).
        if (textOverrides.length) {
          applyTextOverrides(containerRef.current, textOverrides)
        }

        // 3.6 Expose the Scene 13 mount container for the 6-Step HNWI Lead Form portal
        //     and the Scene 12 mount container for the Google Business Profile map
        const mount = containerRef.current.querySelector('#im-hnwi-form-mount') as HTMLElement | null
        setFormMountEl(mount)
        const locMapMount = containerRef.current.querySelector('#im-location-map-mount') as HTMLElement | null
        setLocationMapMountEl(locMapMount)
      }

      // 4. Inject the IM controller as a real <script> element so that the
      //    browser actually parses and executes it.
      if (scriptElRef.current) {
        scriptElRef.current.remove()
      }
      const el = document.createElement('script')
      el.id = 'im-controller'
      el.textContent = js
      document.body.appendChild(el)
      scriptElRef.current = el

      // 5. Inject the sunpath progress enhancer. This runs after the IM
      //    controller and keeps the mobile dock's progress bar (the
      //    `--sun-progress` CSS variable on #sunpath) in sync with the
      //    current scene as the user scrolls horizontally between scenes.
      if (enhancerElRef.current) {
        enhancerElRef.current.remove()
      }
      const enhancerCode = `
(function () {
  function initSunpathEnhancer() {
    var sunpath = document.querySelector('#sunpath');
    var container = document.querySelector('#scroll-container');
    var slides = document.querySelectorAll('.slide');
    if (!sunpath || !container || !slides.length) {
      setTimeout(initSunpathEnhancer, 200);
      return;
    }
    var N = slides.length;
    function updateProgress() {
      var center = container.scrollLeft + container.clientWidth * 0.5;
      var best = 0, dist = Infinity;
      for (var i = 0; i < N; i++) {
        var sc = slides[i].offsetLeft + slides[i].offsetWidth * 0.5;
        var d = Math.abs(sc - center);
        if (d < dist) { dist = d; best = i; }
      }
      var pct = ((best + 1) / N) * 100;
      sunpath.style.setProperty('--sun-progress', pct.toFixed(2) + '%');
    }
    container.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  /* ==================================================================
     SPACE GUARD — runtime reserved-space triggers for mobile viewports.
     The static CSS in indigo-fixes.css reserves a bottom band for the
     sunpath dock and the scene-arrow pair. This guard MEASURES the real
     rendered boxes after fonts load / scenes change / the viewport
     resizes, and fires compensating triggers whenever something would
     overlap or be clipped:
       1. topbar overflow  -> .im-topbar-compact (steps the header down)
       2. caption crowding -> .im-cap-compact (steps the caption down)
       3. scroll cue       -> re-positioned above the caption, or hidden
                              when there is no measured room, so it can
                              never sit on a CTA button
     On desktop (> 880px) every trigger is reset and the guard is idle.
     ================================================================== */
  var spaceGuard = (function () {
    var topbar, navR, container, slides;
    var ticking = false;
    var CUE_H = 50; /* conservative estimate incl. label + arrow icon */

    function ready() {
      topbar = document.querySelector('#topbar');
      navR = document.getElementById('navR');
      container = document.querySelector('#scroll-container');
      slides = document.querySelectorAll('.slide');
      return !!(topbar && container && slides.length);
    }

    function isMobile() {
      return window.innerWidth <= 880;
    }

    function activeSlide() {
      var center = container.scrollLeft + container.clientWidth * 0.5;
      var best = null, dist = Infinity;
      for (var i = 0; i < slides.length; i++) {
        var c = slides[i].offsetLeft + slides[i].offsetWidth * 0.5;
        var d = Math.abs(c - center);
        if (d < dist) { dist = d; best = slides[i]; }
      }
      return best;
    }

    function reset() {
      if (topbar) topbar.classList.remove('im-topbar-compact');
      if (!slides) return;
      for (var i = 0; i < slides.length; i++) {
        var cap = slides[i].querySelector('.hero .cap');
        var cue = slides[i].querySelector('.hero .cue');
        if (cap) cap.classList.remove('im-cap-compact');
        if (cue) {
          cue.style.display = '';
          cue.style.top = '';
          cue.style.bottom = '';
        }
      }
    }

    function run() {
      ticking = false;
      if (!isMobile()) { reset(); return; }

      /* Trigger 1 — topbar: every control must stay on one line.
         If the header measures wider than the screen (font boosting,
         ultra-narrow devices) step it down to the compact tier. */
      if (topbar.scrollWidth > topbar.clientWidth + 1) {
        topbar.classList.add('im-topbar-compact');
      } else {
        topbar.classList.remove('im-topbar-compact');
      }

      var sl = activeSlide();
      if (!sl) return;

      var hero = sl.querySelector('.hero');
      var cap = sl.querySelector('.hero .cap');
      var cue = sl.querySelector('.hero .cue');
      var slate = sl.querySelector('.hero .slate');
      if (!hero) return;

      var topLimit = 72; /* default: just below the 60px mobile topbar */
      if (slate) {
        var slateRect = slate.getBoundingClientRect();
        if (slateRect.height) topLimit = slateRect.bottom;
      }

      /* Trigger 2 — caption: it must clear the slate above and the
         arrow band below. The reserved CSS bottom already guarantees the
         band; this catches taller-than-expected captions (font boost,
         long CMS text) crowding the top of the screen. */
      if (cap) {
        var capRect = cap.getBoundingClientRect();
        var navTop = navR ? navR.getBoundingClientRect().top : null;
        var intrudesBand = navTop !== null && capRect.bottom > navTop - 6;
        var crushesTop = capRect.top < topLimit + 10;
        if (intrudesBand || crushesTop) cap.classList.add('im-cap-compact');
        else cap.classList.remove('im-cap-compact');

        /* Trigger 3 — scroll cue: only shown when there is MEASURED
           room between the caption top and the slate; it is re-anchored
           above the caption so it can never rest on a CTA button. */
        if (cue) {
          var heroRect = hero.getBoundingClientRect();
          var wantTop = capRect.top - CUE_H - 10;
          if (wantTop >= topLimit + 12 && wantTop >= 76) {
            cue.style.display = 'flex';
            cue.style.bottom = 'auto';
            cue.style.top = (wantTop - heroRect.top) + 'px';
          } else {
            cue.style.display = 'none';
          }
        }
      } else if (cue) {
        cue.style.display = 'none';
      }
    }

    function request() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(run);
      }
    }

    function init() {
      if (!ready()) {
        setTimeout(init, 200);
        return;
      }
      container.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request, { passive: true });
      window.addEventListener('orientationchange', request, { passive: true });
      /* Re-measure once web fonts have swapped in — caption heights can
         change by tens of pixels between fallback and final fonts. */
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(request);
      }
      request();
    }

    return { init: init };
  })();

  function bootEnhancers() {
    initSunpathEnhancer();
    spaceGuard.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootEnhancers);
  } else {
    bootEnhancers();
  }
})();
`
      const enhancer = document.createElement('script')
      enhancer.id = 'im-sunpath-enhancer'
      enhancer.textContent = enhancerCode
      document.body.appendChild(enhancer)
      enhancerElRef.current = enhancer
    }

    boot()

    return () => {
      cancelled = true
      document.documentElement.classList.remove('im-cinematic-active')
      document.body.classList.remove('im-cinematic-active')
      if (scriptElRef.current) {
        scriptElRef.current.remove()
        scriptElRef.current = null
      }
      if (enhancerElRef.current) {
        enhancerElRef.current.remove()
        enhancerElRef.current = null
      }
      // Clean up the global IM object the IIFE created
      const w = window as unknown as { IM?: unknown }
      delete w.IM
    }
  }, [])

  return (
    <>
      <div ref={containerRef} suppressHydrationWarning />
      {locationMapMountEl ? createPortal(<MaenamLocationMap />, locationMapMountEl) : null}
      {formMountEl ? createPortal(<HnwiLeadForm />, formMountEl) : null}
    </>
  )
}
