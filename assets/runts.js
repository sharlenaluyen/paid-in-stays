/* Brand rule: the last line of a text block fills at least ~75% of the line.
   CSS text-wrap: balance handles short blocks. For longer blocks, this nudges the
   block's max-width down a little (never the letter spacing) until the last line
   is full enough. Re-runs on resize. */
(function () {
  var MIN = 0.75, SEL = 'h1, h2, h3, p, .doc li, .doc td, .price-sub, .fine, .cta-note, .example-label, figcaption, .kicker, .btn, footer span, .ledger td, .ledger-foot span';
  function lastLineRatio(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var rects = r.getClientRects(), lines = [], i, x, k, found;
    for (i = 0; i < rects.length; i++) {
      x = rects[i]; if (x.width < 1) continue; found = false;
      for (k = 0; k < lines.length; k++) if (Math.abs(lines[k].t - x.top) < 6) { lines[k].l = Math.min(lines[k].l, x.left); lines[k].r = Math.max(lines[k].r, x.right); found = true; break; }
      if (!found) lines.push({ t: x.top, l: x.left, r: x.right });
    }
    if (lines.length < 2) return 1;
    lines.sort(function (a, b) { return a.t - b.t; });
    var widest = 0; lines.forEach(function (ln) { widest = Math.max(widest, ln.r - ln.l); });
    var last = lines[lines.length - 1];
    return (last.r - last.l) / widest;
  }
  function fix(el) {
    var td = el.tagName === 'TD', prop = td ? 'paddingRight' : 'maxWidth';
    el.style[prop] = '';
    if (!el.offsetWidth || lastLineRatio(el) >= MIN) return;
    var full = el.clientWidth, base = parseFloat(getComputedStyle(el).paddingRight) || 0;
    for (var d = 2; d <= full * 0.3; d += 2) {
      el.style[prop] = td ? (base + d) + 'px' : (full - d) + 'px';
      if (lastLineRatio(el) >= MIN) return;
    }
    el.style[prop] = '';
  }
  function run() { Array.prototype.forEach.call(document.querySelectorAll(SEL), fix); }
  var t; function later() { clearTimeout(t); t = setTimeout(run, 150); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else window.addEventListener('load', run);
  window.addEventListener('resize', later);
})();
