/* Configurare pentru conturi (Supabase). Cheia „publishable” este publică prin design; nu pune niciodată aici cheia „secret” sau „service_role”. */
window.NUTRIMED_CONFIG={supabaseUrl:'https://ogxcuxvbpkxcmuavckri.supabase.co',supabaseKey:'sb_publishable_wv7wvxxtBdGBihm679sAkw_mYbxCtLr'};
/* Mediul de test: adresa workers.dev și testele locale folosesc proiectul Supabase de test, ca să nu atingă conturile reale.
   Completează testUrl și testKey cu datele proiectului de test (cheia „publishable”, publică prin design). */
(function(){var T={testUrl:'https://dgbbucuborzpwxjugdkm.supabase.co',testKey:'sb_publishable_3qA9356ZfRm11z6IaetWmw_xlWba-Gr'};var h=location.hostname;
  if(T.testUrl&&T.testKey&&(/\.workers\.dev$/.test(h)||h==='localhost'||h==='127.0.0.1')){window.NUTRIMED_CONFIG={supabaseUrl:T.testUrl,supabaseKey:T.testKey,env:'test'};}})();

