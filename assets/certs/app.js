(() => {
  'use strict';

  const TERMINAL_COMMANDS = {
    whoami:
      '<span class="hi">Muhammad Nabil Bassalam</span>\n' +
      'Role     : Network & Cyber Security Enthusiast\n' +
      'Campus   : Universitas Muslim Indonesia Makassar (2024–)\n' +
      'Location : Makassar, South Sulawesi, Indonesia\n' +
      'Status   : <span class="ok">active / open to collaborate</span>',
    csirt:
      '<span class="ok">[VERIFIED]</span> Wonosobokab-CSIRT Appreciation\n' +
      'Issuer   : Diskominfo Kabupaten Wonosobo\n' +
      'Ref No   : 500.12.10/0016/DISKOMINFO/2026\n' +
      'Date     : 05 November 2026\n' +
      'Scope    : billing.wonosobokab.go.id',
    stack:
      '<span class="hi">languages/</span>   python  javascript  css  blade\n' +
      '<span class="hi">security/</span>    kali-linux  pentesting  vuln-assessment\n' +
      '<span class="hi">network/</span>     cisco-packet-tracer  network-security\n' +
      '<span class="hi">editor/</span>      vscode',
    certs:
      '01. Wonosobokab-CSIRT — Appreciation (Nov 2026)\n' +
      '02. OPSWAT Academy    — Intro to CIP (Sep 2026)\n' +
      '03. Cisco NetAcad     — Intro to Cybersecurity (Oct 2026)\n' +
      '04. Cisco NetAcad     — Networking Basics (Oct 2026)\n' +
      '05. RedLimit Academy  — Pentester Batch #17 (Oct 2026)\n' +
      '06. IBM SkillsBuild   — Cybersecurity Fundamentals\n' +
      '07. NVIDIA            — Fundamentals of Deep Learning\n' +
      '08. Merdeka Siber     — Bug Hunting Webinar\n' +
      '09. BSSN              — Apresiasi Program Identifikasi Kerentanan (VVIP Program 2026)'
  };

  const REPOS = [
    { name: 'PhishLab', language: 'Python', stars: 1, updated: '12 Agu', url: 'https://github.com/Nabill15/PhishLab' },
    { name: 'Absen.io', language: 'JavaScript', stars: 1, updated: '26 Jul', url: 'https://github.com/Nabill15/Absen.io' },
    { name: 'Landing-Page_ICLabs', language: 'CSS', stars: 1, updated: '24 Jul', url: 'https://github.com/Nabill15/Landing-Page_ICLabs' },
    { name: 'Tubes-Asisten-Lab', language: 'Blade', stars: 0, updated: '21 Jun', url: 'https://github.com/Nabill15/Tubes-Asisten-Lab' },
    { name: 'Nabill15', language: 'Markdown', stars: 1, updated: '16 Jul', url: 'https://github.com/Nabill15/Nabill15' },
    { name: 'PhishGuard', language: 'Python', stars: 1, updated: '16 Jul', url: 'https://github.com/Nabill15/PhishGuard'}
  ];
 
  const CERTS = [
    {
      id: 'bssn',
      title: 'Sertifikat Apresiasi — Program Identifikasi Kerentanan (VVIP Program 2026)',
      issuer: 'Badan Siber dan Sandi Negara (BSSN)',
      period: '28 Des 2026',
      credentialId: 'SERT.18627/BSSN/D2/OS.01.02/11/2026',
      verifyUrl: '',
      description: 'Apresiasi partisipasi atas kontribusi penyampaian 2 laporan dengan total 2 poin dalam Program Identifikasi Kerentanan – VVIP Program BSSN Tahun 2026.',
      img: './assets/certs/bssn.png'
    },
    {
      id: 'wonosobokab-csirt',
      title: 'Sertifikat Penghargaan',
      issuer: 'Wonosobokab-CSIRT · Diskominfo Kab. Wonosobo',
      period: '05 Nov 2026',
      credentialId: '500.12.10/0016/DISKOMINFO/2026',
      verifyUrl: '',
      description: 'Apresiasi atas penemuan dan pelaporan kerentanan pada website billing.wonosobokab.go.id (Pemerintah Kabupaten Wonosobo).',
      img: './assets/certs/csirt.jpg'
    },
    {
      id: 'opswat-cip',
      title: 'Introduction to Critical Infrastructure Protection (ICIP)',
      issuer: 'OPSWAT Academy',
      period: '19 Sep 2026 – 19 Sep 2027',
      credentialId: 'kTC9211WtA',
      verifyUrl: 'https://learn.opswatacademy.com/certificate/kTC9211WtA',
      description: 'Lulus program Introduction to CIP (CPE Credits: 0.50) dari OPSWAT Academy.',
      img: './assets/certs/opswat_cip.jpg'
    },
    {
      id: 'cisco-cyber',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      period: '17 Oct 2026',
      credentialId: 'b99bd856-bd23-4cb1-beac-e7022af2f9ab',
      verifyUrl: 'https://www.credly.com/badges/c3c998dc-2f95-4312-97a9-316af5ee7e6a/public_url',
      description: 'Sertifikasi pengantar keamanan siber dari Cisco Networking Academy.',
      img: './assets/certs/cisco_cyber.jpg'
    },
    {
      id: 'cisco-network',
      title: 'Networking Basics',
      issuer: 'Cisco Networking Academy',
      period: '18 Oct 2026',
      credentialId: 'f4b357f2-99cb-4e5b-abc8-48bb5d7428c1',
      verifyUrl: '',
      description: 'Sertifikasi penyelesaian kursus Networking Basics dari Cisco Networking Academy.',
      img: './assets/certs/cisco_network.jpg'
    },
    {
      id: 'redlimit-pentest',
      title: 'Are You Ready To Be Pentester (Batch #17)',
      issuer: 'RedLimit Academy',
      period: '05 Okt 2026',
      credentialId: 'RL.01.021026.0647',
      verifyUrl: 'https://redlimit.id/sertifikat-bootcamp-are-you-ready-to-be-a-pentester-batch-17/',
      description: 'Sertifikat penyelesaian bootcamp penetration testing RedLimit Academy (07 September – 02 Oktober 2026).',
      img: './assets/certs/redlimit.jpg'
    },
    {
      id: 'ibm-cyber',
      title: 'Cybersecurity Fundamentals',
      issuer: 'IBM SkillsBuild',
      period: '19 Sep 2026',
      credentialId: 'e7259b40-b465-4af5-b737-3d741d716dd2',
      verifyUrl: 'https://www.credly.com/badges/e7259b40-b465-4af5-b737-3d741d716dd2',
      description: 'Sertifikat kompetensi Cybersecurity Fundamentals dari IBM SkillsBuild, terverifikasi melalui Credly.',
      img: './assets/certs/ibm_cyber.jpg'
    },
    {
      id: 'nvidia-dl',
      title: 'Fundamentals of Deep Learning',
      issuer: 'NVIDIA',
      period: '05 Nov 2026',
      credentialId: 'cxG4J_XNRsi8QDNiI9-YtQ',
      verifyUrl: 'https://learn.nvidia.com/certificates?id=cxG4J_XNRsi8QDNiI9-YtQ',
      description: 'Certificate of Competency dalam penyelesaian Fundamentals of Deep Learning dari NVIDIA.',
      img: './assets/certs/nvidia_dl.jpg'
    },
    {
      id: 'merdeka-siber',
      title: 'Webinar: Kick-Start Your Local Bug Hunting Journey',
      issuer: 'Merdeka Siber',
      period: '13 Sep 2026',
      credentialId: 'MS-WBNR0902-2026-091',
      verifyUrl: '',
      description: 'Certificate of Appreciation sebagai peserta sharing session bersama Riski Muhammad Ivan.',
      img: './assets/certs/merdeka_siber.jpg'
    }
    
  ];

  Object.freeze(TERMINAL_COMMANDS);
  REPOS.forEach((r) => Object.freeze(r));
  Object.freeze(REPOS);
  CERTS.forEach((c) => Object.freeze(c));
  Object.freeze(CERTS);

  let activeLang = 'Semua';
  let searchQuery = '';
  let activeCertIdx = -1;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function safeUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return '';
    try {
      const parsed = new URL(raw.trim(), window.location.href);
      return parsed.protocol === 'https:' ? parsed.href : '';
    } catch (e) {
      return '';
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(label))
        .catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label);
    } catch (e) {
      showToast('Gagal menyalin');
    }
    document.body.removeChild(ta);
  }

  function getSavedTheme() {
    try {
      const v = localStorage.getItem('nabil-modern-theme');
      return (v === 'light' || v === 'dark') ? v : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function setTheme(mode) {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');
    if (mode === 'light') {
      root.classList.add('light');
      if (btn) btn.textContent = 'Dark';
    } else {
      root.classList.remove('light');
      if (btn) btn.textContent = 'Light';
    }
    try {
      localStorage.setItem('nabil-modern-theme', mode);
    } catch (e) {
      // Ignore storage restriction
    }
  }

  function runTerminal(cmd) {
    const out = document.getElementById('term-output');
    const cmdEl = document.getElementById('term-active-cmd');
    if (!out || !cmdEl) return;
    const labels = {
      whoami: 'whoami',
      csirt: 'csirt --info',
      stack: 'ls stack/',
      certs: 'certs --list'
    };
    const key = Object.prototype.hasOwnProperty.call(TERMINAL_COMMANDS, cmd) ? cmd : 'whoami';
    cmdEl.textContent = labels[key];
    out.innerHTML = TERMINAL_COMMANDS[key];

    document.querySelectorAll('.term-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.cmd === key);
    });
  }

  function renderFilters() {
    const wrap = document.getElementById('repo-filters');
    if (!wrap) return;
    const langs = ['Semua', 'Python', 'JavaScript', 'CSS', 'Blade', 'Markdown'];
    wrap.innerHTML = langs.map((lang) => {
      const cls = lang === activeLang ? 'filter-btn active' : 'filter-btn';
      return `<button type="button" class="${cls}" data-lang="${escapeHtml(lang)}">${escapeHtml(lang)}</button>`;
    }).join('');

    wrap.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLang = btn.dataset.lang || 'Semua';
        renderFilters();
        renderRepos();
      });
    });
  }

  function renderRepos() {
    const grid = document.getElementById('repo-cards');
    const empty = document.getElementById('repo-empty');
    if (!grid || !empty) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = REPOS.filter((r) => {
      const langOk = activeLang === 'Semua' || r.language === activeLang;
      const queryOk = !q || r.name.toLowerCase().includes(q) || r.language.toLowerCase().includes(q);
      return langOk && queryOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = filtered.map((repo) => `
      <a class="repo-card" href="${escapeHtml(safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">
        <div>
          <div class="repo-top">
            <span class="tag">${escapeHtml(repo.language)}</span>
            <span class="mono" style="font-size:12px;color:var(--text-faint);">↗</span>
          </div>
          <h3 class="repo-name">${escapeHtml(repo.name)}</h3>
          <p class="repo-sub">Nabill15/${escapeHtml(repo.name)}</p>
        </div>
        <div class="repo-foot">
          <span>${repo.stars} bintang</span>
          <span>${escapeHtml(repo.updated)}</span>
        </div>
      </a>
    `).join('');
  }

  function renderCerts() {
    const grid = document.getElementById('cert-grid');
    if (!grid) return;

    grid.innerHTML = CERTS.map((cert, idx) => {
      const verify = safeUrl(cert.verifyUrl);
      const shortId = cert.credentialId.length > 26
        ? cert.credentialId.slice(0, 24) + '…'
        : cert.credentialId;
      return `
        <article class="cert-card reveal in-view">
          <button type="button" class="cert-frame-btn" data-cert-idx="${idx}" aria-label="Perbesar ${escapeHtml(cert.title)}">
            <img class="cert-frame-img" src="${escapeHtml(cert.img)}" alt="Sertifikat ${escapeHtml(cert.title)}" loading="lazy" />
          </button>
          <div class="cert-head">
            <div>
              <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
              <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
            </div>
            <span class="cert-period">${escapeHtml(cert.period)}</span>
          </div>
          <div class="cert-foot">
            <span>ID: ${escapeHtml(shortId)}</span>
            <div class="cert-actions">
              <button type="button" class="text-action" data-cert-idx="${idx}">Perbesar</button>
              ${verify ? `<a class="text-action" href="${escapeHtml(verify)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Verifikasi →</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-cert-idx]').forEach((el) => {
      el.addEventListener('click', () => openModal(Number(el.dataset.certIdx)));
    });
  }

  function openModal(idx) {
    if (idx < 0 || idx >= CERTS.length) return;
    activeCertIdx = idx;
    const cert = CERTS[idx];

    document.getElementById('modal-issuer').textContent = cert.issuer;
    document.getElementById('modal-title').textContent = cert.title;
    const img = document.getElementById('modal-img');
    img.src = cert.img;
    img.alt = 'Sertifikat ' + cert.title;
    document.getElementById('modal-desc').textContent = cert.description;
    document.getElementById('modal-meta').textContent = `${cert.period} · ID: ${cert.credentialId}`;
    document.getElementById('modal-counter').textContent = `${idx + 1}/${CERTS.length}`;

    const verifyLink = document.getElementById('modal-verify');
    const url = safeUrl(cert.verifyUrl);
    if (url) {
      verifyLink.href = url;
      verifyLink.classList.remove('hidden');
    } else {
      verifyLink.classList.add('hidden');
      verifyLink.href = '#';
    }

    document.getElementById('cert-modal').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('cert-modal').classList.add('hidden');
    activeCertIdx = -1;
  }

  function stepModal(delta) {
    if (activeCertIdx === -1) return;
    const next = (activeCertIdx + delta + CERTS.length) % CERTS.length;
    openModal(next);
  }

  function setupObservers() {
    const els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      els.forEach((el) => revealObs.observe(el));

      const sections = document.querySelectorAll('main section[id]');
      const navLinks = document.querySelectorAll('.nav-link');
      const spyObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((sec) => spyObs.observe(sec));
    } else {
      els.forEach((el) => el.classList.add('in-view'));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTheme(getSavedTheme());
    runTerminal('whoami');
    renderFilters();
    renderRepos();
    renderCerts();
    setupObservers();

    document.querySelectorAll('.term-chip').forEach((chip) => {
      chip.addEventListener('click', () => runTerminal(chip.dataset.cmd));
    });

    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      setTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
    });

    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    menuBtn?.addEventListener('click', () => drawer?.classList.toggle('open'));
    drawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => drawer.classList.remove('open'));
    });

    document.getElementById('repo-search')?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderRepos();
    });

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-prev')?.addEventListener('click', () => stepModal(-1));
    document.getElementById('modal-next')?.addEventListener('click', () => stepModal(1));
    document.getElementById('cert-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'cert-modal') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (activeCertIdx === -1) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') stepModal(-1);
      if (e.key === 'ArrowRight') stepModal(1);
    });
    document.getElementById('modal-copy-id')?.addEventListener('click', () => {
      if (activeCertIdx >= 0) copyText(CERTS[activeCertIdx].credentialId, 'ID kredensial disalin');
    });

    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, 'Tautan disalin'));
    });

    const CONTACT_ENDPOINT = "https://formspree.io/f/xvkrdrne" , method = "POST";
    // Untuk menyembunyikan email dari source code, ganti URL di atas dengan endpoint Formspree Anda:
    // const CONTACT_ENDPOINT = 'https://formspree.io/f/ID_FORM_ANDA';
    let lastSubmitTs = 0;

    function setFormStatus(msg, type) {
      const el = document.getElementById('form-status');
      if (!el) return;
      el.textContent = msg;
      el.className = 'form-status ' + (type || '');
    }

    document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const honey = (document.getElementById('sender-website')?.value || '').trim();
      if (honey) {
        // Silent drop for bots
        form.reset();
        return;
      }

      const now = Date.now();
      if (now - lastSubmitTs < 15000) {
        setFormStatus('Mohon tunggu beberapa detik sebelum mengirim pesan lagi.', 'err');
        return;
      }

      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const topic = document.getElementById('sender-topic').value;
      const message = document.getElementById('sender-message').value.trim();
      const submitBtn = document.getElementById('contact-submit-btn');

      if (!name || !email || !message) {
        setFormStatus('Lengkapi nama, email, dan pesan terlebih dahulu.', 'err');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';
      setFormStatus('Mengirim pesan ke email tujuan...', '');

      try {
        const fd = new FormData();
        fd.append('name', name);
        fd.append('email', email);
        fd.append('topic', topic);
        fd.append('message', message);
        fd.append('_subject', `[Portofolio] ${topic} — ${name}`);

        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          referrerPolicy: 'strict-origin-when-cross-origin',
          headers: {
            'Accept': 'application/json'
          },
          body: fd
        });

        let data = null;
        try {
          data = await res.json();
        } catch (parseErr) {
          data = null;
        }

        if (!res.ok) {
          const reason = (data && (data.error || (data.errors && data.errors[0]?.message))) || ('HTTP ' + res.status);
          throw new Error(reason);
        }

        lastSubmitTs = Date.now();
        form.reset();
        setFormStatus('Pesan berhasil dikirim! Terima kasih sudah menghubungi.', 'ok');
        showToast('Pesan terkirim');
      } catch (err) {
        const reason = err && err.message ? err.message : 'Koneksi gagal';
        const fallbackBody = `Halo Nabil,\n\nSaya ${name} (${email}).\nTopik: ${topic}\n\n${message}`;
        copyText(fallbackBody, 'Gagal kirim — draf disalin');
        setFormStatus(`Pengiriman gagal: ${reason}. Draf pesan sudah disalin agar bisa dikirim manual.`, 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Kirim ke Email →';
      }
    });
  });
})();
