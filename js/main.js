/* GastroBoard – Website. Ohne Bibliotheken; ohne JavaScript bleibt alles lesbar. */
(function () {
  'use strict';

  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var jahr = document.getElementById('yr');
  if (jahr) jahr.textContent = new Date().getFullYear();

  /* Kopfzeile: Linie erst nach dem Anscrollen */
  var kopf = document.getElementById('top');
  function kopfPruefen() { if (kopf) kopf.classList.toggle('stuck', window.scrollY > 8); }
  kopfPruefen();
  window.addEventListener('scroll', kopfPruefen, { passive: true });

  /* Bons laufen an der Schiene ein, die Schiene zieht beim Scrollen mit */
  var bons = document.querySelector('.bons');
  if (bons && !ruhig) {
    bons.classList.add('pending');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        bons.classList.add('run');
        var liste = bons.querySelectorAll('.bon');
        liste.forEach(function (b, i) {
          b.style.transitionDelay = (0.12 + i * 0.09) + 's';
        });
        bons.classList.remove('pending');
        setTimeout(function () {
          liste.forEach(function (b) { b.style.transitionDelay = ''; });
          bons.classList.remove('run');
        }, 1800);
      });
    });

    var breit = window.matchMedia('(min-width: 901px)');
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick || !breit.matches) return;
      tick = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 700);
        bons.style.transform = 'translate3d(' + (-y * 0.12).toFixed(1) + 'px,0,0)';
        tick = false;
      });
    }, { passive: true });
  }

  /* Abschnitte melden, wenn sie sichtbar werden (Scan beim Import) */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.import').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.import').forEach(function (el) { el.classList.add('in-view'); });
  }

  /* Eventtag live: Ablauf der Demo-Hochzeit, gemessen an der echten Uhrzeit */
  var plan = [
    ['10:00', 'Aufbau Festscheune'], ['12:30', 'Mise en place abschließen'],
    ['13:30', 'Briefing Küche und Service'], ['14:30', 'Sektempfang'],
    ['16:00', 'Torte annehmen'], ['18:30', 'Vorspeise · 85 Port.'],
    ['19:15', 'Kürbiscremesuppe'], ['20:00', 'Hauptgang'],
    ['21:30', 'Dessert'], ['22:00', 'Tortenanschnitt und Kaffee'],
    ['23:30', 'Mitternachtssnack']
  ];
  var elZeit = document.getElementById('liveTime');
  var elWas = document.getElementById('liveWhat');
  var elCd = document.getElementById('liveCd');
  var elNext = document.getElementById('liveNext');

  function minuten(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function zwei(n) { return (n < 10 ? '0' : '') + n; }

  function live() {
    if (!elZeit) return;
    var jetzt = new Date();
    var m = jetzt.getHours() * 60 + jetzt.getMinutes() + jetzt.getSeconds() / 60;
    var i = 0;
    for (var k = 0; k < plan.length; k++) { if (minuten(plan[k][0]) <= m) i = k; }
    if (m < minuten(plan[0][0])) i = 0;
    var naechster = plan[i + 1];
    elZeit.textContent = plan[i][0];
    elWas.textContent = plan[i][1];
    if (naechster) {
      var rest = Math.max(0, Math.round((minuten(naechster[0]) - m) * 60));
      if (m < minuten(plan[0][0])) rest = Math.round((minuten(plan[0][0]) - m) * 60);
      var h = Math.floor(rest / 3600), mi = Math.floor(rest % 3600 / 60), s = rest % 60;
      elCd.textContent = (h ? h + ':' + zwei(mi) : zwei(mi)) + ':' + zwei(s);
    } else {
      elCd.textContent = 'Abbau um 01:00';
    }
    var html = '';
    for (var j = i + 1; j <= i + 3 && j < plan.length; j++) {
      html += '<li><b>' + plan[j][0] + '</b>' + plan[j][1] + '</li>';
    }
    elNext.innerHTML = html || '<li><b>01:00</b>Abbau und Rücklauf</li>';
  }
  live();
  setInterval(live, 1000);

  /* Rezept: Portionen umrechnen */
  var regler = document.getElementById('port');
  var ausgabe = document.getElementById('portOut');
  var zeilen = document.querySelectorAll('#recipeRows dd');
  var basis = 12;
  var zahl = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });

  function menge(wert, einheit) {
    if (einheit === 'ml' && wert >= 1000) return zahl.format(wert / 1000) + ' l';
    if (einheit === 'g' && wert >= 1000) return zahl.format(wert / 1000) + ' kg';
    if (einheit === 'Stk') return Math.ceil(wert) + ' Stk';
    return zahl.format(Math.round(wert)) + ' ' + einheit;
  }
  function rechnen() {
    var p = +regler.value;
    ausgabe.textContent = p;
    zeilen.forEach(function (dd) {
      dd.textContent = menge(+dd.dataset.base * p / basis, dd.dataset.unit);
    });
  }
  if (regler) { regler.addEventListener('input', rechnen); rechnen(); }
})();
