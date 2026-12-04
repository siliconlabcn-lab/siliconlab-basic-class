// Unified 7-Step Interactive Studio Workshop Engine for ALL 13 SiliconLab Modules (01–13)
// Purely student/parent-facing inside the chosen Age Academy (zero exposed teacher notes)

import { MODULES, PHASES } from './data/curriculum.js?v=5';
import { LESSONS_PACK_A } from './data/lessons_pack_a.js?v=5';
import { LESSONS_PACK_B } from './data/lessons_pack_b.js?v=5';
import { PROMPT_LESSON_TIERS } from './lesson_prompt.js?v=5';

const ALL_PACKS = {
  ...LESSONS_PACK_A,
  ...LESSONS_PACK_B,
};

const DEFAULT_STEP_TYPES = [
  { num: '01', type: '真实痛点对比', minutes: 5 },
  { num: '02', type: '核心架构拆解', minutes: 7 },
  { num: '03', type: '动手实验 ①', minutes: 8 },
  { num: '04', type: '规格沙箱 ②', minutes: 7 },
  { num: '05', type: '对照迭代 ③', minutes: 7 },
  { num: '06', type: '实战判断力', minutes: 6 },
  { num: '07', type: '作品集资产交付', minutes: 5 },
];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Normalize either Module 04's bespoke tier schema or Pack A/B schema into one unified view object
export function getNormalizedLesson(moduleId, ageTier) {
  const mod = MODULES.find((m) => m.id === moduleId) || MODULES[3];
  const phase = PHASES.find((p) => p.id === mod.phaseId);

  if (moduleId === '04') {
    const t = PROMPT_LESSON_TIERS[ageTier] || PROMPT_LESSON_TIERS['12-15'];
    const labels = ['问题现场', '指令四要素', '上下文实验', '格式契约', '对照迭代', '可靠性核验', '作品集资产'];
    return {
      mod,
      phase,
      stepLabels: labels,
      badge: t.badge,
      subtitle: t.subtitle,
      projectTheme: t.projectTheme,
      s1: {
        title: t.s1Title,
        goal: t.s1Goal,
        vaguePrompt: t.s1VaguePrompt,
        vagueResult: t.s1VagueResult,
        clearPrompt: t.s1ClearPrompt,
        clearResult: t.s1ClearResult,
        takeaway: t.s1Takeaway,
      },
      s2: {
        title: t.s2Title,
        goal: t.s2Goal,
        blocks: t.s2Blocks,
        takeaway: t.s2Takeaway,
      },
      s3: {
        title: t.s3Title,
        goal: t.s3Goal,
        taskDesc: t.s3TaskDesc,
        cards: t.s3Cards,
        takeaway: t.s3Takeaway,
      },
      s4: {
        title: t.s4Title,
        goal: t.s4Goal,
        formats: t.s4Formats,
        takeaway: t.s4Takeaway,
      },
      s5: {
        title: t.s5Title,
        goal: t.s5Goal,
        problem: t.s5Problem,
        strategies: t.s5Strategies,
        takeaway: t.s5Takeaway,
      },
      s6: {
        title: t.s6Title,
        goal: t.s6Goal,
        cases: t.s6Cases,
        takeaway: t.s6Takeaway,
      },
      s7: {
        title: t.s7Title,
        goal: t.s7Goal,
        defaultIdea: t.s7DefaultIdea,
        placeholder: t.s7Placeholder,
        takeaway: t.s7Takeaway,
        templateFn: (idea) => t.s7TemplateFn(idea),
      },
    };
  }

  const pack = ALL_PACKS[moduleId] || ALL_PACKS['01'];
  const tm = pack.tierMeta[ageTier] || pack.tierMeta['12-15'];
  const tierModFocus = mod.tiers?.[ageTier];

  return {
    mod,
    phase,
    stepLabels: pack.stepLabels,
    badge: tm.badge,
    subtitle: tm.subtitle,
    projectTheme: tm.projectTheme,
    tierFocus: tierModFocus,
    s1: pack.s1,
    s2: pack.s2,
    s3: pack.s3,
    s4: pack.s4,
    s5: pack.s5,
    s6: pack.s6,
    s7: {
      title: pack.s7.title,
      goal: pack.s7.goal,
      defaultIdea: tm.defaultIdea,
      placeholder: '输入你想做的作品或功能名称…',
      takeaway: pack.s7.takeaway,
      templateFn: (idea) => pack.s7.templateFn(idea, tm.badge),
    },
  };
}

export function createCourseWorkshop(root, { getModuleId, onSelectModule, getAgeTier, onBackToMap, onToast }) {
  // Per-module + per-tier interactive state cache
  const cache = new Map();

  function getSlotState(modId, tier) {
    const key = `${modId}::${tier}`;
    if (!cache.has(key)) {
      const lesson = getNormalizedLesson(modId, tier);
      const allBlockIds = lesson.s2.blocks.map((b) => b.id);
      const firstGood = lesson.s3.cards.find((c) => c.good)?.id;
      const firstBad = lesson.s3.cards.find((c) => !c.good)?.id;
      cache.set(key, {
        step: 0,
        done: new Set(),
        s1Mode: 'vague',
        s1Seen: new Set(['vague']),
        s2Active: new Set(allBlockIds),
        s3Picked: new Set([firstGood, firstBad].filter(Boolean)),
        s4Format: lesson.s4.formats[0]?.id || 'free',
        s5Strat: null,
        s6Ans: {},
        s7Idea: '',
      });
    }
    return cache.get(key);
  }

  const toast = (msg) => onToast && onToast(msg);

  // Build static shell once
  root.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-top-bar">
        <button class="back-link" id="wsBackMapBtn">← 返回本院 13 门课程地图</button>

        <div class="ws-course-Jump">
          <label class="inline-tier-hint" for="wsModuleSelect">切换课程模块：</label>
          <select id="wsModuleSelect" class="ws-module-select"></select>
        </div>
      </div>

      <div class="lesson-title-row">
        <div>
          <div class="lesson-kicker" id="wsKicker"></div>
          <h1 class="lesson-h1" id="wsTitle"></h1>
          <p class="lesson-sub" id="wsSubtitle"></p>
        </div>
        <div class="lesson-meta">
          <span class="meta-chip accent" id="wsTierChip"></span>
          <span class="meta-chip" id="wsProjectChip"></span>
        </div>
      </div>

      <ol class="lesson-stepper seven-steps" id="wsStepper"></ol>
    </div>

    <div class="lesson-stage" id="wsStage"></div>
  `;

  root.querySelector('#wsBackMapBtn').addEventListener('click', () => onBackToMap && onBackToMap());

  const selectEl = root.querySelector('#wsModuleSelect');
  selectEl.innerHTML = MODULES.map((m) => `<option value="${m.id}">${m.title}</option>`).join('');
  selectEl.addEventListener('change', () => {
    onSelectModule && onSelectModule(selectEl.value);
  });

  function markDone(st, idx) {
    if (!st.done.has(idx)) {
      st.done.add(idx);
      renderStepper();
    }
  }

  function renderStepper() {
    const modId = getModuleId();
    const tier = getAgeTier();
    const lesson = getNormalizedLesson(modId, tier);
    const st = getSlotState(modId, tier);
    const stepperEl = root.querySelector('#wsStepper');

    stepperEl.innerHTML = DEFAULT_STEP_TYPES.map((meta, i) => {
      const label = lesson.stepLabels[i] || `环节 ${i + 1}`;
      const isCur = i === st.step;
      const isDone = st.done.has(i);
      return `
        <li>
          <button class="stepper-btn ${isCur ? 'current' : ''} ${isDone ? 'done' : ''}" data-ws-step="${i}">
            <span class="stepper-dot">${isDone && !isCur ? '✓' : meta.num}</span>
            <span class="stepper-label">${esc(label)}</span>
          </button>
        </li>`;
    }).join('');

    stepperEl.querySelectorAll('[data-ws-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.step = Number(btn.dataset.wsStep);
        render();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ===== 7 Step Renderers =====
  function renderStep0(lesson, st) {
    const isClear = st.s1Mode === 'clear';
    const boxText = isClear ? lesson.s1.clearPrompt : lesson.s1.vaguePrompt;
    const res = isClear ? lesson.s1.clearResult : lesson.s1.vagueResult;

    return {
      info: lesson.s1,
      html: `
        <div class="ws-split">
          <div class="ws-pane">
            <div class="ws-pane-head">
              <span class="ws-pane-label">做法对比切换</span>
              <div class="ws-seg">
                <button class="ws-seg-btn ${!isClear ? 'active bad' : ''}" data-s1="vague">对比 A · 常见踩坑做法</button>
                <button class="ws-seg-btn ${isClear ? 'active good' : ''}" data-s1="clear">对比 B · 标准工程做法</button>
              </div>
            </div>
            <pre class="ws-prompt-box ${isClear ? 'good' : 'bad'}">${esc(boxText)}</pre>
          </div>
          <div class="ws-pane">
            <div class="ws-pane-head">
              <span class="ws-pane-label">本院实战场景结果（${esc(lesson.projectTheme)}）</span>
            </div>
            <div class="ws-result-card ${isClear ? 'good' : 'bad'}">
              <div class="ws-result-title">${esc(res.headline)}</div>
              <ul class="ws-result-list">
                ${res.points.map((p) => `<li>${esc(p)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>`,
      bind: (stage) => {
        stage.querySelectorAll('[data-s1]').forEach((btn) => {
          btn.addEventListener('click', () => {
            st.s1Mode = btn.dataset.s1;
            st.s1Seen.add(st.s1Mode);
            if (st.s1Seen.size >= 2) markDone(st, 0);
            render();
          });
        });
      },
    };
  }

  function renderStep1(lesson, st) {
    const blocks = lesson.s2.blocks;
    const missing = blocks.filter((b) => !st.s2Active.has(b.id));
    const stackHtml = blocks
      .map((b) => {
        const on = st.s2Active.has(b.id);
        return `
          <button class="pillar-card ${on ? 'on' : 'off'}" data-pillar="${b.id}" style="--pcolor:${b.color}">
            <div class="pillar-top">
              <span class="pillar-name">${esc(b.name)}</span>
              <span class="pillar-switch">${on ? '✓ 已启用' : '✕ 已抽掉'}</span>
            </div>
            <div class="pillar-text">${esc(b.text)}</div>
          </button>`;
      })
      .join('');

    const diagHtml =
      missing.length === 0
        ? `<div class="ws-diag good">
            <div class="ws-diag-title">✅ 四大核心模块完整协同</div>
            <p>试着点击左侧任意一块将其<strong>「抽掉」</strong>，直观观察缺失该环节会引发什么真实故障或体验退化。</p>
          </div>`
        : `<div class="ws-diag warn">
            <div class="ws-diag-title">⚠️ 已抽掉 ${missing.length} 个核心模块 · 触发以下故障：</div>
            <ul>${missing.map((m) => `<li><strong>${esc(m.name)}：</strong>${esc(m.missingEffect)}</li>`).join('')}</ul>
          </div>`;

    return {
      info: lesson.s2,
      html: `
        <div class="ws-split">
          <div class="ws-pane">
            <div class="ws-pane-head"><span class="ws-pane-label">点击开关任意核心模块</span></div>
            <div class="pillar-stack">${stackHtml}</div>
          </div>
          <div class="ws-pane">
            <div class="ws-pane-head"><span class="ws-pane-label">系统联动后果诊断</span></div>
            ${diagHtml}
          </div>
        </div>`,
      bind: (stage) => {
        stage.querySelectorAll('[data-pillar]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.pillar;
            if (st.s2Active.has(id)) st.s2Active.delete(id);
            else st.s2Active.add(id);
            markDone(st, 1);
            render();
          });
        });
      },
    };
  }

  function renderStep2(lesson, st) {
    const cards = lesson.s3.cards;
    const sel = cards.filter((c) => st.s3Picked.has(c.id));
    const goodSel = sel.filter((c) => c.good).length;
    const totalGood = cards.filter((c) => c.good).length;
    const badSel = sel.filter((c) => !c.good);

    let qualityLabel = '待调整';
    let qualityCls = 'warn';
    let msg = '';

    if (badSel.length > 0) {
      qualityLabel = '存在错误或风险项';
      qualityCls = 'bad';
      msg = `当前混入了 ${badSel.length} 项踩坑做法（${badSel.map((b) => b.title).join('；')}），请点击取消勾选将其剔除！`;
    } else if (goodSel === totalGood) {
      qualityLabel = '满分工程配置 ✓';
      qualityCls = 'good';
      msg = '太棒了！你已精准保留全部高价值工程规范并排除了所有干扰与安全隐患。';
    } else {
      qualityLabel = '安全但尚未配齐';
      qualityCls = 'warn';
      msg = `已排除风险项，还差 ${totalGood - goodSel} 项关键正确做法未勾选，继续补齐吧！`;
    }

    const cardsHtml = cards
      .map((c) => {
        const on = st.s3Picked.has(c.id);
        return `
          <button class="ctx-card ${on ? 'on ' + (c.good ? 'is-good' : 'is-bad') : ''}" data-ctx="${c.id}">
            <div class="ctx-card-top">
              <span class="ctx-tag">${on ? (c.good ? '✓ 推荐做法' : '⚠️ 风险/干扰项') : '点击选择'}</span>
            </div>
            <div class="ctx-title">${esc(c.title)}</div>
            <div class="ctx-desc">${esc(c.desc)}</div>
          </button>`;
      })
      .join('');

    return {
      info: lesson.s3,
      html: `
        <p class="ws-task-banner">📌 <strong>动手任务：</strong>${esc(lesson.s3.taskDesc)}</p>
        <div class="ctx-grid">${cardsHtml}</div>
        <div class="ctx-meter-box ${qualityCls}">
          <div class="ctx-meter-head">
            <span>工作台实时诊断：<strong>${qualityLabel}</strong></span>
            <span class="ctx-token-pill">正确项进度：${goodSel} / ${totalGood}</span>
          </div>
          <p class="ctx-meter-msg">${esc(msg)}</p>
        </div>`,
      bind: (stage) => {
        stage.querySelectorAll('[data-ctx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.ctx;
            if (st.s3Picked.has(id)) st.s3Picked.delete(id);
            else st.s3Picked.add(id);

            const curSel = cards.filter((c) => st.s3Picked.has(c.id));
            if (curSel.length === totalGood && curSel.every((c) => c.good)) {
              markDone(st, 2);
              toast('⚡ 实验台配置全部正确！');
            }
            render();
          });
        });
      },
    };
  }

  function renderStep3(lesson, st) {
    const formats = lesson.s4.formats;
    const cur = formats.find((f) => f.id === st.s4Format) || formats[0];
    const tabsHtml = formats
      .map((f) => `<button class="fmt-tab ${f.id === cur.id ? 'active' : ''}" data-fmt="${f.id}">${esc(f.label)}</button>`)
      .join('');

    return {
      info: lesson.s4,
      html: `
        <div class="fmt-tabs">${tabsHtml}</div>
        <div class="ws-split">
          <div class="ws-pane">
            <div class="ws-pane-head"><span class="ws-pane-label">方案设定与配置内容</span></div>
            <div class="fmt-rule-bar"><strong>核心特征：</strong>${esc(cur.promptRule)}</div>
            <pre class="ws-code-box">${esc(cur.rawOutput)}</pre>
          </div>
          <div class="ws-pane">
            <div class="ws-pane-head"><span class="ws-pane-label">运行效果与工程评估</span></div>
            <div class="ws-result-card ${cur.parsedOk ? 'good' : 'bad'}">
              <div class="ws-result-title">${cur.parsedOk ? '方案可行性评估' : '踩坑预警'}</div>
              <p style="margin:8px 0 0; line-height:1.7;">${esc(cur.uiPreview)}</p>
            </div>
          </div>
        </div>`,
      bind: (stage) => {
        stage.querySelectorAll('[data-fmt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            st.s4Format = btn.dataset.fmt;
            markDone(st, 3);
            render();
          });
        });
      },
    };
  }

  function renderStep4(lesson, st) {
    const strats = lesson.s5.strategies;
    const chosen = strats.find((s) => s.id === st.s5Strat);
    const listHtml = strats
      .map((s) => {
        const isSel = st.s5Strat === s.id;
        return `
          <button class="strat-btn ${isSel ? 'selected ' + s.verdict : ''}" data-strat="${s.id}">
            <span class="strat-radio">${isSel ? '●' : '○'}</span>
            <span>${esc(s.label)}</span>
          </button>`;
      })
      .join('');

    const evalHtml = chosen
      ? `<div class="eval-board ${chosen.verdict}">
          <div class="eval-head">
            <span>🧪 三项验收指标结果</span>
            <span class="eval-score">达标数：${chosen.passCount} / 3</span>
          </div>
          <div class="eval-bars">
            ${[1, 2, 3]
              .map(
                (n) =>
                  `<span class="eval-pill ${n <= chosen.passCount ? 'pass' : 'fail'}">验收项 0${n} ${n <= chosen.passCount ? '✓ 达标' : '✕ 未通过'}</span>`
              )
              .join('')}
          </div>
          <p class="eval-detail">${esc(chosen.detail)}</p>
        </div>`
      : '<div class="eval-placeholder">👆 请选择上方任意一种处理策略，立即查看验证结果。</div>';

    return {
      info: lesson.s5,
      html: `
        <div class="ws-problem-card">
          <span class="problem-badge">真实卡点情境</span>
          <p>${esc(lesson.s5.problem)}</p>
        </div>
        <div class="strat-list">${listHtml}</div>
        ${evalHtml}`,
      bind: (stage) => {
        stage.querySelectorAll('[data-strat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            st.s5Strat = btn.dataset.strat;
            const c = strats.find((x) => x.id === st.s5Strat);
            if (c && c.verdict === 'good') {
              markDone(st, 4);
              toast('✅ 最优迭代策略 3/3 验收全通过！');
            }
            render();
          });
        });
      },
    };
  }

  function renderStep5(lesson, st) {
    const cases = lesson.s6.cases;
    const html = cases
      .map((c, qi) => {
        const picked = st.s6Ans[qi];
        const opts = c.options
          .map((opt, oi) => {
            let cls = '';
            if (picked !== undefined) {
              if (oi === c.answer) cls = 'correct';
              else if (oi === picked) cls = 'wrong';
            }
            return `
              <button class="case-opt ${cls}" data-cq="${qi}" data-co="${oi}">
                <span class="case-letter">${String.fromCharCode(65 + oi)}</span>
                <span>${esc(opt)}</span>
              </button>`;
          })
          .join('');

        const fb =
          picked !== undefined
            ? `<div class="case-explain">
                <strong>${picked === c.answer ? '✓ 判断准确：' : '💡 关键解析：'}</strong>${esc(c.explain)}
              </div>`
            : '';

        return `
          <div class="case-box">
            <div class="case-q"><span class="case-badge">决策挑战 0${qi + 1}</span>${esc(c.q)}</div>
            <div class="case-opts">${opts}</div>
            ${fb}
          </div>`;
      })
      .join('');

    return {
      info: lesson.s6,
      html,
      bind: (stage) => {
        stage.querySelectorAll('[data-cq]').forEach((btn) => {
          btn.addEventListener('click', () => {
            st.s6Ans[Number(btn.dataset.cq)] = Number(btn.dataset.co);
            if (cases.every((c, idx) => st.s6Ans[idx] === c.answer)) {
              markDone(st, 5);
            }
            render();
          });
        });
      },
    };
  }

  function renderStep6(lesson, st) {
    const curIdea = st.s7Idea || lesson.s7.defaultIdea;
    const md = lesson.s7.templateFn(curIdea);

    return {
      info: lesson.s7,
      html: `
        <div class="asset-input-bar">
          <label class="asset-label" for="wsAssetInput">定制你的作品名称：</label>
          <input
            id="wsAssetInput"
            class="asset-input"
            type="text"
            maxlength="60"
            value="${esc(curIdea)}"
            placeholder="${esc(lesson.s7.placeholder)}"
          />
          <button class="lesson-btn primary" id="wsCopyAssetBtn">📋 一键复制本课资产文档</button>
        </div>

        <div class="asset-paper">
          <div class="washi-strip washi-lime"></div>
          <div class="asset-paper-head">
            <span class="spec-filename">📄 PORTFOLIO_ASSET_${lesson.mod.id}.md（${esc(lesson.badge)}专属模板）</span>
            <span class="spec-stamp">SHIPPED ASSET</span>
          </div>
          <pre class="asset-pre" id="wsAssetPre">${esc(md)}</pre>
        </div>`,
      bind: (stage) => {
        markDone(st, 6);
        const inp = stage.querySelector('#wsAssetInput');
        const pre = stage.querySelector('#wsAssetPre');
        const copyBtn = stage.querySelector('#wsCopyAssetBtn');
        if (inp && pre) {
          inp.addEventListener('input', () => {
            st.s7Idea = inp.value.trim();
            pre.textContent = lesson.s7.templateFn(st.s7Idea || lesson.s7.defaultIdea);
          });
        }
        if (copyBtn && pre) {
          copyBtn.addEventListener('click', () => {
            navigator.clipboard?.writeText(pre.textContent).catch(() => {});
            toast(`✅ 已复制《${lesson.mod.shortName}》作品集规格资产！`);
          });
        }
      },
    };
  }

  const STEP_FNS = [renderStep0, renderStep1, renderStep2, renderStep3, renderStep4, renderStep5, renderStep6];

  function render() {
    const modId = getModuleId();
    const tier = getAgeTier();
    const lesson = getNormalizedLesson(modId, tier);
    const st = getSlotState(modId, tier);

    selectEl.value = modId;
    root.querySelector('#wsKicker').textContent = `${lesson.phase ? lesson.phase.code + ' · ' + lesson.phase.title : ''} · 七步互动课堂`;
    root.querySelector('#wsTitle').textContent = lesson.mod.title;
    root.querySelector('#wsSubtitle').textContent = lesson.subtitle;
    root.querySelector('#wsTierChip').textContent = lesson.badge;
    root.querySelector('#wsProjectChip').textContent = `本课实战：${lesson.projectTheme}`;

    renderStepper();

    const stepMeta = DEFAULT_STEP_TYPES[st.step];
    const stepOut = STEP_FNS[st.step](lesson, st);
    const curModIdx = MODULES.findIndex((m) => m.id === modId);
    const nextMod = curModIdx >= 0 && curModIdx < MODULES.length - 1 ? MODULES[curModIdx + 1] : null;

    const stage = root.querySelector('#wsStage');
    stage.innerHTML = `
      <article class="lesson-card">
        <div class="lesson-card-head">
          <div class="step-head-left">
            <span class="step-type">STEP ${stepMeta.num} / 07 · ${stepMeta.type}</span>
            <span class="step-tier-pill">${esc(lesson.badge)}</span>
          </div>
          <span class="step-time">建议节奏：${stepMeta.minutes} 分钟</span>
        </div>

        <h2 class="lesson-card-title">${esc(stepOut.info.title)}</h2>
        <p class="step-goal-line">🎯 <strong>本步目标：</strong>${esc(stepOut.info.goal)}</p>

        <div class="lesson-body">${stepOut.html}</div>

        <div class="keypoint">💡 <strong>核心收获：</strong>${esc(stepOut.info.takeaway)}</div>
      </article>

      <div class="lesson-nav">
        <button class="lesson-btn" id="wsPrevBtn" ${st.step === 0 ? 'disabled' : ''}>← 上一步</button>
        <span class="lesson-nav-count">第 ${st.step + 1} / 7 步 · ${esc(lesson.mod.shortName)}</span>
        ${
          st.step < 6
            ? `<button class="lesson-btn primary" id="wsNextBtn">下一步：${esc(lesson.stepLabels[st.step + 1])} →</button>`
            : nextMod
              ? `<button class="lesson-btn primary" id="wsNextCourseBtn">完成本课 · 进入下一课《${esc(nextMod.shortName)}》→</button>`
              : `<button class="lesson-btn primary" id="wsFinishAllBtn">🎉 完成全部 13 课闭环 · 返回课程地图</button>`
        }
      </div>
    `;

    stepOut.bind(stage);

    stage.querySelector('#wsPrevBtn')?.addEventListener('click', () => {
      st.step -= 1;
      render();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    stage.querySelector('#wsNextBtn')?.addEventListener('click', () => {
      st.step += 1;
      render();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    stage.querySelector('#wsNextCourseBtn')?.addEventListener('click', () => {
      if (nextMod && onSelectModule) {
        onSelectModule(nextMod.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    stage.querySelector('#wsFinishAllBtn')?.addEventListener('click', () => {
      onBackToMap && onBackToMap();
    });
  }

  render();

  return {
    refresh: () => render(),
    resetStepToStart: () => {
      const st = getSlotState(getModuleId(), getAgeTier());
      st.step = 0;
      render();
    },
  };
}
