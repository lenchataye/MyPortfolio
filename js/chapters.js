/*
  CHAPTERS RENDERER
  Reads window.PORTFOLIO_CHAPTERS from data/chapters-data.js and builds the
  new sections. Edit the data file, not this one, when you want to change text.
*/
(function () {
  "use strict";

  var DATA = window.PORTFOLIO_CHAPTERS;
  if (!DATA) return;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------- icons -------------------------------- */

  var ICONS = {
    spark:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.2 6.1L20 12l-5.8 3.9L12 22l-2.2-6.1L4 12l5.8-3.9L12 2z" fill="currentColor"/></svg>',
    trophy:
      '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M14 8h20v10c0 6.6-4.5 11-10 11S14 24.6 14 18V8z" stroke="currentColor" stroke-width="2.2"/><path d="M14 12H8v4c0 4 2.6 6.5 6 6.5M34 12h6v4c0 4-2.6 6.5-6 6.5" stroke="currentColor" stroke-width="2.2"/><path d="M24 29v6M17 39h14M19 39l1-4h8l1 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>',
    image:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor"/><path d="M4 17l5-5 4 4 2.5-2.5L20 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    video:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="currentColor"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="13" r="3.6" stroke="currentColor" stroke-width="1.6"/></svg>',
    seal:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.4 2.1 3.2-.4.8 3.1 2.7 1.8-1.3 3 1.3 3-2.7 1.8-.8 3.1-3.2-.4L12 21l-2.4-2.1-3.2.4-.8-3.1L2.9 14.4l1.3-3-1.3-3 2.7-1.8.8-3.1 3.2.4L12 2z" fill="currentColor"/><path d="M8.5 12l2.3 2.3 4.7-4.7" stroke="#171006" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bulb:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18h6M10 21h4M8 14a6 6 0 116 0c-.8.7-1.2 1.5-1.3 2H9.3c-.1-.5-.5-1.3-1.3-2z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    gears:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    box:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  /* --------------------------------- utils -------------------------------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function imgTag(img, extra) {
    if (!img) return "";
    return (
      '<img src="' + esc(img.src) + '"' +
      ' width="' + esc(img.width) + '"' +
      ' height="' + esc(img.height) + '"' +
      ' alt="' + esc(img.alt) + '"' +
      ' loading="lazy" decoding="async"' +
      (extra ? " " + extra : "") +
      ">"
    );
  }

  function mediaPlaceholder(iconName, label) {
    return (
      '<div class="media-placeholder" role="img" aria-label="' + esc(label || "Image placeholder") + '">' +
      (ICONS[iconName] || ICONS.image) +
      "</div>"
    );
  }

  function mount(name) {
    return document.querySelector('[data-chapters-mount="' + name + '"]');
  }

  function baseOf(el) {
    return (el && el.getAttribute("data-chapters-base")) || "";
  }

  function anchor(base, id) {
    return base + "#" + id;
  }

  /* --------------------------------- ribbon ------------------------------- */

  document.querySelectorAll('[data-chapters-mount="ribbon"]').forEach(function (el) {
    var base = baseOf(el);
    el.innerHTML =
      '<a class="eaii-ribbon" href="' + esc(anchor(base, DATA.ribbon.anchor)) + '">' +
      '<span class="ribbon-icon">' + ICONS.spark + "</span>" +
      '<span class="ribbon-text ribbon-text-full">' + esc(DATA.ribbon.text) + "</span>" +
      '<span class="ribbon-text ribbon-text-short">' + esc(DATA.ribbon.shortText || DATA.ribbon.text) + "</span>" +
      '<span class="ribbon-arrow" aria-hidden="true">\u2192</span>' +
      "</a>";
  });

  /* --------------------------------- latest ------------------------------- */

  var latestMount = mount("latest");
  if (latestMount) {
    var latestBase = baseOf(latestMount);
    var cards = DATA.latest.cards
      .map(function (card) {
        var media = card.image
          ? imgTag(card.image)
          : mediaPlaceholder("spark", card.imageAlt);
        return (
          '<a class="latest-card reveal" href="' + esc(anchor(latestBase, card.anchor)) + '">' +
          '<span class="latest-media">' + media + "</span>" +
          '<span class="latest-body">' +
          '<span class="latest-kicker">' + esc(card.kicker) + "</span>" +
          "<h3>" + esc(card.title) + "</h3>" +
          "<p>" + esc(card.text) + "</p>" +
          '<span class="latest-more">Read the chapter <span class="arrow" aria-hidden="true">\u2192</span></span>' +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    latestMount.innerHTML =
      '<section class="latest-strip" aria-labelledby="latest-title">' +
      '<div class="latest-inner">' +
      '<div class="latest-head reveal">' +
      "<div>" +
      '<p class="latest-eyebrow">' + esc(DATA.latest.eyebrow) + "</p>" +
      '<h2 class="latest-title" id="latest-title">' + esc(DATA.latest.title) + "</h2>" +
      '<p class="latest-intro">' + esc(DATA.latest.intro) + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="latest-grid">' + cards + "</div>" +
      "</div>" +
      "</section>";
  }

  /* ---------------------------------- nav --------------------------------- */

  var navMount = mount("nav");
  if (navMount) {
    navMount.innerHTML =
      '<nav class="chapter-nav" aria-label="Chapters on this page">' +
      '<div class="chapter-nav-inner">' +
      '<a class="chapter-nav-brand" href="#chapters">Lencho Taye</a>' +
      '<div class="chapter-nav-links">' +
      DATA.nav
        .map(function (item) {
          return '<a href="#' + esc(item.anchor) + '" data-spy="' + esc(item.anchor) + '">' + esc(item.label) + "</a>";
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</nav>";
  }

  /* -------------------------------- helpers ------------------------------- */

  function statChips(stats) {
    if (!stats || !stats.length) return "";
    return (
      '<ul class="stat-chips" aria-label="Key facts">' +
      stats
        .map(function (stat) {
          var numeric = /^\d+$/.test(String(stat.value));
          var count = numeric && !reducedMotion ? ' data-count="' + esc(stat.value) + '" data-suffix="' + esc(stat.suffix || "") + '"' : "";
          var long = String(stat.value).length > 8 ? " stat-value--long" : "";
          return (
            '<li class="stat-chip">' +
            '<span class="stat-value' + long + '"' + count + ">" + esc(stat.value) + esc(stat.suffix || "") + "</span>" +
            '<span class="stat-label">' + esc(stat.label) + "</span>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function chapterHead(chapter) {
    return (
      '<header class="chapter-head reveal">' +
      '<p class="chapter-label">' + esc(chapter.label) + "</p>" +
      '<h2 class="chapter-title" id="' + esc(chapter.id) + '-title">' + esc(chapter.title) + "</h2>" +
      (chapter.meta && chapter.meta.length
        ? '<p class="chapter-meta">' + chapter.meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</p>"
        : "") +
      '<p class="chapter-story">' + esc(chapter.story) + "</p>" +
      statChips(chapter.stats) +
      "</header>"
    );
  }

  function carouselBlock(items, opts) {
    if (!items || !items.length) return "";
    opts = opts || {};
    var label = opts.label || "Photo gallery";
    var slides = items
      .map(function (img, i) {
        return (
          '<button type="button" class="carousel-slide' + (i === 0 ? " is-active" : "") + '"' +
          " data-lightbox" +
          ' data-src="' + esc(img.src) + '"' +
          ' data-width="' + esc(img.width) + '"' +
          ' data-height="' + esc(img.height) + '"' +
          ' data-alt="' + esc(img.alt) + '"' +
          ' data-caption="' + esc(img.caption || img.alt) + '"' +
          ' aria-label="Open photo: ' + esc(img.alt) + '"' +
          ' aria-hidden="' + (i === 0 ? "false" : "true") + '"' +
          ' tabindex="' + (i === 0 ? "0" : "-1") + '">' +
          imgTag(img) +
          (img.caption ? '<span class="carousel-caption">' + esc(img.caption) + "</span>" : "") +
          "</button>"
        );
      })
      .join("");
    var dots =
      items.length > 1
        ? '<div class="carousel-dots">' +
          items
            .map(function (img, i) {
              return (
                '<button type="button" class="carousel-dot' + (i === 0 ? " is-active" : "") + '"' +
                ' aria-label="Show photo ' + (i + 1) + " of " + items.length + '"></button>'
              );
            })
            .join("") +
          "</div>"
        : "";
    return (
      '<div class="media-carousel" data-carousel aria-roledescription="carousel" aria-label="' + esc(label) + '">' +
      '<div class="carousel-stage">' + slides + "</div>" +
      dots +
      "</div>"
    );
  }

  function videoBlock(video) {
    if (!video) return "";
    if (video.status === "embed" && video.youtubeId) {
      return (
        '<div class="video-card reveal">' +
        '<div class="video-frame">' +
        '<button type="button" class="video-facade" data-video-id="' + esc(video.youtubeId) + '" data-video-title="' + esc(video.title) + '" aria-label="Play video: ' + esc(video.title) + '">' +
        (video.poster ? imgTag(video.poster) : "") +
        '<span class="video-play">' + ICONS.play + "</span>" +
        '<span class="video-label">' + esc(video.title) + "</span>" +
        "</button>" +
        "</div>" +
        '<p class="video-caption"><span>' + esc(video.title) + '</span><a href="' + esc(video.url) + '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></p>' +
        "</div>"
      );
    }
    return (
      '<div class="video-card reveal">' +
      '<div class="video-placeholder">' +
      ICONS.video +
      "<strong>" + esc(video.title) + "</strong>" +
      "<span>" + esc(video.note) + "</span>" +
      "</div></div>"
    );
  }

  /* ------------------------------- event ---------------------------------- */

  function renderEvent(chapter) {
    var extras = "";
    if (chapter.badge) {
      extras +=
        '<div class="award-row reveal">' +
        '<div class="award-badge">' + ICONS.trophy +
        "<span><span class=\"award-title\">" + esc(chapter.badge.title) + "</span>" +
        '<span class="award-sub">' + esc(chapter.badge.subtitle) + "</span></span>" +
        "</div></div>";
    }
    if (chapter.abstract) {
      extras +=
        '<div class="abstract-card reveal">' +
        '<p class="abstract-label">Abstract</p>' +
        "<h3>" + esc(chapter.abstract.title) + "</h3>" +
        "<p>" + esc(chapter.abstract.text) + "</p>" +
        '<p class="abstract-note">' + esc(chapter.abstract.note) + "</p>" +
        "</div>";
    }
    if (chapter.eaglopen) {
      extras +=
        '<div class="eaglopen-card reveal">' +
        "<div><h3>" + esc(chapter.eaglopen.title) + "</h3><p>" + esc(chapter.eaglopen.text) + "</p></div>" +
        '<a class="btn-chapter" href="' + esc(chapter.eaglopen.href) + '" target="_blank" rel="noopener noreferrer">' + esc(chapter.eaglopen.cta) + " \u2197</a>" +
        "</div>";
    }
    if (chapter.video) {
      extras += videoBlock(chapter.video);
    }

    var aside =
      chapter.gallery && chapter.gallery.length
        ? '<div class="chapter-aside-block reveal">' +
          (chapter.galleryTitle ? '<p class="aside-kicker">' + esc(chapter.galleryTitle) + "</p>" : "") +
          carouselBlock(chapter.gallery, { label: chapter.galleryTitle || chapter.title }) +
          "</div>"
        : "";

    return (
      '<section class="chapter chapter--event chapter--' + esc(chapter.id) + ' chapter--' + esc(chapter.tone) + '" id="' + esc(chapter.id) + '" aria-labelledby="' + esc(chapter.id) + '-title">' +
      '<div class="chapter-media">' +
      imgTag(chapter.backdrop, 'class="chapter-bg"') +
      '<div class="chapter-shade"></div>' +
      "</div>" +
      '<div class="chapter-inner">' +
      '<div class="chapter-layout">' +
      '<div class="chapter-main">' +
      chapterHead(chapter) +
      (extras ? '<div class="chapter-extra">' + extras + "</div>" : "") +
      "</div>" +
      (aside ? '<aside class="chapter-aside">' + aside + "</aside>" : "") +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  /* ------------------------------- projects ------------------------------- */

  function renderProjects(chapter) {
    var cards = chapter.projects
      .map(function (project, index) {
        var hasLive = Boolean(project.liveUrl);
        var hasShot = Boolean(project.screenshot);
        var frame = hasLive
          ? '<iframe src="' + esc(project.liveUrl) + '" title="Live preview of ' + esc(project.title) + '" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer"></iframe>'
          : "";
        var fallback =
          '<div class="browser-fallback">' +
          (hasShot ? imgTag(project.screenshot) : "") +
          '<div class="fallback-copy">' +
          "<strong>" + (hasLive ? "Live preview" : "Live preview coming soon") + "</strong>" +
          "<span>" + (hasLive ? "If the site blocks embedding, open it in a new tab." : "The live link is not in the repository yet.") + "</span>" +
          (hasLive ? '<a class="btn-chapter" href="' + esc(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">Open live site \u2197</a>' : "") +
          "</div></div>";

        return (
          '<article class="project-card' + (hasLive ? "" : " no-live") + (hasShot ? "" : " no-screenshot") + ' reveal" id="project-' + index + '">' +
          '<div class="project-card-inner">' +
          '<div class="project-panel">' +
          '<p class="project-kicker">Try it yourself</p>' +
          "<h3>" + esc(project.title) + "</h3>" +
          '<p class="project-story">' + esc(project.story) + "</p>" +
          '<div class="detail-row"><span class="detail-label">Tech used</span><div class="detail-value">' +
          project.tech.map(function (t) { return '<span class="tech-pill">' + esc(t) + "</span>"; }).join("") +
          "</div></div>" +
          '<div class="project-actions">' +
          (hasLive
            ? '<a class="btn-chapter" href="' + esc(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(project.liveLabel) + " \u2197</a>"
            : '<span class="btn-chapter is-disabled" aria-disabled="true">' + esc(project.liveLabel) + "</span>") +
          (hasLive ? '<button type="button" class="btn-chapter" data-toggle-fallback>Preview blocked?</button>' : "") +
          "</div>" +
          '<div class="try-list"><h4>What to try</h4><ol>' +
          project.whatToTry.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") +
          "</ol></div>" +
          (project.todo ? "<!-- " + esc(project.todo) + " -->" : "") +
          "</div>" +
          '<div class="project-frame">' +
          '<div class="browser-bar" aria-hidden="true">' +
          '<span class="browser-dot"></span><span class="browser-dot"></span><span class="browser-dot"></span>' +
          '<span class="browser-url">' + esc(hasLive ? project.liveUrl : "Live link to be added") + "</span>" +
          "</div>" +
          '<div class="browser-view">' + frame + fallback + "</div>" +
          "</div>" +
          "</div></article>"
        );
      })
      .join("");

    return (
      '<section class="chapter chapter--projects" id="' + esc(chapter.id) + '" aria-labelledby="' + esc(chapter.id) + '-title">' +
      '<div class="chapter-inner">' +
      chapterHead(chapter) +
      '<div class="projects-list">' + cards + "</div>" +
      "</div></section>"
    );
  }

  /* ------------------------------- research ------------------------------- */

  function renderResearch(chapter) {
    var nodes = [
      { x: 90, label: "Mount" },
      { x: 363, label: "Capture" },
      { x: 636, label: "Analyze" },
      { x: 910, label: "Decide" }
    ];

    var svg =
      '<svg class="pipeline-svg" viewBox="0 0 1000 160" aria-hidden="true" focusable="false">' +
      '<path class="pipeline-path" d="M90 62 H910" pathLength="1000"/>' +
      nodes
        .map(function (node, i) {
          return (
            '<g class="pipeline-node">' +
            '<circle cx="' + node.x + '" cy="62" r="27"/>' +
            '<text class="node-number" x="' + node.x + '" y="63">' + (i + 1) + "</text>" +
            '<text class="node-title" x="' + node.x + '" y="122">' + node.label + "</text>" +
            "</g>"
          );
        })
        .join("") +
      "</svg>";

    var steps = chapter.system
      .map(function (step) {
        return (
          '<div class="pipeline-step">' +
          "<h4>" + esc(step.step) + ". " + esc(step.title) + "</h4>" +
          "<p>" + esc(step.text) + "</p>" +
          "</div>"
        );
      })
      .join("");

    var roadmap = chapter.roadmap.phases
      .map(function (phase) {
        return (
          "<li><h4>" + esc(phase.name) + "</h4><ul>" +
          phase.tasks.map(function (task) { return "<li>" + esc(task) + "</li>"; }).join("") +
          "</ul></li>"
        );
      })
      .join("");

    var targets = chapter.targets.items
      .map(function (target) {
        return (
          '<div class="target">' +
          '<div class="target-tag">Target</div>' +
          "<strong>" + esc(target.value) + "</strong>" +
          "<span>" + esc(target.label) + "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="chapter chapter--research" id="' + esc(chapter.id) + '" aria-labelledby="' + esc(chapter.id) + '-title">' +
      '<div class="chapter-inner">' +
      '<div class="chapter-layout">' +
      '<div class="chapter-main">' +
      chapterHead(chapter) +
      '<div class="research-card why-card reveal"><h3>Why I am doing this</h3><p>' + esc(chapter.why) + "</p></div>" +
      '<div class="research-card reveal"><h3>The problem</h3><p>' + esc(chapter.problem) + "</p></div>" +
      '<div class="research-card reveal"><h3>How the test works</h3><p>' + esc(chapter.howTestWorks) + "</p></div>" +
      "</div>" +
      '<aside class="chapter-aside">' +
      '<div class="status-card reveal">' +
      '<div class="status-top"><span class="status-pill">' + esc(chapter.status.title) + '</span><span class="status-unverified">Not validated yet</span></div>' +
      '<div class="status-lists">' +
      "<div><h4>Where it stands</h4><ul>" + chapter.status.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
      '<div><h4>Next stages</h4><ul class="next-list">' + chapter.status.next.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
      "</div>" +
      '<p class="status-note">Early research. Nothing here is a clinical result.</p>' +
      "</div>" +
      '<div class="research-media-placeholder reveal">' + ICONS.camera + "<span>" + esc(chapter.mediaNote) + "</span></div>" +
      "</aside>" +
      "</div>" +
      '<div class="pipeline-wrap reveal">' +
      '<div class="pipeline-head"><h3>My system in four steps</h3><span class="pipeline-cost">' + esc(chapter.cost) + "</span></div>" +
      svg +
      '<div class="pipeline-steps">' + steps + "</div>" +
      '<p class="pipeline-note">' + esc(chapter.privacyNote) + "</p>" +
      "</div>" +
      '<div class="roadmap-block reveal">' +
      '<div class="roadmap-head"><h3>' + esc(chapter.roadmap.title) + '</h3><span class="roadmap-week">Three phases</span></div>' +
      '<ol class="roadmap">' + roadmap + "</ol>" +
      "</div>" +
      '<div class="targets-block reveal">' +
      '<div class="targets-head"><h3>' + esc(chapter.targets.title) + '</h3><span class="targets-note">' + esc(chapter.targets.note) + "</span></div>" +
      '<div class="targets">' + targets + "</div>" +
      "</div>" +
      "</div></section>"
    );
  }

  /* ------------------------------ hackathons ------------------------------ */

  function renderHackathons(chapter) {
    var cards = chapter.cards
      .map(function (card) {
        var media = "";
        if (card.images && card.images.length > 1) {
          media = carouselBlock(card.images, { label: card.title + " photos" });
        } else if (card.images && card.images.length) {
          var first = card.images[0];
          media =
            '<button type="button" class="hack-open" data-lightbox' +
            ' data-src="' + esc(first.src) + '" data-width="' + esc(first.width) + '" data-height="' + esc(first.height) + '"' +
            ' data-alt="' + esc(first.alt) + '" data-caption="' + esc(first.caption) + '"' +
            ' aria-label="Open photo: ' + esc(first.alt) + '">' + imgTag(first) + "</button>";
        } else {
          media = mediaPlaceholder("image", card.title + " photo placeholder");
        }
        return (
          '<article class="hack-card reveal">' +
          '<div class="hack-body">' +
          "<h3>" + esc(card.title) + "</h3>" +
          '<p class="hack-caption">' + esc(card.caption) + "</p>" +
          '<p class="hack-text">' + esc(card.text) + "</p>" +
          "</div>" +
          '<div class="hack-media">' + media + "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="chapter chapter--hackathons" id="' + esc(chapter.id) + '" aria-labelledby="' + esc(chapter.id) + '-title">' +
      '<div class="chapter-inner">' +
      chapterHead(chapter) +
      '<div class="hack-grid">' + cards + "</div>" +
      '<p class="hack-note">' + esc(chapter.note) + "</p>" +
      "</div></section>"
    );
  }

  /* --------------------------------- EAII --------------------------------- */

  function renderEaii(chapter) {
    var stepIcons = [ICONS.bulb, ICONS.gears, ICONS.box];
    var steps = chapter.steps
      .map(function (step, i) {
        return (
          '<div class="eaii-step">' +
          '<div class="eaii-step-icon">' + stepIcons[i] + "</div>" +
          '<div class="eaii-step-name">' + esc(step.name) + "</div>" +
          "</div>" +
          (i < chapter.steps.length - 1 ? '<div class="eaii-arrow" aria-hidden="true">\u2192</div>' : "")
        );
      })
      .join("");

    return (
      '<section class="chapter chapter--eaii" id="' + esc(chapter.id) + '" aria-labelledby="' + esc(chapter.id) + '-title">' +
      '<div class="chapter-inner">' +
      '<div class="chapter-layout">' +
      '<div class="chapter-main">' + chapterHead(chapter) + "</div>" +
      '<aside class="chapter-aside">' +
      '<div class="eaii-panel reveal">' +
      '<span class="eaii-selected">' + ICONS.seal + "Selected</span>" +
      '<div class="eaii-steps">' + steps + "</div>" +
      '<div class="eaii-facts">' +
      '<div class="eaii-fact"><span>Project</span><strong>' + esc(chapter.projectName) + "</strong></div>" +
      '<div class="eaii-fact"><span>Cohort details</span><strong>' + esc(chapter.cohortDetails) + "</strong></div>" +
      "</div>" +
      '<div class="eaii-image-placeholder">' + esc(chapter.imageNote) + "</div>" +
      "</div>" +
      "</aside>" +
      "</div>" +
      "</div></section>"
    );
  }

  /* ------------------------------ render all ------------------------------ */

  var chapterMount = mount("chapters");
  if (chapterMount) {
    var html = DATA.chapters
      .map(function (chapter) {
        switch (chapter.type) {
          case "event":
            return renderEvent(chapter);
          case "projects":
            return renderProjects(chapter);
          case "research":
            return renderResearch(chapter);
          case "hackathons":
            return renderHackathons(chapter);
          case "eaii":
            return renderEaii(chapter);
          default:
            return "";
        }
      })
      .join("");
    chapterMount.innerHTML = html;
  }

  /* -------------------------------- lightbox ------------------------------ */

  var lightbox = null;
  var lightboxImg = null;
  var lightboxCaption = null;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lightboxTrigger = null;

  function buildLightbox() {
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-label", "Photo viewer");
    lightbox.innerHTML =
      '<div class="lightbox-inner">' +
      '<div class="lightbox-stage">' +
      '<button type="button" class="lightbox-btn lightbox-close" aria-label="Close photo viewer">\u00d7</button>' +
      '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous photo">\u2039</button>' +
      '<img class="lightbox-img" alt="">' +
      '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next photo">\u203a</button>' +
      "</div>" +
      '<p class="lightbox-caption" aria-live="polite"></p>' +
      "</div>";
    var root = document.querySelector(".chapters-root") || document.body;
    root.appendChild(lightbox);
    lightboxImg = lightbox.querySelector(".lightbox-img");
    lightboxCaption = lightbox.querySelector(".lightbox-caption");

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
      showPhoto(lightboxIndex - 1);
    });
    lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
      showPhoto(lightboxIndex + 1);
    });

    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPhoto(lightboxIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(lightboxIndex + 1);
      }
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", function () {
      if (lightboxTrigger && document.contains(lightboxTrigger)) lightboxTrigger.focus();
      lightboxTrigger = null;
    });

    var touchStartX = null;
    lightbox.addEventListener(
      "touchstart",
      function (event) {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      function (event) {
        if (touchStartX === null) return;
        var delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) < 45) return;
        if (delta < 0) showPhoto(lightboxIndex + 1);
        else showPhoto(lightboxIndex - 1);
      },
      { passive: true }
    );
  }

  function showPhoto(index) {
    if (!lightboxItems.length) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    var item = lightboxItems[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxImg.width = item.width || "";
    lightboxImg.height = item.height || "";
    lightboxCaption.textContent = item.caption + "  " + (lightboxIndex + 1) + " / " + lightboxItems.length;
  }

  function openLightbox(trigger) {
    if (!lightbox) buildLightbox();
    lightboxTrigger = trigger;
    var scope = trigger.closest(".chapter, .latest-strip") || document;
    lightboxItems = Array.prototype.map.call(scope.querySelectorAll("[data-lightbox]"), function (el) {
      return {
        src: el.getAttribute("data-src"),
        alt: el.getAttribute("data-alt") || "",
        caption: el.getAttribute("data-caption") || "",
        width: el.getAttribute("data-width"),
        height: el.getAttribute("data-height")
      };
    });
    var index = Array.prototype.indexOf.call(scope.querySelectorAll("[data-lightbox]"), trigger);
    showPhoto(index < 0 ? 0 : index);
    lightbox.showModal();
    lightbox.querySelector(".lightbox-close").focus();
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-lightbox]");
    if (trigger) {
      event.preventDefault();
      openLightbox(trigger);
    }
  });

  /* -------------------------------- videos -------------------------------- */

  document.addEventListener("click", function (event) {
    var facade = event.target.closest(".video-facade");
    if (!facade) return;
    var id = facade.getAttribute("data-video-id");
    var title = facade.getAttribute("data-video-title") || "Video";
    if (!id) return;
    var frame = facade.parentElement;
    frame.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" ' +
      'title="' + esc(title) + '" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
      "allowfullscreen loading=\"lazy\"></iframe>";
    var iframe = frame.querySelector("iframe");
    if (iframe) iframe.focus();
  });

  /* --------------------------- fallback toggle ---------------------------- */

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-toggle-fallback]");
    if (!btn) return;
    var card = btn.closest(".project-card");
    if (!card) return;
    var on = card.classList.toggle("show-fallback");
    btn.textContent = on ? "Show live preview" : "Preview blocked?";
  });

  /* ------------------------------- carousels ------------------------------ */

  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = root.querySelectorAll(".carousel-slide");
    var dots = root.querySelectorAll(".carousel-dot");
    if (slides.length < 2) return;

    var index = 0;
    var timer = null;
    var interval = 4200;

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var on = i === index;
        slide.classList.toggle("is-active", on);
        slide.setAttribute("aria-hidden", on ? "false" : "true");
        slide.setAttribute("tabindex", on ? "0" : "-1");
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-pressed", i === index ? "true" : "false");
      });
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      if (reducedMotion) return;
      stop();
      timer = setInterval(function () {
        show(index + 1);
      }, interval);
    }

    dots.forEach(function (dot, i) {
      dot.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () {
        show(i);
        start();
      });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", function (event) {
      if (!root.contains(event.relatedTarget)) start();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) start();
            else stop();
          });
        },
        { threshold: 0.15 }
      ).observe(root);
    } else {
      start();
    }

    show(0);
  });

  /* -------------------------------- reveal -------------------------------- */

  var revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* -------------------------------- counters ------------------------------ */

  var counters = document.querySelectorAll("[data-count]");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    var start = null;
    var duration = 1300;
    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (reducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
    });
  } else {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.7 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* -------------------------------- parallax ------------------------------ */

  var backdrops = Array.prototype.slice.call(document.querySelectorAll(".chapter-bg"));
  var canParallax = !reducedMotion && backdrops.length > 0 && window.matchMedia("(min-width: 769px)").matches;

  if (canParallax) {
    var ticking = false;
    var applyParallax = function () {
      if (!canParallax) return;
      var vh = window.innerHeight;
      backdrops.forEach(function (img) {
        var media = img.closest(".chapter-media");
        if (!media) return;
        var rect = media.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        var offset = Math.max(-34, Math.min(34, (rect.top + rect.height / 2 - vh / 2) * -0.055));
        img.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(applyParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", function () {
      canParallax = window.matchMedia("(min-width: 769px)").matches;
      if (canParallax) applyParallax();
    });
    applyParallax();
  }

  /* -------------------------------- scrollspy ----------------------------- */

  var spyLinks = document.querySelectorAll("[data-spy]");
  if (spyLinks.length && "IntersectionObserver" in window) {
    var spyMap = {};
    spyLinks.forEach(function (link) {
      spyMap[link.getAttribute("data-spy")] = link;
    });
    var sections = Array.prototype.slice.call(document.querySelectorAll(".chapter[id]"));
    var spyTick = false;
    var updateSpy = function () {
      var marker = window.innerHeight * 0.42;
      var current = null;
      sections.forEach(function (section) {
        var rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) current = section.id;
      });
      spyLinks.forEach(function (link) {
        if (link.getAttribute("data-spy") === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      spyTick = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!spyTick) {
          window.requestAnimationFrame(updateSpy);
          spyTick = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateSpy);
    updateSpy();
  }
})();
