(function () {
  const STORAGE_KEY = 'screen_golf_caddie_pwa_v1';

  const BRANDS = {
    golfzon_nx: {
      badge: 'NX',
      name: '골프존 투비전 NX',
      ballSpeedConst: 0.200,
      cupsPerClub: 6,
      cupWidthFactor: 1.0,
      roughLoss: 0.12,
      deepRoughLoss: 0.22,
      bunkerLoss: 0.40,
      fwBunkerLoss: 0.15,
      spinRollFactor: 1.0,
      roughExtraRoll: 4.0,
      deepRoughExtraRoll: 6.0,
      greens: [
        { id: 'slow', label: '느림', stimp: 2.1 },
        { id: 'normal', label: '보통', stimp: 2.3 },
        { id: 'sfast', label: '약빠', stimp: 2.6 },
        { id: 'fast', label: '빠름', stimp: 2.8 },
        { id: 'vfast', label: '매빠', stimp: 3.1 }
      ],
      getHeightMult(stimp, elev, dist) {
        if (stimp >= 2.8) {
          if (elev >= 0) return 15;
          return dist >= 10 ? 15 : 10;
        }
        return 10;
      },
      puttingTip: 'NX 공식: 빠름(2.8)·매빠(3.1)는 오르막 ×15, 내리막 10m↑ ×15 / 10m↓ ×10. 보통·약빠는 ×10, 격자 1칸 = 1클럽 = 6컵.',
      approachTip: '투비전 NX 러프는 백스핀 감소로 낙하 후 3~5m 더 구릅니다. 벙커는 스윙 감각을 1.6배 강하게 가져가세요.',
      fairwayTip: 'NX 5분할 모션플레이트: 내리막은 고저차의 약 70%만 빼고, 러프에서는 사이드스핀이 줄어 직진성이 강해집니다.'
    },
    golfzon_plus: {
      badge: 'NX+',
      name: '골프존 투비전 NX 플러스',
      ballSpeedConst: 0.200,
      cupsPerClub: 6,
      cupWidthFactor: 1.0,
      roughLoss: 0.13,
      deepRoughLoss: 0.23,
      bunkerLoss: 0.38,
      fwBunkerLoss: 0.15,
      spinRollFactor: 0.72,
      roughExtraRoll: 2.0,
      deepRoughExtraRoll: 3.5,
      greens: [
        { id: 'slow', label: '느림', stimp: 2.1 },
        { id: 'normal', label: '보통', stimp: 2.3 },
        { id: 'sfast', label: '약빠', stimp: 2.6 },
        { id: 'fast', label: '빠름', stimp: 2.8 },
        { id: 'vfast', label: '매빠', stimp: 3.1 }
      ],
      getHeightMult(stimp, elev, dist) {
        if (stimp >= 2.8) {
          if (elev >= 0) return 15;
          return dist >= 10 ? 15 : 10;
        }
        return 10;
      },
      puttingTip: '투비전 NX+(최신 NX): 고저차 공식은 NX와 동일(빠름↑ ×15 / 내리막 10m↓ ×10). 4m 이하 바닥 스크린 홀컵과 3종 매트 정밀 센싱을 활용하세요.',
      approachTip: 'NX+ AI 스핀센서는 피치·로브의 실제 백스핀을 정밀 측정합니다. 기존 NX보다 그린에서 더 잘 서므로(런 약 25~30% 감소) 핀 가까이 캐리로 공략해도 좋습니다.',
      fairwayTip: 'NX+ AI 스핀센서 + 리얼리티 CC: 페이드·드로우 실측 스핀과 러프 구질이 필드에 가깝게 구현됩니다.'
    },
    kakao_quantum: {
      badge: '퀀텀',
      name: '카카오 프렌즈 스크린 퀀텀',
      ballSpeedConst: 0.270,
      cupsPerClub: 6,
      cupWidthFactor: 0.68,
      roughLoss: 0.15,
      deepRoughLoss: 0.24,
      bunkerLoss: 0.35,
      fwBunkerLoss: 0.16,
      spinRollFactor: 0.85,
      roughExtraRoll: 3.0,
      deepRoughExtraRoll: 5.0,
      greens: [
        { id: 'normal', label: '보통', stimp: 2.4 },
        { id: 'sfast', label: '약빠', stimp: 2.7 },
        { id: 'fast', label: '빠름', stimp: 2.9 },
        { id: 'vfast', label: '매빠', stimp: 3.2 }
      ],
      getHeightMult(stimp, elev, dist) {
        if (stimp >= 2.9) {
          if (elev >= 0) return 15;
          return dist >= 10 ? 14 : 10;
        }
        return elev >= 0 ? 12 : 10;
      },
      puttingTip: '카카오 퀀텀은 필드 물리에 가까워 골프존보다 약 18% 낮은 볼스피드로도 충분히 굴러갑니다. 매장마다 차이는 볼스피드표 탭의 1타 자동 보정으로 바로 맞추세요.',
      approachTip: '퀀텀은 러프 페널티(-15%)와 스핀 감소를 현실적으로 반영합니다. 9분할 플레이트 발디딤 경사를 꼭 확인하세요.',
      fairwayTip: '카카오 퀀텀 9개 가변 스윙플레이트는 발끝 경사 구질 변화가 뚜렷하므로 경사지에서 반 클럽 여유를 두세요.'
    }
  };

  const DEFAULT_BAG = [
    { club: 'DR', dist: 220 },
    { club: '3W', dist: 195 },
    { club: 'U4', dist: 175 },
    { club: '5I', dist: 165 },
    { club: '6I', dist: 155 },
    { club: '7I', dist: 145 },
    { club: '8I', dist: 135 },
    { club: '9I', dist: 125 },
    { club: 'PW', dist: 110 },
    { club: '50°', dist: 95 },
    { club: '54°', dist: 80 },
    { club: '58°', dist: 65 }
  ];

  const DEFAULT_WEDGES = [
    { name: 'PW', c7: 35, c8: 60, c9: 85, full: 110 },
    { name: '50°', c7: 25, c8: 45, c9: 70, full: 95 },
    { name: '54°', c7: 18, c8: 35, c9: 55, full: 80 },
    { name: '58°', c7: 12, c8: 25, c9: 42, full: 65 }
  ];

  const MISS_ITEMS = [
    { id: 'tee_left', label: '티샷 좌측/훅' },
    { id: 'tee_right', label: '티샷 우측/슬' },
    { id: 'tee_ob', label: '티샷 OB/해저드' },
    { id: 'app_short', label: '어프로치 짧음' },
    { id: 'app_long', label: '어프로치 김' },
    { id: 'app_chunk', label: '뒤땅/탑핑' },
    { id: 'putt_short', label: '퍼팅 짧음' },
    { id: 'putt_long', label: '퍼팅 김' },
    { id: 'putt_line', label: '퍼팅 라인미스' }
  ];

  const WIND_VECTORS = {
    NONE: { head: 0, cross: 0, label: '무풍' },
    N: { head: 1, cross: 0, label: '맞바람' },
    NE: { head: 0.71, cross: 0.71, label: '우측 맞바람' },
    E: { head: 0, cross: 1, label: '우측 횡풍' },
    SE: { head: -0.71, cross: 0.71, label: '우측 뒷바람' },
    S: { head: -1, cross: 0, label: '뒷바람' },
    SW: { head: -0.71, cross: -0.71, label: '좌측 뒷바람' },
    W: { head: 0, cross: -1, label: '좌측 횡풍' },
    NW: { head: 0.71, cross: -0.71, label: '좌측 맞바람' }
  };

  const DEFAULT_CAL_10M = 4.39;

  const defaultState = {
    calV2: true,
    brand: 'golfzon_plus',
    activeTab: 'putting',
    subTabs: { putt: 'ctrl', app: 'dist', fw: 'wind' },
    matAdjust: 0,
    calSpeed10m: DEFAULT_CAL_10M,
    brandCal: { golfzon_nx: 1.0, golfzon_plus: 1.0, kakao_quantum: 1.0 },
    greenId: 'sfast',
    puttDist: 5.0,
    puttElev: 0.0,
    cupDir: 'C',
    cupCount: 0,
    attackMode: 'std',
    fringe: false,
    appDist: 30,
    appElev: 0,
    appLie: 'fairway',
    appTraj: 'pitch',
    appGreenSlope: 'flat',
    appSideFlow: 'C',
    appSideLevel: 2,
    appToe: 'flat',
    appWindDir: 'NONE',
    appWindSpeed: 0,
    fwDist: 145,
    fwElev: 0,
    fwWindDir: 'NONE',
    fwWindSpeed: 0,
    fwLie: 'fairway',
    fwToe: 'flat',
    layupTotal: 220,
    layupLeave: 80,
    bag: JSON.parse(JSON.stringify(DEFAULT_BAG)),
    wedges: JSON.parse(JSON.stringify(DEFAULT_WEDGES)),
    misses: {}
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      const merged = Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
      merged.subTabs = Object.assign({ putt: 'ctrl', app: 'dist', fw: 'wind' }, parsed.subTabs || {});
      merged.brandCal = Object.assign({ golfzon_nx: 1.0, golfzon_plus: 1.0, kakao_quantum: 1.0 }, parsed.brandCal || {});
      if (!parsed.calV2) {
        merged.calSpeed10m = DEFAULT_CAL_10M;
        merged.calV2 = true;
      }
      return merged;
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function tapHaptic() {
    try {
      if (navigator.vibrate) navigator.vibrate(6);
    } catch (e) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1700);
  }

  function updateSliderFill(el) {
    if (!el) return;
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max) || 100;
    const val = parseFloat(el.value) || 0;
    const pct = ((val - min) / (max - min)) * 100;
    el.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct))}%`);
  }

  function getBrand() {
    return BRANDS[state.brand] || BRANDS.golfzon_plus;
  }

  function getGreen() {
    const b = getBrand();
    let g = b.greens.find(x => x.id === state.greenId);
    if (!g) {
      g = b.greens.find(x => x.id === 'sfast') || b.greens[0];
      state.greenId = g.id;
    }
    return g;
  }

  function calcBallSpeed(effDist, stimp) {
    const b = getBrand();
    const k = b.ballSpeedConst || 0.200;
    const userRatio = state.calSpeed10m / DEFAULT_CAL_10M;
    const brandRatio = (state.brandCal && state.brandCal[state.brand]) || 1.0;
    const matFactor = 1 + (state.matAdjust / 100);
    const safeDist = Math.max(0.3, effDist);
    return Math.sqrt(safeDist / (k * stimp)) * userRatio * brandRatio * matFactor;
  }

  function renderBrandHeader() {
    document.getElementById('mat-badge').textContent = (state.matAdjust > 0 ? '+' : '') + state.matAdjust + '%';
    document.querySelectorAll('.brand-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.brand === state.brand);
    });
  }

  function renderTabs() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.tab === state.activeTab);
    });
    document.querySelectorAll('.tab-panel').forEach(sec => {
      sec.hidden = sec.id !== 'tab-' + state.activeTab;
    });
    renderSubTabs();
  }

  function renderSubTabs() {
    ['putt', 'app', 'fw'].forEach(group => {
      const current = state.subTabs[group];
      document.querySelectorAll(`[data-subtab^="${group}:"]`).forEach(btn => {
        const sub = btn.dataset.subtab.split(':')[1];
        btn.dataset.active = String(sub === current);
        const panel = document.getElementById(`subview-${group}-${sub}`);
        if (panel) panel.hidden = sub !== current;
      });
    });
  }

  function renderGreenChips() {
    const b = getBrand();
    const current = getGreen();
    const container = document.getElementById('green-speed-chips');
    container.innerHTML = '';
    b.greens.forEach(g => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.style.flex = '1 0 auto';
      btn.dataset.active = String(g.id === current.id);
      btn.textContent = `${g.label} ${g.stimp.toFixed(1)}`;
      btn.addEventListener('click', () => {
        tapHaptic();
        state.greenId = g.id;
        saveState();
        renderPutting();
      });
      container.appendChild(btn);
    });
    document.getElementById('green-stimp-label').textContent = `${current.label} (${current.stimp.toFixed(1)}m)`;
  }

  function renderMatSvg(aimCups, dir, grid10) {
    const svg = document.getElementById('putt-mat-svg');
    const cx = 170;
    const ballY = 70;
    const targetY = 18;
    const maxPx = 115;
    const sign = dir === 'L' ? -1 : (dir === 'R' ? 1 : 0);
    const clampedGrid = Math.min(2.2, grid10);
    const targetX = cx + sign * (clampedGrid / 2.2) * maxPx;
    const dirLabel = sign === 0 ? '직진' : (sign < 0 ? `좌 ${aimCups.toFixed(1)}컵` : `우 ${aimCups.toFixed(1)}컵`);

    svg.innerHTML = `
      <rect x="8" y="8" width="324" height="72" rx="12" fill="#0b0f0d" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
      <line x1="8" y1="18" x2="332" y2="18" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4" stroke-width="1"/>
      <line x1="${cx}" y1="8" x2="${cx}" y2="80" stroke="rgba(255,255,255,0.18)" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="${cx - 52}" y1="8" x2="${cx - 52}" y2="80" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <line x1="${cx + 52}" y1="8" x2="${cx + 52}" y2="80" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <line x1="${cx}" y1="${ballY}" x2="${targetX}" y2="${targetY}" stroke="#2ee07f" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="${targetX}" cy="${targetY}" r="5" fill="#dfb979"/>
      <circle cx="${cx}" cy="${ballY}" r="5" fill="#f4f7f5" stroke="#2ee07f" stroke-width="2"/>
      <text x="18" y="32" fill="#5b6961" font-size="11" font-family="sans-serif">매트 끝선</text>
      <text x="18" y="72" fill="#5b6961" font-size="11" font-family="sans-serif">공 위치</text>
      <text x="${Math.min(266, Math.max(76, targetX))}" y="47" text-anchor="middle" fill="#f4f7f5" font-size="12" font-weight="700" font-family="monospace">${dirLabel}</text>
    `;
  }

  function renderPutting() {
    renderGreenChips();
    const b = getBrand();
    const g = getGreen();
    const dist = state.puttDist;
    const elev = state.puttElev;
    const mult = b.getHeightMult(g.stimp, elev, dist);
    const elevAdj = elev * mult;
    const fringeAdj = state.fringe ? 1.2 : 0;

    let attackDistAdj = 0;
    let aimCups = state.cupDir === 'C' ? 0 : state.cupCount;
    if (state.attackMode === 'one_one') {
      attackDistAdj = 1.0;
      aimCups = Math.max(0, aimCups - 1.0);
    } else if (state.attackMode === 'half') {
      attackDistAdj = 0.8;
      aimCups = aimCups * 0.5;
    }

    const effDist = Math.max(0.5, dist + elevAdj + fringeAdj + attackDistAdj);
    const ballSpeed = calcBallSpeed(effDist, g.stimp);
    const heads = Math.max(0.5, ballSpeed / 1.45);

    document.getElementById('putt-ballspeed').textContent = ballSpeed.toFixed(2);
    document.getElementById('putt-eff-dist').textContent = effDist.toFixed(1);
    document.getElementById('putt-head-est').textContent = `${heads.toFixed(1)} 헤드`;

    const signElev = elev >= 0 ? `+${elevAdj.toFixed(2)}` : `${elevAdj.toFixed(2)}`;
    const extraStr = (fringeAdj ? ' +프린지' : '') + (attackDistAdj ? ` +공격${attackDistAdj}` : '');
    document.getElementById('putt-formula-badge').textContent = `${dist.toFixed(2)}m (${signElev}m, ×${mult})${extraStr}`;

    document.getElementById('putt-dist-val').textContent = `${dist.toFixed(2)} m`;
    const distSlider = document.getElementById('putt-dist-slider');
    distSlider.value = dist;
    updateSliderFill(distSlider);
    const distInput = document.getElementById('putt-dist-input');
    if (distInput && document.activeElement !== distInput) {
      distInput.value = dist.toFixed(2);
    }

    const elevEl = document.getElementById('putt-elev-val');
    elevEl.textContent = elev === 0 ? '0.00 m' : (elev > 0 ? `+${elev.toFixed(2)} m` : `${elev.toFixed(2)} m`);
    elevEl.classList.toggle('is-up', elev > 0);
    elevEl.classList.toggle('is-down', elev < 0);
    const elevSlider = document.getElementById('putt-elev-slider');
    elevSlider.value = elev;
    updateSliderFill(elevSlider);
    const elevInput = document.getElementById('putt-elev-input');
    if (elevInput && document.activeElement !== elevInput) {
      elevInput.value = elev.toFixed(2);
    }

    const dirLabel = state.cupDir === 'L' ? '좌' : (state.cupDir === 'R' ? '우' : '직진');
    document.getElementById('putt-cup-val').textContent = state.cupDir === 'C' || state.cupCount === 0
      ? '직진 (0컵)'
      : `${dirLabel} ${state.cupCount.toFixed(1)}컵`;
    const cupSlider = document.getElementById('putt-cup-slider');
    cupSlider.value = state.cupCount;
    updateSliderFill(cupSlider);

    document.getElementById('putt-club-equiv').textContent = `${(state.cupCount / b.cupsPerClub).toFixed(2)} 클럽`;
    document.getElementById('putt-fringe').checked = state.fringe;

    document.querySelectorAll('.cup-dir-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.cupDir === state.cupDir);
    });
    document.querySelectorAll('.attack-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.attack === state.attackMode);
    });

    const adjustedCups = aimCups * b.cupWidthFactor;
    const grid10 = state.cupDir === 'C' ? 0 : adjustedCups / Math.max(1, dist);
    const grid5 = grid10 * 2;
    const cm10 = grid10 * 5.0;
    const cm5 = grid5 * 5.0;

    const aimText = (state.cupDir === 'C' || aimCups <= 0)
      ? '정면 직진'
      : `${dirLabel} ${aimCups.toFixed(1)}컵${state.brand === 'kakao_quantum' ? ` (체감 ${adjustedCups.toFixed(1)})` : ''}`;

    document.getElementById('putt-aim-summary').textContent = aimText;
    document.getElementById('putt-aim-badge-2').textContent = aimText;
    document.getElementById('putt-hud-green').textContent = `${g.label} ${g.stimp.toFixed(1)} · 10° ${grid10.toFixed(2)}칸`;
    document.getElementById('putt-line-10').textContent = `${grid10.toFixed(2)} 칸 (${cm10.toFixed(1)} cm)`;
    document.getElementById('putt-line-5').textContent = `${grid5.toFixed(2)} 칸 (${cm5.toFixed(1)} cm)`;
    document.getElementById('putt-brand-tip').textContent = b.puttingTip;

    renderMatSvg(aimCups, state.cupDir, grid10);

    const calBadge = document.getElementById('putt-cal-badge');
    if (calBadge) {
      const totalRatio = (state.calSpeed10m / DEFAULT_CAL_10M) * ((state.brandCal && state.brandCal[state.brand]) || 1.0) * (1 + state.matAdjust / 100);
      const pct = Math.round(totalRatio * 100);
      calBadge.textContent = `${b.badge} ${pct}%`;
    }

    const distances = [1, 2, 3, 5, 7, 10, 12, 15, 20];
    const tbody = document.getElementById('putt-cheatsheet-body');
    tbody.innerHTML = '';
    distances.forEach(d => {
      const v = calcBallSpeed(d, g.stimp);
      const hd = Math.max(0.5, v / 1.45);
      const upMult = b.getHeightMult(g.stimp, 0.1, d);
      const vUp = calcBallSpeed(d + 0.1 * upMult, g.stimp);
      const tr = document.createElement('tr');
      const isCurrent = Math.abs(d - dist) < 0.26;
      tr.className = 'clickable' + (isCurrent ? ' is-current' : '');
      tr.innerHTML = `
        <td>${d}m</td>
        <td class="r" style="color:var(--emerald);font-weight:700;">${v.toFixed(2)} m/s</td>
        <td class="r">${hd.toFixed(1)}</td>
        <td class="r" style="color:var(--text-2);">${vUp.toFixed(2)} m/s</td>
      `;
      tr.addEventListener('click', () => {
        tapHaptic();
        state.puttDist = d;
        saveState();
        renderPutting();
      });
      tbody.appendChild(tr);
    });
  }

  function renderApproach() {
    const b = getBrand();
    const dist = state.appDist;
    const elev = state.appElev;
    const effTotal = Math.max(3, dist + elev * (elev >= 0 ? 1.0 : 0.7));

    const lieMap = {
      fairway: { label: '페어웨이', loss: 0, extraRoll: 0 },
      fringe: { label: '그린 에지', loss: 0, extraRoll: 1.5 },
      rough: { label: `러프 -${Math.round(b.roughLoss * 100)}%`, loss: b.roughLoss, extraRoll: b.roughExtraRoll },
      deep_rough: { label: `딥러프 -${Math.round(b.deepRoughLoss * 100)}%`, loss: b.deepRoughLoss, extraRoll: b.deepRoughExtraRoll },
      bunker: { label: `벙커 -${Math.round(b.bunkerLoss * 100)}%`, loss: b.bunkerLoss, extraRoll: 2.0 * b.spinRollFactor }
    };
    const lie = lieMap[state.appLie] || lieMap.fairway;

    const trajRatio = {
      chip: { carry: 0.58, roll: 0.42 },
      pitch: { carry: 0.80, roll: 0.20 },
      lob: { carry: 0.92, roll: 0.08 }
    }[state.appTraj];

    const slopeMult = { up: 0.65, flat: 1.0, down: 1.45 }[state.appGreenSlope];
    const baseRoll = effTotal * trajRatio.roll * slopeMult * (state.appTraj === 'chip' ? 1.0 : b.spinRollFactor);
    const estRoll = Math.min(effTotal * 0.65, baseRoll + lie.extraRoll);
    const landCarry = Math.max(2, effTotal - estRoll);
    const swingFeelCarry = landCarry / (1 - lie.loss);

    document.getElementById('app-lie-badge').textContent = lie.label;
    document.getElementById('app-swing-carry').textContent = Math.round(swingFeelCarry);
    document.getElementById('app-land-carry').textContent = Math.round(landCarry);
    document.getElementById('app-roll').textContent = Math.round(estRoll);
    document.getElementById('app-dist-val').textContent = `${dist} m`;

    const appDistSlider = document.getElementById('app-dist-slider');
    appDistSlider.value = dist;
    updateSliderFill(appDistSlider);

    const appElevEl = document.getElementById('app-elev-val');
    appElevEl.textContent = elev === 0 ? '0.00 m' : (elev > 0 ? `+${elev.toFixed(2)} m` : `${elev.toFixed(2)} m`);
    appElevEl.classList.toggle('is-up', elev > 0);
    appElevEl.classList.toggle('is-down', elev < 0);
    const appElevSlider = document.getElementById('app-elev-slider');
    appElevSlider.value = elev;
    updateSliderFill(appElevSlider);

    document.querySelectorAll('.app-lie-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.appLie === state.appLie);
    });
    document.querySelectorAll('.traj-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.traj === state.appTraj);
    });
    document.querySelectorAll('.gslope-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.gslope === state.appGreenSlope);
    });

    const candidates = [];
    const clockNames = [
      { key: 'c7', label: '7시' },
      { key: 'c8', label: '8시' },
      { key: 'c9', label: '9시' },
      { key: 'full', label: '풀스윙' }
    ];
    state.wedges.forEach(w => {
      clockNames.forEach(c => {
        const val = Number(w[c.key]) || 0;
        candidates.push({
          wedge: w.name,
          clock: c.label,
          carry: val,
          diff: Math.abs(val - swingFeelCarry)
        });
      });
    });
    candidates.sort((a, b) => a.diff - b.diff);
    const top2 = candidates.slice(0, 2);
    if (top2[0]) {
      document.getElementById('app-top-rec-pill').textContent = `추천 ${top2[0].wedge} ${top2[0].clock}`;
    }

    document.getElementById('app-wedge-recs').innerHTML = top2.map((r, idx) => {
      const delta = Math.round(swingFeelCarry - r.carry);
      const deltaStr = delta === 0 ? '딱 맞음' : (delta > 0 ? `+${delta}m 더` : `${delta}m 덜`);
      return `
        <div class="rec-row ${idx === 0 ? 'primary' : ''}">
          <span class="rec-main">${idx === 0 ? '추천 1' : '대안'} · ${r.wedge} ${r.clock}</span>
          <span class="rec-sub">기준 ${r.carry}m (${deltaStr})</span>
        </div>
      `;
    }).join('');

    // 화면 돌리기 계산
    const flowSign = state.appSideFlow === 'L' ? 1 : (state.appSideFlow === 'R' ? -1 : 0);
    const levelBase = { 1: 0.7, 2: 1.5, 3: 2.5 }[state.appSideLevel] || 1.5;
    const rollScale = Math.min(1.6, Math.max(0.35, estRoll / 5.0));
    const flowAimRight = flowSign * levelBase * rollScale;

    const plateMult = state.brand === 'kakao_quantum' ? 1.12 : 1.0;
    const toeMag = Math.min(3.5, Math.max(0.8, dist * 0.045)) * plateMult;
    const toeAimRight = state.appToe === 'up' ? toeMag : (state.appToe === 'down' ? -toeMag : 0);

    const windSign = state.appWindDir === 'R' ? 1 : (state.appWindDir === 'L' ? -1 : 0);
    const appWSpd = state.appWindDir === 'NONE' ? 0 : state.appWindSpeed;
    const windHeightFactor = dist < 18 ? 0.35 : 1.0;
    const windAimRight = windSign * appWSpd * (dist / 100) * 1.3 * windHeightFactor;

    const openBase = state.appLie === 'bunker' ? -1.4 : (state.appTraj === 'lob' ? -1.0 : 0);
    const openAimRight = openBase * Math.min(1.25, Math.max(0.7, dist / 25));

    const totalAimRight = flowAimRight + toeAimRight + windAimRight + openAimRight;
    const roundedAim = Math.round(totalAimRight * 2) / 2;
    const absAim = Math.abs(roundedAim).toFixed(1);

    const hudAim = document.getElementById('app-hud-aim');
    const badgeEl = document.getElementById('app-aim-badge');
    const headEl = document.getElementById('app-aim-headline');
    const subEl = document.getElementById('app-aim-sub');

    if (Math.abs(roundedAim) < 0.25) {
      hudAim.textContent = '돌리지 말고 정면 공략';
      hudAim.className = 'hud-strip-left emerald';
      badgeEl.textContent = '0.0칸';
      headEl.textContent = '돌리지 말고 핀 정면 공략';
      headEl.style.color = 'var(--text)';
      subEl.textContent = '방향키 건드리지 말고 매트 정면으로 똑바로 스윙하세요';
    } else if (roundedAim > 0) {
      hudAim.textContent = `▶ 오른쪽으로 ${absAim}칸 돌리기`;
      hudAim.className = 'hud-strip-left emerald';
      badgeEl.textContent = `우 +${absAim}칸`;
      headEl.textContent = `▶ 오른쪽으로 ${absAim}칸 돌리기`;
      headEl.style.color = 'var(--emerald)';
      subEl.textContent = `방향키 ▶ 눌러 깃발이 중앙선 왼쪽 ${absAim}칸에 오게 맞춘 뒤 똑바로 치세요`;
    } else {
      hudAim.textContent = `◀ 왼쪽으로 ${absAim}칸 돌리기`;
      hudAim.className = 'hud-strip-left sand';
      badgeEl.textContent = `좌 -${absAim}칸`;
      headEl.textContent = `◀ 왼쪽으로 ${absAim}칸 돌리기`;
      headEl.style.color = 'var(--sand)';
      subEl.textContent = `방향키 ◀ 눌러 깃발이 중앙선 오른쪽 ${absAim}칸에 오게 맞춘 뒤 똑바로 치세요`;
    }

    const fmtPart = (label, v) => Math.abs(v) < 0.1 ? null : `${label} ${v > 0 ? '우+' : '좌-'}${Math.abs(v).toFixed(1)}`;
    const parts = [
      fmtPart('그린', flowAimRight),
      fmtPart('발끝', toeAimRight),
      fmtPart('바람', windAimRight),
      fmtPart('오픈', openAimRight)
    ].filter(Boolean);
    document.getElementById('app-aim-breakdown').textContent = parts.length ? parts.join(' · ') : '보정 요소 없음 (정면)';

    document.querySelectorAll('.app-flow-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.appFlow === state.appSideFlow);
    });
    document.getElementById('app-flow-level-row').hidden = state.appSideFlow === 'C';
    document.querySelectorAll('.app-flow-lvl-btn').forEach(btn => {
      btn.dataset.active = String(Number(btn.dataset.flowLvl) === state.appSideLevel);
    });
    const flowTextMap = { C: '흐름 없음', L: '왼쪽 흐름 → 우측 조준', R: '오른쪽 흐름 → 좌측 조준' };
    document.getElementById('app-flow-val').textContent = flowTextMap[state.appSideFlow] || '흐름 없음';

    document.querySelectorAll('.app-toe-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.appToe === state.appToe);
    });
    document.querySelectorAll('.app-wind-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.appWind === state.appWindDir);
    });
    document.getElementById('app-wind-val').textContent = (state.appWindDir === 'NONE' || appWSpd === 0)
      ? '없음'
      : `${state.appWindDir === 'L' ? '좌측풍' : '우측풍'} ${appWSpd.toFixed(1)} m/s`;
    const appWindSlider = document.getElementById('app-wind-slider');
    appWindSlider.value = state.appWindSpeed;
    updateSliderFill(appWindSlider);

    renderApproachAimSvg(roundedAim, state.appSideFlow);
    document.getElementById('app-tip').textContent = b.approachTip;
    renderWedgeMatrix();
  }

  function renderApproachAimSvg(aimRight, flowDir) {
    const svg = document.getElementById('app-aim-svg');
    const cx = 170;
    const pxPerCell = 24;
    const clampedAim = Math.max(-5, Math.min(5, aimRight));
    const flagX = cx - clampedAim * pxPerCell;
    const pinY = 58;

    let gridLines = '';
    for (let i = -5; i <= 5; i++) {
      const gx = cx + i * pxPerCell;
      const isCenter = i === 0;
      gridLines += `<line x1="${gx}" y1="12" x2="${gx}" y2="92" stroke="${isCenter ? '#2ee07f' : 'rgba(255,255,255,0.08)'}" stroke-width="${isCenter ? 1.8 : 1}" ${isCenter ? 'stroke-dasharray="4 3"' : ''}/>`;
    }

    let flowArrows = '';
    if (flowDir === 'L') flowArrows = `<text x="24" y="85" fill="#62b0ed" font-size="11" font-family="sans-serif">← 점 흐름</text>`;
    else if (flowDir === 'R') flowArrows = `<text x="252" y="85" fill="#62b0ed" font-size="11" font-family="sans-serif">점 흐름 →</text>`;

    const absAim = Math.abs(aimRight).toFixed(1);
    let spanMarkup = '';
    if (Math.abs(aimRight) >= 0.25) {
      const midX = (cx + flagX) / 2;
      spanMarkup = `
        <line x1="${flagX}" y1="74" x2="${cx}" y2="74" stroke="#dfb979" stroke-width="2"/>
        <circle cx="${flagX}" cy="74" r="2.5" fill="#dfb979"/>
        <circle cx="${cx}" cy="74" r="2.5" fill="#dfb979"/>
        <text x="${midX}" y="89" text-anchor="middle" fill="#dfb979" font-size="11.5" font-weight="700" font-family="monospace">${absAim}칸</text>
      `;
    }

    svg.innerHTML = `
      <rect x="8" y="8" width="324" height="88" rx="12" fill="#0b0f0d" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
      <line x1="8" y1="36" x2="332" y2="36" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <line x1="8" y1="60" x2="332" y2="60" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      ${gridLines}
      ${flowArrows}
      <circle cx="${cx}" cy="${pinY}" r="5.5" fill="rgba(46,224,127,0.2)" stroke="#2ee07f" stroke-width="2"/>
      <text x="${cx}" y="24" text-anchor="middle" fill="#2ee07f" font-size="11" font-weight="700" font-family="sans-serif">정면 스윙선</text>
      <circle cx="${flagX}" cy="${pinY}" r="3.5" fill="#ef7161"/>
      <line x1="${flagX}" y1="${pinY}" x2="${flagX}" y2="${pinY - 24}" stroke="#f4f7f5" stroke-width="2" stroke-linecap="round"/>
      <polygon points="${flagX},${pinY - 24} ${flagX + 13},${pinY - 19} ${flagX},${pinY - 14}" fill="#ef7161"/>
      ${spanMarkup}
      <text x="16" y="24" fill="#5b6961" font-size="10.5" font-family="sans-serif">1칸=1m</text>
    `;
  }

  function renderWedgeMatrix() {
    const tbody = document.getElementById('wedge-matrix-body');
    tbody.innerHTML = '';
    state.wedges.forEach((w, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td style="font-weight:700;color:var(--sand);">${w.name}</td>`;
      ['c7', 'c8', 'c9', 'full'].forEach(key => {
        const td = document.createElement('td');
        td.className = 'c';
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '5';
        input.max = '140';
        input.value = w[key];
        input.className = 'matrix-input';
        input.addEventListener('change', () => {
          state.wedges[idx][key] = Math.max(5, Number(input.value) || 0);
          saveState();
          renderApproach();
        });
        td.appendChild(input);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  function findClubForDist(targetDist) {
    let best = state.bag[0];
    let minDiff = Infinity;
    state.bag.forEach(item => {
      const d = Math.abs(item.dist - targetDist);
      if (d < minDiff) {
        minDiff = d;
        best = item;
      }
    });
    return best;
  }

  function renderFairway() {
    const b = getBrand();
    const dist = state.fwDist;
    const elev = state.fwElev;
    const wDir = WIND_VECTORS[state.fwWindDir] || WIND_VECTORS.NONE;
    const wSpd = state.fwWindDir === 'NONE' ? 0 : state.fwWindSpeed;

    const elevAdj = elev >= 0 ? elev * 1.0 : elev * 0.7;
    const windDistAdj = wDir.head >= 0
      ? dist * 0.013 * wDir.head * wSpd
      : dist * 0.009 * wDir.head * wSpd;

    const lieLossMap = {
      fairway: 0,
      semi: 0.05,
      rough: b.roughLoss,
      deep_rough: b.deepRoughLoss,
      fw_bunker: b.fwBunkerLoss
    };
    const loss = lieLossMap[state.fwLie] || 0;
    const beforeLie = Math.max(20, dist + elevAdj + windDistAdj);
    const effDist = beforeLie / (1 - loss);
    const lieAdd = effDist - beforeLie;

    const windAimRight = dist * 0.012 * wDir.cross * wSpd;
    const toeAimRight = state.fwToe === 'up' ? (dist * 0.035) : (state.fwToe === 'down' ? -(dist * 0.035) : 0);
    const totalAimRight = windAimRight + toeAimRight;

    const recClub = findClubForDist(effDist);

    document.getElementById('fw-eff-dist').textContent = Math.round(effDist);
    document.getElementById('fw-rec-club').textContent = recClub.club;
    document.getElementById('fw-rec-sub').textContent = `내 기준 ${recClub.dist}m`;
    document.getElementById('fw-breakdown').textContent =
      `고저 ${elevAdj >= 0 ? '+' : ''}${Math.round(elevAdj)} · 바람 ${windDistAdj >= 0 ? '+' : ''}${Math.round(windDistAdj)} · 라이 +${Math.round(lieAdd)}`;

    const aimText = document.getElementById('fw-aim-text');
    const aimBadge = document.getElementById('fw-aim-badge');
    if (Math.abs(totalAimRight) < 0.8) {
      aimText.textContent = '핀 정면 공략';
      aimText.className = 'hud-strip-left emerald';
      aimBadge.textContent = '0m';
    } else if (totalAimRight > 0) {
      aimText.textContent = `▶ 우측으로 ${totalAimRight.toFixed(1)}m 에이밍`;
      aimText.className = 'hud-strip-left emerald';
      aimBadge.textContent = `우 +${Math.round(totalAimRight)}m`;
    } else {
      aimText.textContent = `◀ 좌측으로 ${Math.abs(totalAimRight).toFixed(1)}m 에이밍`;
      aimText.className = 'hud-strip-left sand';
      aimBadge.textContent = `좌 ${Math.round(totalAimRight)}m`;
    }

    document.getElementById('fw-dist-val').textContent = `${dist} m`;
    const fwDistSlider = document.getElementById('fw-dist-slider');
    fwDistSlider.value = dist;
    updateSliderFill(fwDistSlider);

    const fwElevEl = document.getElementById('fw-elev-val');
    fwElevEl.textContent = elev === 0 ? '0 m (평지)' : (elev > 0 ? `+${elev} m (오르막)` : `${elev} m (내리막)`);
    fwElevEl.classList.toggle('is-up', elev > 0);
    fwElevEl.classList.toggle('is-down', elev < 0);
    const fwElevSlider = document.getElementById('fw-elev-slider');
    fwElevSlider.value = elev;
    updateSliderFill(fwElevSlider);

    document.getElementById('fw-wind-val').textContent = `${wDir.label} ${wSpd.toFixed(1)} m/s`;
    const fwWindSlider = document.getElementById('fw-wind-slider');
    fwWindSlider.value = state.fwWindSpeed;
    updateSliderFill(fwWindSlider);

    document.querySelectorAll('.wind-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.wind === state.fwWindDir);
    });
    document.querySelectorAll('.fw-lie-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.fwLie === state.fwLie);
    });
    document.querySelectorAll('.toe-btn').forEach(btn => {
      btn.dataset.active = String(btn.dataset.toe === state.fwToe);
    });

    let extraTip = b.fairwayTip;
    if (state.fwToe === 'up') extraTip = '발끝 오르막: 공이 왼쪽(훅)으로 감기므로 그립을 살짝 짧게 잡고 우측을 겨냥하세요.';
    if (state.fwToe === 'down') extraTip = '발끝 내리막: 공이 오른쪽(슬라이스)으로 밀리므로 하체를 고정하고 좌측을 겨냥하세요.';
    document.getElementById('fw-tip').textContent = extraTip;

    const layupHit = Math.max(20, state.layupTotal - state.layupLeave);
    const layupClub = findClubForDist(layupHit);
    document.getElementById('layup-total').value = state.layupTotal;
    document.getElementById('layup-leave').value = state.layupLeave;
    document.getElementById('layup-result').textContent = `${layupHit}m 보내기 (${layupClub.club})`;
  }

  function renderSettings() {
    const diffPct = Math.round(((state.calSpeed10m - DEFAULT_CAL_10M) / DEFAULT_CAL_10M) * 100);
    const diffLabel = diffPct === 0 ? '표준' : (diffPct > 0 ? `+${diffPct}% 강함` : `${diffPct}% 약함`);
    document.getElementById('cal-speed-val').textContent = `${state.calSpeed10m.toFixed(2)} m/s (${diffLabel})`;
    const calSlider = document.getElementById('cal-speed-slider');
    calSlider.value = state.calSpeed10m;
    updateSliderFill(calSlider);
    const calInput = document.getElementById('cal-speed-input');
    if (calInput && document.activeElement !== calInput) {
      calInput.value = state.calSpeed10m.toFixed(2);
    }

    const missBox = document.getElementById('miss-buttons');
    missBox.innerHTML = '';
    let totalMiss = 0;
    let topItem = null;
    let topCount = 0;

    MISS_ITEMS.forEach(item => {
      const count = state.misses[item.id] || 0;
      totalMiss += count;
      if (count > topCount) {
        topCount = count;
        topItem = item;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'miss-btn';
      btn.innerHTML = `
        <span>${item.label}</span>
        <span class="miss-count ${count > 0 ? 'has-val' : ''}">${count}</span>
      `;
      btn.addEventListener('click', () => {
        tapHaptic();
        state.misses[item.id] = (state.misses[item.id] || 0) + 1;
        saveState();
        renderSettings();
      });
      missBox.appendChild(btn);
    });

    const summaryEl = document.getElementById('miss-summary');
    if (totalMiss === 0) {
      summaryEl.textContent = '샷 미스를 탭하면 오늘 취약 구간을 요약해 드립니다.';
    } else {
      const pct = Math.round((topCount / totalMiss) * 100);
      summaryEl.innerHTML = `총 미스 <strong style="color:var(--text);">${totalMiss}회</strong> 중 1위는 <strong style="color:var(--up);">${topItem.label} (${topCount}회 · ${pct}%)</strong>`;
    }

    const bagGrid = document.getElementById('bag-grid');
    bagGrid.innerHTML = '';
    state.bag.forEach((item, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'bag-item';
      wrap.innerHTML = `<span class="bag-club">${item.club}</span>`;
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '30';
      inp.max = '300';
      inp.value = item.dist;
      inp.className = 'bag-input';
      inp.addEventListener('change', () => {
        state.bag[idx].dist = Math.max(30, Number(inp.value) || item.dist);
        saveState();
        renderFairway();
      });
      wrap.appendChild(inp);
      bagGrid.appendChild(wrap);
    });
  }

  function renderAll() {
    renderBrandHeader();
    renderTabs();
    renderPutting();
    renderApproach();
    renderFairway();
    renderSettings();
  }

  // Brand & Topbar Bindings
  document.querySelectorAll('.brand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.brand = btn.dataset.brand;
      saveState();
      renderAll();
      showToast(`${getBrand().name} 모드`);
    });
  });

  document.getElementById('mat-minus').addEventListener('click', () => {
    tapHaptic();
    state.matAdjust = Math.max(-30, state.matAdjust - 2);
    saveState();
    renderBrandHeader();
    renderPutting();
  });

  document.getElementById('mat-plus').addEventListener('click', () => {
    tapHaptic();
    state.matAdjust = Math.min(30, state.matAdjust + 2);
    saveState();
    renderBrandHeader();
    renderPutting();
  });

  // Main Tabs & Subtabs
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.activeTab = btn.dataset.tab;
      saveState();
      renderTabs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      const [group, sub] = btn.dataset.subtab.split(':');
      state.subTabs[group] = sub;
      saveState();
      renderSubTabs();
    });
  });

  // Quick Reset Button (Always Visible Top-Right)
  document.getElementById('quick-reset-btn').addEventListener('click', () => {
    tapHaptic();
    if (state.activeTab === 'putting') {
      state.puttDist = 5.0;
      state.puttElev = 0.0;
      state.cupDir = 'C';
      state.cupCount = 0;
      state.attackMode = 'std';
      state.fringe = false;
      saveState();
      renderPutting();
      showToast('퍼팅 입력값을 초기화했습니다');
    } else if (state.activeTab === 'approach') {
      state.appDist = 30;
      state.appElev = 0;
      state.appLie = 'fairway';
      state.appTraj = 'pitch';
      state.appGreenSlope = 'flat';
      state.appSideFlow = 'C';
      state.appSideLevel = 2;
      state.appToe = 'flat';
      state.appWindDir = 'NONE';
      state.appWindSpeed = 0;
      saveState();
      renderApproach();
      showToast('어프로치 입력값을 초기화했습니다');
    } else if (state.activeTab === 'fairway') {
      state.fwDist = 145;
      state.fwElev = 0;
      state.fwWindDir = 'NONE';
      state.fwWindSpeed = 0;
      state.fwLie = 'fairway';
      state.fwToe = 'flat';
      saveState();
      renderFairway();
      showToast('페어웨이 입력값을 초기화했습니다');
    } else {
      document.getElementById('reset-all-btn').click();
    }
  });

  // Putting Bindings
  document.getElementById('putt-dist-slider').addEventListener('input', e => {
    state.puttDist = Math.round(Number(e.target.value) * 100) / 100;
    saveState();
    renderPutting();
  });
  document.getElementById('putt-dist-input').addEventListener('change', e => {
    const parsed = parseFloat(e.target.value);
    if (!Number.isNaN(parsed)) {
      state.puttDist = Math.min(25, Math.max(0.5, Math.round(parsed * 100) / 100));
      saveState();
      renderPutting();
    }
  });
  document.querySelectorAll('.putt-step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      const delta = Number(btn.dataset.puttDist);
      state.puttDist = Math.min(25, Math.max(0.5, Math.round((state.puttDist + delta) * 100) / 100));
      saveState();
      renderPutting();
    });
  });

  document.getElementById('putt-elev-slider').addEventListener('input', e => {
    state.puttElev = Math.round(Number(e.target.value) * 100) / 100;
    saveState();
    renderPutting();
  });
  document.getElementById('putt-elev-input').addEventListener('change', e => {
    const parsed = parseFloat(e.target.value);
    if (!Number.isNaN(parsed)) {
      state.puttElev = Math.min(1.0, Math.max(-1.0, Math.round(parsed * 100) / 100));
      saveState();
      renderPutting();
    }
  });
  document.querySelectorAll('.putt-elev-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      if (btn.dataset.puttElev === 'reset') {
        state.puttElev = 0;
      } else {
        const delta = Number(btn.dataset.puttElev);
        state.puttElev = Math.min(1.0, Math.max(-1.0, Math.round((state.puttElev + delta) * 100) / 100));
      }
      saveState();
      renderPutting();
    });
  });

  document.querySelectorAll('.cup-dir-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.cupDir = btn.dataset.cupDir;
      if (state.cupDir === 'C') state.cupCount = 0;
      else if (state.cupCount === 0) state.cupCount = 2;
      saveState();
      renderPutting();
    });
  });
  document.getElementById('putt-cup-slider').addEventListener('input', e => {
    state.cupCount = Number(e.target.value);
    if (state.cupCount === 0) state.cupDir = 'C';
    else if (state.cupDir === 'C') state.cupDir = 'L';
    saveState();
    renderPutting();
  });
  document.querySelectorAll('.attack-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.attackMode = btn.dataset.attack;
      saveState();
      renderPutting();
    });
  });
  document.getElementById('putt-fringe').addEventListener('change', e => {
    tapHaptic();
    state.fringe = e.target.checked;
    saveState();
    renderPutting();
  });

  // Approach Bindings
  document.getElementById('app-dist-slider').addEventListener('input', e => {
    state.appDist = Number(e.target.value);
    saveState();
    renderApproach();
  });
  document.querySelectorAll('.app-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appDist = Number(btn.dataset.appSet);
      saveState();
      renderApproach();
    });
  });
  document.getElementById('app-elev-slider').addEventListener('input', e => {
    state.appElev = Math.round(Number(e.target.value) * 100) / 100;
    saveState();
    renderApproach();
  });
  document.querySelectorAll('.app-lie-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appLie = btn.dataset.appLie;
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.traj-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appTraj = btn.dataset.traj;
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.gslope-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appGreenSlope = btn.dataset.gslope;
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.app-flow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appSideFlow = btn.dataset.appFlow;
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.app-flow-lvl-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appSideLevel = Number(btn.dataset.flowLvl);
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.app-toe-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appToe = btn.dataset.appToe;
      saveState();
      renderApproach();
    });
  });
  document.querySelectorAll('.app-wind-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.appWindDir = btn.dataset.appWind;
      if (state.appWindDir === 'NONE') state.appWindSpeed = 0;
      else if (state.appWindSpeed === 0) state.appWindSpeed = 3;
      saveState();
      renderApproach();
    });
  });
  document.getElementById('app-wind-slider').addEventListener('input', e => {
    state.appWindSpeed = Number(e.target.value);
    if (state.appWindSpeed === 0) state.appWindDir = 'NONE';
    else if (state.appWindDir === 'NONE') state.appWindDir = 'R';
    saveState();
    renderApproach();
  });
  document.getElementById('reset-wedge-btn').addEventListener('click', () => {
    tapHaptic();
    state.wedges = JSON.parse(JSON.stringify(DEFAULT_WEDGES));
    saveState();
    renderApproach();
    showToast('웨지 클락표를 기본값으로 복원했습니다');
  });

  // Fairway Bindings
  document.getElementById('fw-dist-slider').addEventListener('input', e => {
    state.fwDist = Number(e.target.value);
    saveState();
    renderFairway();
  });
  document.querySelectorAll('.fw-delta-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.fwDist = Math.min(270, Math.max(60, state.fwDist + Number(btn.dataset.fwDelta)));
      saveState();
      renderFairway();
    });
  });
  document.getElementById('fw-elev-slider').addEventListener('input', e => {
    state.fwElev = Number(e.target.value);
    saveState();
    renderFairway();
  });
  document.querySelectorAll('.wind-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.fwWindDir = btn.dataset.wind;
      if (state.fwWindDir === 'NONE') state.fwWindSpeed = 0;
      else if (state.fwWindSpeed === 0) state.fwWindSpeed = 3;
      saveState();
      renderFairway();
    });
  });
  document.getElementById('fw-wind-slider').addEventListener('input', e => {
    state.fwWindSpeed = Number(e.target.value);
    if (state.fwWindSpeed === 0) state.fwWindDir = 'NONE';
    else if (state.fwWindDir === 'NONE') state.fwWindDir = 'N';
    saveState();
    renderFairway();
  });
  document.querySelectorAll('.fw-lie-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.fwLie = btn.dataset.fwLie;
      saveState();
      renderFairway();
    });
  });
  document.querySelectorAll('.toe-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      state.fwToe = btn.dataset.toe;
      saveState();
      renderFairway();
    });
  });
  document.getElementById('layup-total').addEventListener('input', e => {
    state.layupTotal = Number(e.target.value) || 220;
    saveState();
    renderFairway();
  });
  document.getElementById('layup-leave').addEventListener('input', e => {
    state.layupLeave = Number(e.target.value) || 80;
    saveState();
    renderFairway();
  });

  // Settings Bindings
  document.getElementById('cal-speed-slider').addEventListener('input', e => {
    state.calSpeed10m = Math.round(Number(e.target.value) * 100) / 100;
    saveState();
    renderPutting();
    renderSettings();
  });
  document.getElementById('cal-speed-input').addEventListener('change', e => {
    const parsed = parseFloat(e.target.value);
    if (!Number.isNaN(parsed)) {
      state.calSpeed10m = Math.min(5.3, Math.max(3.9, Math.round(parsed * 100) / 100));
      saveState();
      renderPutting();
      renderSettings();
    }
  });
  document.querySelectorAll('.cal-step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tapHaptic();
      const delta = Number(btn.dataset.calDelta);
      state.calSpeed10m = Math.min(5.3, Math.max(3.9, Math.round((state.calSpeed10m + delta) * 100) / 100));
      saveState();
      renderPutting();
      renderSettings();
    });
  });
  document.getElementById('putt-quick-over').addEventListener('click', () => {
    tapHaptic();
    const cur = (state.brandCal && state.brandCal[state.brand]) || 1.0;
    state.brandCal[state.brand] = Math.max(0.65, Math.round(cur * 0.96 * 1000) / 1000);
    saveState();
    renderPutting();
    showToast(`${getBrand().badge} 속도 −4% 낮춤 (${Math.round(state.brandCal[state.brand] * 100)}%)`);
  });

  document.getElementById('putt-quick-short').addEventListener('click', () => {
    tapHaptic();
    const cur = (state.brandCal && state.brandCal[state.brand]) || 1.0;
    state.brandCal[state.brand] = Math.min(1.35, Math.round(cur * 1.04 * 1000) / 1000);
    saveState();
    renderPutting();
    showToast(`${getBrand().badge} 속도 +4% 높임 (${Math.round(state.brandCal[state.brand] * 100)}%)`);
  });

  document.getElementById('live-cal-apply').addEventListener('click', () => {
    tapHaptic();
    const vHit = parseFloat(document.getElementById('live-cal-speed').value);
    const dRolled = parseFloat(document.getElementById('live-cal-dist').value);
    if (!vHit || !dRolled || vHit <= 0.3 || dRolled <= 0.3) {
      showToast('친 속도와 실제 간 거리를 입력해 주세요');
      return;
    }
    const b = getBrand();
    const g = getGreen();
    const k = b.ballSpeedConst || 0.200;
    const userRatio = state.calSpeed10m / DEFAULT_CAL_10M;
    const basePred = Math.sqrt(dRolled / (k * g.stimp)) * userRatio;
    const nextBrandCal = Math.min(1.4, Math.max(0.6, Math.round((vHit / basePred) * 1000) / 1000));
    state.brandCal[state.brand] = nextBrandCal;
    state.matAdjust = 0;
    saveState();
    renderAll();
    showToast(`${b.badge} 1타 실측 보정 완료 (${Math.round(nextBrandCal * 100)}%)`);
  });

  document.getElementById('reset-cal-btn').addEventListener('click', () => {
    tapHaptic();
    state.calSpeed10m = DEFAULT_CAL_10M;
    state.matAdjust = 0;
    state.brandCal = { golfzon_nx: 1.0, golfzon_plus: 1.0, kakao_quantum: 1.0 };
    saveState();
    renderAll();
    showToast('퍼팅 캘리브레이션을 표준으로 복원했습니다');
  });
  document.getElementById('reset-miss-btn').addEventListener('click', () => {
    tapHaptic();
    state.misses = {};
    saveState();
    renderSettings();
    showToast('미스 트래커 기록을 초기화했습니다');
  });
  document.getElementById('reset-bag-btn').addEventListener('click', () => {
    tapHaptic();
    state.bag = JSON.parse(JSON.stringify(DEFAULT_BAG));
    saveState();
    renderAll();
    showToast('내 클럽 비거리를 기본값으로 복원했습니다');
  });
  document.getElementById('reset-all-btn').addEventListener('click', () => {
    if (!window.confirm('내 클럽 비거리, 웨지표, 퍼팅 보정값 등 모든 설정을 처음 상태로 초기화할까요?')) {
      return;
    }
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    state = JSON.parse(JSON.stringify(defaultState));
    saveState();
    renderAll();
    showToast('앱 전체 설정을 초기화했습니다');
  });

  renderAll();

  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(reg => {
        if (reg && reg.update) reg.update();
      }).catch(() => {});
    });
  }
})();
