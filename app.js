import {
  AGE_TIERS,
  PHASES,
  MODULES,
  HOMEPAGE_WHY,
  HOMEPAGE_FAQ,
  SHOWCASE_PROJECTS,
} from './data/curriculum.js?v=5';
import { createCourseWorkshop, getNormalizedLesson } from './workshop_engine.js?v=5';

const ACADEMY_META = {
  '9-12': {
    name: '9–12 岁 · 少年创客院',
    shortCasesTab: '9–12岁作品案例',
    themeCls: 'space-cobalt',
    mapHeading: '少年创客院（9–12岁）· 13 门必修课程地图',
    mapSub: '全部 13 门核心模块均针对 9–12 岁认知特点定制：直觉动态图解 + 模块拼装 + 即时画面与实体反馈',
  },
  '12-15': {
    name: '12–15 岁 · 独立构建院',
    shortCasesTab: '12–15岁作品案例',
    themeCls: 'space-pink',
    mapHeading: '独立构建院（12–15岁）· 13 门必修课程地图',
    mapSub: '全部 13 门核心模块均针对 12–15 岁进阶定制：规格驱动（PRD 先行）+ 结构化配置与全栈数据联调',
  },
  '16+': {
    name: '16 岁以上 · 先锋架构院',
    shortCasesTab: '16+作品案例',
    themeCls: 'space-lime',
    mapHeading: '先锋架构院（16岁以上）· 13 门必修课程地图',
    mapSub: '全部 13 门核心模块均针对 16+ 深度定制：底层机制权衡 + 安全防线与定量 Eval 评测 + 竞赛申校级交付',
  },
};

const state = {
  shell: 'home', // 'home' | 'portal'
  ageTier: '9-12', // '9-12' | '12-15' | '16+'
  portalTab: 'map', // 'map' | 'workshop' | 'cases'
  selectedModuleId: '04',
  homeShowcaseFilter: 'all',
  checkedFocus: new Set(),
};

let workshopInstance = null;

function showToast(msg) {
  const toast = document.getElementById('toastSticker');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Navigation between L1/L2 Homepage & L3 Age Academy Space =====
function enterAcademyPortal(tierId, targetTab = 'map', moduleId = null) {
  if (ACADEMY_META[tierId]) state.ageTier = tierId;
  if (moduleId) state.selectedModuleId = moduleId;
  state.shell = 'portal';
  state.portalTab = targetTab;

  document.getElementById('siteHomeShell').classList.remove('active');
  document.getElementById('sitePortalShell').classList.add('active');
  closeSpaceDropdown();

  syncPortalChrome();
  renderPinboard();
  renderZineSheet();
  renderPortalCases();
  if (workshopInstance) {
    if (moduleId) workshopInstance.resetStepToStart();
    else workshopInstance.refresh();
  }
  switchPortalTab(targetTab, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToHomepage() {
  state.shell = 'home';
  closeSpaceDropdown();
  document.getElementById('sitePortalShell').classList.remove('active');
  document.getElementById('siteHomeShell').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchPortalTab(tabName, scroll = true) {
  state.portalTab = tabName;
  document.querySelectorAll('.portal-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.ptab === tabName);
  });
  document.querySelectorAll('.portal-view').forEach((v) => {
    v.classList.toggle('active', v.id === `pview-${tabName}`);
  });
  if (tabName === 'workshop' && workshopInstance) {
    workshopInstance.refresh();
  }
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncPortalChrome() {
  const meta = ACADEMY_META[state.ageTier];
  const capsule = document.getElementById('spaceCapsule');
  capsule.className = `space-capsule ${meta.themeCls}`;
  document.getElementById('spaceCurrentText').textContent = `当前空间：${meta.name}`;
  document.getElementById('portalCasesTab').textContent = meta.shortCasesTab;
  document.getElementById('portalMapHeading').textContent = meta.mapHeading;
  document.getElementById('portalMapSub').textContent = meta.mapSub;
  document.getElementById('portalCasesHeading').textContent = `${meta.name} · 同龄人作品案例（1.0 → 3.0）`;

  document.querySelectorAll('.space-drop-item').forEach((item) => {
    item.classList.toggle('current', item.dataset.switchTier === state.ageTier);
  });
}

function closeSpaceDropdown() {
  const wrap = document.getElementById('spaceCapsuleWrap');
  const btn = document.getElementById('spaceSwitchTrigger');
  wrap?.classList.remove('open');
  btn?.setAttribute('aria-expanded', 'false');
}

// ===== Homepage Renderers (L1 + L2) =====
function renderHomeWhy() {
  const grid = document.getElementById('homeWhyGrid');
  grid.innerHTML = HOMEPAGE_WHY.map(
    (w) => `
      <article class="why-card" style="--waccent:${w.accent}">
        <div class="why-top">
          <span class="why-badge">${w.badge}</span>
          <span class="why-icon">${w.icon}</span>
        </div>
        <h3 class="why-title">${w.title}</h3>
        <p class="why-desc">${w.desc}</p>
      </article>`
  ).join('');
}

function renderHomeSyllabus() {
  const grid = document.getElementById('homeSyllabusGrid');
  const phaseColors = {
    cobalt: '#2B59FF',
    pink: '#FF7AD9',
    lime: '#B8F527',
    'polaroid-yellow': '#FFE047',
  };

  grid.innerHTML = PHASES.map((phase) => {
    const mods = phase.moduleIds.map((id) => MODULES.find((m) => m.id === id)).filter(Boolean);
    return `
      <div class="syllabus-phase-col">
        <div class="syl-phase-head" style="background:${phaseColors[phase.theme]}; color:${phase.theme === 'cobalt' ? '#FFF' : '#1A1A1E'}">
          <span class="syl-phase-code">${phase.code}</span>
          <strong>${phase.title}</strong>
        </div>
        <div class="syl-mod-list">
          ${mods
            .map(
              (m) => `
              <button class="syl-mod-item" data-home-mod="${m.id}">
                <div class="syl-mod-top">
                  <span class="syl-mod-id">${m.id}</span>
                  <span class="syl-mod-title">${m.shortName}</span>
                  <span class="syl-mod-arrow">7步课堂 ↗</span>
                </div>
                <div class="syl-mod-subs">${m.children.map((c) => c.title).join(' · ')}</div>
              </button>`
            )
            .join('')}
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('[data-home-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      enterAcademyPortal(state.ageTier, 'map', btn.dataset.homeMod);
      showToast(`已进入「${ACADEMY_META[state.ageTier].name}」查看该课程，左上角可切换院系`);
    });
  });
}

function renderPolaroidCards(projects) {
  return projects
    .map(
      (proj) => `
      <article class="showcase-polaroid" style="transform: rotate(${proj.tilt});">
        <div class="showcase-tape" style="background: ${proj.tapeColor};"></div>
        <div class="showcase-thumb">
          <span class="showcase-tier-badge">作品集 ${proj.tier}</span>
          <div class="showcase-emoji">${proj.emoji}</div>
          <div class="showcase-author">${proj.author} · ${proj.age}</div>
        </div>
        <h3 class="showcase-title">${proj.title}</h3>
        <p class="showcase-summary">${proj.summary}</p>
        <div class="showcase-tags">${proj.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="showcase-metrics">✨ ${proj.metrics}</div>
      </article>`
    )
    .join('');
}

function renderHomeShowcase() {
  const grid = document.getElementById('homeShowcaseGrid');
  const list =
    state.homeShowcaseFilter === 'all'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.ageTier === state.homeShowcaseFilter);
  grid.innerHTML = renderPolaroidCards(list);
}

function renderHomeFaq() {
  const wrap = document.getElementById('homeFaqList');
  wrap.innerHTML = HOMEPAGE_FAQ.map(
    (item, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary class="faq-q">${item.q}</summary>
        <p class="faq-a">${item.a}</p>
      </details>`
  ).join('');
}

// ===== SVG Die-Cut Stickers for L3 Pinboard =====
function getSunStickerSVG() {
  return `
    <svg class="sticker-sun" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 6 L59 22 L77 14 L75 33 L94 38 L81 52 L92 68 L73 71 L74 90 L57 81 L46 96 L39 79 L20 84 L25 66 L8 59 L22 46 L12 29 L31 30 L34 11 L47 23 Z"
        fill="#FFE047" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round" />
      <path d="M50 6 L59 22 L77 14 L75 33 L94 38 L81 52 L92 68 L73 71 L74 90 L57 81 L46 96 L39 79 L20 84 L25 66 L8 59 L22 46 L12 29 L31 30 L34 11 L47 23 Z"
        fill="#FFE047" stroke="#1A1A1E" stroke-width="2" stroke-linejoin="round" />
      <circle cx="42" cy="48" r="2.8" fill="#1A1A1E" />
      <circle cx="58" cy="48" r="2.8" fill="#1A1A1E" />
      <path d="M42 57 Q50 65 58 57" stroke="#1A1A1E" stroke-width="2.6" stroke-linecap="round" fill="none" />
    </svg>`;
}

function getCubeStickerSVG() {
  return `
    <svg class="sticker-cube" viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#FFFFFF" stroke-width="9" stroke-linejoin="round">
        <polygon points="50,12 86,31 86,71 50,90 14,71 14,31" fill="#FFFFFF" />
      </g>
      <polygon points="50,12 86,31 50,50 14,31" fill="#93C5FD" stroke="#1A1A1E" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="14,31 50,50 50,90 14,71" fill="#FF6B2C" stroke="#1A1A1E" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="86,31 50,50 50,90 86,71" fill="#B8F527" stroke="#1A1A1E" stroke-width="2.2" stroke-linejoin="round" />
    </svg>`;
}

function getUnderlineSVG() {
  return `
    <svg class="highlighter-swoosh" viewBox="0 0 320 20" fill="none" aria-hidden="true">
      <path d="M8 12 Q110 4 210 10 T312 8" stroke="#FFE047" stroke-width="5.5" stroke-linecap="round" />
      <path d="M42 16 Q160 11 278 15" stroke="#FFE047" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />
    </svg>`;
}

// ===== L3 Portal Renderers =====
function renderPinboard() {
  const grid = document.getElementById('phasesGrid');
  grid.innerHTML = PHASES.map((phase) => {
    const pillsHtml = phase.moduleIds
      .map((id) => MODULES.find((m) => m.id === id))
      .filter(Boolean)
      .map((mod) => {
        const isSelected = mod.id === state.selectedModuleId;
        return `
          <button class="module-pill-btn ${isSelected ? 'selected' : ''}" data-module-id="${mod.id}">
            <span class="mod-num">${mod.id}</span>
            <span>${mod.shortName}</span>
            <span class="mod-7step-tag">7步课</span>
          </button>`;
      })
      .join('');

    const pinHtml = phase.pinColor ? `<div class="pushpin" style="background: ${phase.pinColor}"></div>` : '';
    const stickerHtml =
      phase.sticker === 'sun'
        ? getSunStickerSVG()
        : phase.sticker === 'cube'
          ? getCubeStickerSVG()
          : phase.sticker === 'underline'
            ? getUnderlineSVG()
            : '';

    if (phase.theme === 'polaroid-yellow') {
      return `
        <article class="phase-card theme-polaroid-yellow">
          <div class="washi-tape washi-left"></div>
          <div class="washi-tape washi-right"></div>
          <div class="polaroid-inner-yellow">
            <div class="phase-head">
              <span class="phase-code">${phase.code}</span>
              <h2 class="phase-title">· ${phase.title}</h2>
            </div>
            <div class="module-pills-list">${pillsHtml}</div>
          </div>
          <div class="shipped-stamp">已上线 SHIPPED!</div>
        </article>`;
    }

    return `
      <article class="phase-card theme-${phase.theme}">
        ${pinHtml}
        <div class="phase-head">
          <span class="phase-code">${phase.code}</span>
          <h2 class="phase-title">· ${phase.title}</h2>
        </div>
        <div class="module-pills-list">${pillsHtml}</div>
        ${stickerHtml}
      </article>`;
  }).join('');

  grid.querySelectorAll('.module-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedModuleId = btn.dataset.moduleId;
      renderPinboard();
      renderZineSheet();
    });
  });
}

function renderZineSheet() {
  const container = document.getElementById('zineSheet');
  const mod = MODULES.find((m) => m.id === state.selectedModuleId) || MODULES[3];
  const phase = PHASES.find((p) => p.id === mod.phaseId);
  const tierMeta = AGE_TIERS.find((t) => t.id === state.ageTier) || AGE_TIERS[0];
  const tierData = mod.tiers[state.ageTier];
  const normLesson = getNormalizedLesson(mod.id, state.ageTier);

  const focusHtml = tierData.focus
    .map((line, idx) => {
      const key = `${mod.id}-${state.ageTier}-${idx}`;
      const checked = state.checkedFocus.has(key);
      return `
        <label class="zine-topic-item ${checked ? 'checked' : ''}">
          <input type="checkbox" data-focus-key="${key}" ${checked ? 'checked' : ''} />
          <span>${line}</span>
        </label>`;
    })
    .join('');

  const stepPillsHtml = normLesson.stepLabels
    .map(
      (lbl, idx) =>
        `<button class="mini-step-pill" data-jump-step="${idx}"><span>0${idx + 1}</span> ${lbl}</button>`
    )
    .join('');

  const fullTreeHtml = mod.children
    .map(
      (g) => `
      <div class="tree-sub-block">
        <div class="tree-sub-title">· ${g.title}</div>
        <div class="tree-sub-items">${g.items.join(' ／ ')}</div>
      </div>`
    )
    .join('');

  container.innerHTML = `
    <div class="zine-sheet-card">
      <div class="zine-sticker-7step">7 步工坊</div>
      <div class="zine-module-tag">${phase ? phase.code + ' · ' + phase.title : ''} · ${tierMeta.label}版</div>
      <h2 class="zine-module-title">${mod.title}</h2>

      <div class="zine-project-banner">
        <span class="proj-banner-icon">${mod.previewIcon}</span>
        <div>
          <div class="proj-banner-label">本院贯穿实战课题</div>
          <div class="proj-banner-name">${normLesson.projectTheme}</div>
        </div>
      </div>

      <div class="zine-tier-form-bar">
        <span class="form-bar-tag">课堂表达形式</span>
        <span class="form-bar-text">${tierData.form}</span>
      </div>

      <div class="zine-section-label">🎯 本课学习与实操重点：</div>
      <div class="zine-checklist tier-focus-list">${focusHtml}</div>

      <div class="zine-section-label">🧩 七步互动课堂环节预览（点击可直达）：</div>
      <div class="mini-step-pills-wrap">${stepPillsHtml}</div>

      <details class="zine-raw-tree">
        <summary>查看本课底层知识图谱（${mod.children.length} 大专题）</summary>
        <div class="zine-raw-tree-body">${fullTreeHtml}</div>
      </details>

      <div class="polaroid-mini">
        <div class="washi-mini"></div>
        <div class="polaroid-screen">
          <div class="mini-app-badge">本课完成后带走的作品集切片</div>
          <div class="mini-app-title">📦 ${tierData.deliverable}</div>
        </div>
      </div>

      <button class="cta-tangerine" id="openWorkshopFromCard">开始《${mod.shortName}》7 步互动课 →</button>
    </div>`;

  container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      const key = e.target.dataset.focusKey;
      if (e.target.checked) state.checkedFocus.add(key);
      else state.checkedFocus.delete(key);
      e.target.closest('.zine-topic-item').classList.toggle('checked', e.target.checked);
    });
  });

  container.querySelectorAll('[data-jump-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchPortalTab('workshop');
      const targetIdx = Number(btn.dataset.jumpStep);
      const stepBtn = document.querySelector(`[data-ws-step="${targetIdx}"]`);
      stepBtn?.click();
    });
  });

  document.getElementById('openWorkshopFromCard').addEventListener('click', () => {
    if (workshopInstance) workshopInstance.resetStepToStart();
    switchPortalTab('workshop');
  });
}

function renderPortalCases() {
  const grid = document.getElementById('portalCasesGrid');
  const list = SHOWCASE_PROJECTS.filter((p) => p.ageTier === state.ageTier);
  grid.innerHTML = renderPolaroidCards(list);
}

// ===== Init & Event Wiring =====
function init() {
  // Render L1 + L2 Homepage sections
  renderHomeWhy();
  renderHomeSyllabus();
  renderHomeShowcase();
  renderHomeFaq();

  // Enter Academy Portal buttons (from cards & footer)
  document.querySelectorAll('[data-enter-tier]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const tier = el.dataset.enterTier;
      enterAcademyPortal(tier, 'map');
    });
  });

  // Homepage showcase filter
  document.querySelectorAll('#homeShowcaseFilter .age-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.homeShowcaseFilter = pill.dataset.hfilter;
      document
        .querySelectorAll('#homeShowcaseFilter .age-pill')
        .forEach((p) => p.classList.toggle('active', p === pill));
      renderHomeShowcase();
    });
  });

  // Home logo scroll top
  document.getElementById('homeLogoBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // L3 Portal controls
  document.getElementById('backToHomeBtn').addEventListener('click', backToHomepage);

  const switchTrigger = document.getElementById('spaceSwitchTrigger');
  const capsuleWrap = document.getElementById('spaceCapsuleWrap');
  switchTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = capsuleWrap.classList.toggle('open');
    switchTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', () => closeSpaceDropdown());

  document.querySelectorAll('[data-switch-tier]').forEach((item) => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const newTier = item.dataset.switchTier;
      state.ageTier = newTier;
      closeSpaceDropdown();
      syncPortalChrome();
      renderPinboard();
      renderZineSheet();
      renderPortalCases();
      if (workshopInstance) workshopInstance.refresh();
      showToast(`已切换至「${ACADEMY_META[newTier].name}」专属空间`);
    });
  });

  document.querySelectorAll('.portal-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchPortalTab(tab.dataset.ptab));
  });

  // Trial Booking Modal
  const modal = document.getElementById('trialModal');
  document.getElementById('openModalBtn').addEventListener('click', () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('closeModalBtn').addEventListener('click', () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
  document.getElementById('trialForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const chosenTier = document.getElementById('modalTierSelect').value;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    showToast('🎉 预约已提交！已为你打开对应年龄院系空间先行体验');
    enterAcademyPortal(chosenTier, 'map');
  });

  // Initialize Unified 13-Course Workshop Engine
  syncPortalChrome();
  renderPinboard();
  renderZineSheet();
  renderPortalCases();

  workshopInstance = createCourseWorkshop(document.getElementById('lessonRoot'), {
    getModuleId: () => state.selectedModuleId,
    onSelectModule: (newModId) => {
      state.selectedModuleId = newModId;
      renderPinboard();
      renderZineSheet();
      workshopInstance.resetStepToStart();
    },
    getAgeTier: () => state.ageTier,
    onBackToMap: () => switchPortalTab('map'),
    onToast: showToast,
  });
}

init();
