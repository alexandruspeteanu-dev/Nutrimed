/* Aceeași temă ca aplicația (cheia cb-theme: auto / light / dark). Rulează înainte de afișare, ca să nu clipească. */
(function(){try{var t=localStorage.getItem('cb-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();
