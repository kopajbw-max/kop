/* V2TINT 시안 A — 다크 쇼룸 인터랙션 (의존성 없음) */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. 헤더 스크롤 상태 */
  var hd = document.getElementById('hd');
  function onScroll() {
    if (hd) hd.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 2. 모바일 메뉴 */
  var btn = document.querySelector('.menu-btn');
  var mnav = document.getElementById('mnav');
  if (btn && mnav) {
    function setMenu(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      mnav.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () {
      setMenu(mnav.hidden);
    });
    mnav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mnav.hidden) { setMenu(false); btn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1120 && !mnav.hidden) setMenu(false);
    });
  }

  /* 3. 스크롤 등장 */
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 4. 한 번에 하나만 열리는 아코디언 그룹 */
  document.querySelectorAll('[data-acc]').forEach(function (group) {
    var list = Array.prototype.slice.call(group.querySelectorAll('details'));
    list.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) {
          list.forEach(function (other) {
            if (other !== d && other.open) other.open = false;
          });
        }
      });
    });
  });
})();
