(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var motion = root.classList.contains('motion');   // off when the visitor asks for reduced motion
  var prefersLight = matchMedia('(prefers-color-scheme: light)');

  /* ---------- Opening ---------- */
  if (motion) {
    var born = performance.now();
    var fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    fonts.then(function () {
      setTimeout(function () {
        if (!root.classList.contains('loading')) return;
        root.classList.add('leaving', 'ready');
        setTimeout(function () { root.classList.remove('loading', 'leaving'); }, 900);
      }, Math.max(0, 1450 - (performance.now() - born)));
    });
  }

  /* ---------- Theme ---------- */
  var themeBtn = $('theme'), themeColor = document.querySelector('meta[name="theme-color"]');
  function isLight() { return root.dataset.theme ? root.dataset.theme === 'light' : prefersLight.matches; }
  function syncTheme() {
    var light = isLight();
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeColor.content = light ? '#f1f4f9' : '#0a0f1a';
    draw();
  }
  themeBtn.addEventListener('click', function () {
    var change = function () {
      root.dataset.theme = isLight() ? 'dark' : 'light';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      syncTheme();
    };
    if (!motion || !document.startViewTransition) { change(); return; }
    // The new theme spreads out from the button.
    var b = themeBtn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(change).ready.then(function () {
      root.animate({ clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 550, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
  });
  prefersLight.addEventListener('change', syncTheme);

  /* ---------- Copy email ---------- */
  var copy = $('copy');
  copy.setAttribute('aria-live', 'polite');
  copy.addEventListener('click', function () {
    var say = function (msg) { copy.textContent = msg; setTimeout(function () { copy.textContent = 'Copy email'; }, 2500); };
    var fail = function () { say('Select the address above to copy it'); };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText('yugenjarwal13@gmail.com').then(function () { say('Email copied'); }, fail);
  });

  /* ---------- LeetCode ----------
     Shows saved figures at once, then replaces them with live ones.
     LeetCode itself does not let other sites read it, so this asks two public mirrors. */
  var MIRRORS = ['https://leetcode-stats.tashif.codes/YugenJarwal13', 'https://leetcode-api-faisalshohag.vercel.app/YugenJarwal13'];
  var SAVED = { 1767139200:1,1767225600:2,1767312000:5,1767398400:2,1767484800:2,1767571200:1,1767657600:2,1767744000:1,1767830400:1,1767916800:1,1768003200:2,1768953600:1,1769644800:1,1769731200:4,1769904000:4,1770163200:3,1770336000:1,1770595200:1,1770681600:1,1770768000:4,1771200000:1,1771286400:1,1771372800:1,1778630400:3,1778716800:3,1778889600:4,1779062400:2,1779148800:6,1779235200:5,1779321600:2,1779408000:3,1779580800:3,1779667200:3,1779840000:10,1779926400:3,1780012800:1,1780099200:5,1780876800:6,1780963200:4,1781049600:3,1781136000:1,1781222400:1,1781308800:1,1781395200:1,1781481600:1,1781568000:1,1781654400:1,1781740800:1,1781827200:2,1781913600:1,1782000000:2,1782086400:1,1782172800:2,1782259200:2,1782345600:3,1782432000:1,1782518400:4,1782604800:3,1782691200:2,1782777600:3,1782864000:1,1782950400:1,1783036800:3,1783123200:4,1783209600:1,1783296000:5,1783382400:2,1783468800:1,1783555200:1,1783641600:1,1783728000:1,1783814400:1,1783900800:2,1783987200:1,1784073600:7,1784160000:8,1784246400:9,1784332800:4,1784419200:2,1784505600:2,1784592000:1,1784678400:1,1784764800:1,1784851200:1,1784937600:1,1785024000:1,1785110400:3,1785196800:2,1785283200:1,1785801600:1,1785974400:1,1786060800:1,1790380800:2,1790553600:2,1792454400:1,1793750400:3,1793836800:2 };
  function drawYear(id, cal, word, step) {
    var narrow = innerWidth < 600, cols = narrow ? 27 : 99, svg = $(id), ns = 'http://www.w3.org/2000/svg', day = 86400;
    var today = Math.floor(Date.now() / 1000 / day) * day;
    var start = today - 364 * day; start -= new Date(start * 1000).getUTCDay() * day;
    var out = document.createDocumentFragment(), month = -1, lastX = -99;
    for (var d = start; d <= today; d += day) {
      var n = (d - start) / day, week = Math.floor(n / 7), band = Math.floor(week / cols), x = 7 + (week % cols) * 13.95, y = 22 + (n % 7) * 13.5 + band * 122, c = Number(cal[d]) || 0;
      var dot = document.createElementNS(ns, 'circle'), date = new Date(d * 1000);
      dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1));
      dot.setAttribute('r', c ? Math.min(2.6 + c * step, 5.8) : 1.1);
      dot.setAttribute('fill', c ? 'var(--accent)' : 'var(--base-bar)');
      dot.setAttribute('fill-opacity', c ? Math.min(0.55 + c * step * 0.22, 1) : 0.55);
      if (c) {
        dot.setAttribute('class', 'day'); dot.style.setProperty('--d', week);
        var tip = document.createElementNS(ns, 'title');
        tip.textContent = c + ' ' + word + (c === 1 ? ' on ' : 's on ') + date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
        dot.appendChild(tip);
      }
      out.appendChild(dot);
      if (n % 7 === 0 && date.getUTCMonth() !== month) {
        month = date.getUTCMonth();
        if (x < lastX) lastX = -99;
        if (n === 0 && date.getUTCDate() > 14) continue;
        if (x - lastX > 34 && x < (narrow ? 350 : 715)) {
          var t = document.createElementNS(ns, 'text');
          t.setAttribute('x', x - 3); t.setAttribute('y', 9 + band * 122);
          t.textContent = date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
          out.appendChild(t); lastX = x;
        }
      }
    }
    svg.setAttribute('viewBox', narrow ? '0 0 378 236' : '0 0 742 112');
    svg.replaceChildren(out);
  }
  function showLive(d) {
    var total = Number(d.totalSolved), e = Number(d.easySolved), m = Number(d.mediumSolved), h = Number(d.hardSolved);
    if (!(total > 0) || e + m + h !== total) throw new Error('Unexpected reply');
    $('lc-total').textContent = total;
    [['e', e], ['m', m], ['h', h]].forEach(function (p) {
      $('lc-' + p[0]).textContent = p[1];
      $('lc-' + p[0] + '-bar').style.setProperty('--v', (p[1] / total * 100).toFixed(1));
    });
    if (d.submissionCalendar && typeof d.submissionCalendar === 'object') drawYear('lc-map', d.submissionCalendar, 'submission', 0.55);
    $('lc-status').textContent = 'Live from LeetCode';
    $('lc-status').classList.add('live');
  }
  function goLive(i) {
    if (i >= MIRRORS.length || !window.AbortController) return;
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 9000);
    fetch(MIRRORS[i], { signal: stop.signal, credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(showLive).catch(function () { goLive(i + 1); })
      .then(function () { clearTimeout(timer); });
  }
  drawYear('lc-map', SAVED, 'submission', 0.55);
  var asked = false;
  new IntersectionObserver(function (e, o) {
    if (!asked && e.some(function (x) { return x.isIntersecting; })) { asked = true; o.disconnect(); goLive(0); }
  }, { rootMargin: '800px' }).observe($('leetcode'));

  /* ---------- GitHub ----------
     Repositories come straight from GitHub's public API. GitHub has no open source for the
     contribution calendar, so that comes from a free public service that reads the profile page. */
  var GH_SAVED = { 1773273600:1,1775088000:1,1775520000:3,1776988800:1,1777075200:1,1777852800:1,1779753600:6,1781827200:2,1783382400:2,1783814400:4,1784246400:2,1788134400:1,1788220800:1,1788307200:11,1790640000:3,1790726400:11,1791763200:40,1791849600:22,1792281600:7,1792454400:5,1792540800:2,1792800000:2,1792886400:4,1793750400:2,1793836800:1,1793923200:4,1794096000:11,1794182400:3,1794441600:1,1794528000:3,1794614400:4,1794700800:8,1794787200:3,1795046400:1,1796256000:2,1798156800:2 };
  function getJSON(url) {
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 9000);
    return fetch(url, { signal: stop.signal, credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .finally(function () { clearTimeout(timer); });
  }
  function ghRepos(list) {
    if (!Array.isArray(list) || !list.length) throw new Error('Unexpected reply');
    var count = {};
    list.forEach(function (r) { if (!r.fork && r.language) count[r.language] = (count[r.language] || 0) + 1; });
    var top = Object.keys(count).sort(function (a, b) { return count[b] - count[a] || a.localeCompare(b); }).slice(0, 5);
    if (list.length < 100) $('gh-repos').textContent = list.length;
    $('gh-langs').replaceChildren.apply($('gh-langs'), top.map(function (name) {
      var row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      var bar = document.createElement('span'), n = document.createElement('b');
      dt.textContent = name; n.textContent = count[name];
      bar.className = 'barline'; bar.style.setProperty('--v', (count[name] / count[top[0]] * 100).toFixed(0));
      dd.append(bar, n); row.append(dt, dd); return row;
    }));
  }
  function ghYear(d) {
    var total = 0, cal = {};
    if (!d || !Array.isArray(d.contributions) || d.contributions.length < 300) throw new Error('Unexpected reply');
    d.contributions.forEach(function (x) { if (x.count) { cal[Date.parse(x.date + 'T00:00:00Z') / 1000] = x.count; total += x.count; } });
    $('gh-total').textContent = total;
    drawYear('gh-map', cal, 'contribution', 0.3);
  }
  drawYear('gh-map', GH_SAVED, 'contribution', 0.3);
  var ghAsked = false;
  new IntersectionObserver(function (e, o) {
    if (ghAsked || !window.AbortController || !e.some(function (x) { return x.isIntersecting; })) return;
    ghAsked = true; o.disconnect();
    var ok = function () { return true; }, no = function () { return false; };
    Promise.all([
      getJSON('https://github-contributions-api.jogruber.de/v4/YugenJarwal13?y=last').then(ghYear).then(ok, no),
      getJSON('https://api.github.com/users/YugenJarwal13/repos?per_page=100').then(ghRepos).then(ok, no)
    ]).then(function (r) {
      if (!r[0] && !r[1]) return;                       // both failed: keep the saved figures and their date
      $('gh-status').textContent = r[0] && r[1] ? 'Live from GitHub' : r[0] ? 'Contributions live, repositories saved on 30 December 2026' : 'Repositories live, contributions saved on 30 December 2026';
      if (r[0] && r[1]) $('gh-status').classList.add('live');
    });
  }, { rootMargin: '800px' }).observe($('github'));

  /* ---------- Arriving on scroll ---------- */
  var shots = [], line = document.querySelector('.tl-line i'), timeline = $('timeline'), dots = all('.tl-dot');
  if (motion) {
    var once = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); once.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    ['h2', '.intro', '.project-text > *', '.features > div', '.wide-stack', '.steps li', '.result', '.index li', '.tl-side', '.tl-main > h3', '.role', '.cert', '.work', 'blockquote',
     '.awards li', '.leet', '.about-text p', '.facts > div', '.mail', '.tel', '.contact .links', '.social li'].forEach(function (sel) {
      all(sel).forEach(function (el) {
        if (el.closest('.hero')) return;
        el.classList.add('rise');
        var same = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('rise'); });
        el.style.setProperty('--i', Math.min(same.length - 1, 4));
        once.observe(el);
      });
    });
    all('.result, .leet, .chart').forEach(function (el) { el.classList.add('grow'); once.observe(el); });
    // Keyboard users should never land on something still hidden.
    addEventListener('focusin', function (e) { var r = e.target.closest && e.target.closest('.rise'); if (r) r.classList.add('in'); });
    var running = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting); });
    });
    all('.chart').forEach(function (c) { running.observe(c); });
    shots = all('.shot').map(function (el) { return { el: el, box: el.parentNode, p: -1 }; });
  }
  var bar = document.querySelector('.bar'), navLinks = all('.bar nav a'), stops = navLinks.map(function (a) { return document.querySelector(a.hash); });
  function onScroll() {
    bar.classList.toggle('solid', scrollY > 24);
    var here = -1;
    stops.forEach(function (s, i) { if (s.getBoundingClientRect().top < innerHeight * 0.4) here = i; });
    if (scrollY + innerHeight > root.scrollHeight - 4) here = stops.length - 1;
    navLinks.forEach(function (a, i) { if (i === here) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (!motion) return;
    shots.forEach(function (s) {
      var top = s.box.getBoundingClientRect().top, p = Math.max(0, Math.min(1, (innerHeight * 1.02 - top) / (innerHeight * 0.5)));
      p = 1 - Math.pow(1 - p, 2);
      if (Math.abs(p - s.p) > 0.002 || (p === 1 && s.p !== 1)) { s.p = p; s.el.style.setProperty('--p', p.toFixed(3)); }
    });
    var b = timeline.getBoundingClientRect(), mark = innerHeight * 0.6;
    line.style.setProperty('--t', Math.max(0, Math.min(1, (mark - b.top) / b.height)).toFixed(4));
    dots.forEach(function (d) { d.classList.toggle('lit', d.getBoundingClientRect().top < mark + 14); });
  }
  var queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; onScroll(); }); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  /* ---------- Rocket cursor ---------- */
  var mouse = matchMedia('(hover: hover) and (pointer: fine)');
  if (motion && mouse.matches && !matchMedia('(forced-colors: active)').matches) (function () {
    var rocket = $('rocket'), trail = document.createElement('canvas'), c = trail.getContext('2d');
    trail.id = 'trail'; trail.setAttribute('aria-hidden', 'true'); document.body.appendChild(trail);
    var x = 0, y = 0, lx = 0, ly = 0, REST = -38, angle = REST, burn = 0, sparks = [], active = false, last = 0;
    function fit() { trail.width = innerWidth; trail.height = innerHeight; }
    fit(); addEventListener('resize', fit);
    function frame(now) {
      var dt = Math.min((now - last) / 16.7, 3); last = now;
      var dx = x - lx, dy = y - ly, speed = Math.hypot(dx, dy); lx = x; ly = y;
      // Point the way it is moving, and settle back to a normal cursor's tilt when still.
      var want = speed > 2.5 ? Math.atan2(dy, dx) * 180 / Math.PI + 90 : REST;
      var turn = ((want - angle + 540) % 360 + 360) % 360 - 180;
      angle += turn * Math.min(1, (speed > 2.5 ? 0.2 : 0.09) * dt);
      burn += (Math.min(speed / 16, 1) - burn) * 0.2 * dt;
      rocket.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + angle.toFixed(1) + 'deg)';
      rocket.style.setProperty('--burn', burn < 0.03 ? 0 : (burn * (0.8 + Math.random() * 0.4)).toFixed(2));
      if (speed > 3 && sparks.length < 40) {
        var a = (angle + 90) * Math.PI / 180;
        sparks.push([x + Math.cos(a) * 31, y + Math.sin(a) * 31, 1, 0.8 + Math.random() * 1.3]);
      }
      c.clearRect(0, 0, trail.width, trail.height);
      c.fillStyle = isLight() ? '#1d4db8' : '#a9c4ff';
      sparks = sparks.filter(function (s) {
        s[2] -= 0.035 * dt; if (s[2] <= 0) return false;
        c.globalAlpha = s[2] * 0.6; c.beginPath(); c.arc(s[0], s[1], s[3] * s[2] + 0.3, 0, 6.2832); c.fill(); return true;
      });
      if (speed > 0.1 || sparks.length || burn > 0.03 || Math.abs(turn) > 0.5) requestAnimationFrame(frame); else active = false;
    }
    addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') { root.classList.remove('flying'); return; }
      if (!root.classList.contains('flying')) { root.classList.add('flying'); lx = e.clientX; ly = e.clientY; }
      x = e.clientX; y = e.clientY;
      rocket.classList.add('on');
      rocket.classList.toggle('over', !!(e.target.closest && e.target.closest('a, button, input, label')));
      if (!active) { active = true; last = performance.now(); requestAnimationFrame(frame); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { rocket.classList.remove('on'); });
  })();

  /* ---------- The sky over Gurugram ----------
     Real star positions, turned from right ascension and declination into
     altitude and azimuth. The clock runs fast so you can see the sky revolve. */
  var LAT = 28.46, LON = 77.03, RAD = Math.PI / 180, SPEED = 180;
  var hero = $('hero'), canvas = $('sky'), ctx = canvas.getContext('2d');
  var textBox = $('hero-text'), photo = document.querySelector('.portrait'), slider = $('hours'), label = $('sky-label');
  var sky = window.SKY, W = 0, H = 0, facing = 180, view = 180, hover = null, placed = [], still = !motion;
  var ahead = 0;               // milliseconds the sky is ahead of the real time
  var level = 1, low = 0.3, heroEnd = 1e9, inHero = true, shooting = null, nextShooting = 6000;
  var VIEW_ALT = 35 * RAD;
  var DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];

  function siderealDeg(ms) {
    var jd = ms / 86400000 + 2440587.5;
    var t = 280.46061837 + 360.98564736629 * (jd - 2451545) + LON;
    return ((t % 360) + 360) % 360;
  }
  function altAz(ra, dec, lst) {
    var h = (lst - ra) * RAD, d = dec * RAD, p = LAT * RAD;
    var sinAlt = Math.sin(d) * Math.sin(p) + Math.cos(d) * Math.cos(p) * Math.cos(h);
    var az = Math.atan2(-Math.cos(d) * Math.sin(h), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.sin(p) * Math.cos(h));
    return [Math.asin(sinAlt), az];
  }
  function sunAltitude(ms) {
    var n = ms / 86400000 + 2440587.5 - 2451545;
    var g = (357.528 + 0.9856003 * n) * RAD;
    var l = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
    var e = 23.439 * RAD;
    var ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / RAD;
    var dec = Math.asin(Math.sin(e) * Math.sin(l)) / RAD;
    return altAz(ra, dec, siderealDeg(ms))[0] / RAD;
  }
  function starColour(bv, light) {
    if (light) return bv > 1.1 ? '#8a3b1c' : '#1b2f5c';
    if (bv < 0) return '#b7ccff';
    if (bv < 0.4) return '#e4ebff';
    if (bv < 0.9) return '#fff6e6';
    if (bv < 1.4) return '#ffdcae';
    return '#ffbf8c';
  }

  // Stereographic projection, with the horizon along the bottom of the window.
  function project(alt, az, scale) {
    var da = az - view * RAD;
    var c = Math.sin(VIEW_ALT) * Math.sin(alt) + Math.cos(VIEW_ALT) * Math.cos(alt) * Math.cos(da);
    if (c < -0.35) return null;
    var k = 2 / (1 + c);
    return [W * 0.56 + k * Math.cos(alt) * Math.sin(da) * scale,
      H - (2 * Math.tan(VIEW_ALT / 2)) * scale - k * (Math.cos(VIEW_ALT) * Math.sin(alt) - Math.sin(VIEW_ALT) * Math.cos(alt) * Math.cos(da)) * scale];
  }
  // Start by facing whichever direction has the most bright stars.
  function brightestDirection(ms) {
    var lst = siderealDeg(ms), best = 180, top = -1;
    for (var d = 0; d < 360; d += 45) {
      var sum = 0;
      for (var i = 0; i < 90; i++) {
        var s = sky.stars[i], p = altAz(s[0], s[1], lst);
        if (p[0] < 0.12 || p[0] > 1.25) continue;
        if (Math.abs(((p[1] / RAD - d + 540) % 360) - 180) < 40) sum += Math.pow(2.512, -s[2]);
      }
      if (sum > top) { top = sum; best = d; }
    }
    return best;
  }
  function boxOf(el) { var a = el.getBoundingClientRect(); return { l: a.left, t: a.top, r: a.right, b: a.bottom }; }
  // Fade the chart behind words so they stay easy to read.
  function dim(x, y, boxes) {
    var out = 1;
    for (var i = 0; i < boxes.length; i++) {
      var b = boxes[i], dx = Math.max(b.l - x, 0, x - b.r), dy = Math.max(b.t - y, 0, y - b.b);
      var q = Math.min(Math.sqrt(dx * dx + dy * dy) / b.soft, 1);
      out = Math.min(out, b.min + (1 - b.min) * q * q);
    }
    return out;
  }
  function quietAreas() {
    if (!inHero) return [];
    var words = boxOf(textBox); words.soft = 110; words.min = 0.12;
    var caption = boxOf(label); caption.soft = 40; caption.min = 0; caption.b += 34;
    var nav = boxOf(document.querySelector('.bar nav')); nav.t = 0; nav.b = 56; nav.soft = 36; nav.min = 0.1; nav.r += 90;
    return [words, caption, nav];
  }
  // Full strength in the opening screen, faint behind the reading, brighter again at the end.
  function setLevel() {
    var h = hero.offsetHeight, gone = Math.min(scrollY / (h * 0.85), 1);
    var left = root.scrollHeight - innerHeight - scrollY, end = Math.max(0, 1 - left / (innerHeight * 0.7));
    low = W < 860 ? 0.26 : isLight() ? 0.26 : 0.36;
    level = Math.max(1 - gone * (1 - low), scrollY > h ? low + end * 0.3 : 0);
    inHero = scrollY < h; heroEnd = h - scrollY;
    view = facing + scrollY / Math.max(root.scrollHeight - innerHeight, 1) * 90;   // the view pans as you read
  }

  function draw() {
    if (!sky || !W) return;
    setLevel();
    var lst = siderealDeg(Date.now() + ahead), light = isLight();
    var scale = Math.max(W / 2.35, H / 1.5), quiet = quietAreas(), man = inHero && boxOf(photo), labelled = 0, tagged = [];
    var linesAt = (light ? 0.34 : 0.27) * (inHero ? level : level * 0.7);
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = light ? '#1d4db8' : '#a9c4ff';
    for (var i = 0; i < sky.lines.length; i++) {
      var ln = sky.lines[i], prev = null;
      for (var j = 0; j < ln.length; j++) {
        var p = altAz(ln[j][0], ln[j][1], lst), q = p[0] > -0.05 ? project(p[0], p[1], scale) : null;
        if (q && prev && Math.abs(q[0] - prev[0]) < W) {
          ctx.globalAlpha = (inHero && q[1] > heroEnd ? linesAt * low * 0.7 : linesAt) * dim((q[0] + prev[0]) / 2, (q[1] + prev[1]) / 2, quiet);
          ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        }
        prev = q;
      }
    }
    placed = [];
    ctx.font = '500 13px "Mona Sans", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    for (i = 0; i < sky.stars.length; i++) {
      var s = sky.stars[i], a = altAz(s[0], s[1], lst);
      if (a[0] < 0) continue;
      var c = project(a[0], a[1], scale);
      if (!c || c[0] < -5 || c[0] > W + 5 || c[1] < -5 || c[1] > H) continue;
      var below = inHero && c[1] > heroEnd, fade = dim(c[0], c[1], quiet) * (below ? low : level), r = Math.max(0.7, 4 - 0.66 * s[2]);
      if (!inHero || below) r = Math.min(r, 1.5);
      ctx.globalAlpha = fade * Math.min(1, 1.2 - 0.13 * s[2]);
      ctx.fillStyle = starColour(s[3], light);
      ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 6.2832); ctx.fill();
      var name = sky.names[i];
      if (!name || !inHero || below) continue;
      placed.push([c[0], c[1], name, r]);
      var behindMan = c[0] + 80 > man.l && c[0] < man.r && c[1] > man.t;
      if (labelled < 7 && s[2] < 2.4 && fade > 0.7 && !behindMan && c[0] < W - 90 && c[1] > 80 && c[1] < Math.min(H, heroEnd) - 20 && !tagged.some(function (g) { return Math.abs(g[1] - c[1]) < 18 && Math.abs(g[0] - c[0]) < 90; })) {
        labelled++; tagged.push(c);
        ctx.globalAlpha = 0.9 * Math.min(1, (fade - 0.7) * 5);
        ctx.fillStyle = light ? '#526079' : '#9ba7ba';
        ctx.fillText(name, c[0] + r + 7, c[1]);
      }
    }
    if (shooting) {
      var f = shooting.t, sx = shooting.x + shooting.dx * f, sy = shooting.y + shooting.dy * f;
      var g = ctx.createLinearGradient(sx, sy, sx - shooting.dx * 0.28, sy - shooting.dy * 0.28);
      g.addColorStop(0, light ? 'rgba(29,77,184,.8)' : 'rgba(233,237,245,.9)'); g.addColorStop(1, 'rgba(120,150,220,0)');
      ctx.globalAlpha = Math.sin(Math.PI * f) * dim(sx, sy, quiet); ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - shooting.dx * 0.28, sy - shooting.dy * 0.28); ctx.stroke();
    }
    if (hover && inHero) {
      var near = null;
      for (i = 0; i < placed.length; i++) if (placed[i][2] === hover) near = placed[i];
      if (near) {
        var ink = light ? '#1d4db8' : '#a9c4ff', w = ctx.measureText(hover).width, x = near[0] + near[3] + 13;
        if (x + w > W - 8) x = near[0] - near[3] - 13 - w;
        ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.strokeStyle = ink;
        ctx.beginPath(); ctx.arc(near[0], near[1], near[3] + 6, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = light ? '#f1f4f9' : '#0a0f1a'; ctx.fillRect(x - 4, near[1] - 10, w + 8, 20);
        ctx.fillStyle = ink; ctx.fillText(hover, x, near[1]);
      }
    }
    ctx.globalAlpha = 1;
  }

  var clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', hour: '2-digit', minute: '2-digit' });
  function describe() {
    var ms = Date.now() + ahead, when = clock.format(new Date(ms)).replace(',', '');
    var text = 'Real stars over Gurugram, ' + when + ', looking ' + DIRS[facing / 45] + '.' + (still ? '' : ' Time is sped up.');
    if (sunAltitude(ms) > -4) text += ' By now the sun would hide them.';
    if (label.textContent !== text) label.textContent = text;
    var h = ahead / 3600000; h = ((h + 12) % 24 + 24) % 24 - 12;
    if (document.activeElement !== slider || !still) slider.value = h;
    slider.setAttribute('aria-valuetext', when);
  }
  function size() {
    var w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (w === W && h === H) return;
    W = w; H = h;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  if (sky) {
    facing = brightestDirection(Date.now()); view = facing;
    slider.addEventListener('input', function () { ahead = Number(slider.value) * 3600000; describe(); draw(); });
    var play = $('play');
    var setStill = function (v) {
      still = v; root.classList.toggle('still', v);
      play.setAttribute('aria-label', v ? 'Turn the sky' : 'Pause the sky'); describe();
      if (!v) { prevT = 0; requestAnimationFrame(tick); }
    };
    play.addEventListener('click', function () { setStill(!still); });
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var best = null, nearest = 26, t = boxOf(textBox), x = e.clientX, y = e.clientY;
      if (!(x > t.l && x < t.r && y > t.t && y < t.b)) placed.forEach(function (p) {
        var d = Math.hypot(p[0] - x, p[1] - y); if (d < nearest) { nearest = d; best = p[2]; }
      });
      if (best !== hover) { hover = best; draw(); }
    });
    hero.addEventListener('pointerleave', function () { hover = null; });
    new ResizeObserver(size).observe(canvas);
    addEventListener('scroll', function () { if (still) requestAnimationFrame(draw); }, { passive: true });

    var prevT = 0, words = 0;
    var tick = function (now) {
      if (still) return;
      requestAnimationFrame(tick);
      if (prevT && now - prevT < 30) return;                     // about 30 frames a second is plenty
      var dt = prevT ? Math.min(now - prevT, 100) : 0; prevT = now;
      ahead += dt * (SPEED - 1);
      if (shooting) { shooting.t += dt / 900; if (shooting.t >= 1) shooting = null; }
      else if ((nextShooting -= dt) < 0) {
        nextShooting = 9000 + Math.random() * 9000;
        var dir = Math.random() < 0.5 ? 1 : -1;
        if (inHero) shooting = { x: W * (0.25 + Math.random() * 0.5), y: H * (0.05 + Math.random() * 0.25), dx: dir * W * 0.28, dy: H * 0.2, t: 0 };
      }
      if ((words += dt) > 330 && inHero) { words = 0; describe(); }
      draw();
    };
    size();
    setStill(still);
  } else {
    document.querySelector('.sky-ctl').remove();
  }
  syncTheme();
})();
