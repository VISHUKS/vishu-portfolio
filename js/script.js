/* ==========================================================================
   Vishu Kumar Singh - 2026 Portfolio Interactive Controller
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Scroll Progress, Navbar State & Back to Top
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrollY > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollY > 420);

    if (scrollProgress) {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, (scrollY / total) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    let current = '';
    sections.forEach((sec) => {
      if (scrollY >= sec.offsetTop - 160) {
        current = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Nav Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 5. Interactive Hero API Console
  const terminalTabs = document.querySelectorAll('.terminal-tab');
  const terminalCodeBlock = document.getElementById('terminalCodeBlock');
  const terminalStatusCode = document.getElementById('terminalStatusCode');
  const terminalMeta = document.getElementById('terminalMeta');
  const btnCopyApi = document.getElementById('btnCopyApi');

  const apiPayloads = {
    profile: {
      meta: 'Laravel 11.x • PHP 8.x • 14ms',
      raw: `{
  "developer": "Vishu Kumar Singh",
  "role": "Laravel Backend Developer",
  "experience": "8 Months Production",
  "company": "D2Web Solution Pvt.Ltd",
  "status": "Available for Backend Roles"
}`,
      html: `<span class="token-punct">{</span>
  <span class="token-key">"developer"</span><span class="token-punct">:</span> <span class="token-string">"Vishu Kumar Singh"</span><span class="token-punct">,</span>
  <span class="token-key">"role"</span><span class="token-punct">:</span> <span class="token-string">"Laravel Backend Developer"</span><span class="token-punct">,</span>
  <span class="token-key">"experience"</span><span class="token-punct">:</span> <span class="token-string">"8 Months Production"</span><span class="token-punct">,</span>
  <span class="token-key">"company"</span><span class="token-punct">:</span> <span class="token-string">"D2Web Solution Pvt.Ltd"</span><span class="token-punct">,</span>
  <span class="token-key">"status"</span><span class="token-punct">:</span> <span class="token-string status-ready">"Available for Backend Roles"</span>
<span class="token-punct">}</span>`,
    },
    stack: {
      meta: 'Eloquent ORM • RBAC • 11ms',
      raw: `{
  "language": "PHP 8.x",
  "framework": "Laravel",
  "database": "MySQL",
  "api_style": "RESTful JSON",
  "tools": ["Postman", "Git", "GitHub", "Composer"]
}`,
      html: `<span class="token-punct">{</span>
  <span class="token-key">"language"</span><span class="token-punct">:</span> <span class="token-string">"PHP 8.x"</span><span class="token-punct">,</span>
  <span class="token-key">"framework"</span><span class="token-punct">:</span> <span class="token-string">"Laravel"</span><span class="token-punct">,</span>
  <span class="token-key">"database"</span><span class="token-punct">:</span> <span class="token-string">"MySQL"</span><span class="token-punct">,</span>
  <span class="token-key">"api_style"</span><span class="token-punct">:</span> <span class="token-string">"RESTful JSON"</span><span class="token-punct">,</span>
  <span class="token-key">"tools"</span><span class="token-punct">:</span> <span class="token-punct">[</span><span class="token-string">"Postman"</span><span class="token-punct">,</span> <span class="token-string">"Git"</span><span class="token-punct">,</span> <span class="token-string">"GitHub"</span><span class="token-punct">,</span> <span class="token-string">"Composer"</span><span class="token-punct">]</span>
<span class="token-punct">}</span>`,
    },
    metrics: {
      meta: 'Production Systems • 9ms',
      raw: `{
  "live_projects": ["GoldRupee", "RankThirty"],
  "endpoints_shipped": 15,
  "auth_rbac": true,
  "postman_verified": true
}`,
      html: `<span class="token-punct">{</span>
  <span class="token-key">"live_projects"</span><span class="token-punct">:</span> <span class="token-punct">[</span><span class="token-string">"GoldRupee"</span><span class="token-punct">,</span> <span class="token-string">"RankThirty"</span><span class="token-punct">]</span><span class="token-punct">,</span>
  <span class="token-key">"endpoints_shipped"</span><span class="token-punct">:</span> <span class="token-number">15</span><span class="token-punct">,</span>
  <span class="token-key">"auth_rbac"</span><span class="token-punct">:</span> <span class="token-bool">true</span><span class="token-punct">,</span>
  <span class="token-key">"postman_verified"</span><span class="token-punct">:</span> <span class="token-bool">true</span>
<span class="token-punct">}</span>`,
    },
  };

  let activeTab = 'profile';
  let showCurl = false;

  const renderConsole = () => {
    const item = apiPayloads[activeTab];
    if (!item || !terminalCodeBlock) return;
    if (showCurl) {
      const cmd = `curl -X GET https://api.vishu.dev/v1/${activeTab} \\\n  -H "Accept: application/json"`;
      terminalCodeBlock.innerHTML = `<span class="token-key">$</span> <span class="token-string">${cmd}</span>`;
    } else {
      terminalCodeBlock.innerHTML = item.html;
    }
    if (terminalMeta) terminalMeta.textContent = item.meta;
    if (terminalStatusCode) terminalStatusCode.textContent = '200 OK';
  };

  terminalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tab;
      if (!apiPayloads[key]) return;
      activeTab = key;

      terminalTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderConsole();
    });
  });

  const btnToggleCurl = document.getElementById('btnToggleCurl');
  if (btnToggleCurl) {
    btnToggleCurl.addEventListener('click', () => {
      showCurl = !showCurl;
      btnToggleCurl.classList.toggle('active', showCurl);
      renderConsole();
    });
  }

  const btnSendRequest = document.getElementById('btnSendRequest');
  const consoleBody = document.querySelector('.console-body');
  if (btnSendRequest) {
    btnSendRequest.addEventListener('click', () => {
      showCurl = false;
      btnToggleCurl?.classList.remove('active');
      const ms = Math.floor(Math.random() * 8) + 8;
      if (terminalStatusCode) terminalStatusCode.textContent = 'Fetching...';
      setTimeout(() => {
        renderConsole();
        if (terminalMeta) terminalMeta.textContent = `Laravel 11.x • PHP 8.x • ${ms}ms`;
        if (consoleBody) {
          consoleBody.classList.remove('flash');
          void consoleBody.offsetWidth;
          consoleBody.classList.add('flash');
        }
      }, 180);
    });
  }

  if (btnCopyApi) {
    btnCopyApi.addEventListener('click', () => {
      const payload = apiPayloads[activeTab]?.raw || '';
      navigator.clipboard?.writeText(payload).then(() => {
        const span = btnCopyApi.querySelector('.copy-text');
        if (span) {
          span.textContent = 'Copied!';
          setTimeout(() => (span.textContent = 'Copy JSON'), 1800);
        }
      });
    });
  }

  // 6. Copy Email Button
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const btnCopyEmailText = document.getElementById('btnCopyEmailText');
  if (btnCopyEmail && btnCopyEmailText) {
    btnCopyEmail.addEventListener('click', () => {
      const email = btnCopyEmail.dataset.email || 'vishuksingh121@gmail.com';
      navigator.clipboard?.writeText(email).then(() => {
        btnCopyEmail.classList.add('copied');
        btnCopyEmailText.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          btnCopyEmail.classList.remove('copied');
          btnCopyEmailText.textContent = 'Copy Email';
        }, 2200);
      });
    });
  }

  // 6b. Command Palette (Ctrl+K / Cmd+K)
  const cmdTrigger = document.getElementById('cmdTrigger');
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const cmdClose = document.getElementById('cmdClose');

  const commands = [
    { label: 'Go to Overview (About)', hint: '#about', run: () => location.hash = '#about' },
    { label: 'Go to Tech Stack & Skills', hint: '#skills', run: () => location.hash = '#skills' },
    { label: 'Go to Work Experience', hint: '#experience', run: () => location.hash = '#experience' },
    { label: 'Go to Production Projects', hint: '#projects', run: () => location.hash = '#projects' },
    { label: 'Go to Backend Expertise', hint: '#expertise', run: () => location.hash = '#expertise' },
    { label: 'Copy Email (vishuksingh121@gmail.com)', hint: 'Action', run: () => btnCopyEmail?.click() },
    { label: 'Download Resume (PDF)', hint: 'External', run: () => window.open('assets/docs/Vishu_Kumar_Singh_CV.pdf', '_blank') },
    { label: 'Visit GoldRupee (goldrupee.in)', hint: 'Live', run: () => window.open('https://goldrupee.in/', '_blank') },
    { label: 'Visit RankThirty (rankthirty.com)', hint: 'Live', run: () => window.open('https://rankthirty.com/', '_blank') },
    { label: 'Open LinkedIn Profile', hint: 'Social', run: () => window.open('https://www.linkedin.com/in/vishu-kumar-singh', '_blank') },
  ];

  const renderCommands = (filter = '') => {
    if (!cmdList) return;
    const q = filter.trim().toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdList.innerHTML = '';
    filtered.forEach((cmd) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item';
      btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-hint">${cmd.hint}</span>`;
      btn.addEventListener('click', () => {
        closeCmd();
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  };

  const openCmd = () => {
    if (!cmdBackdrop) return;
    cmdBackdrop.hidden = false;
    renderCommands('');
    if (cmdInput) {
      cmdInput.value = '';
      setTimeout(() => cmdInput.focus(), 20);
    }
  };

  const closeCmd = () => {
    if (cmdBackdrop) cmdBackdrop.hidden = true;
  };

  cmdTrigger?.addEventListener('click', openCmd);
  cmdClose?.addEventListener('click', closeCmd);
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });
  cmdInput?.addEventListener('input', (e) => renderCommands(e.target.value));

  // 6c. Project Preview Lightbox
  const imageLightbox = document.getElementById('imageLightbox');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxUrl = document.getElementById('lightboxUrl');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxVisitLink = document.getElementById('lightboxVisitLink');
  const lightboxClose = document.getElementById('lightboxClose');

  let lastFocusedEl = null;

  const openLightbox = (previewEl) => {
    if (!imageLightbox || !previewEl) return;
    const imgEl = previewEl.querySelector('[data-preview-img]');
    const urlEl = previewEl.querySelector('[data-preview-url]');
    const captionEl = previewEl.querySelector('[data-preview-caption]');
    const projectTitle = previewEl.dataset.projectTitle || 'Project Preview';
    const liveUrl = previewEl.dataset.liveUrl || '#';

    if (lightboxTitle) lightboxTitle.textContent = projectTitle;
    if (lightboxUrl) lightboxUrl.textContent = urlEl?.textContent.trim() || '';
    if (lightboxImg && imgEl) {
      lightboxImg.src = imgEl.getAttribute('src') || '';
      lightboxImg.alt = imgEl.alt || projectTitle;
    }
    if (lightboxCaption) lightboxCaption.textContent = captionEl?.textContent.replace(/\s+/g, ' ').trim() || '';
    if (lightboxVisitLink) lightboxVisitLink.href = liveUrl;

    lastFocusedEl = document.activeElement;
    imageLightbox.hidden = false;
    imageLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => lightboxClose?.focus(), 20);
  };

  const closeLightbox = () => {
    if (!imageLightbox) return;
    imageLightbox.hidden = true;
    imageLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocusedEl?.focus?.();
  };

  document.querySelectorAll('[data-project-preview]').forEach((previewEl) => {
    previewEl.querySelectorAll('[data-lightbox-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(previewEl));
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  imageLightbox?.addEventListener('click', (e) => {
    if (e.target === imageLightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (imageLightbox && !imageLightbox.hidden) closeLightbox();
      cmdBackdrop?.hidden ? openCmd() : closeCmd();
    } else if (e.key === 'Escape') {
      if (imageLightbox && !imageLightbox.hidden) {
        closeLightbox();
      } else if (cmdBackdrop && !cmdBackdrop.hidden) {
        closeCmd();
      }
    }
  });

  // 7. 3D Tilt & Cursor Glare + Particle Constellation
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (!prefersReducedMotion && hasFinePointer) {
    document.querySelectorAll('.tilt-3d').forEach((el) => {
      const maxTilt = el.classList.contains('api-console') ? 7 : 5;
      let rafId = null;

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rotY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;
        const rotX = -((y - rect.height / 2) / (rect.height / 2)) * maxTilt;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          el.style.setProperty('--mouse-x', `${px.toFixed(1)}%`);
          el.style.setProperty('--mouse-y', `${py.toFixed(1)}%`);
          el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -3px, 8px)`;
        });
      });

      el.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        el.style.transform = '';
      });
    });

    const cursorGlow = document.getElementById('bgCursorGlow');
    if (cursorGlow) {
      window.addEventListener('mousemove', (e) => {
        cursorGlow.style.setProperty('--bg-mouse-x', `${e.clientX}px`);
        cursorGlow.style.setProperty('--bg-mouse-y', `${e.clientY}px`);
      }, { passive: true });
    }
  }

  const canvas = document.getElementById('bgParticlesCanvas');
  if (!prefersReducedMotion && canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);
      const mouse = { x: -9999, y: -9999 };

      window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      if (hasFinePointer) {
        window.addEventListener('mousemove', (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
        }, { passive: true });
      }

      const count = Math.min(48, Math.max(22, Math.floor((w * h) / 36000)));
      const nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 1.0,
        color: i % 3 === 0 ? '255, 45, 32' : (i % 3 === 1 ? '56, 189, 248' : '148, 163, 184'),
      }));

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          const dxM = mouse.x - n.x;
          const dyM = mouse.y - n.y;
          const distM = Math.hypot(dxM, dyM);
          if (distM < 160 && distM > 1) {
            n.x -= (dxM / distM) * 0.35;
            n.y -= (dyM / distM) * 0.35;
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${n.color}, 0.58)`;
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 135) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = `rgba(${n.color}, ${((1 - dist / 135) * 0.16).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }
  }
});
