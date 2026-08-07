(function () {
  var rail = document.querySelector('[data-sidenav="rail"]');
  if (!rail || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  var GAP = '0.625rem', OFFSET = 80;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // querySelector('') throws instead of returning null — hence the guard.
  function findEl(s) {
    if (!s) return null;
    try { return document.querySelector(s); } catch (e) { return null; }
  }

  // First element carrying the attribute, ignoring the rail and its children
  // so a selector on the rail isn't mistaken for a marked section.
  function marked(attr) {
    var els = document.querySelectorAll('[' + attr + ']');
    for (var i = 0; i < els.length; i++) {
      if (els[i] !== rail && !rail.contains(els[i])) return els[i];
    }
    return null;
  }

  var pairs = [];
  Array.prototype.forEach.call(rail.querySelectorAll('a[href^="#"]'), function (row) {
    var section = findEl(row.getAttribute('href'));
    if (!section) { row.style.display = 'none'; return; }
    pairs.push({
      row: row, section: section,
      icon: row.querySelector('.sidenav_icon'),
      label: row.querySelector('.sidenav_label')
    });
  });
  if (!pairs.length) { console.warn('[sidenav] no rows resolved'); return; }

  var labels = pairs.map(function (p) { return p.label; }).filter(Boolean);

  // Hidden state in JS, so the rail stays visible in the Designer canvas.
  gsap.set(rail, { autoAlpha: 0, x: -16 });
  gsap.set(labels, { width: 0, opacity: 0, marginLeft: 0, overflow: 'hidden' });

  pairs.forEach(function (p, i) {
    ScrollTrigger.create({
      trigger: p.section, start: 'top 50%', end: 'bottom 50%',
      onEnter: function () { setActive(i); },
      onEnterBack: function () { setActive(i); }
    });

    p.row.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();   // keeps Webflow's smooth scroll from fighting GSAP
      gsap.to(window, {
        duration: still ? 0 : 0.9, ease: 'power2.inOut',
        scrollTo: { y: p.section, offsetY: OFFSET }
      });
      p.section.setAttribute('tabindex', '-1');
      p.section.focus({ preventScroll: true });
    });
  });

  function setActive(n) {
    pairs.forEach(function (p, i) {
      var on = i === n;
      p.row.classList.toggle('is-active', on);
      if (p.icon) p.icon.classList.toggle('is-active', on);
      if (p.label) p.label.classList.toggle('is-active', on);
      on ? p.row.setAttribute('aria-current', 'true')
         : p.row.removeAttribute('aria-current');
    });
  }

  var order = pairs.slice().sort(function (a, b) {
    return a.section.compareDocumentPosition(b.section) & 4 ? -1 : 1;
  });

  // Marked section wins, then a selector on the rail, then the default span.
  var startEl = marked('data-nav-start')
                || findEl(rail.getAttribute('data-nav-start'))
                || order[0].section;

  var endEl   = marked('data-nav-end')
                || findEl(rail.getAttribute('data-nav-end'))
                || order[order.length - 1].section;

  function at(el, attr, fallback) {
    return (el && el.getAttribute(attr)) || rail.getAttribute(attr) || fallback;
  }

  var reveal = gsap.to(rail, {
    autoAlpha: 1, x: 0, duration: still ? 0 : 0.45, ease: 'power2.out', paused: true
  });

  ScrollTrigger.create({
    trigger:    startEl,
    endTrigger: endEl,
    start:      at(startEl, 'data-nav-start-at', 'top 80%'),
    end:        at(endEl,   'data-nav-end-at',   'bottom 80%'),
    onToggle:   function (self) { self.isActive ? reveal.play() : reveal.reverse(); }
  });

  // Hover and focus drive the same tween, so they can't contradict each other.
  var open = gsap.to(labels, {
    width: 'auto', opacity: 1, marginLeft: GAP,
    duration: still ? 0 : 0.3, ease: 'power2.out', stagger: 0.02, paused: true
  });

  rail.addEventListener('mouseenter', function () { open.play(); });
  rail.addEventListener('mouseleave', function () { open.reverse(); });
  rail.addEventListener('focusin', function () { open.play(); });
  rail.addEventListener('focusout', function (e) {
    if (!rail.contains(e.relatedTarget)) open.reverse();
  });

  ScrollTrigger.refresh();
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();