// Joins the wrapped base64 payload parts into the constants consumed by
// CinematicSite. The joined values are byte-identical to the original
// single-line base64 strings extracted from the WordPress/Elementor template.
import { html_P1 } from "./html-p1"
import { html_P2 } from "./html-p2"
import { html_P3 } from "./html-p3"
import { html_P4 } from "./html-p4"
import { html_P5 } from "./html-p5"
import { html_P6 } from "./html-p6"
import { html_P7 } from "./html-p7"
import { html_P8 } from "./html-p8"
import { js_P1 } from "./js-p1"
import { js_P2 } from "./js-p2"
import { js_P3 } from "./js-p3"
import { js_P4 } from "./js-p4"

export const CINEMATIC_HTML_B64 = html_P1 + html_P2 + html_P3 + html_P4 + html_P5 + html_P6 + html_P7 + html_P8
export const CINEMATIC_JS_B64 = js_P1 + js_P2 + js_P3 + js_P4
