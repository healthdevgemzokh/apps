(function() {
  var cfg = window.APP_CONFIG;
  var langData = window.APP_I18N;
  var navLang = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
  var curLang = langData[navLang] ? navLang : 'en';

  function render() {
    var t = langData[curLang] || langData.ru;
    document.documentElement.lang = curLang;
    document.documentElement.dir = t.dir || 'ltr';

    var textIds = [
      'navTg', 'navChat', 'footChat', 'navPriv', 'heroPill', 'hTitle', 'hSub',
      'p1n', 'p1t', 'p1d', 'p2n', 'p2t', 'p2d', 'p3n', 'p3t', 'p3d',
      'b1', 'd1', 'b2', 'd2', 'privTitle', 'footDisc'
    ];

    textIds.forEach(function(id) {
      var el = document.getElementById(id);
      if (el && t[id]) el.textContent = t[id];
    });

    document.getElementById('navTg').href = cfg.telegramUrl;
    document.getElementById('navChat').href = cfg.telegramChatUrl;
    document.getElementById('footTg').href = cfg.telegramUrl;
    document.getElementById('footChat').href = cfg.telegramChatUrl;

    document.getElementById('apkHint1').textContent = t.apkHint;
    document.getElementById('apkHint2').textContent = t.apkHint;

    document.getElementById('l1').innerHTML = t.l1.map(function(x) { return '<li>' + x + '</li>'; }).join('');
    document.getElementById('l2').innerHTML = t.l2.map(function(x) { return '<li>' + x + '</li>'; }).join('');

    document.getElementById('lnkMdTg').textContent = t.tBtn;
    document.getElementById('lnkMdTg').href = cfg.telegramUrl;
    document.getElementById('lnkMdStore').href = cfg.mdStoreUrl;
    document.getElementById('lnkMdUptodown').href = cfg.mdUptodownUrl;
    document.getElementById('lnkMdAppGallery').href = cfg.mdAppGalleryUrl;

    document.getElementById('lnkNkTg').textContent = t.tBtn;
    document.getElementById('lnkNkTg').href = cfg.telegramUrl;
    document.getElementById('lnkNkStore').href = cfg.nkStoreUrl;
    document.getElementById('lnkNkUptodown').href = cfg.nkUptodownUrl;
    document.getElementById('lnkNkAppGallery').href = cfg.nkAppGalleryUrl;

    var pb = document.getElementById('privBody');
    pb.innerHTML = '';
    var items = t.privItems || [];
    for (var i = 0; i < items.length; i++) {
      var pair = items[i];
      var h = document.createElement('h3');
      h.textContent = pair.slice(0, 1)[0];
      var p = document.createElement('p');
      p.textContent = pair.slice(1, 2)[0];
      pb.appendChild(h);
      pb.appendChild(p);
    }

    var codeEl = document.getElementById('langCode');
    if (codeEl) codeEl.textContent = curLang.toUpperCase();
    document.querySelectorAll('.lang-opt').forEach(function(opt) {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === curLang);
    });
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });

  var dd = document.getElementById('langDd');
  var curBtn = document.getElementById('langCur');
  if (curBtn && dd) {
    curBtn.onclick = function(e) {
      e.stopPropagation();
      dd.classList.toggle('open');
    };
    document.addEventListener('click', function() {
      dd.classList.remove('open');
    });
  }

  document.querySelectorAll('.lang-opt').forEach(function(opt) {
    opt.onclick = function() {
      curLang = opt.getAttribute('data-lang');
      if (dd) dd.classList.remove('open');
      render();
    };
  });

  render();
})();
