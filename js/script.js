(function(){
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var carouselTimers = [];

  function escHtml(s){
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function safePdfUrl(path){
    return path ? encodeURI(path) : '';
  }

  function toSheetsEmbedUrl(url){
    if(!url) return '';
    if(/\/preview(\?|$|#)/.test(url) || /\/pubhtml(\?|$|#)/.test(url)) return url;
    var match = url.match(/https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if(match){
      return 'https://docs.google.com/spreadsheets/d/' + match[1] + '/preview';
    }
    return url;
  }

  function isPlaceholderText(text){
    return /\[.*\]|lengkapi/i.test(String(text || ''));
  }

  /* ---- Ikon aksi kecil (inline SVG) ---- */
  var ACTION_ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
    drive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 14H4L12 3z"/><path d="M7.5 17l4.5-8 4.5 8"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 14h8M8 17h5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    sheets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 14h16M10 9v12"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  /* ---- Render ikon teknologi (hover & klik/tap memunculkan tooltip) ---- */
  function renderToolStrip(toolKeys){
    if(!toolKeys || !toolKeys.length || typeof TOOL_ICONS === 'undefined') return '';
    return '<div class="tool-strip" role="list" aria-label="Teknologi dan software">' + toolKeys.map(function(key){
      var t = TOOL_ICONS[key];
      if(!t) return '';
      return (
        '<button type="button" class="tool-icon-btn" role="listitem" aria-label="' + escHtml(t.label) + '" aria-expanded="false">' +
          t.svg +
          '<span class="tool-tooltip" role="tooltip">' + escHtml(t.label) + '</span>' +
        '</button>'
      );
    }).join('') + '</div>';
  }

  function bindToolTooltips(root){
    (root || document).querySelectorAll('.tool-icon-btn').forEach(function(btn){
      if(btn.dataset.tipBound === '1') return;
      btn.dataset.tipBound = '1';
      btn.addEventListener('click', function(e){
        e.stopPropagation();
        var willActivate = !btn.classList.contains('is-active');
        document.querySelectorAll('.tool-icon-btn.is-active').forEach(function(other){
          other.classList.remove('is-active');
          other.setAttribute('aria-expanded', 'false');
        });
        if(willActivate){
          btn.classList.add('is-active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  document.addEventListener('click', function(){
    document.querySelectorAll('.tool-icon-btn.is-active').forEach(function(btn){
      btn.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- Slider / Carousel Dokumentasi Foto ---- */
  function renderGalleryHtml(gallery, title, labelText){
    var items = Array.isArray(gallery) ? gallery : [];
    if(!items.length) return '';
    var realImages = items.filter(function(g){ return !g.placeholder && g.src; });
    var countText = realImages.length > 0
      ? (realImages.length + ' foto · ' + items.length + ' slot')
      : (items.length + ' slot foto — lengkapi nanti');

    var slidesHtml = items.map(function(g, idx){
      if(g.placeholder || !g.src){
        return (
          '<div class="carousel-slide is-placeholder" role="group" aria-label="Slot foto belum terisi">' +
            '<span class="carousel-placeholder-text">' + escHtml(g.label || ('Foto #' + (idx + 1) + ' — lengkapi nanti')) + '</span>' +
          '</div>'
        );
      }
      return (
        '<button type="button" class="carousel-slide" data-gallery-idx="' + idx + '" aria-label="Perbesar ' + escHtml(g.alt || title) + '">' +
          '<img src="' + escHtml(g.src) + '" alt="' + escHtml(g.alt || title) + '" loading="lazy">' +
        '</button>'
      );
    }).join('');

    var dotsHtml = items.map(function(_, idx){
      return '<button type="button" class="carousel-dot' + (idx === 0 ? ' is-active' : '') + '" data-dot-idx="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>';
    }).join('');

    var mediaPayload = escHtml(JSON.stringify(items.map(function(g, idx){
      if(g.placeholder || !g.src){
        return { type: 'pending', title: g.label || ('Foto #' + (idx + 1)), note: 'Tambahkan path foto di js/projects-data.js pada bagian gallery.' };
      }
      return { type: 'image', src: g.src, alt: g.alt || title };
    })));

    return (
      '<div class="doc-carousel" data-carousel data-carousel-title="' + escHtml(title) + '" data-carousel-media="' + mediaPayload + '">' +
        '<div class="carousel-head">' +
          '<span class="carousel-label">' + escHtml(labelText || 'Dokumentasi Foto') + ' · ' + escHtml(countText) + '</span>' +
          '<div class="carousel-controls">' +
            '<button type="button" class="carousel-btn" data-dir="prev" aria-label="Geser dokumentasi ke kiri">‹</button>' +
            '<button type="button" class="carousel-btn" data-dir="next" aria-label="Geser dokumentasi ke kanan">›</button>' +
          '</div>' +
        '</div>' +
        '<div class="carousel-track">' + slidesHtml + '</div>' +
        '<div class="carousel-dots">' + dotsHtml + '</div>' +
      '</div>'
    );
  }

  function clearCarouselTimers(scope){
    carouselTimers = carouselTimers.filter(function(entry){
      if(!scope || scope.contains(entry.el)){
        clearInterval(entry.id);
        return false;
      }
      return true;
    });
  }

  function initCarousels(root){
    (root || document).querySelectorAll('[data-carousel]').forEach(function(carousel){
      if(carousel.dataset.cInit === '1') return;
      carousel.dataset.cInit = '1';

      var track = carousel.querySelector('.carousel-track');
      var slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
      var dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
      var prev = carousel.querySelector('[data-dir="prev"]');
      var next = carousel.querySelector('[data-dir="next"]');
      if(!track || !slides.length) return;

      var paused = false;
      var dragging = false;
      var startX = 0;
      var startScroll = 0;
      var moved = false;

      function getStep(){
        var first = slides[0];
        return first ? (first.offsetWidth + 11) : 220;
      }

      function updateDots(){
        var step = getStep();
        var idx = Math.round(track.scrollLeft / step);
        idx = Math.max(0, Math.min(slides.length - 1, idx));
        dots.forEach(function(d, i){ d.classList.toggle('is-active', i === idx); });
      }

      function scrollToSlide(idx){
        var target = Math.max(0, Math.min(slides.length - 1, idx));
        track.scrollTo({ left: target * getStep(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }

      function stepSlide(dir){
        var maxScroll = track.scrollWidth - track.clientWidth;
        if(maxScroll <= 4) return;
        var nextPos = track.scrollLeft + dir * getStep();
        if(dir > 0 && track.scrollLeft >= maxScroll - 8){
          track.scrollTo({ left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        } else if(dir < 0 && track.scrollLeft <= 8){
          track.scrollTo({ left: maxScroll, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        } else {
          track.scrollTo({ left: nextPos, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }

      if(prev) prev.addEventListener('click', function(){ stepSlide(-1); });
      if(next) next.addEventListener('click', function(){ stepSlide(1); });
      dots.forEach(function(dot){
        dot.addEventListener('click', function(){
          scrollToSlide(Number(dot.dataset.dotIdx || 0));
        });
      });

      track.addEventListener('scroll', updateDots, { passive: true });

      /* Drag/geser pakai mouse */
      track.addEventListener('mousedown', function(e){
        dragging = true;
        moved = false;
        paused = true;
        startX = e.pageX;
        startScroll = track.scrollLeft;
        track.classList.add('is-dragging');
      });
      window.addEventListener('mouseup', function(){
        if(!dragging) return;
        dragging = false;
        paused = false;
        track.classList.remove('is-dragging');
      });
      track.addEventListener('mousemove', function(e){
        if(!dragging) return;
        var delta = e.pageX - startX;
        if(Math.abs(delta) > 5) moved = true;
        if(moved){
          e.preventDefault();
          track.scrollLeft = startScroll - delta;
        }
      });

      /* Klik foto nyata untuk membuka modal */
      carousel.querySelectorAll('.carousel-slide[data-gallery-idx]').forEach(function(slide){
        slide.addEventListener('click', function(){
          if(moved){ moved = false; return; }
          var raw = carousel.getAttribute('data-carousel-media');
          var list = [];
          try { list = JSON.parse(raw || '[]'); } catch(err){ list = []; }
          var startIdx = Number(slide.dataset.galleryIdx || 0);
          openModalPayload({
            eyebrow: 'Dokumentasi Foto',
            title: carousel.dataset.carouselTitle || 'Dokumentasi',
            meta: (startIdx + 1) + ' / ' + list.length,
            desc: (list[startIdx] && list[startIdx].alt) ? list[startIdx].alt : '',
            media: list,
            startIndex: startIdx
          });
        });
      });

      /* Auto-slide halus (pause saat hover/touch/focus/reduced-motion) */
      carousel.addEventListener('mouseenter', function(){ paused = true; });
      carousel.addEventListener('mouseleave', function(){ paused = false; });
      carousel.addEventListener('focusin', function(){ paused = true; });
      carousel.addEventListener('focusout', function(){ paused = false; });
      carousel.addEventListener('touchstart', function(){ paused = true; }, { passive: true });
      carousel.addEventListener('touchend', function(){
        setTimeout(function(){ paused = false; }, 2000);
      }, { passive: true });

      if(!prefersReducedMotion && slides.length > 1){
        var timerId = setInterval(function(){
          if(paused || document.hidden) return;
          if(track.scrollWidth - track.clientWidth <= 4) return;
          stepSlide(1);
        }, 4600);
        carouselTimers.push({ el: carousel, id: timerId });
      }
    });
  }

  /* ---- Render Dark / Light Theme Toggle ---- */
  var themeToggle = document.getElementById('themeToggle');
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    if(themeToggle) themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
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
    navLinks.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeNav); });
    document.addEventListener('click', function(e){
      if(navLinks.classList.contains('is-open') && !navLinks.contains(e.target) && e.target !== navToggle){
        closeNav();
      }
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeNav(); });
  }

  /* ---- Accordion helper ---- */
  function bindAccordions(root){
    (root || document).querySelectorAll('.accordion-trigger').forEach(function(btn){
      if(btn.dataset.accBound === '1') return;
      btn.dataset.accBound = '1';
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
  }

  /* ---- Modal / Lightbox Viewer ---- */
  var lightbox = document.getElementById('lightbox');
  var lightboxPanel = document.getElementById('lightboxPanel');
  var toolbarEl = document.getElementById('lightboxToolbar');
  var toolbarLabelEl = document.getElementById('lightboxToolbarLabel');
  var toolbarActionsEl = document.getElementById('lightboxToolbarActions');
  var mediaEl = document.getElementById('lightboxMedia');
  var dotsEl = document.getElementById('lightboxDots');
  var eyebrowEl = document.getElementById('lightboxEyebrow');
  var titleEl = document.getElementById('lightboxTitle');
  var metaEl = document.getElementById('lightboxMeta');
  var descEl = document.getElementById('lightboxDesc');
  var linkEl = document.getElementById('lightboxLink');
  var altLinkEl = document.getElementById('lightboxAltLink');
  var closeBtn = document.getElementById('lightboxClose');
  var prevBtn = document.getElementById('lightboxPrev');
  var nextBtn = document.getElementById('lightboxNext');

  var currentGroup = [];
  var currentIndex = 0;
  var currentMediaList = [];
  var currentMediaIndex = 0;
  var lastFocusedEl = null;

  function renderToolbarForMedia(m){
    if(!toolbarEl || !toolbarLabelEl || !toolbarActionsEl) return;
    if(!m || (m.type !== 'pdf' && m.type !== 'sheets')){
      toolbarEl.hidden = true;
      toolbarActionsEl.innerHTML = '';
      return;
    }

    if(m.type === 'pdf'){
      var encoded = safePdfUrl(m.src);
      toolbarLabelEl.textContent = 'Penampil PDF Lokal';
      toolbarActionsEl.innerHTML =
        '<a class="action-btn" href="' + escHtml(encoded) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.external + ' Buka Tab Baru</a>' +
        '<a class="action-btn is-primary" href="' + escHtml(encoded) + '" download>' + ACTION_ICONS.download + ' Unduh PDF</a>';
      toolbarEl.hidden = false;
      return;
    }

    if(m.type === 'sheets' && m.url){
      toolbarLabelEl.textContent = 'Pratinjau Google Sheets';
      toolbarActionsEl.innerHTML =
        '<a class="action-btn is-primary" href="' + escHtml(m.url) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.external + ' Buka Google Sheets</a>';
      toolbarEl.hidden = false;
      return;
    }

    toolbarEl.hidden = true;
    toolbarActionsEl.innerHTML = '';
  }

  function renderMediaSlot(m, fallbackTitle){
    if(!m){
      return '<div class="lightbox-badge"><span class="lightbox-badge-title">' + escHtml(fallbackTitle || '') + '</span></div>';
    }
    if(m.type === 'image'){
      return '<img src="' + escHtml(m.src) + '" alt="' + escHtml(m.alt || fallbackTitle || '') + '">';
    }
    if(m.type === 'youtube'){
      var src = 'https://www.youtube.com/embed/' + encodeURIComponent(m.id) + (m.start ? ('?start=' + Number(m.start)) : '');
      return '<iframe src="' + src + '" title="' + escHtml(fallbackTitle || 'Video YouTube') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }
    if(m.type === 'pdf'){
      var pdfUrl = safePdfUrl(m.src) + '#toolbar=1&navpanes=0';
      return '<iframe src="' + escHtml(pdfUrl) + '" title="' + escHtml(m.title || fallbackTitle || 'Dokumen PDF') + '"></iframe>';
    }
    if(m.type === 'sheets'){
      if(m.url){
        return '<iframe src="' + escHtml(toSheetsEmbedUrl(m.url)) + '" title="' + escHtml(m.title || fallbackTitle || 'Google Sheets') + '"></iframe>';
      }
      return (
        '<div class="lightbox-pending-box">' +
          '<span class="lightbox-badge-kicker">Google Sheets · Lengkapi Tautan</span>' +
          '<h4 class="lightbox-pending-title">' + escHtml(m.title || 'Pratinjau Google Sheets') + '</h4>' +
          '<p class="lightbox-pending-note">' + escHtml(m.note || 'Tempelkan URL Google Sheets di file js/projects-data.js agar pratinjau spreadsheet tampil langsung di sini.') + '</p>' +
        '</div>'
      );
    }
    if(m.type === 'pending'){
      return (
        '<div class="lightbox-pending-box">' +
          '<span class="lightbox-badge-kicker">Slot Belum Lengkap</span>' +
          '<h4 class="lightbox-pending-title">' + escHtml(m.title || fallbackTitle || '') + '</h4>' +
          '<p class="lightbox-pending-note">' + escHtml(m.note || 'Tambahkan file atau tautan pada js/projects-data.js nanti.') + '</p>' +
        '</div>'
      );
    }
    if(m.type === 'badge'){
      return (
        '<div class="lightbox-badge">' +
          '<span class="lightbox-badge-kicker">' + escHtml(m.kicker || '') + '</span>' +
          '<span class="lightbox-badge-title">' + escHtml(m.title || fallbackTitle || '') + '</span>' +
        '</div>'
      );
    }
    return '';
  }

  function renderMediaView(fallbackTitle){
    var item = currentMediaList[currentMediaIndex];
    renderToolbarForMedia(item);
    mediaEl.innerHTML = renderMediaSlot(item, fallbackTitle);
    lightboxPanel.classList.toggle('is-pdf', Boolean(item && (item.type === 'pdf' || item.type === 'sheets')));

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

  function openModalPayload(payload){
    if(!lightbox) return;
    lastFocusedEl = document.activeElement;
    currentGroup = [];
    currentMediaList = Array.isArray(payload.media) ? payload.media : [];
    currentMediaIndex = payload.startIndex || 0;

    eyebrowEl.textContent = payload.eyebrow || '';
    titleEl.textContent = payload.title || '';
    metaEl.textContent = payload.meta || '';
    descEl.textContent = payload.desc || '';

    if(payload.link){
      linkEl.href = payload.link;
      linkEl.textContent = payload.linkLabel || 'Lihat Tautan';
      if(/unduh/i.test(payload.linkLabel || '')){
        linkEl.setAttribute('download', '');
      } else {
        linkEl.removeAttribute('download');
      }
      linkEl.classList.add('is-shown');
    } else {
      linkEl.removeAttribute('href');
      linkEl.removeAttribute('download');
      linkEl.classList.remove('is-shown');
    }

    if(payload.altLink){
      altLinkEl.href = payload.altLink;
      altLinkEl.textContent = payload.altLinkLabel || 'Buka di Tab Baru';
      altLinkEl.classList.add('is-shown');
    } else {
      altLinkEl.removeAttribute('href');
      altLinkEl.classList.remove('is-shown');
    }

    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';

    renderMediaView(payload.title || '');
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if(closeBtn) closeBtn.focus();
  }

  function parseMedia(el){
    try {
      var raw = el.getAttribute('data-media');
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch(err){
      return [];
    }
  }

  function renderLightboxFromGroup(){
    var trigger = currentGroup[currentIndex];
    if(!trigger) return;
    currentMediaList = parseMedia(trigger);
    currentMediaIndex = 0;

    eyebrowEl.textContent = trigger.dataset.eyebrow || '';
    titleEl.textContent = trigger.dataset.title || '';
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

    altLinkEl.removeAttribute('href');
    altLinkEl.classList.remove('is-shown');

    var multi = currentGroup.length > 1;
    prevBtn.style.display = multi ? 'flex' : 'none';
    nextBtn.style.display = multi ? 'flex' : 'none';
    renderMediaView(trigger.dataset.title || '');
  }

  function openLightbox(trigger){
    if(!lightbox) return;
    lastFocusedEl = document.activeElement;
    var groupName = trigger.dataset.group || 'default';
    currentGroup = Array.from(document.querySelectorAll('.doc-trigger[data-group="' + groupName + '"]'));
    currentIndex = Math.max(0, currentGroup.indexOf(trigger));
    renderLightboxFromGroup();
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
    if(toolbarEl) toolbarEl.hidden = true;
    lightboxPanel.classList.remove('is-pdf');
    if(lastFocusedEl && typeof lastFocusedEl.focus === 'function'){
      lastFocusedEl.focus();
    }
  }

  function bindDocTriggers(root){
    (root || document).querySelectorAll('.doc-trigger').forEach(function(el){
      if(el.dataset.bound === '1') return;
      el.dataset.bound = '1';
      el.addEventListener('click', function(){ openLightbox(el); });
    });
  }

  if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if(lightbox){
    lightbox.addEventListener('click', function(e){ if(e.target === lightbox) closeLightbox(); });
  }
  if(prevBtn){
    prevBtn.addEventListener('click', function(){
      currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
      renderLightboxFromGroup();
    });
  }
  if(nextBtn){
    nextBtn.addEventListener('click', function(){
      currentIndex = (currentIndex + 1) % currentGroup.length;
      renderLightboxFromGroup();
    });
  }
  document.addEventListener('keydown', function(e){
    if(!lightbox || !lightbox.classList.contains('is-open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft' && currentGroup.length > 1) prevBtn.click();
    if(e.key === 'ArrowRight' && currentGroup.length > 1) nextBtn.click();
  });

  /* ---- Render Proyek & Portofolio (daftar kartu memanjang) ---- */
  var projectsMount = document.getElementById('projectsMount');
  var filterBar = document.getElementById('projectFilters');
  var activeFilter = 'Semua';

  function openProjectPreview(p){
    if(p.youtubeId){
      openModalPayload({
        eyebrow: p.category + ' · ' + p.tag,
        title: p.title,
        meta: p.meta,
        desc: p.desc,
        link: p.youtubeUrl,
        linkLabel: 'Tonton di YouTube',
        altLink: p.driveUrl || '',
        altLinkLabel: 'Dokumen Google Drive',
        media: [{ type: 'youtube', id: p.youtubeId, start: p.youtubeStart || 0 }]
      });
      return;
    }
    if(p.pdfSrc){
      openModalPayload({
        eyebrow: p.category + ' · PDF Lokal',
        title: p.title,
        meta: p.meta,
        desc: p.desc,
        link: safePdfUrl(p.pdfSrc),
        linkLabel: 'Unduh PDF',
        altLink: safePdfUrl(p.pdfSrc),
        altLinkLabel: 'Buka di Tab Baru',
        media: [{ type: 'pdf', src: p.pdfSrc, title: p.title }]
      });
      return;
    }
    if(p.coverImage){
      openModalPayload({
        eyebrow: p.category + ' · ' + p.tag,
        title: p.title,
        meta: p.meta,
        desc: p.desc,
        link: p.externalUrl || p.youtubeUrl || '',
        linkLabel: p.externalLabel || 'Lihat Karya',
        altLink: p.driveUrl || '',
        altLinkLabel: 'Dokumen Google Drive',
        media: [{ type: 'image', src: p.coverImage, alt: p.coverAlt || p.title }]
      });
      return;
    }
    openModalPayload({
      eyebrow: p.category + ' · ' + p.tag,
      title: p.title,
      meta: p.meta,
      desc: p.desc,
      media: [{
        type: 'pending',
        title: p.pdfPending ? 'File PDF belum tersedia' : 'Pratinjau media belum tersedia',
        note: p.pdfPending
          ? 'Unggah file PDF Buletin Edisi 14 ke folder assets/, lalu isi field pdfSrc pada js/projects-data.js.'
          : 'Isi youtubeId/youtubeUrl atau coverImage pada js/projects-data.js untuk menampilkan pratinjau.'
      }]
    });
  }

  function renderProjectThumb(p){
    if(p.youtubeId){
      var thumbUrl = 'https://i.ytimg.com/vi/' + encodeURIComponent(p.youtubeId) + '/hqdefault.jpg';
      return (
        '<button type="button" class="project-thumb-btn" data-preview-id="' + escHtml(p.id) + '" aria-label="Putar pratinjau ' + escHtml(p.title) + '">' +
          '<img src="' + thumbUrl + '" alt="' + escHtml(p.title) + '" loading="lazy">' +
          '<span class="proj-play" aria-hidden="true">▶</span>' +
        '</button>'
      );
    }
    if(p.coverImage){
      return (
        '<button type="button" class="project-thumb-btn' + (p.isPortrait ? ' is-portrait' : '') + '" data-preview-id="' + escHtml(p.id) + '" aria-label="Perbesar ' + escHtml(p.title) + '">' +
          '<img src="' + escHtml(p.coverImage) + '" alt="' + escHtml(p.coverAlt || p.title) + '" loading="lazy">' +
        '</button>'
      );
    }
    var pendingCls = (p.pdfPending || p.youtubePending) ? ' is-pending' : '';
    return (
      '<button type="button" class="project-thumb-btn" data-preview-id="' + escHtml(p.id) + '" aria-label="Buka pratinjau ' + escHtml(p.title) + '">' +
        '<div class="proj-cover' + pendingCls + '">' +
          '<span class="proj-cover-kicker">' + escHtml(p.coverKicker || p.tag) + '</span>' +
          '<span class="proj-cover-title">' + escHtml(p.title) + '</span>' +
          '<span class="proj-cover-sub">' + escHtml(p.coverSub || 'Klik untuk pratinjau') + '</span>' +
        '</div>' +
      '</button>'
    );
  }

  function renderProjectActions(p){
    var btns = [];

    /* YouTube button (video preview / link) */
    if(p.youtubeId && p.youtubeUrl){
      btns.push(
        '<button type="button" class="action-btn is-primary" data-preview-id="' + escHtml(p.id) + '">' + ACTION_ICONS.youtube + '<span>Preview YouTube</span></button>' +
        '<a class="action-btn" href="' + escHtml(p.youtubeUrl) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.external + '<span>Buka YouTube</span></a>'
      );
    } else if(p.youtubePending){
      btns.push(
        '<button type="button" class="action-btn is-pending" data-pending-kind="YouTube" data-pending-title="' + escHtml(p.title) + '">' + ACTION_ICONS.youtube + '<span>YouTube (lengkapi tautan)</span></button>'
      );
    }

    /* Local PDF viewer button */
    if(p.pdfSrc){
      var encPdf = safePdfUrl(p.pdfSrc);
      btns.push(
        '<button type="button" class="action-btn is-primary" data-preview-id="' + escHtml(p.id) + '">' + ACTION_ICONS.pdf + '<span>' + escHtml(p.pdfLabel || 'Baca PDF') + '</span></button>' +
        '<a class="action-btn" href="' + escHtml(encPdf) + '" download>' + ACTION_ICONS.download + '<span>Unduh PDF</span></a>'
      );
    } else if(p.pdfPending){
      btns.push(
        '<button type="button" class="action-btn is-pending" data-pending-kind="PDF Lokal" data-pending-title="' + escHtml(p.title) + '">' + ACTION_ICONS.pdf + '<span>PDF Edisi 14 (belum diunggah)</span></button>'
      );
    }

    /* External reel/social link */
    if(p.externalUrl){
      btns.push(
        '<a class="action-btn is-primary" href="' + escHtml(p.externalUrl) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.external + '<span>' + escHtml(p.externalLabel || 'Lihat Karya') + '</span></a>'
      );
    }

    /* Google Drive link / pending slot */
    if(p.driveUrl){
      btns.push(
        '<a class="action-btn" href="' + escHtml(p.driveUrl) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.drive + '<span>Google Drive</span></a>'
      );
    } else {
      btns.push(
        '<button type="button" class="action-btn is-pending" data-pending-kind="Google Drive" data-pending-title="' + escHtml(p.title) + '">' + ACTION_ICONS.drive + '<span>Google Drive (lengkapi tautan)</span></button>'
      );
    }

    return '<div class="action-strip">' + btns.join('') + '</div>';
  }

  function renderProjectFilters(categories){
    if(!filterBar || typeof PROJECTS === 'undefined') return;
    var items = [{ key: 'Semua', label: 'Semua', count: PROJECTS.length }].concat(categories);
    filterBar.innerHTML = items.map(function(item){
      var active = item.key === activeFilter;
      return (
        '<button type="button" role="tab"' +
        ' class="filter-btn' + (active ? ' is-active' : '') + '"' +
        ' aria-selected="' + (active ? 'true' : 'false') + '"' +
        ' data-filter="' + escHtml(item.key) + '">' +
          '<span>' + escHtml(item.label) + '</span>' +
          '<span class="filter-count">' + item.count + '</span>' +
        '</button>'
      );
    }).join('');

    filterBar.querySelectorAll('.filter-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        activeFilter = btn.dataset.filter || 'Semua';
        renderProjectFilters(categories);
        renderProjectList();
      });
    });
  }

  function renderProjectList(){
    if(!projectsMount || typeof PROJECTS === 'undefined') return;
    clearCarouselTimers(projectsMount);

    var filtered = activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter(function(p){ return p.category === activeFilter; });

    projectsMount.innerHTML = '<div class="project-list">' + filtered.map(function(p){
      var tagCls = 'proj-tag' + (p.pdfPending ? ' is-pending' : '');
      var roleCls = 'meta-value' + (isPlaceholderText(p.role) ? ' is-placeholder' : '');
      var outcomeCls = 'meta-value' + (isPlaceholderText(p.outcome) ? ' is-placeholder' : '');

      return (
        '<article class="project-row" id="proj-' + escHtml(p.id) + '">' +
          '<div class="project-row-top">' +
            renderProjectThumb(p) +
            '<div class="project-content">' +
              '<div class="project-head">' +
                '<span class="' + tagCls + '">' + escHtml(p.tag) + '</span>' +
                '<span class="proj-category-label">' + escHtml(p.category) + '</span>' +
              '</div>' +
              '<h3 class="proj-title">' + escHtml(p.title) + '</h3>' +
              '<p class="proj-desc">' + escHtml(p.desc) + '</p>' +
              '<div class="project-meta-grid">' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Peran &amp; Kontribusi</span>' +
                  '<span class="' + roleCls + '">' + escHtml(p.role) + '</span>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Teknologi / Tools</span>' +
                  renderToolStrip(p.tools) +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Hasil Akhir</span>' +
                  '<span class="' + outcomeCls + '">' + escHtml(p.outcome) + '</span>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Tautan Karya</span>' +
                  renderProjectActions(p) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          renderGalleryHtml(p.gallery, p.title, 'Dokumentasi Foto') +
        '</article>'
      );
    }).join('') + '</div>';

    /* Fallback gambar thumbnail YouTube jika offline/gagal */
    projectsMount.querySelectorAll('.project-thumb-btn img').forEach(function(img){
      img.addEventListener('error', function(){
        var btn = img.closest('.project-thumb-btn');
        if(!btn) return;
        var p = PROJECTS.find(function(item){ return item.id === btn.dataset.previewId; });
        btn.innerHTML =
          '<div class="proj-cover">' +
            '<span class="proj-cover-kicker">' + escHtml(p ? p.tag : 'Video') + '</span>' +
            '<span class="proj-cover-title">' + escHtml(p ? p.title : '') + '</span>' +
            '<span class="proj-cover-sub">Klik untuk pratinjau</span>' +
          '</div>';
      }, { once: true });
    });

    projectsMount.querySelectorAll('[data-preview-id]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var p = PROJECTS.find(function(item){ return item.id === btn.dataset.previewId; });
        if(p) openProjectPreview(p);
      });
    });

    bindPendingButtons(projectsMount);
    bindToolTooltips(projectsMount);
    initCarousels(projectsMount);
  }

  function bindPendingButtons(root){
    (root || document).querySelectorAll('[data-pending-kind]').forEach(function(btn){
      if(btn.dataset.pBound === '1') return;
      btn.dataset.pBound = '1';
      btn.addEventListener('click', function(){
        var kind = btn.dataset.pendingKind;
        var title = btn.dataset.pendingTitle || '';
        var hint = kind === 'PDF Lokal'
          ? 'Unggah file PDF Buletin Edisi 14 ke folder assets/, lalu isi field pdfSrc di js/projects-data.js.'
          : kind === 'Google Drive'
            ? 'Tempelkan tautan folder/dokumen Google Drive ke field driveUrl pada js/projects-data.js.'
            : kind === 'YouTube'
              ? 'Tempelkan tautan/ID video YouTube ke field youtubeUrl dan youtubeId pada js/projects-data.js.'
              : 'Lengkapi tautan pada file js/projects-data.js.';
        openModalPayload({
          eyebrow: kind + ' · Belum Dilengkapi',
          title: title,
          meta: 'Slot siap diisi',
          desc: hint,
          media: [{ type: 'pending', title: kind + ' belum tersedia', note: hint }]
        });
      });
    });
  }

  /* ---- Render Pengalaman Profesional ---- */
  function renderSheetsControls(sheets, contextLabel){
    if(!sheets) return '';
    var actions =
      '<button type="button" class="action-btn is-primary" data-sheets-title="' + escHtml(sheets.title) + '"' +
      ' data-sheets-meta="' + escHtml(sheets.meta) + '"' +
      ' data-sheets-desc="' + escHtml(sheets.desc) + '"' +
      ' data-sheets-url="' + escHtml(sheets.url || '') + '">' +
        ACTION_ICONS.sheets + '<span>Pratinjau Google Sheets</span>' +
      '</button>';
    if(sheets.url){
      actions += '<a class="action-btn" href="' + escHtml(sheets.url) + '" target="_blank" rel="noopener noreferrer">' + ACTION_ICONS.external + '<span>Buka Google Sheets</span></a>';
    } else {
      actions += '<span class="mono-meta">' + escHtml(contextLabel || 'URL dapat diisi di js/projects-data.js') + '</span>';
    }
    return '<div class="action-strip">' + actions + '</div>';
  }

  function bindSheetsButtons(root){
    (root || document).querySelectorAll('[data-sheets-title]').forEach(function(btn){
      if(btn.dataset.sBound === '1') return;
      btn.dataset.sBound = '1';
      btn.addEventListener('click', function(){
        var url = btn.dataset.sheetsUrl || '';
        openModalPayload({
          eyebrow: 'Google Sheets · Manajemen & Evaluasi Konten',
          title: btn.dataset.sheetsTitle,
          meta: btn.dataset.sheetsMeta || '',
          desc: btn.dataset.sheetsDesc || '',
          link: url,
          linkLabel: 'Buka di Google Sheets',
          media: [{
            type: 'sheets',
            url: url,
            title: btn.dataset.sheetsTitle,
            note: 'Masukkan URL Google Sheets pada field sheets.url di js/projects-data.js (jadwal riset konten & tinjauan performa akun). Pratinjau interaktif akan tampil otomatis di sini.'
          }]
        });
      });
    });
  }

  function renderSkillTagList(soft, hard){
    var chips = [];
    (soft || []).forEach(function(s){ chips.push('<span class="mini-tag is-soft">' + escHtml(s) + '</span>'); });
    (hard || []).forEach(function(h){ chips.push('<span class="mini-tag">' + escHtml(h) + '</span>'); });
    return '<div class="skill-tag-rows">' + chips.join('') + '</div>';
  }

  var experiencesMount = document.getElementById('experiencesMount');
  if(experiencesMount && typeof EXPERIENCES_DATA !== 'undefined'){
    experiencesMount.innerHTML = EXPERIENCES_DATA.map(function(exp){
      var panelId = 'panel-' + exp.id;
      var roleNote = exp.roleNote ? ' <span class="role-note">' + escHtml(exp.roleNote) + '</span>' : '';
      var sheetsRow = exp.sheets
        ? '<div class="meta-row"><span class="meta-label">Google Sheets</span>' + renderSheetsControls(exp.sheets, 'Jadwal riset konten & performa akun — lengkapi tautan') + '</div>'
        : '';

      return (
        '<li class="timeline-item accordion-item">' +
          '<button class="accordion-trigger timeline-trigger" type="button" aria-expanded="false" aria-controls="' + escHtml(panelId) + '">' +
            '<span class="timeline-date">' + escHtml(exp.date) + '</span>' +
            '<span class="timeline-main">' +
              '<span class="timeline-role">' + escHtml(exp.role) + roleNote + '</span>' +
              '<span class="timeline-org">' + escHtml(exp.org) + '</span>' +
            '</span>' +
            '<span class="accordion-icon" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="accordion-panel" id="' + escHtml(panelId) + '" aria-hidden="true">' +
            '<div class="accordion-inner">' +
              '<div class="role-rich-body">' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Peran &amp; Kontribusi</span>' +
                  '<ul class="detail-list">' + exp.contributions.map(function(c){ return '<li>' + escHtml(c) + '</li>'; }).join('') + '</ul>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Tools / Software</span>' +
                  renderToolStrip(exp.tools) +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Hasil Akhir</span>' +
                  '<span class="meta-value' + (isPlaceholderText(exp.outcome) ? ' is-placeholder' : '') + '">' + escHtml(exp.outcome) + '</span>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Skill Diperoleh</span>' +
                  renderSkillTagList(exp.softSkills, exp.hardSkills) +
                '</div>' +
                sheetsRow +
                renderGalleryHtml(exp.gallery, exp.role, 'Galeri Dokumentasi') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</li>'
      );
    }).join('');
  }

  /* ---- Render Organisasi dan Kepemimpinan ---- */
  var organizationsMount = document.getElementById('organizationsMount');
  if(organizationsMount && typeof ORGANIZATIONS_DATA !== 'undefined'){
    organizationsMount.innerHTML = ORGANIZATIONS_DATA.map(function(org){
      var panelId = 'panel-' + org.id;

      var bulletinsRow = '';
      if(org.bulletins && org.bulletins.length){
        bulletinsRow =
          '<div class="meta-row">' +
            '<span class="meta-label">Buletin (PDF Lokal)</span>' +
            '<div class="bulletin-grid">' + org.bulletins.map(function(b){
              if(b.pending || !b.pdfSrc){
                return (
                  '<div class="bulletin-item is-pending">' +
                    '<span class="bulletin-title">' + escHtml(b.title) + '</span>' +
                    '<div class="bulletin-actions">' +
                      '<button type="button" class="action-btn is-pending" data-pending-kind="PDF Lokal" data-pending-title="' + escHtml(b.title) + '">' + ACTION_ICONS.pdf + '<span>PDF belum diunggah</span></button>' +
                    '</div>' +
                  '</div>'
                );
              }
              var enc = safePdfUrl(b.pdfSrc);
              return (
                '<div class="bulletin-item">' +
                  '<span class="bulletin-title">' + escHtml(b.title) + '</span>' +
                  '<div class="bulletin-actions">' +
                    '<button type="button" class="action-btn is-primary" data-local-pdf="' + escHtml(b.pdfSrc) + '" data-pdf-title="' + escHtml(b.title) + '">' + ACTION_ICONS.pdf + '<span>Baca PDF</span></button>' +
                    '<a class="action-btn" href="' + escHtml(enc) + '" download>' + ACTION_ICONS.download + '<span>Unduh</span></a>' +
                  '</div>' +
                '</div>'
              );
            }).join('') + '</div>' +
          '</div>';
      }

      var sheetsRow = org.sheets
        ? '<div class="meta-row"><span class="meta-label">Google Sheets</span>' + renderSheetsControls(org.sheets, 'Manajemen konten organisasi (Pimred) — lengkapi tautan') + '</div>'
        : '';

      var certBtn = org.certificate
        ? '<button type="button" class="inline-doc-btn doc-trigger"' +
            ' data-group="organisasi-doc"' +
            ' data-eyebrow="Dokumentasi Organisasi"' +
            ' data-title="' + escHtml(org.certificate.title) + '"' +
            ' data-meta="' + escHtml(org.certificate.meta) + '"' +
            ' data-desc="' + escHtml(org.certificate.desc) + '"' +
            ' data-media="' + escHtml(JSON.stringify([{ type: 'image', src: org.certificate.src, alt: org.certificate.alt }])) + '">' +
            'Lihat Sertifikat Pimred 2024 →' +
          '</button>'
        : '';

      return (
        '<li class="timeline-item accordion-item">' +
          '<button class="accordion-trigger timeline-trigger" type="button" aria-expanded="false" aria-controls="' + escHtml(panelId) + '">' +
            '<span class="timeline-date">' + escHtml(org.date) + '</span>' +
            '<span class="timeline-main">' +
              '<span class="timeline-role">' + escHtml(org.role) + '</span>' +
              '<span class="timeline-org">' + escHtml(org.org) + '</span>' +
            '</span>' +
            '<span class="accordion-icon" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="accordion-panel" id="' + escHtml(panelId) + '" aria-hidden="true">' +
            '<div class="accordion-inner">' +
              '<div class="role-rich-body">' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Peran &amp; Kontribusi</span>' +
                  '<ul class="detail-list">' + org.contributions.map(function(c){ return '<li>' + c + '</li>'; }).join('') + '</ul>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Tools / Software</span>' +
                  renderToolStrip(org.tools) +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Hasil Akhir</span>' +
                  '<span class="meta-value">' + escHtml(org.outcome) + '</span>' +
                '</div>' +
                '<div class="meta-row">' +
                  '<span class="meta-label">Skill Diperoleh</span>' +
                  renderSkillTagList(org.softSkills, org.hardSkills) +
                '</div>' +
                bulletinsRow +
                sheetsRow +
                certBtn +
                renderGalleryHtml(org.gallery, org.role, 'Galeri Dokumentasi') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    organizationsMount.querySelectorAll('[data-local-pdf]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var src = btn.dataset.localPdf;
        var title = btn.dataset.pdfTitle || 'Buletin PDF';
        var enc = safePdfUrl(src);
        openModalPayload({
          eyebrow: 'Arsip Buletin · PDF Lokal',
          title: title,
          meta: 'Paradigma Student Press · Politeknik Negeri Batam',
          desc: 'Dokumen PDF lokal buletin kampus yang dapat langsung dibaca di penampil terintegrasi atau diunduh.',
          link: enc,
          linkLabel: 'Unduh PDF',
          altLink: enc,
          altLinkLabel: 'Buka Tab Baru',
          media: [{ type: 'pdf', src: src, title: title }]
        });
      });
    });
  }

  /* ---- Inisialisasi Proyek & seluruh komponen dinamis ---- */
  var catList = [];
  if(projectsMount && typeof PROJECTS !== 'undefined'){
    var catMap = {};
    PROJECTS.forEach(function(p){
      if(!catMap[p.category]){
        catMap[p.category] = { key: p.category, label: p.category, count: 0 };
        catList.push(catMap[p.category]);
      }
      catMap[p.category].count += 1;
    });
    renderProjectFilters(catList);
    renderProjectList();
  }

  /* Tombol lompat dari Organisasi -> Pengabdian Masyarakat di Proyek */
  document.querySelectorAll('.jump-project-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var targetFilter = btn.dataset.jumpFilter || 'Semua';
      var targetId = btn.dataset.jumpId;
      activeFilter = targetFilter;
      renderProjectFilters(catList);
      renderProjectList();

      var card = targetId ? document.getElementById('proj-' + targetId) : document.getElementById('proyek');
      if(card){
        card.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        card.classList.add('is-highlighted');
        setTimeout(function(){ card.classList.remove('is-highlighted'); }, 2200);
      }
    });
  });

  bindAccordions(document);
  bindDocTriggers(document);
  bindPendingButtons(document);
  bindSheetsButtons(document);
  bindToolTooltips(document);
  initCarousels(document);

  /* ---- Scrollspy & Progress Bar ---- */
  var sections = Array.from(document.querySelectorAll('main section'));
  var navAs = Array.from(document.querySelectorAll('.nav-links a'));
  var progress = document.getElementById('progressBar');

  function updateNav(){
    var scrollPos = window.scrollY + window.innerHeight * 0.28;
    var current = sections[0];
    sections.forEach(function(sec){ if(sec.offsetTop <= scrollPos) current = sec; });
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
      '.section-head, .timeline-item, .surface-accordion, .cert-card, .contact-card, .board, .sub-block'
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
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach(function(el){ io.observe(el); });
  }
})();
