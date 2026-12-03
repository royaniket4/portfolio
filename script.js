document.addEventListener('DOMContentLoaded', () => {

  /* ===== SCROLL PROGRESS ===== */
  (function() {
    const bar = document.getElementById('scrollBar');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const pct = (window.pageYOffset) / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      bar.style.width = pct + '%';
    });
  })();

  /* ===== NAVBAR ===== */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      navLinks?.classList.remove('active');
    });
  });

  /* ===== TYPEWRITER ===== */
  const typer = document.getElementById('typer');
  if (typer) {
    const phrases = [
      'VAPT Engineer',
      'Certified Ethical Hacker (CEH v13)',
      'Full-Stack Developer',
      'AI Engineer (Vibe Coding)',
      'Security Tool Developer',
      'Open to Full-Stack & AI Roles'
    ];
    let pi = 0, ci = 0, deleting = false;

    function type() {
      const cur = phrases[pi];
      typer.textContent = deleting ? cur.substring(0, ci - 1) : cur.substring(0, ci + 1);
      if (!deleting) ci++; else ci--;

      if (!deleting && ci === cur.length) { deleting = true; setTimeout(type, 2000); return; }
      if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 400); return; }

      setTimeout(type, deleting ? 35 : 75);
    }
    type();
  }

  /* ===== SCROLL REVEAL ===== */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));

  /* ===== COUNTERS ===== */
  const counters = document.querySelectorAll('.stat-num');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const max = parseInt(el.getAttribute('data-target'));
        let cur = 0;
        const inc = Math.ceil(max / 35);
        function upd() {
          cur += inc;
          if (cur > max) { el.textContent = max + '+'; return; }
          el.textContent = cur + '+';
          setTimeout(upd, Math.floor(1300 / 35));
        }
        upd();
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  /* ===== SMOOTH SCROLL ===== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ===== RESUME DOWNLOAD ===== */
  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', e => {
      e.preventDefault();
      const a = document.createElement('a');
      a.href = 'Aniket_Roy_Resume.pdf';
      a.download = 'Aniket_Dulal_Roy_Resume.pdf';
      a.click();
    });
  }


  /* ===== PARALLAX ===== */
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const s = window.pageYOffset;
      if (s < window.innerHeight) {
        heroContent.style.transform = `translateY(${s * 0.12}px)`;
        heroContent.style.opacity = 1 - (s / window.innerHeight) * 0.4;
      }
    });
  }

  /* ===== HERO GRID PARALLAX ===== */
  const heroGrid = document.querySelector('.hero-grid');
  if (heroGrid) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth) * 16 - 8;
      const y = (e.clientY / window.innerHeight) * 16 - 8;
      heroGrid.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ===== MATRIX RAIN ===== */
  (function() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789<>/{}[]!@#$%^&*';
    const fontSize = 14;
    let cols, drops;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / fontSize);
      drops = [];
      for (let i = 0; i < cols; i++) drops[i] = Math.floor(Math.random() * -canvas.height / fontSize);
    }
    resize();

    function draw() {
      if (document.hidden) return;
      ctx.fillStyle = 'rgba(10,14,23,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const y = drops[i] * fontSize;
        const alpha = Math.random() * 0.5 + 0.5;
        ctx.fillStyle = `rgba(0,255,65,${alpha})`;
        ctx.fillText(ch, i * fontSize, y);
        if (y > 0 && Math.random() > 0.98) {
          ctx.fillStyle = '#fff';
          ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, y - fontSize);
        }
        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    window.addEventListener('resize', resize);
    setInterval(draw, 55);
  })();

  /* ===== SIDE NAV DOTS ===== */
  (function() {
    const dots = document.querySelectorAll('.side-dot');
    if (!dots.length) return;

    const sections = [];
    dots.forEach(d => {
      const id = d.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      if (sec) sections.push({ dot: d, section: sec });
    });

    function update() {
      const pos = window.pageYOffset + 150;
      sections.forEach(({ dot, section }) => {
        const top = section.offsetTop;
        const bot = top + section.offsetHeight;
        if (pos >= top && pos < bot) {
          dots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', update);
    update();
  })();

  /* ===== PROJECT CASE STUDY DRAWER ===== */
  const caseStudies = {
    "Trinetra": {
      tag: "case_study · AI Security",
      tagline: "An AI-powered SIEM + SOC + XDR + SOAR Lite platform that brings detection, triage, and response into one console.",
      role: "Design & Development",
      focus: "AI Security · SOC Automation",
      status: "Personal project · open source",
      problem: "SOC teams jump between separate consoles for log collection, detection, triage, and response, which slows incident handling and breaks the investigation context.",
      approach: [
        "Centralised log ingestion with a single investigation view",
        "AI-assisted behavioural analytics and alert correlation",
        "Automated response playbooks with threat-intel enrichment"
      ],
      outcome: [
        "Unified SIEM, SOC, XDR, and SOAR Lite workflow in one platform",
        "Faster triage through correlated alerts and automated first response"
      ],
      stack: ["AI", "SIEM", "XDR", "SOAR", "Python"]
    },
    "PyPentest": {
      tag: "case_study · VAPT Automation",
      tagline: "A Python web vulnerability scanner that automates reconnaissance, security checks, and reporting.",
      role: "Developer",
      focus: "VAPT · Security Automation",
      status: "Personal project · open source",
      problem: "Repeated recon and OWASP Top 10 checks take time on every assessment, and manual notes make findings inconsistent across reports.",
      approach: [
        "Modular Python scanner for automated recon and detection",
        "SAST/DAST checks mapped to OWASP Top 10 categories",
        "Structured finding output ready for remediation reporting"
      ],
      outcome: [
        "Automates common web vulnerability checks end to end",
        "Keeps findings consistent and report-ready"
      ],
      stack: ["Python", "Security", "Scanner", "OWASP", "VAPT"]
    },
    "Shadow Access Detector": {
      tag: "case_study · Cloud Security",
      tagline: "An AWS EC2 security tool that surfaces shadow access and enforces least-privilege controls.",
      role: "Developer",
      focus: "Cloud Security · IAM",
      status: "Personal project · open source",
      problem: "Over-privileged IAM roles and unused permissions quietly create hidden access paths, so teams cannot see who can really reach what.",
      approach: [
        "Enumerate EC2 and IAM roles, policies, and permission usage",
        "Flag over-privileged roles, unused permissions, and policy drift",
        "Map every finding to a least-privilege recommendation"
      ],
      outcome: [
        "Surfaces shadow access risks across AWS EC2 environments",
        "Gives teams actionable clean-up guidance for IAM"
      ],
      stack: ["AWS", "EC2", "IAM", "Least Privilege", "Python"]
    },
    "Universal Blockchain CMS Plugin": {
      tag: "case_study · Web3",
      tagline: "A blockchain-backed CMS plugin that makes content tamper-evident and independently verifiable.",
      role: "Developer",
      focus: "Web3 · Content Integrity",
      status: "Personal project · open source",
      problem: "Traditional CMS content can be edited or replaced silently, so there is no reliable way to prove an article has not been tampered with.",
      approach: [
        "Hash published content and anchor the hash on-chain",
        "Verify integrity against the blockchain record on read",
        "Use decentralised storage for tamper-resistant content"
      ],
      outcome: [
        "Tamper-evident content with cryptographic verification",
        "Portable plugin model that fits existing CMS platforms"
      ],
      stack: ["Blockchain", "CMS", "Web3", "Security"]
    }
  };

  (function() {
    const drawer = document.getElementById('caseDrawer');
    const content = document.getElementById('caseContent');
    const closeBtn = document.getElementById('caseClose');
    if (!drawer || !content) return;

    const cards = document.querySelectorAll('.project-card');
    let lastFocus = null;

    const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function render(card) {
      const title = card.querySelector('h3')?.textContent.trim() || '';
      const data = caseStudies[title];
      const repo = card.getAttribute('data-repo') || '#';
      if (!data) return;

      content.innerHTML = `
        <span class="case-tag">// ${esc(data.tag)}</span>
        <h2 class="case-title" id="caseTitle">${esc(title)}</h2>
        <p class="case-tagline">${esc(data.tagline)}</p>
        <div class="case-meta">
          <div><span>Role</span><strong>${esc(data.role)}</strong></div>
          <div><span>Focus</span><strong>${esc(data.focus)}</strong></div>
          <div><span>Status</span><strong>${esc(data.status)}</strong></div>
          <div><span>Type</span><strong>Security engineering</strong></div>
        </div>
        <div class="case-block"><h3>// the problem</h3><p>${esc(data.problem)}</p></div>
        <div class="case-block"><h3>// the approach</h3><ul>${data.approach.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="case-block"><h3>// the outcome</h3><ul>${data.outcome.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="case-block"><h3>// stack</h3><div class="case-stack">${data.stack.map(x => `<span class="ptag">${esc(x)}</span>`).join('')}</div></div>
        <div class="case-actions">
          <a class="btn primary" href="${esc(repo)}" target="_blank" rel="noopener">View Repository ↗</a>
          <a class="btn outline" href="#contact" data-case-close>Discuss this project</a>
        </div>`;
    }

    function openCase(card) {
      render(card);
      lastFocus = document.activeElement;
      drawer.classList.add('active');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      content.scrollTop = 0;
      closeBtn?.focus({ preventScroll: true });
    }

    function closeCase() {
      if (!drawer.classList.contains('active')) return;
      drawer.classList.remove('active');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    }

    cards.forEach(card => {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open case study: ${card.querySelector('h3')?.textContent.trim() || 'project'}`);
      card.addEventListener('click', () => openCase(card));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(card); }
      });
    });

    closeBtn?.addEventListener('click', closeCase);
    drawer.querySelector('.case-overlay')?.addEventListener('click', closeCase);
    drawer.querySelectorAll('[data-case-close]').forEach(el => el.addEventListener('click', closeCase));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeCase();
      if (e.key === 'Tab' && drawer.classList.contains('active')) {
        const focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  })();

  /* ===== SKILL INSPECTOR ===== */
  (function() {
    const grid = document.querySelector('.skills-grid');
    const inspector = document.getElementById('skillInspector');
    if (!grid || !inspector) return;

    const descEl = document.getElementById('siDesc');
    const cmdEl = document.getElementById('siCmd');
    const catEl = document.getElementById('siCat');
    const defaultText = descEl.textContent;

    const skillMeta = {
      // VAPT & Security Testing
      'sast': 'Static Application Security Testing — reviewing source and binaries for insecure patterns before code ships.',
      'dast': 'Dynamic Application Security Testing — attacking running web and mobile apps to find real, exploitable flaws.',
      'web application security': 'OWASP Top 10 testing across authentication, access control, injection, and business logic.',
      'mobile application security': 'Android and iOS assessment with MobSF plus manual review of storage, traffic, and platform controls.',
      'owasp top 10': 'The baseline vulnerability classes I test against on every web and mobile assessment.',
      'vulnerability assessment': 'Systematic scanning and validation to separate real risk from noisy findings.',
      'penetration testing': 'Manual exploitation and chained attack paths to prove impact, not just flag signatures.',
      'remediation reporting': 'Clear findings with severity, proof of concept, and developer-ready fixes.',
      // Security Tools
      'burp suite': 'Interceptor, repeater, and scanner workflows for web pentesting and manual validation.',
      'nmap': 'Network discovery and service enumeration to map the attack surface before testing.',
      'wireshark': 'Packet-level traffic analysis for protocol issues and suspicious network behaviour.',
      'kali linux': 'Daily-driver pentest distro for recon, exploitation, and reporting.',
      'sonarqube': 'Static analysis dashboards and quality gates for SAST findings.',
      'sonarscanner': 'CI-friendly scanner that feeds source analysis results into SonarQube.',
      'mobsf': 'Automated static and dynamic analysis of Android and iOS builds.',
      'microsoft sentinel': 'Cloud SIEM queries, detections, and incident triage during SOC exercises.',
      'microsoft defender': 'Endpoint detection and response workflows alongside Sentinel.',
      'hydra': 'Credential and login testing during authorised assessments.',
      'sentinelone': 'Endpoint security exposure during SOC and incident-response practice.',
      // Programming & Development
      'python': 'Primary language for scanners, automation, and security tooling.',
      'c': 'Systems-level fundamentals and memory-safety aware coding.',
      'c++': 'Data structures, OOP, and performance-oriented programming.',
      'java': 'Core Java and academic projects with an eye on secure coding.',
      'html/css': 'Semantic, responsive markup and the styling behind this site.',
      'javascript': 'Interactive UI and browser APIs, including the animations on this page.',
      'react': 'Component-driven frontends for full-stack projects.',
      'mysql': 'Schema design and querying for application data.',
      'github': 'Version control, branches, and CI-friendly repo workflows.',
      'vs code': 'Primary editor with a security and Python-focused toolchain.',
      // AI Engineering
      'claude code': 'Agentic coding in the terminal for refactors, tooling, and fast prototypes.',
      'github copilot': 'Inline AI pair-programming for boilerplate and test scaffolding.',
      'openai': 'API integrations for LLM-powered features and security use cases.',
      'openrouter': 'Model routing across providers through a single API.',
      'ollama': 'Local LLMs for private, offline experiments.',
      'kiro': 'Spec-driven AI development environment.',
      'antigravity': 'AI-first IDE workflows for building and testing faster.',
      'opencode': 'Terminal-based AI coding agent for multi-step repo tasks.',
      'prompt engineering': 'Structured prompts and context design for reliable model output.',
      // Cloud & Platforms
      'aws': 'EC2, IAM, and cloud security fundamentals, including the Shadow Access Detector project.',
      'linux': 'Shell, permissions, and hardening across Kali and Ubuntu.',
      'windows': 'Windows security basics and enterprise tooling exposure.',
      'vmware': 'Virtual labs for isolated pentesting and safe testing.',
      'iam': 'Identity and access management policies, roles, and trust relationships.',
      'rbac': 'Role-based access control design to keep permissions minimal.',
      'least privilege': 'Reducing standing access and unused permissions across cloud accounts.',
      'service account governance': 'Auditing non-human identities and the blast radius they carry.'
    };

    const pills = grid.querySelectorAll('.pill');
    let active = null;
    let current = '';

    const categoryMeta = {
      'VAPT & Security Testing': 'End-to-end testing — from static and dynamic analysis to manual exploitation and remediation reporting.',
      'Security Tools': 'The day-to-day toolkit for recon, web and mobile testing, code analysis, and SOC work.',
      'Programming & Development': 'Security tooling and full-stack apps built in Python, C/C++, Java, JavaScript, and React.',
      'AI Engineering · Vibe Coding': 'AI-assisted development stack for prototyping, automation, and agentic coding workflows.',
      'Cloud & Platforms': 'Cloud security and access-control work across AWS, Linux, Windows, and virtual labs.'
    };

    function paint(cmd, cat, desc) {
      if (current === cmd + desc) return;
      current = cmd + desc;
      cmdEl.textContent = cmd;
      catEl.textContent = '// ' + cat;
      descEl.textContent = desc;
      descEl.classList.remove('is-updating');
      void descEl.offsetWidth;
      descEl.classList.add('is-updating');
    }

    function show(pill) {
      const name = pill.textContent.trim();
      const cat = pill.closest('.skill-cat')?.querySelector('h3')?.textContent.trim() || '';
      const desc = skillMeta[name.toLowerCase()] || `${cat} — applied across assessments, projects, and internships.`;
      paint('inspect --skill ' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), cat, desc);
      if (active && active !== pill) active.classList.remove('is-active');
      pill.classList.add('is-active');
      active = pill;
    }

    function showCategory(catEl) {
      const name = catEl.querySelector('h3')?.textContent.trim() || '';
      const desc = categoryMeta[name] || 'Hands-on skills from real assessments and projects.';
      paint('inspect --category ' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'category', desc);
      if (active) active.classList.remove('is-active');
      active = null;
    }

    function reset() {
      current = '';
      cmdEl.textContent = 'inspect --skill';
      catEl.textContent = '// ready';
      descEl.textContent = defaultText;
      if (active) active.classList.remove('is-active');
      active = null;
    }

    pills.forEach(pill => {
      const name = pill.textContent.trim();
      pill.tabIndex = 0;
      pill.title = skillMeta[name.toLowerCase()] || `${name} — used in security projects and internships`;
    });

    grid.addEventListener('pointerover', e => {
      const pill = e.target.closest('.pill');
      if (pill) { show(pill); return; }
      const cat = e.target.closest('.skill-cat');
      if (cat) showCategory(cat);
    });
    grid.addEventListener('focusin', e => {
      const pill = e.target.closest('.pill');
      if (pill) show(pill);
    });
    grid.addEventListener('pointerleave', () => {
      if (!grid.contains(document.activeElement)) reset();
    });
    grid.addEventListener('focusout', () => {
      setTimeout(() => { if (!grid.contains(document.activeElement)) reset(); }, 0);
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.skills-grid') && !e.target.closest('.skill-inspector')) reset();
    });
  })();

  /* ===== CURSOR SPOTLIGHT ===== */
  (function() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = '.project-card, .skill-cat, .tl-card, .cert-card';
    let queued = false;
    let lastEvent = null;

    function apply() {
      queued = false;
      if (!lastEvent) return;
      const el = lastEvent.target.closest(targets);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${lastEvent.clientX - r.left}px`);
      el.style.setProperty('--my', `${lastEvent.clientY - r.top}px`);
    }

    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      lastEvent = e;
      if (!queued) { queued = true; requestAnimationFrame(apply); }
    }, { passive: true });
  })();

  /* ===== MAGNETIC BUTTONS ===== */
  (function() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.hero-btns .btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.setProperty('--tx', `${Math.max(-9, Math.min(9, dx))}px`);
        btn.style.setProperty('--ty', `${Math.max(-6, Math.min(6, dy))}px`);
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--tx', '0px');
        btn.style.setProperty('--ty', '0px');
      });
    });
  })();

  /* ===== SCRAMBLE HEADINGS ===== */
  (function() {
    const titles = document.querySelectorAll('.section-title');
    if (!titles.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const glyphs = '!<>-_/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const timers = new WeakMap();

    function scramble(el) {
      if (timers.has(el)) return;
      const final = el.dataset.final || el.textContent;
      const len = final.length;
      let frame = 0;
      const total = 24;

      el.classList.add('scrambling');
      const timer = setInterval(() => {
        frame++;
        const reveal = Math.floor((frame / total) * len);
        let out = '';
        for (let i = 0; i < len; i++) {
          const ch = final[i];
          if (ch === ' ' || i < reveal) out += ch;
          else out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        el.textContent = out;
        if (frame >= total) {
          clearInterval(timer);
          timers.delete(el);
          el.textContent = final;
          el.classList.remove('scrambling');
        }
      }, 28);
      timers.set(el, timer);
    }

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        scramble(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    titles.forEach(el => {
      el.dataset.final = el.textContent.trim();
      obs.observe(el);
    });
  })();


  /* ===== 3D TILT ===== */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const cx = r.width / 2;
      const cy = r.height / 2;
      const rx = (y - cy) / cy * -6;
      const ry = (x - cx) / cx * 6;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ===== PROFICIENCY BARS ===== */
  (function() {
    const fills = document.querySelectorAll('.prof-fill');
    if (!fills.length) return;
    const barObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const fill = e.target;
          fill.style.width = fill.getAttribute('data-w') + '%';
          barObs.unobserve(fill);
        }
      });
    }, { threshold: 0.25 });
    fills.forEach(f => barObs.observe(f));
  })();

  /* ===== BACK TO TOP ===== */
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.pageYOffset > 500);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ===== CERT MODAL ===== */
  (function() {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('certModalImg');
    const closeBtn = modal?.querySelector('.cert-modal-close');
    const overlay = modal?.querySelector('.cert-modal-overlay');

    document.querySelectorAll('.cert-card[data-cert]').forEach(card => {
      card.addEventListener('click', () => {
        const certFile = card.getAttribute('data-cert');
        modalImg.src = certFile;
        modalImg.alt = card.querySelector('h3')?.textContent || 'Certificate';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      modal.classList.remove('active');
      modalImg.src = '';
      document.body.style.overflow = '';
    }
    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });
  })();

  /* ===== CONSOLE EASTER EGG ===== */
  console.log('%c Aniket Dulal Roy // Cybersecurity Portfolio ', 'background: #00ff41; color: #0a0e17; padding: 8px 16px; font-size: 14px; font-weight: bold; border-radius: 4px;');
  console.log('%c Securing digital frontiers — one vulnerability at a time.', 'color: #94a3b8; font-size: 12px;');

  /* ===== EASTER EGG — KONAMI CODE ===== */
  (function() {
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
    let seq = [];
    let unlocked = false;

    document.addEventListener('keydown', e => {
      if (unlocked) return;
      seq.push(e.key);
      if (seq.length > konami.length) seq.shift();
      if (seq.length === konami.length && seq.every((k, i) => k === konami[i])) {
        unlocked = true;
        triggerEgg();
      }
    });

    // Also allow typing 'hack' or 'admin' quickly
    let typed = '';
    document.addEventListener('keydown', e => {
      if (unlocked) return;
      if (e.key.length === 1) {
        typed += e.key.toLowerCase();
        if (typed.length > 10) typed = typed.slice(-10);
        if (typed.includes('hack') || typed.includes('admin')) {
          unlocked = true;
          triggerEgg();
        }
      }
    });

    function triggerEgg() {
      const overlay = document.getElementById('eggOverlay');
      const terminal = document.getElementById('eggTerminal');
      const reveal = document.getElementById('eggReveal');
      if (!overlay) return;

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';

      const lines = terminal.querySelectorAll('.egg-line');
      let maxDelay = 0;
      lines.forEach(line => {
        const d = parseInt(line.getAttribute('data-delay')) || 0;
        maxDelay = Math.max(maxDelay, d);
        setTimeout(() => line.classList.add('visible'), d);
      });

      setTimeout(() => {
        terminal.classList.add('done');
        reveal.classList.add('visible');
      }, maxDelay + 800);

      const closeBtn = document.getElementById('eggClose');
      const handleClose = () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        terminal.classList.remove('done');
        reveal.classList.remove('visible');
        lines.forEach(l => l.classList.remove('visible'));
      };
      closeBtn?.addEventListener('click', handleClose);
      overlay.querySelector('.egg-bg')?.addEventListener('click', handleClose);
    }
  })();

  /* ===== PROJECT FILTER TABS ===== */
  const ftabs = document.getElementById('filterTabs');
  if (ftabs) {
    ftabs.querySelectorAll('.ftab').forEach(btn => {
      btn.addEventListener('click', () => {
        ftabs.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
          const show = f === 'all' || card.dataset.cat === f;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

});
