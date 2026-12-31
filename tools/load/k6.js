// Test de încărcare pentru site-ul de TEST (workers.dev + proiectul Supabase de test). Nu atinge producția.
// Fiecare utilizator virtual face ce face un om care deschide aplicația: pagina, prețurile, uneori prețurile după locație,
// și media notelor la rețete (singura cerere către baza de date fără cont).
import http from 'k6/http';
import { check, sleep } from 'k6';

const SITE = __ENV.SITE || 'https://cosmobitebudget.alexandru-speteanu.workers.dev';
const SB = __ENV.SB_URL, KEY = __ENV.SB_KEY;

export const options = {
  scenarios: {
    vizite: {
      executor: 'ramping-vus', startVUs: 0,
      stages: [
        { duration: '30s', target: Number(__ENV.VUS || 300) },
        { duration: __ENV.HOLD || '2m', target: Number(__ENV.VUS || 300) },
        { duration: '20s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{tip:pagina}': ['p(95)<2000'],
    'http_req_duration{tip:preturi}': ['p(95)<1500'],
    'http_req_duration{tip:baza}': ['p(95)<1500'],
  },
};

export default function () {
  const enc = { headers: { 'Accept-Encoding': 'br, gzip' } };
  const r1 = http.get(SITE + '/', Object.assign({ tags: { tip: 'pagina' } }, enc));
  check(r1, { 'pagina 200': (r) => r.status === 200 });
  const r2 = http.get(SITE + '/prices.json', Object.assign({ tags: { tip: 'preturi' } }, enc));
  check(r2, { 'preturi 200': (r) => r.status === 200 });
  if (Math.random() < 0.3) {
    const r3 = http.get(SITE + '/prices_local.json', Object.assign({ tags: { tip: 'preturi' } }, enc));
    check(r3, { 'preturi locale 200': (r) => r.status === 200 });
  }
  if (SB && KEY) {
    const r4 = http.get(SB + '/rest/v1/recipe_ratings?select=recipe_id,avg,n',
      { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY }, tags: { tip: 'baza' } });
    check(r4, { 'baza 200': (r) => r.status === 200 });
  }
  sleep(5 + Math.random() * 10); // un om stă pe pagină între două deschideri
}
