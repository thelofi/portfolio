/* ==========================================================================
   AGASH.M Portfolio — Interactive Logic
   Zero dependencies, 60fps micro-interactions, accessible keyboard handling
   ========================================================================== */

(() => {
  'use strict';

  // --- Project Archive Data (easy to customize!) ---
  const PROJECTS = {
    'midnight-tourer': {
      title: 'Midnight Tourer',
      category: 'VIDEO EDITING · COMMERCIAL CUT',
      year: '2026',
      image: 'assets/work-video-1.jpg',
      isMotion: true,
      durationSec: 134,
      client: 'Veloce Motors Concept',
      role: 'Lead Editor & Colorist',
      tools: 'DaVinci Resolve · Premiere Pro · After Effects',
      outcome: '1.4M organic views across launch week',
      description:
        'A nocturnal automotive launch cut paced around crisp L-cuts and rhythmic transitions. Graded in DaVinci Resolve with custom teal-slate shadows, halation on wet asphalt reflections, and warm amber taillight roll-off.'
    },
    'kanso-atelier': {
      title: 'Kanso Atelier',
      category: 'WEB DESIGN · E-COMMERCE FLAGSHIP',
      year: '2026',
      image: 'assets/work-web-1.jpg',
      isMotion: false,
      durationSec: 45,
      client: 'Kanso Architectural Studio',
      role: 'Art Direction, UI/UX & Frontend',
      tools: 'Figma · HTML / CSS / JS · Motion Systems',
      outcome: '+38% session depth & 2.4× inquiries',
      description:
        'A quiet, gallery-grade web flagship combining monochrome architectural photography, generous editorial spacing, and whisper-smooth page transitions designed to elevate luxury garment storytelling.'
    },
    'solstice-monolith': {
      title: 'Solstice Monolith',
      category: 'VIDEO EDITING · FASHION FILM',
      year: '2026',
      image: 'assets/work-video-2.jpg',
      isMotion: true,
      durationSec: 92,
      client: 'Maison Solenne',
      role: 'Editing, Pacing & Film Emulation Grade',
      tools: 'DaVinci Resolve · Kodak 2383 LUT · Premiere Pro',
      outcome: 'Featured in 3 editorial film showcases',
      description:
        'An atmospheric fashion short cut with deliberate pacing inside a brutalist gallery space. Color-graded with soft highlight bloom and rich Kodak 2383 print contrast to preserve every sculpted shadow.'
    },
    'nocturne-audio': {
      title: 'Nocturne Audio',
      category: 'WEB DESIGN · DIGITAL EXPERIENCE',
      year: '2025',
      image: 'assets/work-web-2.jpg',
      isMotion: false,
      durationSec: 60,
      client: 'Nocturne Sound Lab',
      role: 'Brand System, UI Design & Development',
      tools: 'Figma · React · Web Animations API',
      outcome: 'Complete label & roster relaunch in 4 weeks',
      description:
        'A tactile dark-mode hub for an independent music label and creative agency. Built around bold geometric grids, warm bone-on-obsidian typography, and instant track preview interactions.'
    },
    'amber-refraction': {
      title: 'Amber Refraction',
      category: 'MOTION DESIGN · TITLE SEQUENCE',
      year: '2025',
      image: 'assets/work-motion-1.jpg',
      isMotion: true,
      durationSec: 54,
      client: 'Forma Design Summit',
      role: 'Motion Direction, 3D Lookdev & Compositing',
      tools: 'Blender · After Effects · DaVinci Resolve',
      outcome: 'Mainstage opening sequence (4K 60fps)',
      description:
        'An abstract refractive opening title package exploring ribbed glass caustics, brushed obsidian chrome, and warm tungsten rim light crafted for a 4K stage reveal.'
    }
  };

  // --- Workflow Stages for Interactive NLE Timeline ---
  const WORKFLOW_STAGES = [
    {
      step: 'ACT 01 / 04 — 00:00 → 00:15',
      tc: '00:00:08:12',
      playheadPercent: 10,
      title: 'Brief, Mood & Creative Direction',
      desc: 'We clarify the audience, visual references, tone, and conversion or story goals. You receive a crisp creative treatment with typography, pacing, and color direction before a single frame or pixel is committed.'
    },
    {
      step: 'ACT 02 / 04 — 00:15 → 00:30',
      tc: '00:00:22:06',
      playheadPercent: 35,
      title: 'Wireframe Architecture & Rough Assembly',
      desc: 'For web projects, we map responsive layouts and interactive flows in Figma. For film, I build the narrative spine with rhythmic selects, visual pacing, and tight scene structure.'
    },
    {
      step: 'ACT 03 / 04 — 00:30 → 00:45',
      tc: '00:00:38:19',
      playheadPercent: 61,
      title: 'Motion Polish & Color Grade',
      desc: 'This is where the piece comes alive: fluid micro-interactions and responsive frontend craft on web; custom DaVinci color grading, title graphics, and visual finishing on video.'
    },
    {
      step: 'ACT 04 / 04 — 00:45 → 01:00',
      tc: '00:00:54:02',
      playheadPercent: 86,
      title: 'Final QA, Master Delivery & Launch',
      desc: 'Cross-device performance sweeps, SEO hygiene, and crisp handover — or platform-optimized 4K masters, vertical social cutdowns, and clean archived project files ready for launch.'
    }
  ];

  // --- Showreel Chapters ---
  const REEL_CHAPTERS = [
    { label: '01 / COMMERCIAL CUT', title: 'Midnight Tourer', img: 'assets/work-video-1.jpg', tc: '00:00:14' },
    { label: '02 / WEB FLAGSHIP', title: 'Kanso Atelier', img: 'assets/work-web-1.jpg', tc: '00:00:42' },
    { label: '03 / FASHION FILM', title: 'Solstice Monolith', img: 'assets/work-video-2.jpg', tc: '00:01:09' },
    { label: '04 / TITLE SEQUENCE', title: 'Amber Refraction', img: 'assets/work-motion-1.jpg', tc: '00:01:36' }
  ];

  // Helper: format seconds to MM:SS
  const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `00:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // --- 1. Persistent Header & Scroll Progress ---
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 36);
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (y / docHeight) * 100)}%`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- 2. Live 24fps Studio Timecode in Header ---
  const tcEl = document.getElementById('live-timecode');
  if (tcEl) {
    let frame = 0;
    const start = Date.now();
    setInterval(() => {
      const now = new Date();
      const elapsedSec = Math.floor((Date.now() - start) / 1000);
      frame = (frame + 1) % 24;
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      const ff = String((frame + elapsedSec) % 24).padStart(2, '0');
      tcEl.textContent = `${hh}:${mm}:${ss}:${ff}`;
    }, 1000 / 12);
  }

  // --- 3. Mobile Menu Drawer ---
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const setMenuOpen = (open) => {
    menuToggle?.classList.toggle('open', open);
    mobileMenu?.classList.toggle('open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => {
    setMenuOpen(!mobileMenu?.classList.contains('open'));
  });
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // --- 4. Scroll Reveal Observer ---
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // --- 5. Custom Magnetic Cursor (Desktop Fine Pointer) ---
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const label = document.querySelector('.cursor-label');
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add('cursor-active');
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-active');
    });

    const animateCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (label) label.textContent = el.getAttribute('data-cursor') || '';
        document.body.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });
  }

  // --- 6. Hero Viewfinder 3D Subtle Tilt ---
  const tiltCard = document.getElementById('heroTiltCard');
  if (tiltCard && isFinePointer) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 7}deg)`;
    });
    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = '';
    });
  }

  // --- 7. Portfolio Filter Tabs ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      workCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        // Keep full-width hero span only when viewing All
        if (card.dataset.project === 'midnight-tourer') {
          card.classList.toggle('work-card-featured', filter === 'all');
        }
      });
    });
  });

  // --- 8. Case Study Lightbox Modal with Interactive Preview Scrubber ---
  const projectModal = document.getElementById('projectModal');
  const closeProjectBtn = document.getElementById('closeProjectModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalDesc = document.getElementById('modalDesc');
  const modalClient = document.getElementById('modalClient');
  const modalRole = document.getElementById('modalRole');
  const modalTools = document.getElementById('modalTools');
  const modalOutcome = document.getElementById('modalOutcome');
  const modalPlayerBar = document.getElementById('modalPlayerBar');
  const modalPlayBtn = document.getElementById('modalPlayBtn');
  const modalTrack = document.getElementById('modalTrack');
  const modalProgress = document.getElementById('modalProgress');
  const modalTimecode = document.getElementById('modalTimecode');

  let modalTimer = null;
  let modalPlaying = true;
  let modalElapsed = 0;
  let modalDuration = 60;

  const stopModalTimer = () => {
    if (modalTimer) clearInterval(modalTimer);
    modalTimer = null;
  };

  const renderModalProgress = () => {
    const pct = Math.min(100, (modalElapsed / modalDuration) * 100);
    if (modalProgress) modalProgress.style.width = `${pct}%`;
    if (modalTimecode) modalTimecode.textContent = formatTime(modalElapsed);
  };

  const startModalTimer = () => {
    stopModalTimer();
    modalTimer = setInterval(() => {
      if (!modalPlaying) return;
      modalElapsed += 0.2;
      if (modalElapsed >= modalDuration) modalElapsed = 0;
      renderModalProgress();
    }, 200);
  };

  const openProjectModal = (key) => {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalYear.textContent = data.year;
    modalDesc.textContent = data.description;
    modalClient.textContent = data.client;
    modalRole.textContent = data.role;
    modalTools.textContent = data.tools;
    modalOutcome.textContent = data.outcome;

    modalDuration = data.durationSec;
    modalElapsed = 0;
    modalPlaying = data.isMotion;
    modalPlayerBar.style.display = data.isMotion ? 'flex' : 'none';
    modalImage.classList.toggle('is-playing', data.isMotion);
    modalPlayBtn.textContent = 'PAUSE';
    renderModalProgress();
    if (data.isMotion) startModalTimer();

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    stopModalTimer();
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    modalImage.classList.remove('is-playing');
    document.body.style.overflow = '';
  };

  workCards.forEach((card) => {
    const trigger = () => openProjectModal(card.dataset.project);
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  modalPlayBtn?.addEventListener('click', () => {
    modalPlaying = !modalPlaying;
    modalPlayBtn.textContent = modalPlaying ? 'PAUSE' : 'PLAY';
    modalImage.classList.toggle('is-playing', modalPlaying);
  });

  modalTrack?.addEventListener('click', (e) => {
    const rect = modalTrack.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    modalElapsed = ratio * modalDuration;
    renderModalProgress();
  });

  closeProjectBtn?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // --- 9. Interactive Showreel Theater Modal ---
  const showreelModal = document.getElementById('showreelModal');
  const openShowreelBtn = document.getElementById('openShowreelBtn');
  const closeShowreelBtn = document.getElementById('closeShowreelModal');
  const reelFrameImg = document.getElementById('reelFrameImg');
  const reelChapterLabel = document.getElementById('reelChapterLabel');
  const reelChapterTitle = document.getElementById('reelChapterTitle');
  const reelTimecode = document.getElementById('reelTimecode');
  const reelPlayPause = document.getElementById('reelPlayPause');
  const reelChapBtns = document.querySelectorAll('.reel-chap');

  let reelIndex = 0;
  let reelPlaying = true;
  let reelInterval = null;

  const setReelChapter = (idx) => {
    reelIndex = (idx + REEL_CHAPTERS.length) % REEL_CHAPTERS.length;
    const chap = REEL_CHAPTERS[reelIndex];
    reelFrameImg.style.opacity = '0.35';
    setTimeout(() => {
      reelFrameImg.src = chap.img;
      reelFrameImg.style.opacity = '1';
    }, 160);
    reelChapterLabel.textContent = chap.label;
    reelChapterTitle.textContent = chap.title;
    reelTimecode.textContent = chap.tc;
    reelChapBtns.forEach((b, i) => b.classList.toggle('active', i === reelIndex));
  };

  const stopReelLoop = () => {
    if (reelInterval) clearInterval(reelInterval);
    reelInterval = null;
  };

  const startReelLoop = () => {
    stopReelLoop();
    reelInterval = setInterval(() => {
      if (reelPlaying) setReelChapter(reelIndex + 1);
    }, 3600);
  };

  const openShowreel = () => {
    if (!showreelModal) return;
    reelPlaying = true;
    reelPlayPause.textContent = 'PAUSE';
    reelFrameImg.classList.add('is-playing');
    setReelChapter(0);
    startReelLoop();
    showreelModal.classList.add('open');
    showreelModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeShowreel = () => {
    if (!showreelModal) return;
    stopReelLoop();
    showreelModal.classList.remove('open');
    showreelModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openShowreelBtn?.addEventListener('click', openShowreel);
  tiltCard?.addEventListener('click', openShowreel);
  tiltCard?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openShowreel();
    }
  });
  closeShowreelBtn?.addEventListener('click', closeShowreel);
  showreelModal?.addEventListener('click', (e) => {
    if (e.target === showreelModal) closeShowreel();
  });

  reelPlayPause?.addEventListener('click', () => {
    reelPlaying = !reelPlaying;
    reelPlayPause.textContent = reelPlaying ? 'PAUSE' : 'PLAY';
    reelFrameImg.classList.toggle('is-playing', reelPlaying);
  });

  reelChapBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setReelChapter(Number(btn.dataset.index));
      startReelLoop();
    });
  });

  // Escape & Space keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal?.classList.contains('open')) closeProjectModal();
      if (showreelModal?.classList.contains('open')) closeShowreel();
      if (mobileMenu?.classList.contains('open')) setMenuOpen(false);
    }
    if (e.key === ' ' && showreelModal?.classList.contains('open') && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      reelPlayPause?.click();
    }
  });

  // --- 10. Interactive NLE Timeline Process Switcher ---
  const clipBtns = document.querySelectorAll('.clip[data-stage]');
  const nlePlayhead = document.getElementById('nlePlayhead');
  const nleTimecode = document.getElementById('nleTimecode');
  const stageStep = document.getElementById('stageStep');
  const stageTitle = document.getElementById('stageTitle');
  const stageDesc = document.getElementById('stageDesc');

  const setWorkflowStage = (idx) => {
    const stage = WORKFLOW_STAGES[idx];
    if (!stage) return;
    clipBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (nlePlayhead) {
      nlePlayhead.style.left = `calc(1.35rem + 78px + ${stage.playheadPercent}%)`;
    }
    if (nleTimecode) nleTimecode.textContent = stage.tc;
    if (stageStep) stageStep.textContent = stage.step;
    if (stageTitle) stageTitle.textContent = stage.title;
    if (stageDesc) stageDesc.textContent = stage.desc;
  };

  clipBtns.forEach((btn) => {
    btn.addEventListener('click', () => setWorkflowStage(Number(btn.dataset.stage)));
  });

  // --- 11. Discipline CTA Pre-selection & Scope Pills ---
  const scopePills = document.querySelectorAll('.scope-pill');
  const scopeInput = document.getElementById('projectScope');

  const setScope = (val) => {
    scopePills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.value === val);
    });
    if (scopeInput) scopeInput.value = val;
  };

  scopePills.forEach((pill) => {
    pill.addEventListener('click', () => setScope(pill.dataset.value));
  });

  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      setScope(link.getAttribute('data-select-service'));
    });
  });

  // --- 12. Copy Email Button ---
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = 'hello@agashm.studio';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'COPIED ✓';
    } catch {
      copyBtn.textContent = email;
    }
    setTimeout(() => {
      copyBtn.textContent = 'COPY';
    }, 2200);
  });

  // --- 13. Contact Form Validation & Realistic Feedback ---
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim();
    const email = document.getElementById('senderEmail')?.value.trim();
    const brief = document.getElementById('projectBrief')?.value.trim();
    const scope = scopeInput?.value || 'Web Design';

    if (!name || !email || !brief || !email.includes('@')) {
      formStatus.textContent = 'PLEASE FILL OUT ALL FIELDS WITH A VALID EMAIL.';
      return;
    }

    submitBtn.disabled = true;
    formStatus.textContent = 'DISPATCHING BRIEF...';

    setTimeout(() => {
      formStatus.textContent = `THANK YOU, ${name.toUpperCase()}. YOUR ${scope.toUpperCase()} BRIEF IS READY — AGASH.M WILL REPLY WITHIN 24H.`;
      contactForm.reset();
      setScope('Web Design');
      submitBtn.disabled = false;
    }, 700);
  });
})();
