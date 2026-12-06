import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import spinners from 'react-spinners'
import type { Plugin } from 'vite'
import kk from '../src/i18n/kk.json' with { type: 'json' }
import ru from '../src/i18n/ru.json' with { type: 'json' }
import en from '../src/i18n/en.json' with { type: 'json' }

const styles = `
  .boot-screen{position:fixed;inset:0;z-index:30;display:grid;place-content:center;justify-items:center;gap:.9rem;
    background:#181916;color:#f3f4ee;font-family:system-ui,sans-serif;transition:opacity 180ms ease}
  .boot-screen[data-tone="light"]{background:#f2f4ee;color:#25291c}
  .boot-screen[data-ready="true"]{opacity:0;pointer-events:none}
  .boot-mark{font-size:clamp(2.4rem,8vw,4.6rem);font-weight:800;letter-spacing:-.075em;line-height:1;margin:0}
  .boot-mark b,.boot-ring{color:#d5f467}
  .boot-screen[data-tone="light"] :is(.boot-mark b,.boot-ring){color:#415b00}
  .boot-ring{margin-top:.25rem}
  .boot-message{margin:0;font-size:.95rem}
  .boot-language{display:none}
  :is(.boot-screen:not([lang]),.boot-screen[lang="kk"]) .boot-language[lang="kk"],
  .boot-screen[lang="ru"] .boot-language[lang="ru"],.boot-screen[lang="en"] .boot-language[lang="en"]{display:inline}
  @keyframes react-spinners-RingLoader-right{from{transform:rotateX(0deg) rotateY(0deg) rotateZ(0deg)}
    to{transform:rotateX(180deg) rotateY(360deg) rotateZ(360deg)}}
  @keyframes react-spinners-RingLoader-left{from{transform:rotateX(0deg) rotateY(0deg) rotateZ(0deg)}
    to{transform:rotateX(360deg) rotateY(180deg) rotateZ(360deg)}}
  @media(prefers-reduced-motion:reduce){.boot-screen{transition:none}.boot-ring span{animation:none!important}}
`

const preferences = `(() => {
  const screen = document.getElementById('boot-screen');
  const allowed = ['kk', 'ru', 'en'];
  const query = new URLSearchParams(location.search).get('lang');
  let saved, tone;
  try {
    saved = localStorage.getItem('portfolio-language');
    tone = localStorage.getItem('portfolio-theme');
  } catch {}
  screen.lang = allowed.includes(query) ? query : allowed.includes(saved) ? saved : 'kk';
  document.documentElement.lang = screen.lang;
  if (tone === 'light') screen.dataset.tone = 'light';
})();`

const dictionaries = { kk, ru, en }

function labels(key: 'name' | 'loading') {
  return Object.entries(dictionaries).map(([lang, values]) =>
    h('span', { className: 'boot-language', key: lang, lang }, values[key]),
  )
}

export function bootScreen(): Plugin {
  const screen = renderToStaticMarkup(
    h('div', { id: 'boot-screen', className: 'boot-screen', role: 'status' },
      h('p', { className: 'boot-mark', 'aria-hidden': true }, labels('name'), h('b', null, '.')),
      h(spinners.RingLoader, { className: 'boot-ring', color: 'currentColor', size: 52, 'aria-hidden': true }),
      h('p', { className: 'boot-message' }, labels('loading')),
    ),
  )

  return {
    name: 'portfolio-boot-screen',
    transformIndexHtml(html) {
      return {
        html: html.replace('<!-- portfolio-loader -->', `${screen}<script>${preferences}</script>`),
        tags: [{ tag: 'style', children: styles, injectTo: 'head-prepend' }],
      }
    },
  }
}
