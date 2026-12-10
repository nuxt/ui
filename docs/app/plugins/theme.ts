import { defu } from 'defu'
import colors from 'tailwindcss/colors'
import { watchDebounced } from '@vueuse/core'
import { themeIcons } from '../utils/theme/icons'
import { cssVariableDefaults } from '../utils/theme/tokens'
import { THEME_STATE_KEYS, THEME_TAG_IDS, THEME_STORAGE_KEY, clamped, readStoredTheme, snapshotStoredTheme, writeStoredTheme } from '../utils/theme/storage'
import type { StoredTheme } from '../utils/theme/storage'
import { mergeUi, styleComponents, withoutCompoundVariants, DEFAULT_COLORS, THEME_DEFAULTS, RETIRED_SHADE_TOKENS, RETIRED_SHADE_VALUE, OVERLAY_BORDER_TOKENS, OPACITY_RE, OVERLAY_OPACITY_RE, opacityRef } from '../utils/theme/engine/types'
import { buildExtras, EXTRAS_TABLES, EXTRAS_VARIABLES } from '../utils/theme/engine/extras'
import { SAFE_NAME, isComponentKey, sanitizeCustomColors, sanitizeCSSVariables } from '../utils/theme/sanitize'

export default defineNuxtPlugin({
  enforce: 'post',
  setup() {
    const appConfig = useAppConfig()

    // Client only, see below; the server's copy is inert.
    let restoreStoredTheme = () => {}

    if (import.meta.client) {
      // Everything a stored theme touches, in one pass, with defaults for
      // absent fields so it also serves the cross-tab listener below (where
      // "absent" can mean "the other tab reset it"). At boot the deferred
      // bits ride onNuxtReady; on a storage event they run directly.
      //
      // Assign, never seed: at boot this runs before the root component's
      // setup but AFTER the SSR payload is hydrated, so every useState key
      // already holds the server's default and its initializer will not
      // re-run.
      let appliedUiKeys: string[] = []

      const distribute = (saved: StoredTheme, defer: (fn: () => void) => void) => {
        // Same key gate as applyDoc: a theme stored before it could hold `tv`
        const components = saved.components && Object.fromEntries(Object.entries(saved.components).filter(([key]) => isComponentKey(key)))
        // Both end up interpolated into <style> text, and storage is writable
        // by anything on the origin, so they get the same clamp the FOUC
        // script (num) and applyThemeSettings already apply.
        useState('nuxt-ui-radius').value = clamped(saved.radius, 0, 4) ?? THEME_DEFAULTS.radius
        useState('nuxt-ui-font-size').value = clamped(saved.fontSize, 12, 20) ?? THEME_DEFAULTS.fontSize
        useState('nuxt-ui-font').value = saved.font ?? {}
        useState('nuxt-ui-icons').value = saved.icons ?? THEME_DEFAULTS.icons
        // readStoredTheme already ran them through normalizeExtras
        useState(THEME_STATE_KEYS.layout).value = saved.layout ?? {}
        useState(THEME_STATE_KEYS.charts).value = saved.charts ?? {}
        // Through the same boundary the AI path uses: these two are
        // concatenated into <style> text, and storage is writable by anything
        // on the origin. (The inline FOUC script still paints the raw values
        // once, before the boot pass runs.)
        useState('nuxt-ui-custom-colors').value = sanitizeCustomColors(saved.customColors ?? {})
        useState('nuxt-ui-css-variables').value = saved.cssVariables ? sanitizeCSSVariables(saved.cssVariables) : {}
        useState(THEME_STATE_KEYS.stylePrefs).value = saved.style ?? {}
        useState(THEME_STATE_KEYS.paletteParams).value = saved.paletteParams ?? {}
        useState(THEME_STATE_KEYS.themePreset).value = saved.preset
        useState<Record<string, any>>('nuxt-ui-ai-theme').value = {
          ...(saved.colors ? { colors: { ...saved.colors } } : {}),
          ...(components ? { ui: withoutCompoundVariants(components) } : {})
        }

        // Same distribution order the per-key restores used, which carries
        // two fixes worth keeping. Colors land now, before hydration, because
        // the FOUC script already rewrote the style tags before first paint.
        // Icons land deferred: icon names compile into element CLASSES and
        // Vue only warns about a class that disagrees with the server, it
        // never patches it, so assigning pre-hydration silently dropped the
        // saved pack every reload. Same SAFE_NAME gate the live path
        // (applyThemeSettings) enforces: these names end up dereferenced
        // inside <style> text.
        for (const alias of Object.keys(DEFAULT_COLORS) as Array<keyof typeof DEFAULT_COLORS>) {
          const value = alias === 'primary' ? saved.primary : alias === 'neutral' ? saved.neutral : saved.colors?.[alias]
          ;(appConfig.colors as any)[alias] = typeof value === 'string' && SAFE_NAME.test(value) ? value : DEFAULT_COLORS[alias]
        }

        const pack = saved.icons && Object.hasOwn(themeIcons, saved.icons) ? themeIcons[saved.icons as keyof typeof themeIcons] : themeIcons.lucide
        defer(() => (appConfig.ui.icons = pack as any))

        // The class bundle is DERIVED from the style prefs, so it is rebuilt
        // here rather than stored. A generator change therefore reaches
        // already-saved themes instead of serving a frozen bundle. Guarded
        // like the studio's own rebuild: a corrupt persisted style must not
        // take the whole plugin down before the persistence watcher even
        // registers.
        let styleUi: Record<string, any> = {}
        try {
          styleUi = saved.style ? styleComponents(saved.style) : {}
        } catch {
          // ignored: the theme still restores, minus the style bundle
        }
        useState<Record<string, any>>('nuxt-ui-style-ui').value = styleUi
        defer(() => {
          // same order as the live path: style bundle first, explicit wins;
          // keys a previous distribution touched but this one doesn't reset
          const merged = mergeUi(styleUi, withoutCompoundVariants(components) || {})
          for (const key of appliedUiKeys) {
            if (!(key in merged)) (appConfig.ui as any)[key] = undefined
          }
          for (const [key, value] of Object.entries(merged)) {
            if (key === 'colors' || key === 'icons') continue
            (appConfig.ui as any)[key] = defu(value as Record<string, any>, (appConfig.ui as any)[key] || {})
          }
          appliedUiKeys = Object.keys(merged).filter(key => key !== 'colors' && key !== 'icons')
        })
      }

      // A shared theme link (/theme?doc=, see pages/theme.vue) renders
      // server-side in its own theme; restoring the stored one here would
      // paint over it between SSR and hydration. The page applies the link
      // instead and stores it, or calls the restore back when the payload
      // turns out not to be a theme.
      restoreStoredTheme = () => distribute(readStoredTheme(), onNuxtReady)
      const linked = /^\/theme\/?$/.test(window.location.pathname) && /[?&]doc=/.test(window.location.search)
      if (!linked) {
        restoreStoredTheme()
      }

      // Another tab wrote the theme: adopt it, or this tab's next debounced
      // write would clobber it with stale state (the single key is atomic
      // per write, not across tabs).
      window.addEventListener('storage', (event) => {
        if (event.key !== null && event.key !== THEME_STORAGE_KEY) return
        distribute(readStoredTheme(), fn => fn())
      })

      // One watcher owns every write. Each setting used to persist itself, so
      // a reload could restore them out of step and the derived stores needed
      // self-heals to reconcile; one atomic write makes that impossible.
      // Debounced: the getter still runs per flush, but a slider drag no
      // longer costs a synchronous localStorage write per frame.
      // A hover preview from the theme menu is not a change yet, it waits
      // out the preview and writes whatever the menu leaves behind.
      const previewing = useThemePreviewing()
      watchDebounced(() => previewing.value ? undefined : JSON.stringify(snapshotStoredTheme()), (json) => {
        if (json) writeStoredTheme(JSON.parse(json))
      }, { debounce: 250, flush: 'post' })
    }

    if (import.meta.server) {
      // One FOUC script over the one storage key. Every setting used to ship
      // its own inline script re-reading its own key, eight of them, each
      // duplicating a slice of useTheme's reactive style tags. This still
      // duplicates the derivations (it has to run before paint, before any
      // Vue code exists) but it parses once and writes every tag in order.
      // It stands down on a theme link, like the boot restore above: the
      // server already rendered the linked theme.
      //
      // Tailwind's own neutral goes in as its values, the module's neutral
      // alias having taken its `--color-neutral-*` names, so a shade holds
      // either a `var(--color-*)` or a value, whichever palette rendered.
      useHead({
        script: [{
          innerHTML: `
            (function() {
              if (/^\\/theme\\/?$/.test(location.pathname) && /[?&]doc=/.test(location.search)) { return; }
              var T = {};
              try { T = JSON.parse(localStorage.getItem('nuxt-ui-theme') || '{}') || {}; } catch (e) { return; }
              var SAFE = /^[\\w -]{1,50}$/;
              function num(v, lo, hi) { var n = parseFloat(v); return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : undefined; }
              function set(id, css) { var el = document.getElementById(id); if (el) { el.textContent = css; } }

              var saved = Object.create(null);
              var aliases = (T.colors && typeof T.colors === 'object') ? T.colors : {};
              for (var alias in aliases) { if (alias !== 'primary' && alias !== 'neutral' && SAFE.test(aliases[alias] || '')) { saved[alias] = aliases[alias]; } }
              if (SAFE.test(T.primary || '') && T.primary !== 'black') { saved.primary = T.primary; }
              if (SAFE.test(T.neutral || '')) { saved.neutral = T.neutral; }
              if (Object.keys(saved).length) {
                var NEUTRAL = ${JSON.stringify(colors.neutral)};
                var swapColors = function(el) {
                  el.innerHTML = el.innerHTML.replace(/(--ui-color-([\\w-]+?)-(\\d{2,3}):\\s*)(?:var\\(--color-[\\w-]+?-\\d{2,3}(,[^;]*)?\\)|([^;]+))/g, function(match, head, alias, shade, fallback, literal) {
                    if (!saved[alias]) { return match; }
                    if (saved[alias] === 'neutral') { return NEUTRAL[shade] ? head + NEUTRAL[shade] : match; }
                    return head + 'var(--color-' + saved[alias] + '-' + shade + (fallback || (literal ? ', ' + literal : '')) + ')';
                  });
                };
                var colorsEl = document.querySelector('style#nuxt-ui-colors');
                if (colorsEl) { swapColors(colorsEl); }
                else {
                  var obs = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      for (var j = 0; j < mutations[i].addedNodes.length; j++) {
                        var node = mutations[i].addedNodes[j];
                        if (node.id === 'nuxt-ui-colors') { swapColors(node); obs.disconnect(); return; }
                      }
                    }
                  });
                  obs.observe(document.head, { childList: true });
                }
              }

              var radius = num(T.radius, 0, 4);
              if (radius !== undefined) { set('nuxt-ui-radius', ':root { --ui-radius: ' + radius + 'rem; }'); }

              var fontSize = num(T.fontSize, 12, 20);
              if (fontSize !== undefined && fontSize !== 16) { set('nuxt-ui-font-size', 'html { font-size: ' + fontSize + 'px; }'); }

              /* the same builder as the live tag, its source inlined; a build that keeps names wraps its helpers in __name */
              var __name = function(fn) { return fn; };
              var buildExtras = ${buildExtras.toString()};
              var extras = buildExtras(T, ${JSON.stringify(EXTRAS_TABLES)}, function(px) { return 'calc(var(--spacing) * ' + (px / 4) + ')'; });
              if (extras.css) { set('${THEME_TAG_IDS.extras}', extras.css); }

              var prefs = T.font || {};
              var font = (prefs.sans && SAFE.test(prefs.sans)) ? prefs.sans : 'Public Sans';
              var css = ':root { --font-sans: \\'' + font + '\\', sans-serif; }';
              var heading = (typeof prefs.heading === 'string' && SAFE.test(prefs.heading)) ? prefs.heading : undefined;
              var mono = (prefs.mono && SAFE.test(prefs.mono)) ? prefs.mono : undefined;
              if (heading) { css += ' :root { --font-heading: \\'' + heading + '\\', var(--font-sans); }'; }
              if (mono) { css += ' :root { --font-mono: \\'' + mono + '\\', monospace; }'; }
              var w = prefs.weights || {};
              var wb = num(w.body, 100, 900);
              var wh = num(w.heading, 100, 900);
              if (wb !== undefined) { css += ' :root { --ui-font-weight-body: ' + wb + '; }'; }
              if (wh !== undefined) { css += ' :root { --ui-font-weight-heading: ' + wh + '; }'; }
              var bodyRules = '';
              if (prefs.uppercase) { bodyRules += 'text-transform: uppercase; '; }
              if (prefs.italic) { bodyRules += 'font-style: italic; '; }
              var ls = num(prefs.letterSpacing, -0.2, 1);
              if (ls !== undefined && ls !== 0) { bodyRules += 'letter-spacing: ' + ls + 'em; '; }
              var lh = num(prefs.lineHeight, 0.8, 3);
              if (lh !== undefined) { bodyRules += 'line-height: ' + lh + '; '; }
              if (bodyRules) { css += ' body { ' + bodyRules + '}'; }
              if (Object.keys(prefs).length) { set('nuxt-ui-font', css); }
              [font, heading, mono].forEach(function(name) {
                if (!name || name === 'Public Sans') return;
                var id = 'font-' + name.toLowerCase().replace(/\\s+/g, '-');
                if (document.getElementById(id)) return;
                var lnk = document.createElement('link');
                lnk.rel = 'stylesheet';
                lnk.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name) + ':wght@300;400;500;600;700;800&display=swap';
                lnk.id = id;
                document.head.appendChild(lnk);
              });

              var BREAKOUT = /[;{}<>]/;
              var SHADE = /^\\d{2,3}$/;
              var VAR_KEY = /^--[\\w-]+$/;
              var custom = T.customColors;
              if (custom) {
                var vars = [];
                for (var name in custom) {
                  if (!SAFE.test(name)) continue;
                  for (var shade in custom[name]) { if (SHADE.test(shade) && !BREAKOUT.test(String(custom[name][shade]))) { vars.push('--color-' + name + '-' + shade + ': ' + custom[name][shade] + ';'); } }
                }
                if (vars.length) { set('nuxt-ui-custom-colors', ':root { ' + vars.join(' ') + ' }'); }
              }

              var cssVars = T.cssVariables;
              if (cssVars) {
                var defaults = ${JSON.stringify(cssVariableDefaults)};
                /* the variables a studio field owns, sanitizeCSSVariables drops them too */
                var OWNED = ${JSON.stringify(Object.fromEntries([...EXTRAS_VARIABLES].map(name => [name, true])))};
                /* the shade an older studio pinned an opacity token to, sanitizeCSSVariables drops it too */
                var RETIRED = ${JSON.stringify(Object.fromEntries([...RETIRED_SHADE_TOKENS].map(name => [name, true])))};
                var SHADE_REF = new RegExp(${JSON.stringify(RETIRED_SHADE_VALUE.source)}, ${JSON.stringify(RETIRED_SHADE_VALUE.flags)});
                /* each overlay border mixed from its border, withOverlayBorders */
                var OVERLAY = ${JSON.stringify(OVERLAY_BORDER_TOKENS)};
                var BORDER = ${JSON.stringify(Object.fromEntries(Object.entries(OVERLAY_BORDER_TOKENS).map(([overlay, border]) => [border, overlay])))};
                var MIX = new RegExp(${JSON.stringify(OPACITY_RE.source)});
                var OVERLAY_MIX = new RegExp(${JSON.stringify(OVERLAY_OPACITY_RE.source)});
                var OVERLAY_REF = ${JSON.stringify(String(opacityRef(0, true)).split(' 0%'))};
                var merge = function(defs, overrides) {
                  var result = [];
                  var derived = function(k, v) { return !!OVERLAY[k] && OVERLAY_MIX.test(String(v)); };
                  var safe = function(k, v) { return v != null && !BREAKOUT.test(String(v)) && !(RETIRED[k] && SHADE_REF.test(String(v))) && !derived(k, v); };
                  var push = function(k, v) {
                    if (derived(k, v)) return;
                    result.push(k + ': ' + v + ';');
                    var mix = BORDER[k] && !safe(BORDER[k], overrides[BORDER[k]]) && MIX.exec(String(v));
                    if (mix) result.push(BORDER[k] + ': ' + OVERLAY_REF.join(' ' + Number(mix[1]) + '%') + ';');
                  };
                  for (var key in defs) { push(key, safe(key, overrides[key]) ? overrides[key] : defs[key]); }
                  for (var key2 in overrides) { if (!defs[key2] && !OWNED[key2] && VAR_KEY.test(key2) && safe(key2, overrides[key2])) push(key2, overrides[key2]); }
                  return result;
                };
                var parts = [];
                if (cssVars.light && Object.keys(cssVars.light).length) { parts.push(':root:not(.dark) { ' + merge(defaults.light, cssVars.light).join(' ') + ' }'); }
                if (cssVars.dark && Object.keys(cssVars.dark).length) { parts.push('.dark { ' + merge(defaults.dark, cssVars.dark).join(' ') + ' }'); }
                if (parts.length) { set('nuxt-ui-css-variables', parts.join(' ')); }
              }
            })();
          `.replace(/\s+/g, ' '),
          type: 'text/javascript',
          // in <body> so the style tags it patches by id already exist
          tagPosition: 'bodyOpen'
        }]
      })
    }

    return {
      provide: { restoreStoredTheme }
    }
  }
})
