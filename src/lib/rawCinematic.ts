// Auto-generated cinematic HTML + JS payloads for the Indigo Maenam main page.
// The HTML body and IM controller script are base64-encoded to avoid
// template-literal escaping problems with the original WordPress/Elementor markup.
// The payloads live in ./cinematic-parts (split and line-wrapped so the base64
// stays reviewable in git); this module re-exports them unchanged.

import { CINEMATIC_HTML_B64, CINEMATIC_JS_B64 } from "./cinematic-parts/index"

export { CINEMATIC_HTML_B64, CINEMATIC_JS_B64 }

export function decodeCinematicHtml(): string {
  if (typeof window === "undefined") return ""
  return atob(CINEMATIC_HTML_B64)
}

export function decodeCinematicJs(): string {
  if (typeof window === "undefined") return ""
  return atob(CINEMATIC_JS_B64)
}
