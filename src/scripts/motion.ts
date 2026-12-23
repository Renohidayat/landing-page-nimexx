import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initAnalytics } from './analytics';
import { cleanAnimeTitle, formatIndonesianViews } from '../data/ylnime';

gsap.registerPlugin(ScrollTrigger);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const DESK = '(min-width: 768px)';
const MOB = '(max-width: 767px)';

let lenis: Lenis | null = null;
let menuOpen = false;
let closeMenu = () => {};

/* ---------- infrastructure ---------- */

function initScroll() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function initAnchors() {
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const el = id.length > 1 ? $(id) : null;
      if (!el) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.4 });
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });
}

function initNav() {
  const nav = $('[data-nav]');
  if (!nav) return;
  const sync = (y: number) => {
    if (menuOpen) return;
    nav.style.transform = '';
    nav.classList.toggle('backdrop-blur-md', y > 24);
    nav.classList.toggle('bg-bg/85', y > 24);
    nav.classList.toggle('border-b', y > 24);
    nav.classList.toggle('border-ink/5', y > 24);
  };
  sync(scrollY);
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => sync(self.scroll()),
  });
}

function initMenu() {
  const nav = $('[data-nav]');
  const btn = $('[data-menu-toggle]');
  const sheet = $('[data-menu]');
  if (!btn || !sheet) return;
  const links = $$('[data-menu-link]', sheet);
  const setIcons = (open: boolean) => {
    $('[data-menu-icon-open]', btn)?.classList.toggle('hidden', open);
    $('[data-menu-icon-close]', btn)?.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.sr-only')!.textContent = open ? 'Tutup menu' : 'Buka menu';
  };
  const open = () => {
    menuOpen = true;
    gsap.killTweensOf([sheet, ...links]);
    if (nav) {
      nav.style.transform = '';
      nav.classList.remove('backdrop-blur-md', 'bg-bg/85', 'border-b', 'border-ink/5');
    }
    sheet.hidden = false;
    sheet.scrollTop = 0;
    document.documentElement.classList.add('overflow-hidden');
    document.body.classList.add('overflow-hidden');
    setIcons(true);
    lenis?.stop();
    gsap.fromTo(sheet, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduce ? 0 : 0.55, ease: 'expo.inOut' });
    gsap.fromTo(links, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: reduce ? 0 : 0.55, ease: 'expo.out', stagger: 0.04, delay: reduce ? 0 : 0.16 });
  };
  closeMenu = () => {
    if (!menuOpen) return;
    menuOpen = false;
    gsap.killTweensOf([sheet, ...links]);
    document.documentElement.classList.remove('overflow-hidden');
    document.body.classList.remove('overflow-hidden');
    setIcons(false);
    lenis?.start();
    if (nav) {
      const scrolled = scrollY > 24;
      nav.classList.toggle('backdrop-blur-md', scrolled);
      nav.classList.toggle('bg-bg/85', scrolled);
      nav.classList.toggle('border-b', scrolled);
      nav.classList.toggle('border-ink/5', scrolled);
    }
    gsap.to(sheet, {
      clipPath: 'inset(0 0 100% 0)', duration: reduce ? 0 : 0.4, ease: 'expo.inOut',
      onComplete: () => { if (!menuOpen) sheet.hidden = true; },
    });
  };
  btn.addEventListener('click', () => (menuOpen ? closeMenu() : open()));
  links.forEach((l) => l.addEventListener('click', () => closeMenu()));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  addEventListener('resize', () => { if (menuOpen && innerWidth >= 768) closeMenu(); });
}

/* ---------- typographic reveals ---------- */

function splitWords(el: HTMLElement) {
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent ?? '').split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.append(document.createTextNode(p));
          else {
            const s = document.createElement('span');
            s.className = 'w';
            s.textContent = p;
            frag.append(s);
          }
        });
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement && !child.classList.contains('inline-img')) {
        walk(child);
      }
    });
  };
  walk(el);
  return $$('.w, .inline-img', el);
}

function initSplits() {
  $$('[data-split]').forEach((el) => {
    const words = splitWords(el);
    el.style.visibility = 'visible';
    const now = el.hasAttribute('data-split-now');
    gsap.from(words, {
      yPercent: 60, opacity: 0, filter: 'blur(10px)',
      duration: 1.1, ease: 'expo.out', stagger: 0.055, delay: now ? 0.1 : 0,
      scrollTrigger: now ? undefined : { trigger: el, start: 'top 88%', once: true },
    });
  });
  $$('[data-fade]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 18 }, {
      opacity: 1, y: 0, duration: 1, ease: 'expo.out',
      delay: el.closest('#top') ? 1.1 : 0,
      scrollTrigger: el.closest('#top') ? undefined : { trigger: el, start: 'top 92%', once: true },
    });
  });
}

/* ---------- floating + parallax ---------- */

function initFloat() {
  $$('[data-bob]').forEach((el, i) => {
    gsap.to(el, { y: Number(el.dataset.bob) * 6, duration: 2.2 + (i % 4) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  $$('[data-speed]').forEach((el) => {
    const s = Number(el.dataset.speed) || 0;
    if (!s) return;
    gsap.fromTo(el, { y: -s * 240 }, { y: s * 240, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- sections ---------- */

function initHero() {
  const stage = $('[data-hero-stage]');
  if (!stage) return;
  const visible = () => $$('.fan-card', stage).filter((c) => c.offsetParent !== null);
  const pos = (c: HTMLElement) => {
    const W = c.offsetWidth;
    const t = Number(c.dataset.t);
    const k = innerWidth < 768 ? 0.5 : 0.62;
    return { x: t * k * W, y: t * t * 0.035 * W, rotation: t * 4.2 };
  };
  const cards = visible();
  const center = cards.find((c) => c.dataset.t === '0')!;
  const others = cards.filter((c) => c !== center);
  const W = center.offsetWidth;

  const tl = gsap.timeline({ delay: 0.15 });
  tl.fromTo(center, { x: W * 1.2, y: W * 0.9, rotation: 24, scale: 0.9, opacity: 0 }, { ...pos(center), scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' })
    .fromTo(others, { x: 0, y: 0, rotation: 0, opacity: 0, scale: 0.92 }, {
      x: (_i, c) => pos(c).x, y: (_i, c) => pos(c).y, rotation: (_i, c) => pos(c).rotation,
      opacity: 1, scale: 1, duration: 1.3, ease: 'expo.out', stagger: { each: 0.045, from: 'center' },
    }, 0.7)
    .fromTo($$('.bubble-pop', stage), { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2.2)', stagger: 0.12 }, 1.3);

  let activeCard: HTMLElement | null = null;
  const liftCard = (c: HTMLElement) => gsap.to(c, { y: pos(c).y - 20, rotation: 0, scale: 1.05, duration: 0.5, ease: 'expo.out' });
  const resetCard = (c: HTMLElement) => gsap.to(c, { ...pos(c), scale: 1, duration: 0.6, ease: 'expo.out' });

  if (matchMedia('(hover: hover)').matches) {
    cards.forEach((c) => {
      c.addEventListener('pointerenter', () => { if (!tl.isActive()) liftCard(c); });
      c.addEventListener('pointerleave', () => { if (!tl.isActive()) resetCard(c); });
    });
  } else {
    cards.forEach((c) => {
      c.addEventListener('click', (e) => {
        if (tl.isActive()) return;
        e.stopPropagation();
        if (activeCard === c) {
          resetCard(c);
          activeCard = null;
        } else {
          if (activeCard) resetCard(activeCard);
          activeCard = c;
          liftCard(c);
        }
      });
    });
    document.addEventListener('pointerdown', (e) => {
      if (activeCard && !(e.target as Element | null)?.closest('.fan-card')) {
        resetCard(activeCard);
        activeCard = null;
      }
    });
    addEventListener('scroll', () => {
      if (activeCard) {
        resetCard(activeCard);
        activeCard = null;
      }
    }, { passive: true });
  }
  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => {
      activeCard = null;
      visible().forEach((c) => gsap.set(c, { ...pos(c), opacity: 1, scale: 1 }));
    }, 150);
  });

  gsap.to(stage, { yPercent: -10, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
}

function initShowcase(mm: gsap.MatchMedia) {
  const sec = $('[data-showcase]');
  if (!sec) return;
  const cards = $$('[data-showcase-card]', sec);
  const animateCards = (isMob: boolean) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sec,
        start: 'top top',
        end: isMob ? '+=140%' : '+=180%',
        scrub: 0.8,
        pin: true,
        refreshPriority: 3,
        invalidateOnRefresh: true,
      },
    });
    tl.from(cards, {
      x: () => innerWidth * (isMob ? 0.85 : 0.7),
      y: isMob ? 70 : 120,
      rotation: 14,
      opacity: 0,
      stagger: 0.18,
      ease: 'power3.out',
      duration: 1,
    })
      .to(cards, { y: (i) => -i * (isMob ? 16 : 30), rotation: (i) => (i - 2) * 3, duration: 0.8, ease: 'none' }, '+=0.1')
      .to(cards, { x: (i) => (isMob ? -50 - i * 12 : -80 - i * 20), y: (i) => (isMob ? -120 - i * 35 : -200 - i * 60), opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power2.in' });
  };
  mm.add(DESK, () => animateCards(false));
  mm.add(MOB, () => animateCards(true));
}

function initPromoVideo() {
  const wrap = $('[data-promo-wrap]');
  const video = $<HTMLVideoElement>('[data-promo-video]', wrap ?? document);
  if (!wrap || !video) return;

  const progress = $('[data-promo-progress]', wrap);
  let isInView = false;
  let prefetched = false;

  const ensureLoaded = () => {
    if (prefetched) return;
    prefetched = true;
    video.preload = 'auto';
    if (video.readyState === 0) video.load();
  };

  const tryPlay = () => {
    ensureLoaded();
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (!video.muted) {
          video.muted = true;
          video.play().catch(() => {});
        }
      });
    }
  };

  video.addEventListener('click', () => {
    video.muted = !video.muted;
    if (video.paused) tryPlay();
  });

  video.addEventListener('timeupdate', () => {
    if (!progress || !video.duration) return;
    progress.style.transform = `scaleX(${Math.min(1, video.currentTime / video.duration)})`;
  });

  // Stage 1: silently buffer when user approaches the section so playback starts instantly
  const prefetchIO = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        ensureLoaded();
        prefetchIO.disconnect();
      }
    },
    { rootMargin: '500px 0px' },
  );
  prefetchIO.observe(wrap);

  // Stage 2: autoplay when visible, pause immediately when scrolled past
  const playIO = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isInView = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.35);
      if (isInView && !document.hidden && !reduce) {
        tryPlay();
      } else if (!isInView && !video.paused) {
        video.pause();
      }
    },
    { threshold: [0, 0.35] },
  );
  playIO.observe(wrap);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !video.paused) {
      video.pause();
    } else if (!document.hidden && isInView && !reduce) {
      tryPlay();
    }
  });
}

function initStreaming() {
  const wrap = $('[data-promo-wrap]');
  if (wrap) {
    gsap.from(wrap, {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: wrap, start: 'top 88%', once: true },
    });
  }
  const g = $('[data-genre-marquee]');
  if (g) gsap.to(g, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
}

function initManifesto() {
  const sec = $('[data-manifesto]');
  if (!sec) return;
  const words = splitWords($('[data-words]', sec)!);
  const cards = $$('[data-stack-card]', sec);
  const W = () => cards[0].offsetWidth;
  const desk = () => innerWidth >= 768;
  gsap.set(words, { opacity: 0.35 });
  const tl = gsap.timeline({
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=140%', scrub: 1, pin: true, refreshPriority: 2, invalidateOnRefresh: true },
  });
  tl.to(words, { opacity: 1, stagger: 0.035, ease: 'none', duration: 0.22 }, 0.05)
    .fromTo(cards, { x: 0, y: 0, scale: 1.05 }, {
      x: (i) => (i - 2) * W() * (desk() ? 0.82 : 0.6) + (desk() ? innerWidth * 0.16 : 0),
      y: () => sec.offsetHeight / 2 - W() * (desk() ? 0.62 : 0.72),
      rotation: (i) => (i - 2) * 7,
      scale: desk() ? 1 : 0.9,
      ease: 'power2.inOut', duration: 0.55, stagger: 0.03,
    }, 0);
  const total = words.length * 0.05 + 0.3;
  tl.to({}, { duration: Math.max(0, 1 - total) });
}

function initFeatures() {
  const sec = $('[data-features]');
  if (!sec) return;
  const btns = $$('[data-feature-btn]', sec);
  const details = $$('[data-feature-detail]', sec);
  const activate = (i: string) => {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.featureBtn === i)));
    details.forEach((d) => {
      const on = d.dataset.featureDetail === i;
      if (on && d.classList.contains('hidden')) {
        d.classList.remove('hidden');
        if (!reduce) gsap.fromTo(d, { opacity: 0, y: 8, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'expo.out' });
      } else if (!on) d.classList.add('hidden');
    });
  };
  btns.forEach((b) => {
    b.addEventListener('click', () => activate(b.dataset.featureBtn!));
    if (matchMedia('(hover: hover)').matches) b.addEventListener('pointerenter', () => activate(b.dataset.featureBtn!));
  });
  if (reduce) return;
  gsap.from($$('[data-feature-tile]', sec), {
    x: -180, y: -110, rotation: -14, opacity: 0, ease: 'power3.out', stagger: 0.06,
    scrollTrigger: { trigger: $('[data-feature-grid]', sec), start: 'top 95%', end: 'top 40%', scrub: 1 },
  });
  gsap.from($$('.feat-btn', sec), {
    y: 16, opacity: 0, duration: 0.55, ease: 'expo.out', stagger: 0.05, clearProps: 'transform,opacity',
    scrollTrigger: { trigger: sec, start: 'top 65%', once: true },
  });
}

function initCrowd() {
  const sec = $('[data-crowd]');
  if (!sec) return;
  gsap.from($$('[data-crowd-tile]', sec), {
    scale: 0, opacity: 0, rotation: () => gsap.utils.random(-25, 25), duration: 1, ease: 'back.out(1.6)',
    stagger: { each: 0.025, from: 'random' },
    scrollTrigger: { trigger: sec, start: 'top 70%', once: true },
  });
  $$('[data-crowd-band]', sec).forEach((b, i) => {
    gsap.fromTo(b, { xPercent: i ? -6 : 4 }, { xPercent: i ? 4 : -6, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function initRail() {
  const rail = $('[data-rail]');
  if (!rail) return;
  const step = () => (rail.firstElementChild as HTMLElement | null)?.offsetWidth ?? 220;
  $('[data-rail-prev]')?.addEventListener('click', () => rail.scrollBy({ left: -(step() + 16) * 2, behavior: 'smooth' }));
  $('[data-rail-next]')?.addEventListener('click', () => rail.scrollBy({ left: (step() + 16) * 2, behavior: 'smooth' }));
  const bar = $('[data-rail-bar]');
  const sync = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    if (bar) bar.style.translate = `${(max > 0 ? rail.scrollLeft / max : 0) * 300}% -1px`;
  };
  rail.addEventListener('scroll', sync, { passive: true });
  sync();
  if (reduce) return;
  gsap.from($$('[data-rail-item]', rail), {
    x: 80, opacity: 0, filter: 'blur(8px)', duration: 1.1, ease: 'expo.out', stagger: 0.07,
    scrollTrigger: { trigger: rail, start: 'top 85%', once: true },
  });
}

function initSpotlight() {
  const sec = $('[data-spot]');
  if (!sec) return;
  const hero = $('[data-spot-hero]', sec)!;
  const tiles = $$('[data-spot-tile]', sec);
  const desk = () => innerWidth >= 768;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=110%', scrub: 1, pin: true, refreshPriority: 1, invalidateOnRefresh: true },
  });
  tl.fromTo(hero, { scale: () => (desk() ? 2.4 : 1.9) }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo(tiles, {
      x: (_i, t: HTMLElement) => Number(t.dataset.col) * (desk() ? 70 : 30),
      y: (_i, t: HTMLElement) => Number(t.dataset.row) * (desk() ? 60 : 50),
      scale: 0.82,
    }, { x: 0, y: 0, scale: 1, ease: 'power2.inOut', duration: 1 }, 0);
}

function initApk() {
  const cards = $$('[data-apk-card]');
  if (!cards.length) return;
  gsap.from(cards, {
    y: 90, rotation: (i) => (i - 1) * -14, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1,
    scrollTrigger: { trigger: '[data-apk]', start: 'top 80%', once: true },
  });
}

function initMarquee() {
  const m = $('[data-marquee]');
  if (m) {
    const tw = gsap.to(m, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: m, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        gsap.to(tw, { timeScale: Math.sign(v || 1) * (1 + Math.min(Math.abs(v) / 300, 5)), duration: 0.2, overwrite: true });
        gsap.to(tw, { timeScale: 1, duration: 1.2, delay: 0.2, ease: 'power2.out' });
      },
    });
  }
  const zone = $('[data-drop-zone]');
  if (zone) {
    gsap.from($$('[data-drop]', zone), {
      y: () => -zone.offsetHeight, rotation: () => gsap.utils.random(-120, 120), duration: 1.5, ease: 'bounce.out',
      stagger: { each: 0.07, from: 'random' },
      scrollTrigger: { trigger: zone, start: 'top 70%', once: true },
    });
  }
}

function initClosing() {
  $$('[data-closing]').forEach((card) => {
    const img = $('[data-closing-img]', card);
    if (img) gsap.to(img, { scale: 1, yPercent: -4, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function initWordmark() {
  const wm = $('[data-wordmark]');
  if (!wm) return;
  gsap.from(wm.children, { yPercent: 100, duration: 1.2, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: wm, start: 'top 95%', once: true } });
}

/* ---------- realtime YLnime popular anime ---------- */

async function initRealtimePopular() {
  if (!$('[data-ylnime-hero-anime], [data-ylnime-rail-item], [data-ylnime-spot-top-img], [data-ylnime-spot-anime]')) return;
  try {
    const res = await fetch('https://ylnime-api.vercel.app/api/v1/popular?period=week');
    if (!res.ok) return;
    const json = (await res.json()) as {
      data?: Array<{ title?: string; thumb?: string; rank?: number; views?: string }>;
    };
    const list = (json?.data ?? []).filter((a) => a && a.title && a.thumb);
    if (!list.length) return;

    $$<HTMLImageElement>('[data-ylnime-hero-anime]').forEach((img) => {
      const idx = Number(img.dataset.ylnimeHeroAnime);
      const item = list[idx];
      if (!item) return;
      const cleanTitle = cleanAnimeTitle(item.title!);
      img.src = item.thumb!;
      img.alt = `Poster anime ${cleanTitle}`;
    });

    $$('[data-ylnime-rail-item]').forEach((el) => {
      const idx = Number(el.dataset.ylnimeRailItem);
      const item = list[idx];
      if (!item) return;
      const cleanTitle = cleanAnimeTitle(item.title!);
      const viewsLabel = formatIndonesianViews(item.views ?? '');
      const img = $<HTMLImageElement>('[data-ylnime-rail-img]', el);
      const title = $('[data-ylnime-rail-title]', el);
      const meta = $('[data-ylnime-rail-meta]', el);
      if (img) {
        img.src = item.thumb!;
        img.alt = `Poster anime ${cleanTitle}`;
      }
      if (title) title.textContent = cleanTitle;
      if (meta) meta.textContent = viewsLabel ? `#${item.rank ?? idx + 1} Terpopuler · ${viewsLabel}` : `#${item.rank ?? idx + 1} Terpopuler`;
    });

    const top = list[0];
    if (top) {
      const cleanTopTitle = cleanAnimeTitle(top.title!);
      const topViewsLabel = formatIndonesianViews(top.views ?? '');
      const topImg = $<HTMLImageElement>('[data-ylnime-spot-top-img]');
      const topViews = $('[data-ylnime-spot-top-views]');
      const topTitle = $('[data-ylnime-spot-top-title]');
      if (topImg) {
        topImg.src = top.thumb!;
        topImg.alt = `Poster anime ${cleanTopTitle}`;
      }
      if (topViews && topViewsLabel) topViews.textContent = topViewsLabel;
      if (topTitle) topTitle.textContent = cleanTopTitle;
    }

    $$<HTMLImageElement>('[data-ylnime-spot-anime]').forEach((img) => {
      const idx = Number(img.dataset.ylnimeSpotAnime);
      const item = list[idx % list.length];
      if (!item) return;
      img.src = item.thumb!;
    });
  } catch {
    // Keep pre-rendered popular anime fallback on network errors
  }
}

/* ---------- boot ---------- */

initAnalytics();
initRealtimePopular();
initScroll();
initNav();
initMenu();
initAnchors();
initFeatures();
initPromoVideo();

if (reduce) {
  initRail();
  $$('[data-split]').forEach((el) => (el.style.visibility = 'visible'));
} else {
  const mm = gsap.matchMedia();
  initSplits();
  initHero();
  initShowcase(mm);
  initStreaming();
  initManifesto();
  initCrowd();
  initRail();
  initSpotlight();
  initApk();
  initMarquee();
  initClosing();
  initWordmark();
  initFloat();
  ScrollTrigger.sort();
  addEventListener('load', () => ScrollTrigger.refresh());
}
