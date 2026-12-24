(function(){
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escAttr(s){
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /* ---- Dark / Light mode toggle ---- */
  var themeToggle = document.getElementById('themeToggle');
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    if(themeToggle){
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  if(themeToggle){
    themeToggle.addEventListener('click', function(){
      var current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  function closeNav(){
    if(!navLinks || !navToggle) return;
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  if(navToggle && navLinks){
    navToggle.addEventListener('click', function(e){
      e.stopPropagation();
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('click', function(e){
      if(navLinks.classList.contains('is-open') && !navLinks.contains(e.target) && e.target !== navToggle){
        closeNav();
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeNav();
    });
  }

  /* ---- Accordion (Progressive Disclosure) ---- */
  document.querySelectorAll('.accordion-trigger').forEach(function(btn){
    var panelId = btn.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    var item = btn.closest('.accordion-item');
    if(!panel) return;

    btn.addEventListener('click', function(){
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      panel.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
      panel.classList.toggle('is-open', willOpen);
      if(item) item.classList.toggle('is-open', willOpen);
    });
  });

  /* ---- Render Proyek & Portofolio (tanpa iframe berat saat muat awal) ---- */
  var projectsMount = document.getElementById('projectsMount');
  var filterBar = document.getElementById('projectFilters');
  var activeFilter = 'Semua';

  function shortCategoryLabel(cat){
    if(cat === 'Proyek Organisasi — Media Cetak') return 'Media Cetak';
    if(cat === 'Proyek Organisasi — Media Digital') return 'Media Digital';
    return cat;
  }

  function coverFallbackHtml(p){
    return (
      '<div class="proj-cover">' +
        '<span class="proj-cover-kicker">' + escAttr(p.tag || 'Karya') + '</span>' +
        '<span class="proj-cover-title">' + escAttr(p.title) + '</span>' +
        '<span class="proj-cover-sub">' + escAttr(shortCategoryLabel(p.category)) + '</span>' +
      '</div>'
    );
  }

  function projectThumbHtml(p){
    var media = Array.isArray(p.media) ? p.media : [];
    var primary = media[0];
    if(!primary) return coverFallbackHtml(p);

    if(primary.type === 'youtube'){
      var thumb = 'https://i.ytimg.com/vi/' + encodeURIComponent(primary.id) + '/hqdefault.jpg';
      return (
        '<img src="' + thumb + '" alt="' + escAttr(p.title) + '" loading="lazy">' +
        '<span class="proj-play" aria-hidden="true">▶</span>'
      );
    }

    if(primary.type === 'image'){
      return '<img src="' + escAttr(primary.src) + '" alt="' + escAttr(primary.alt || p.title) + '" loading="lazy">';
    }

    if(primary.type === 'embed'){
      return (
        '<div class="proj-cover">' +
          '<span class="proj-cover-kicker">' + escAttr(p.tag || 'Publikasi') + '</span>' +
          '<span class="proj-cover-title">' + escAttr(p.title) + '</span>' +
          '<span class="proj-cover-sub">Flipbook Interaktif</span>' +
        '</div>'
      );
    }

    return coverFallbackHtml(p);
  }

  function isPortraitProject(p){
    return p.category === 'Proyek Magang';
  }

  function renderProjectFilters(categories){
    if(!filterBar) return;
    var items = [{ key: 'Semua', label: 'Semua', count: PROJECTS.length }].concat(categories);
    filterBar.innerHTML = items.map(function(item){
      var active = item.key === activeFilter;
      return (
        '<button type="button" role="tab"' +
        ' class="filter-btn' + (active ? ' is-active' : '') + '"' +
        ' aria-selected="' + (active ? 'true' : 'false') + '"' +
        ' data-filter="' + escAttr(item.key) + '">' +
          '<span>' + escAttr(item.label) + '</span>' +
          '<span class="filter-count">' + item.count + '</span>' +
        '</button>'
      );
    }).join('');

    filterBar.querySelectorAll('.filter-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        activeFilter = btn.dataset.filter || 'Semua';
        renderProjectFilters(categories);
        renderProjectGrid();
      });
    });
  }

  function renderProjectGrid(){
    if(!projectsMount || typeof PROJECTS === 'undefined') return;
    var filtered = activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter(function(p){ return p.category === activeFilter; });

    projectsMount.innerHTML = '<div class="proj-grid">' + filtered.map(function(p){
      var mediaJson = escAttr(JSON.stringify(p.media || []));
      var thumbCls = 'proj-thumb' + (isPortraitProject(p) ? ' is-portrait' : '');
      var actionText = (p.media && p.media[0] && p.media[0].type === 'youtube')
        ? 'Tonton & detail →'
        : (p.media && p.media[0] && p.media[0].type === 'embed')
          ? 'Buka buletin →'
          : 'Lihat detail →';

      return (
        '<button type="button" class="proj-card doc-trigger"' +
        ' data-group="proyek"' +
        ' data-eyebrow="' + escAttr(shortCategoryLabel(p.category) + ' · ' + p.tag) + '"' +
        ' data-title="' + escAttr(p.title) + '"' +
        ' data-meta="' + escAttr(p.meta) + '"' +
        ' data-desc="' + escAttr(p.desc) + '"' +
        ' data-link="' + escAttr(p.link || '') + '"' +
        ' data-media="' + mediaJson + '">' +
          '<span class="' + thumbCls + '">' + projectThumbHtml(p) + '</span>' +
          '<span class="proj-body">' +
            '<span class="proj-tag">' + escAttr(p.tag) + '</span>' +
            '<span class="proj-title">' + escAttr(p.title) + '</span>' +
            '<span class="proj-action">' + escAttr(actionText) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('') + '</div>';

    /* Fallback halus bila thumbnail eksternal gagal dimuat */
    projectsMount.querySelectorAll('.proj-thumb img').forEach(function(img){
      img.addEventListener('error', function(){
        var card = img.closest('.proj-card');
        var thumb = img.closest('.proj-thumb');
        if(!card || !thumb) return;
        thumb.innerHTML =
          '<div class="proj-cover">' +
            '<span class="proj-cover-kicker">Pratinjau Video</span>' +
            '<span class="proj-cover-title">' + escAttr(card.dataset.title || '') + '</span>' +
          '</div>';
      }, { once: true });
    });

    bindDocTriggers(projectsMount);
  }

  if(projectsMount && typeof PROJECTS !== 'undefined'){
    var catMap = {};
    var catList = [];
    PROJECTS.forEach(function(p){
      if(!catMap[p.category]){
        catMap[p.category] = { key: p.category, label: shortCategoryLabel(p.category), count: 0 };
        catList.push(catMap[p.category]);
      }
      catMap[p.category].count += 1;
    });
    renderProjectFilters(catList);
    renderProjectGrid();
  }

  /* ---- Modal / Lightbox (media dimuat secara lazy saat diklik) ---- */
  var lightbox = document.getElementById('lightbox');
  var lightboxPanel = document.getElementById('lightboxPanel');
  var mediaEl = document.getElementById('lightboxMedia');
  var dotsEl = document.getElementById('lightboxDots');
  var eyebrowEl = document.getElementById('lightboxEyebrow');
  var titleEl = document.getElementById('lightboxTitle');
  var metaEl = document.getElementById('lightboxMeta');
  var descEl = document.getElementById('lightboxDesc');
  var linkEl = document.getElementById('lightboxLink');
  var closeBtn = document.getElementById('lightboxClose');
  var prevBtn = document.getElementById('lightboxPrev');
  var nextBtn = document.getElementById('lightboxNext');

  var currentGroup = [];
  var currentIndex = 0;
  var currentMediaList = [];
  var currentMediaIndex = 0;
  var lastFocusedEl = null;

  function parseMedia(el){
    try {
      var raw = el.getAttribute('data-media');
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch(err){
      return [];
    }
  }

  function renderMediaSlot(m, fallbackTitle){
    if(!m){
      return '<div class="lightbox-badge"><span class="lightbox-badge-title">' + escAttr(fallbackTitle || '') + '</span></div>';
    }
    if(m.type === 'image'){
      return '<img src="' + escAttr(m.src) + '" alt="' + escAttr(m.alt || fallbackTitle || '') + '">';
    }
    if(m.type === 'youtube'){
      var src = 'https://www.youtube.com/embed/' + encodeURIComponent(m.id) + (m.start ? ('?start=' + Number(m.start)) : '');
      return '<iframe src="' + src + '" title="' + escAttr(fallbackTitle || 'Video') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }
    if(m.type === 'embed' || m.type === 'pdf'){
      return '<iframe src="' + escAttr(m.src) + '" title="' + escAttr(m.title || fallbackTitle || 'Dokumen') + '" allowfullscreen></iframe>';
    }
    if(m.type === 'badge'){
      return (
        '<div class="lightbox-badge">' +
          '<span class="lightbox-badge-kicker">' + escAttr(m.kicker || '') + '</span>' +
          '<span class="lightbox-badge-title">' + escAttr(m.title || fallbackTitle || '') + '</span>' +
        '</div>'
      );
    }
    return '';
  }

  function renderMediaView(fallbackTitle){
    var item = currentMediaList[currentMediaIndex];
    mediaEl.innerHTML = renderMediaSlot(item, fallbackTitle);
    lightboxPanel.classList.toggle('is-pdf', Boolean(item && item.type === 'pdf'));

    dotsEl.innerHTML = '';
    if(currentMediaList.length <= 1) return;
    currentMediaList.forEach(function(_, i){
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'lb-dot' + (i === currentMediaIndex ? ' is-current' : '');
      dot.setAttribute('aria-label', 'Media ' + (i + 1) + ' dari ' + currentMediaList.length);
      dot.addEventListener('click', function(e){
        e.stopPropagation();
        currentMediaIndex = i;
        renderMediaView(fallbackTitle);
      });
      dotsEl.appendChild(dot);
    });
  }

  function renderLightbox(){
    var trigger = currentGroup[currentIndex];
    if(!trigger) return;
    var title = trigger.dataset.title || '';
    currentMediaList = parseMedia(trigger);
    currentMediaIndex = 0;
    renderMediaView(title);

    eyebrowEl.textContent = trigger.dataset.eyebrow || '';
    titleEl.textContent = title;
    metaEl.textContent = trigger.dataset.meta || '';
    descEl.textContent = trigger.dataset.desc || '';

    var link = trigger.dataset.link || '';
    if(link){
      linkEl.href = link;
      linkEl.textContent = trigger.dataset.linkLabel || (/\.pdf(\?|$)/i.test(link) ? 'Lihat Dokumen (PDF)' : 'Lihat Tautan');
      linkEl.classList.add('is-shown');
    } else {
      linkEl.removeAttribute('href');
      linkEl.classList.remove('is-shown');
    }

    var multi = currentGroup.length > 1;
    prevBtn.style.display = multi ? 'flex' : 'none';
    nextBtn.style.display = multi ? 'flex' : 'none';
  }

  function openLightbox(trigger){
    if(!lightbox) return;
    lastFocusedEl = document.activeElement;
    var groupName = trigger.dataset.group || 'default';
    currentGroup = Array.from(document.querySelectorAll('.doc-trigger[data-group="' + groupName + '"]'));
    currentIndex = Math.max(0, currentGroup.indexOf(trigger));
    renderLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if(closeBtn) closeBtn.focus();
  }

  function closeLightbox(){
    if(!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    mediaEl.innerHTML = '';
    dotsEl.innerHTML = '';
    lightboxPanel.classList.remove('is-pdf');
    if(lastFocusedEl && typeof lastFocusedEl.focus === 'function'){
      lastFocusedEl.focus();
    }
  }

  function bindDocTriggers(root){
    (root || document).querySelectorAll('.doc-trigger').forEach(function(el){
      if(el.dataset.bound === '1') return;
      el.dataset.bound = '1';
      el.addEventListener('click', function(){
        openLightbox(el);
      });
    });
  }
  bindDocTriggers(document);

  if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if(lightbox){
    lightbox.addEventListener('click', function(e){
      if(e.target === lightbox) closeLightbox();
    });
  }
  if(prevBtn){
    prevBtn.addEventListener('click', function(){
      currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
      renderLightbox();
    });
  }
  if(nextBtn){
    nextBtn.addEventListener('click', function(){
      currentIndex = (currentIndex + 1) % currentGroup.length;
      renderLightbox();
    });
  }
  document.addEventListener('keydown', function(e){
    if(!lightbox || !lightbox.classList.contains('is-open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft' && currentGroup.length > 1) prevBtn.click();
    if(e.key === 'ArrowRight' && currentGroup.length > 1) nextBtn.click();
  });

  /* ---- Scrollspy & Progress Bar ---- */
  var sections = Array.from(document.querySelectorAll('main section'));
  var navAs = Array.from(document.querySelectorAll('.nav-links a'));
  var progress = document.getElementById('progressBar');

  function updateNav(){
    var scrollPos = window.scrollY + window.innerHeight * 0.28;
    var current = sections[0];
    sections.forEach(function(sec){
      if(sec.offsetTop <= scrollPos) current = sec;
    });
    if(current){
      navAs.forEach(function(a){
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
      });
    }
    if(progress){
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;
      var pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progress.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
  updateNav();

  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Reveal-on-scroll ringan ---- */
  if(!prefersReducedMotion && 'IntersectionObserver' in window){
    var revealTargets = document.querySelectorAll(
      '.section-head, .thesis-compact, .timeline-item, .surface-accordion, .cert-card, .contact-card, .board, .sub-block'
    );
    revealTargets.forEach(function(el, i){
      el.classList.add('reveal');
      el.style.transitionDelay = (0.03 * (i % 4)) + 's';
    });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function(el){ io.observe(el); });
  }
})();
