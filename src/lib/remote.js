/**
 * Live content from the Maa Krupa Admin Panel.
 *
 * The site still ships with its own copy of the content (src/data/*.json), so it keeps working if the
 * admin server is unreachable. When VITE_ADMIN_API_URL is set, the latest content is fetched at start-up
 * and swapped into those same objects before the app renders, so no component needs to change.
 */
import site from '@/data/site.json';
import about from '@/data/about.json';
import rera from '@/data/rera.json';
import calculators from '@/data/calculators.json';
import meeting from '@/data/meeting.json';
import chatbot from '@/data/chatbot.json';
import projects from '@/data/projects.json';
import categories from '@/data/categories.json';
import statuses from '@/data/statuses.json';
import products from '@/data/products.json';
import businesses from '@/data/businesses.json';
import testimonials from '@/data/testimonials.json';
import faqs from '@/data/faqs.json';

const API = (import.meta.env.VITE_ADMIN_API_URL || '').replace(/\/+$/, '');
const CACHE_KEY = 'mk_cms_cache_v1';

const TARGETS = { site, about, rera, calculators, meeting, chatbot, projects, categories, statuses, products, businesses, testimonials, faqs };

function replaceInPlace(target, source) {
  if (Array.isArray(target) && Array.isArray(source)) {
    target.length = 0;
    target.push(...source);
  } else if (!Array.isArray(target) && source && typeof source === 'object' && !Array.isArray(source)) {
    Object.keys(target).forEach((k) => delete target[k]);
    Object.assign(target, source);
  }
}

function apply(payload) {
  Object.entries(payload || {}).forEach(([key, value]) => {
    if (TARGETS[key]) replaceInPlace(TARGETS[key], value);
  });
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function hydrateContent() {
  if (!API) return;
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(CACHE_KEY)); } catch { /* no cache yet */ }
  if (cached) apply(cached);

  const fresh = fetch(`${API}/api/public/maa-krupa`)
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
    .then((payload) => {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(payload)); } catch { /* storage full or blocked */ }
      return payload;
    });
  fresh.catch(() => {});

  // First visit: wait a little longer. Returning visitors already have a cached copy, so never make them wait long.
  try {
    const payload = await Promise.race([fresh, wait(cached ? 1200 : 4000).then(() => null)]);
    if (payload) apply(payload);
  } catch { /* offline or server asleep: keep the bundled / cached content */ }
}
