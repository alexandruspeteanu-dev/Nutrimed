// Test de încărcare pentru CosmoBite Budget, DOAR pe proiectul de test (cosmobite-test) și pe adresa workers.dev.
// Simulează oameni care deschid aplicația: încarcă pagina, citesc notele rețetelor, uneori trimit o eroare,
// plus conexiuni Realtime ținute deschise (ca membrii unui plan de familie).
import http from 'k6/http';
import ws from 'k6/ws';
import { check, sleep } from 'k6';
import { Counter, Trend, Rate } from 'k6/metrics';

const SITE = 'https://cosmobitebudget.alexandru-speteanu.workers.dev';
const SB = 'https://dgbbucuborzpwxjugdkm.supabase.co';
const KEY = 'sb_publishable_3qA9356ZfRm11z6IaetWmw_xlWba-Gr';
const VUS = parseInt(__ENV.VUS || '100');
const HOLD = __ENV.HOLD || '2m';
const RT = parseInt(__ENV.RT || '150');

const rtJoined = new Counter('rt_joined');
const rtFailed = new Counter('rt_failed');
const rtJoinMs = new Trend('rt_join_ms', true);
const apiOk = new Rate('api_ok');

export const options = {
  scenarios: {
    users: { executor: 'ramping-vus', exec: 'users', startVUs: 0,
      stages: [{ duration: '30s', target: VUS }, { duration: HOLD, target: VUS }, { duration: '15s', target: 0 }] },
    realtime: { executor: 'ramping-vus', exec: 'realtime', startVUs: 0,
      stages: [{ duration: '30s', target: RT }, { duration: HOLD, target: RT }, { duration: '10s', target: 0 }] },
  },
  thresholds: {
    'http_req_failed{scenario:users}': ['rate<0.01'],
    'http_req_duration{kind:page}': ['p(95)<1500'],
    'http_req_duration{kind:api}': ['p(95)<1500'],
  },
  summaryTrendStats: ['avg', 'med', 'p(95)', 'p(99)', 'max'],
};

const H = { apikey: KEY, Authorization: 'Bearer ' + KEY };

export function users() {
  const p = http.get(SITE + '/', { tags: { kind: 'page' } });
  check(p, { 'pagina 200': (r) => r.status === 200 });
  const r = http.get(SB + '/rest/v1/recipe_ratings?select=*&limit=500', { headers: H, tags: { kind: 'api' } });
  apiOk.add(r.status === 200);
  check(r, { 'note rețete 200': (x) => x.status === 200 });
  if (Math.random() < 0.05) {
    const e = http.post(SB + '/rest/v1/client_errors', JSON.stringify({ msg: 'loadtest', src: 'k6', line: 0, page: '/loadtest', ver: 'k6', ua: 'k6' }),
      { headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H), tags: { kind: 'api' } });
    apiOk.add(e.status === 201);
  }
  sleep(2 + Math.random() * 4);
}

export function realtime() {
  const url = SB.replace('https', 'wss') + '/realtime/v1/websocket?apikey=' + KEY + '&vsn=1.0.0';
  const t0 = Date.now();
  let joined = false;
  const res = ws.connect(url, null, function (s) {
    s.on('open', function () {
      s.send(JSON.stringify({ topic: 'realtime:loadtest-' + (__VU % 20), event: 'phx_join', payload: { config: { broadcast: { self: false }, presence: { key: '' } }, access_token: KEY }, ref: '1' }));
      s.setInterval(function () { s.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: 'hb' })); }, 25000);
      s.setTimeout(function () { s.close(); }, 60000);
    });
    s.on('message', function (m) {
      try { const d = JSON.parse(m);
        if (d.ref === '1' && d.event === 'phx_reply') {
          if (d.payload && d.payload.status === 'ok') { joined = true; rtJoined.add(1); rtJoinMs.add(Date.now() - t0); }
          else { rtFailed.add(1); s.close(); }
        }
      } catch (e) {}
    });
    s.on('error', function () { if (!joined) rtFailed.add(1); });
  });
  if (!res || res.status !== 101) { if (!joined) rtFailed.add(1); }
  sleep(1);
}
