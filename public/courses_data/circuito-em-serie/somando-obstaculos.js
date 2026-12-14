/**
 * Módulo de Lição Interativa: Somando Obstáculos na Fila Única
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "somando-obstaculos",
  title: "Somando Obstáculos na Fila Única",
  description: "Adicione mais lâmpadas na fila e sinta como cada nova lâmpada dificulta a passagem da corrente.",
  steps: [
    {
      stepId: "step-1-adicionando-lampadas",
      stepType: "svg_interactive",
      title: "Adicionando lâmpadas à fila",
      pedagogicalIntent: "Vivenciar empiricamente que cada nova lâmpada inserida no mesmo circuito reduz o fluxo global de corrente e enfraquece o brilho de todas as lâmpadas.",
      hook: "Em uma pista estreita, cada lombada extra atrasa o percurso inteiro.",
      instruction: "Arraste novas lâmpadas para os soquetes vazios da bancada até formar uma fila com 3 lâmpadas e observe a corrente no medidor.",
      fillBlankTarget: "",
      initialState: {"lampA": null, "lampB": null, "totalLampsInCircuit": 1},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 260');
  svg.style.width = '100%';
  svg.style.maxWidth = '540px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const el = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  };

  svg.appendChild(el('rect', { x: 4, y: 4, width: 472, height: 252, rx: 16, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 2 }));

  const wireMain = el('path', {
    d: 'M 48 54 L 48 42 L 106 42 L 106 76 L 136 76 M 174 76 L 236 76 M 274 76 L 336 76 M 374 76 L 432 76 L 432 146 L 328 146 M 192 146 L 48 146 L 48 150',
    fill: 'none', stroke: '#d97706', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(wireMain);

  const batteryG = el('g', {});
  batteryG.appendChild(el('rect', { x: 24, y: 68, width: 48, height: 86, rx: 10, fill: '#0f172a' }));
  batteryG.appendChild(el('rect', { x: 38, y: 52, width: 20, height: 14, rx: 4, fill: '#f59e0b' }));
  batteryG.appendChild(el('rect', { x: 24, y: 62, width: 48, height: 86, rx: 10, fill: '#2563eb' }));
  batteryG.appendChild(el('rect', { x: 24, y: 120, width: 48, height: 28, rx: 6, fill: '#1e293b' }));
  const plusTxt = el('text', { x: 48, y: 84, fill: '#ffffff', 'font-size': 20, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  plusTxt.textContent = '+';
  const minusTxt = el('text', { x: 48, y: 134, fill: '#ffffff', 'font-size': 22, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  minusTxt.textContent = '−';
  batteryG.appendChild(plusTxt);
  batteryG.appendChild(minusTxt);
  svg.appendChild(batteryG);

  const sockets = [
    { id: 1, x: 155, y: 76 },
    { id: 2, x: 255, y: 76 },
    { id: 3, x: 355, y: 76 }
  ];
  const bridgeLines = {};
  const socketRings = {};

  sockets.forEach(s => {
    const sg = el('g', {});
    const ring = el('circle', {
      cx: s.x, cy: s.y, r: 19,
      fill: s.id === 1 ? '#e2e8f0' : '#ffffff',
      stroke: s.id === 1 ? '#64748b' : '#cbd5e1',
      'stroke-width': 2.5,
      'stroke-dasharray': s.id === 1 ? 'none' : '4,4'
    });
    sg.appendChild(ring);
    socketRings[s.id] = ring;
    if (s.id > 1) {
      const bridge = el('line', {
        x1: s.x - 19, y1: s.y, x2: s.x + 19, y2: s.y,
        stroke: '#d97706', 'stroke-width': 3, 'stroke-dasharray': '5,4'
      });
      sg.appendChild(bridge);
      bridgeLines[s.id] = bridge;
    }
    svg.appendChild(sg);
  });

  const meterG = el('g', {});
  meterG.appendChild(el('rect', { x: 192, y: 108, width: 136, height: 74, rx: 14, fill: '#cbd5e1' }));
  meterG.appendChild(el('rect', { x: 192, y: 103, width: 136, height: 74, rx: 14, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 2 }));
  meterG.appendChild(el('path', { d: 'M 228 148 A 32 32 0 0 1 292 148', fill: 'none', stroke: '#e2e8f0', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  const ticks = [0, 2, 3, 6];
  ticks.forEach(t => {
    const deg = -60 + (t / 6) * 120;
    const rad = (deg - 90) * Math.PI / 180;
    const x1 = 260 + Math.cos(rad) * 26;
    const y1 = 148 + Math.sin(rad) * 26;
    const x2 = 260 + Math.cos(rad) * 33;
    const y2 = 148 + Math.sin(rad) * 33;
    meterG.appendChild(el('line', { x1, y1, x2, y2, stroke: '#64748b', 'stroke-width': 1.8 }));
  });
  const lbl0 = el('text', { x: 221, y: 140, fill: '#64748b', 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', 'font-family': 'system-ui, -apple-system, sans-serif' });
  lbl0.textContent = '0';
  const lbl3 = el('text', { x: 260, y: 114, fill: '#64748b', 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', 'font-family': 'system-ui, -apple-system, sans-serif' });
  lbl3.textContent = '3';
  const lbl6 = el('text', { x: 299, y: 140, fill: '#64748b', 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', 'font-family': 'system-ui, -apple-system, sans-serif' });
  lbl6.textContent = '6';
  meterG.appendChild(lbl0);
  meterG.appendChild(lbl3);
  meterG.appendChild(lbl6);

  const needle = el('line', { x1: 260, y1: 148, x2: 260, y2: 120, stroke: '#ef4444', 'stroke-width': 3, 'stroke-linecap': 'round' });
  meterG.appendChild(needle);
  meterG.appendChild(el('circle', { cx: 260, cy: 148, r: 4.5, fill: '#0f172a' }));
  meterG.appendChild(el('rect', { x: 218, y: 155, width: 84, height: 18, rx: 5, fill: '#0f172a' }));
  const meterText = el('text', { x: 260, y: 164, fill: '#ffffff', 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  meterG.appendChild(meterText);
  svg.appendChild(meterG);

  svg.appendChild(el('rect', { x: 96, y: 192, width: 328, height: 56, rx: 12, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5,5' }));
  const trayLabel = el('text', { x: 148, y: 220, fill: '#64748b', 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  trayLabel.textContent = 'Bandeja';
  svg.appendChild(trayLabel);

  const createLampGraphic = (interactive) => {
    const g = el('g', { style: interactive ? 'cursor: grab;' : '' });
    if (interactive) {
      g.appendChild(el('circle', { cx: 0, cy: 0, r: 30, fill: 'transparent' }));
    }
    const halo = el('circle', { cx: 0, cy: -6, r: 24, fill: '#f59e0b', 'fill-opacity': 0 });
    const bulb = el('circle', { cx: 0, cy: -6, r: 15, fill: '#f1f5f9', stroke: '#64748b', 'stroke-width': 2 });
    const filament = el('path', { d: 'M -5 4 L -3 -5 L 0 -1 L 3 -5 L 5 4', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const base = el('rect', { x: -8, y: 8, width: 16, height: 11, rx: 3, fill: '#475569' });
    const tip = el('rect', { x: -5, y: 18, width: 10, height: 4, rx: 2, fill: '#1e293b' });
    g.appendChild(halo);
    g.appendChild(bulb);
    g.appendChild(filament);
    g.appendChild(base);
    g.appendChild(tip);
    return { g, halo, bulb, filament };
  };

  const fixedLamp = createLampGraphic(false);
  fixedLamp.g.setAttribute('transform', 'translate(155, 55)');
  svg.appendChild(fixedLamp.g);

  const homePositions = {
    lampA: { x: 246, y: 221 },
    lampB: { x: 346, y: 221 }
  };
  const socketCenters = {
    2: { x: 255, y: 55 },
    3: { x: 355, y: 55 }
  };

  const lampNodes = {
    lampA: createLampGraphic(true),
    lampB: createLampGraphic(true)
  };
  svg.appendChild(lampNodes.lampA.g);
  svg.appendChild(lampNodes.lampB.g);

  const getLampPos = (key) => {
    const slot = state[key];
    return slot && socketCenters[slot] ? socketCenters[slot] : homePositions[key];
  };

  const applyLampGlow = (node, lit, count) => {
    if (!lit) {
      node.halo.setAttribute('fill-opacity', '0');
      node.bulb.setAttribute('fill', '#f1f5f9');
      node.bulb.setAttribute('stroke', '#64748b');
      node.filament.setAttribute('stroke', '#94a3b8');
      return;
    }
    const opacity = count === 1 ? '0.45' : count === 2 ? '0.24' : '0.12';
    const fill = count === 1 ? '#fef08a' : count === 2 ? '#fef9c3' : '#fffbeb';
    const stroke = count === 1 ? '#d97706' : '#f59e0b';
    node.halo.setAttribute('fill-opacity', opacity);
    node.bulb.setAttribute('fill', fill);
    node.bulb.setAttribute('stroke', stroke);
    node.filament.setAttribute('stroke', '#ea580c');
  };

  const updateVisuals = () => {
    const count = 1 + (state.lampA ? 1 : 0) + (state.lampB ? 1 : 0);
    state.totalLampsInCircuit = count;
    const current = 6 / count;
    const deg = -60 + (current / 6) * 120;
    needle.setAttribute('transform', 'rotate(' + deg + ' 260 148)');
    meterText.textContent = current + ' A';

    applyLampGlow(fixedLamp, true, count);
    ['lampA', 'lampB'].forEach(key => {
      const pos = getLampPos(key);
      lampNodes[key].g.setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');
      applyLampGlow(lampNodes[key], Boolean(state[key]), count);
    });

    [2, 3].forEach(sId => {
      const occupied = state.lampA === sId || state.lampB === sId;
      bridgeLines[sId].setAttribute('opacity', occupied ? '0' : '1');
      socketRings[sId].setAttribute('stroke', occupied ? '#64748b' : '#cbd5e1');
      socketRings[sId].setAttribute('stroke-dasharray', occupied ? 'none' : '4,4');
      socketRings[sId].setAttribute('fill', occupied ? '#e2e8f0' : '#ffffff');
    });
  };

  ['lampA', 'lampB'].forEach(key => {
    const otherKey = key === 'lampA' ? 'lampB' : 'lampA';
    const node = lampNodes[key];
    helpers.makeDraggable(node.g, {
      svg: svg,
      bounds: { minX: 40, maxX: 440, minY: 34, maxY: 232 },
      getPos: () => getLampPos(key),
      setPos: (x, y) => node.g.setAttribute('transform', 'translate(' + x + ',' + y + ')'),
      onMove: () => {},
      onEnd: (pos, meta) => {
        if (!meta || !meta.wasDragged) {
          if (state[key]) {
            state[key] = null;
            helpers.playSound('release');
          } else {
            const freeSlot = state[otherKey] === 2 ? 3 : 2;
            state[key] = freeSlot;
            helpers.playSound('snap');
          }
        } else {
          let matched = null;
          [2, 3].forEach(sId => {
            if (state[otherKey] === sId) return;
            const sc = socketCenters[sId];
            const dist = Math.hypot(pos.x - sc.x, pos.y - sc.y);
            if (dist <= 58) matched = sId;
          });
          state[key] = matched;
          helpers.playSound(matched ? 'snap' : 'release');
        }
        updateVisuals();
        onInteract(Object.assign({}, state));
      }
    });
  });

  updateVisuals();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  const total = state && state.totalLampsInCircuit ? state.totalLampsInCircuit : 1;
  if (total === 3) {
    return { isCorrect: true, title: 'Fila completa!', message: 'Com 3 lâmpadas na mesma fila, a oposição total aumentou e a corrente registrada no medidor caiu de 6 A para 2 A.' };
  }
  if (total === 2) {
    return { isCorrect: false, title: 'Continue conectando', message: 'Você já colocou a segunda lâmpada e viu o fluxo diminuir. O que acontece com a corrente se colocar mais uma lâmpada na fila?' };
  }
  return { isCorrect: false, title: 'Bancada incompleta', message: 'Arraste as lâmpadas da bandeja inferior para os soquetes vazios até formar uma fila com 3 lâmpadas no circuito.' };
}
    },
    {
      stepId: "step-2-o-efeito-da-acumulacao",
      stepType: "multiple_choice",
      title: "Para onde foi a corrente?",
      pedagogicalIntent: "Concluir que as lâmpadas não gastam a corrente isoladamente, mas criam um obstáculo conjunto que afeta o circuito por inteiro.",
      hook: "Três lâmpadas na mesma fila brilham visivelmente menos do que apenas uma.",
      instruction: "Por que o valor marcado no medidor caiu quando você adicionou mais lâmpadas ao circuito?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "Porque cada filamento de lâmpada é um obstáculo a mais, tornando a travessia total mais difícil."}, {"id": "opt-2", "text": "Porque a primeira lâmpada consumiu toda a eletricidade antes que ela chegasse às outras."}, {"id": "opt-3", "text": "Porque a bateria descarrega instantaneamente ao ver mais de duas lâmpadas."}, {"id": "opt-4", "text": "Porque a corrente elétrica prefere circular apenas em fios que não possuem lâmpadas."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "Porque cada filamento de lâmpada é um obstáculo a mais, tornando a travessia total mais difícil."}, {"id": "opt-2", "text": "Porque a primeira lâmpada consumiu toda a eletricidade antes que ela chegasse às outras."}, {"id": "opt-3", "text": "Porque a bateria descarrega instantaneamente ao ver mais de duas lâmpadas."}, {"id": "opt-4", "text": "Porque a corrente elétrica prefere circular apenas em fios que não possuem lâmpadas."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: true, title: 'Compreensão precisa!', message: 'Exatamente. Cada lâmpada acrescenta mais resistência ao caminho único da corrente, diminuindo o fluxo geral no circuito.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Lembre-se da fila única', message: 'Na lição anterior vimos que a corrente que passa em todas as lâmpadas em série é exatamente a mesma. O filamento não consome a corrente, ele oferece oposição à sua passagem.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'Observe a fonte', message: 'A pilha continua fornecendo o mesmo empurrão elétrico. O que mudou no circuito para o tráfego ficar mais lento?' };
  }
  return { isCorrect: false, title: 'Pense no obstáculo', message: 'Analise como o acréscimo de filamentos em uma única via afeta a facilidade total de passagem das cargas.' };
}
    },
    {
      stepId: "step-3-comparando-filas",
      stepType: "svg_interactive",
      title: "Testando o tamanho da fila",
      pedagogicalIntent: "Perceber visual e quantitativamente a relação direta entre a quantidade de lâmpadas em série e o valor da corrente.",
      hook: "Quanto maior a fila de obstáculos, menor é a taxa de passagem da eletricidade.",
      instruction: "Mova a chave seletora sobre o circuito para a posição que faz a corrente atingir exatamente a metade do seu valor original com 2 lâmpadas.",
      fillBlankTarget: "",
      initialState: {"selectedSelectorPosition": 2},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 270');
  svg.style.width = '100%';
  svg.style.maxWidth = '540px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const el = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  };

  svg.appendChild(el('rect', { x: 4, y: 4, width: 472, height: 262, rx: 16, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 2 }));

  const lampXs = [122, 207, 292, 377];
  const tapXs = [164, 249, 334, 419];

  svg.appendChild(el('path', {
    d: 'M 47 58 L 47 46 L 94 46 L 94 84 L 419 84',
    fill: 'none', stroke: '#cbd5e1', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }));

  const activeTopWire = el('path', {
    d: 'M 47 58 L 47 46 L 94 46 L 94 84 L 249 84',
    fill: 'none', stroke: '#d97706', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(activeTopWire);

  const tapWires = [];
  const tapCircles = [];
  tapXs.forEach((tx, idx) => {
    const tw = el('line', { x1: tx, y1: 84, x2: tx, y2: 144, stroke: '#cbd5e1', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
    svg.appendChild(tw);
    tapWires.push(tw);
    const tc = el('circle', { cx: tx, cy: 144, r: 7, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 2.5 });
    svg.appendChild(tc);
    tapCircles.push(tc);
  });

  svg.appendChild(el('path', {
    d: 'M 47 154 L 47 170 L 428 170',
    fill: 'none', stroke: '#cbd5e1', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }));
  const activeBottomWire = el('path', {
    d: 'M 47 154 L 47 170 L 249 170',
    fill: 'none', stroke: '#d97706', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(activeBottomWire);

  const batteryG = el('g', {});
  batteryG.appendChild(el('rect', { x: 24, y: 68, width: 46, height: 88, rx: 10, fill: '#0f172a' }));
  batteryG.appendChild(el('rect', { x: 37, y: 52, width: 20, height: 14, rx: 4, fill: '#f59e0b' }));
  batteryG.appendChild(el('rect', { x: 24, y: 62, width: 46, height: 88, rx: 10, fill: '#2563eb' }));
  batteryG.appendChild(el('rect', { x: 24, y: 122, width: 46, height: 28, rx: 6, fill: '#1e293b' }));
  const pTxt = el('text', { x: 47, y: 84, fill: '#ffffff', 'font-size': 20, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  pTxt.textContent = '+';
  const mTxt = el('text', { x: 47, y: 136, fill: '#ffffff', 'font-size': 22, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  mTxt.textContent = '−';
  batteryG.appendChild(pTxt);
  batteryG.appendChild(mTxt);
  svg.appendChild(batteryG);

  const lampRefs = [];
  lampXs.forEach((lx, idx) => {
    const lg = el('g', { transform: 'translate(' + lx + ', 64)' });
    const halo = el('circle', { cx: 0, cy: -8, r: 22, fill: '#f59e0b', 'fill-opacity': 0 });
    const bulb = el('circle', { cx: 0, cy: -8, r: 14, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 2 });
    const filament = el('path', { d: 'M -4 2 L -2 -7 L 0 -3 L 2 -7 L 4 2', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const socket = el('rect', { x: -10, y: 6, width: 20, height: 14, rx: 4, fill: '#475569' });
    const badgeBg = el('circle', { cx: 0, cy: 36, r: 11, fill: '#e2e8f0' });
    const badgeTxt = el('text', { x: 0, y: 36, fill: '#0f172a', 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
    badgeTxt.textContent = String(idx + 1);
    lg.appendChild(halo);
    lg.appendChild(bulb);
    lg.appendChild(filament);
    lg.appendChild(socket);
    lg.appendChild(badgeBg);
    lg.appendChild(badgeTxt);
    svg.appendChild(lg);
    lampRefs.push({ halo, bulb, filament, badgeBg, badgeTxt });
  });

  const hitTrack = el('rect', { x: 140, y: 128, width: 304, height: 64, rx: 10, fill: 'transparent', style: 'cursor: pointer;' });
  svg.appendChild(hitTrack);

  const sliderRow = el('g', { transform: 'translate(0, 170)' });
  const handleG = el('g', { style: 'cursor: grab;' });
  handleG.appendChild(el('circle', { cx: 0, cy: 0, r: 28, fill: 'transparent' }));
  handleG.appendChild(el('line', { x1: 0, y1: -26, x2: 0, y2: -10, stroke: '#d97706', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  handleG.appendChild(el('circle', { cx: 0, cy: -26, r: 6, fill: '#d97706', stroke: '#ffffff', 'stroke-width': 2 }));
  handleG.appendChild(el('circle', { cx: 0, cy: 0, r: 20, fill: '#d97706', 'fill-opacity': 0.18 }));
  handleG.appendChild(el('rect', { x: -17, y: -12, width: 34, height: 24, rx: 8, fill: '#d97706', stroke: '#ffffff', 'stroke-width': 2.5 }));
  handleG.appendChild(el('line', { x1: -5, y1: -5, x2: -5, y2: 5, stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  handleG.appendChild(el('line', { x1: 0, y1: -5, x2: 0, y2: 5, stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  handleG.appendChild(el('line', { x1: 5, y1: -5, x2: 5, y2: 5, stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  sliderRow.appendChild(handleG);
  svg.appendChild(sliderRow);

  const displayG = el('g', {});
  displayG.appendChild(el('rect', { x: 96, y: 204, width: 336, height: 48, rx: 12, fill: '#0f172a' }));
  const dispLabel = el('text', { x: 116, y: 228, fill: '#94a3b8', 'font-size': 14, 'font-weight': 700, 'text-anchor': 'start', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  dispLabel.textContent = 'Corrente';
  const dispVal = el('text', { x: 214, y: 228, fill: '#ffffff', 'font-size': 22, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  displayG.appendChild(el('rect', { x: 264, y: 221, width: 148, height: 14, rx: 7, fill: '#1e293b' }));
  const dispBar = el('rect', { x: 264, y: 221, width: 74, height: 14, rx: 7, fill: '#38bdf8' });
  displayG.appendChild(dispLabel);
  displayG.appendChild(dispVal);
  displayG.appendChild(dispBar);
  svg.appendChild(displayG);

  const currents = { 1: 8, 2: 4, 3: 2.67, 4: 2 };
  const currentLabels = { 1: '8,0', 2: '4,0', 3: '2,7', 4: '2,0' };

  const updateVisuals = (val) => {
    const posIdx = Math.max(1, Math.min(4, Math.round(val)));
    const tx = tapXs[posIdx - 1];
    activeTopWire.setAttribute('d', 'M 47 58 L 47 46 L 94 46 L 94 84 L ' + tx + ' 84');
    activeBottomWire.setAttribute('d', 'M 47 154 L 47 170 L ' + tx + ' 170');

    tapWires.forEach((tw, i) => {
      const isSelected = (i + 1) === posIdx;
      tw.setAttribute('stroke', isSelected ? '#d97706' : '#cbd5e1');
      tapCircles[i].setAttribute('stroke', isSelected ? '#d97706' : '#94a3b8');
      tapCircles[i].setAttribute('fill', isSelected ? '#fef3c7' : '#ffffff');
    });

    const glowOpacities = { 1: '0.48', 2: '0.28', 3: '0.18', 4: '0.12' };
    const bulbFills = { 1: '#fde047', 2: '#fef08a', 3: '#fef9c3', 4: '#fffbeb' };
    lampRefs.forEach((lr, i) => {
      const active = (i + 1) <= posIdx;
      if (active) {
        lr.halo.setAttribute('fill-opacity', glowOpacities[posIdx]);
        lr.bulb.setAttribute('fill', bulbFills[posIdx]);
        lr.bulb.setAttribute('stroke', '#d97706');
        lr.filament.setAttribute('stroke', '#ea580c');
        lr.badgeBg.setAttribute('fill', '#2563eb');
        lr.badgeTxt.setAttribute('fill', '#ffffff');
      } else {
        lr.halo.setAttribute('fill-opacity', '0');
        lr.bulb.setAttribute('fill', '#f1f5f9');
        lr.bulb.setAttribute('stroke', '#94a3b8');
        lr.filament.setAttribute('stroke', '#94a3b8');
        lr.badgeBg.setAttribute('fill', '#e2e8f0');
        lr.badgeTxt.setAttribute('fill', '#0f172a');
      }
    });

    dispVal.textContent = currentLabels[posIdx];
    const barW = Math.round((currents[posIdx] / 8) * 148);
    dispBar.setAttribute('width', String(barW));
  };

  const initVal = state && state.selectedSelectorPosition ? state.selectedSelectorPosition : 2;
  helpers.makeSVGSlider(handleG, {
    axis: 'x',
    minPos: 164,
    maxPos: 419,
    minValue: 1,
    maxValue: 4,
    step: 1,
    initialValue: initVal,
    trackElement: hitTrack,
    onChange: (val) => {
      const rounded = Math.max(1, Math.min(4, Math.round(val)));
      if (state.selectedSelectorPosition !== rounded) {
        helpers.playSound('tick');
      }
      state.selectedSelectorPosition = rounded;
      updateVisuals(rounded);
      onInteract(Object.assign({}, state));
    },
    onCommit: (val) => {
      const rounded = Math.max(1, Math.min(4, Math.round(val)));
      helpers.playSound('snap');
      state.selectedSelectorPosition = rounded;
      updateVisuals(rounded);
      onInteract(Object.assign({}, state));
    }
  });

  updateVisuals(initVal);
  containerEl.appendChild(svg);
},
      validate: function(state) {
  const pos = state && state.selectedSelectorPosition ? Math.round(state.selectedSelectorPosition) : 2;
  if (pos === 4) {
    return { isCorrect: true, title: 'Metade exata da corrente!', message: 'Ao dobrar o tamanho da fila de 2 para 4 lâmpadas, a dificuldade total dobrou e a corrente caiu exatamente pela metade, de 4,0 para 2,0.' };
  }
  if (pos === 1) {
    return { isCorrect: false, title: 'Menos obstáculos?', message: 'Com apenas 1 lâmpada, o caminho ficou mais livre, então a corrente aumentou em vez de cair pela metade.' };
  }
  if (pos === 3) {
    return { isCorrect: false, title: 'Quase lá', message: 'Com 3 lâmpadas a corrente diminuiu, mas queremos que ela caia exatamente para a metade do valor que tinha com 2 lâmpadas. Quantos obstáculos precisamos ter no total para dobrar a dificuldade?' };
  }
  return { isCorrect: false, title: 'Posição inicial', message: 'A chave continua na posição de 2 lâmpadas, onde a corrente vale 4,0. Deslize a chave para encontrar a posição em que o fluxo cai exatamente pela metade.' };
}
    },
    {
      stepId: "step-4-sintese-da-soma-de-obstaculos",
      stepType: "conceptual_screen",
      title: "A soma dos obstáculos",
      pedagogicalIntent: "Formalizar conceitualmente que resistências em série se somam para criar um obstáculo total único.",
      hook: "Na ligação em série, os obstáculos nunca competem: eles se somam.",
      instruction: "Cada componente colocado na mesma fila adiciona sua própria oposição ao percurso inteiro.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"obsStripe\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"12\" height=\"12\" fill=\"#fef3c7\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"12\" stroke=\"#f59e0b\" stroke-width=\"5\"/></pattern></defs><rect x=\"4\" y=\"4\" width=\"472\" height=\"212\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"76\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo 1</text><rect x=\"28\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#cbd5e1\" transform=\"translate(0,4)\"/><rect x=\"28\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"52\" y1=\"68\" x2=\"52\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"76\" y1=\"68\" x2=\"76\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"68\" x2=\"100\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"144\" y=\"85\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#2563eb\" font-size=\"28\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><text x=\"212\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo 2</text><rect x=\"164\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#cbd5e1\" transform=\"translate(0,4)\"/><rect x=\"164\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"188\" y1=\"68\" x2=\"188\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"212\" y1=\"68\" x2=\"212\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"236\" y1=\"68\" x2=\"236\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M 272 83 L 296 83 M 288 75 L 298 83 L 288 91\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"40\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo Total</text><rect x=\"312\" y=\"56\" width=\"144\" height=\"54\" rx=\"10\" fill=\"#0f172a\" transform=\"translate(0,4)\"/><rect x=\"312\" y=\"56\" width=\"144\" height=\"54\" rx=\"10\" fill=\"url(#obsStripe)\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M 34 152 L 94 152 L 94 142 L 118 160 L 94 178 L 94 168 L 34 168 Z\" fill=\"#2563eb\"/><text x=\"76\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo alto</text><path d=\"M 170 154 L 230 154 L 230 146 L 254 160 L 230 174 L 230 166 L 170 166 Z\" fill=\"#2563eb\" fill-opacity=\"0.82\"/><text x=\"212\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Mais barreira</text><path d=\"M 332 157 L 410 157 L 410 151 L 434 160 L 410 169 L 410 163 L 332 163 Z\" fill=\"#2563eb\" fill-opacity=\"0.65\"/><text x=\"384\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo estreito</text></svg>", "quote": "Em um caminho de fila única, a corrente elétrica precisa atravessar todos os componentes um após o outro. Por isso, a oposição total é a soma dos obstáculos individuais, estreitando o fluxo pelo fio inteiro."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"obsStripe\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"12\" height=\"12\" fill=\"#fef3c7\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"12\" stroke=\"#f59e0b\" stroke-width=\"5\"/></pattern></defs><rect x=\"4\" y=\"4\" width=\"472\" height=\"212\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"76\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo 1</text><rect x=\"28\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#cbd5e1\" transform=\"translate(0,4)\"/><rect x=\"28\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"52\" y1=\"68\" x2=\"52\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"76\" y1=\"68\" x2=\"76\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"68\" x2=\"100\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"144\" y=\"85\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#2563eb\" font-size=\"28\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><text x=\"212\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo 2</text><rect x=\"164\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#cbd5e1\" transform=\"translate(0,4)\"/><rect x=\"164\" y=\"56\" width=\"96\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"188\" y1=\"68\" x2=\"188\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"212\" y1=\"68\" x2=\"212\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"236\" y1=\"68\" x2=\"236\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M 272 83 L 296 83 M 288 75 L 298 83 L 288 91\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"40\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Obstáculo Total</text><rect x=\"312\" y=\"56\" width=\"144\" height=\"54\" rx=\"10\" fill=\"#0f172a\" transform=\"translate(0,4)\"/><rect x=\"312\" y=\"56\" width=\"144\" height=\"54\" rx=\"10\" fill=\"url(#obsStripe)\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M 34 152 L 94 152 L 94 142 L 118 160 L 94 178 L 94 168 L 34 168 Z\" fill=\"#2563eb\"/><text x=\"76\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo alto</text><path d=\"M 170 154 L 230 154 L 230 146 L 254 160 L 230 174 L 230 166 L 170 166 Z\" fill=\"#2563eb\" fill-opacity=\"0.82\"/><text x=\"212\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Mais barreira</text><path d=\"M 332 157 L 410 157 L 410 151 L 434 160 L 410 169 L 410 163 L 332 163 Z\" fill=\"#2563eb\" fill-opacity=\"0.65\"/><text x=\"384\" y=\"194\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo estreito</text></svg>", "quote": "Em um caminho de fila única, a corrente elétrica precisa atravessar todos os componentes um após o outro. Por isso, a oposição total é a soma dos obstáculos individuais, estreitando o fluxo pelo fio inteiro."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return { isCorrect: true, title: 'Conceito assimilado', message: 'Continue explorando os próximos passos.' };
}
    },
    {
      stepId: "step-5-ordenando-pelo-fluxo",
      stepType: "drag_order",
      title: "Organizando do maior para o menor fluxo",
      pedagogicalIntent: "Aplicar o princípio de soma de obstáculos para comparar diferentes circuitos e deduzir a intensidade de corrente resultante.",
      hook: "Circuitos com a mesma bateria podem ter ritmos de corrente completamente diferentes.",
      instruction: "Ordene os circuitos do MAIOR fluxo de corrente para o MENOR fluxo de corrente arrastando os cartões.",
      fillBlankTarget: "",
      declarativeConfig: {"items": [{"id": "circuito-1-lampada", "text": "Circuito com 1 lâmpada"}, {"id": "circuito-2-lampadas", "text": "Circuito com 2 lâmpadas em série"}, {"id": "circuito-3-lampadas", "text": "Circuito com 3 lâmpadas em série"}, {"id": "circuito-4-lampadas", "text": "Circuito com 4 lâmpadas em série"}]},
      initialState: {"order": ["circuito-3-lampadas", "circuito-1-lampada", "circuito-4-lampadas", "circuito-2-lampadas"]},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("drag_order", {"items": [{"id": "circuito-1-lampada", "text": "Circuito com 1 lâmpada"}, {"id": "circuito-2-lampadas", "text": "Circuito com 2 lâmpadas em série"}, {"id": "circuito-3-lampadas", "text": "Circuito com 3 lâmpadas em série"}, {"id": "circuito-4-lampadas", "text": "Circuito com 4 lâmpadas em série"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const ord = (state && Array.isArray(state.order)) ? state.order : [];
  const expected = ['circuito-1-lampada', 'circuito-2-lampadas', 'circuito-3-lampadas', 'circuito-4-lampadas'];
  const reversed = ['circuito-4-lampadas', 'circuito-3-lampadas', 'circuito-2-lampadas', 'circuito-1-lampada'];
  if (ord.length === 4 && ord.every((v, i) => v === expected[i])) {
    return { isCorrect: true, title: 'Ordenação impecável!', message: 'Perfeito! Quanto menos obstáculos na fila, mais livre é a passagem e maior é o fluxo de corrente.' };
  }
  if (ord.length === 4 && ord.every((v, i) => v === reversed[i])) {
    return { isCorrect: false, title: 'Atenção ao sentido do fluxo', message: 'Você ordenou do circuito com mais obstáculos para o que tem menos. O desafio pede para começar pelo MAIOR fluxo de corrente (o caminho mais livre).' };
  }
  return { isCorrect: false, title: 'Atenção aos obstáculos', message: 'Onde o caminho para a corrente estará mais livre: onde há menos lâmpadas ou onde há mais lâmpadas acumuladas?' };
}
    },
    {
      stepId: "step-6-desafio-da-quinta-lampada",
      stepType: "multiple_choice",
      title: "O impacto da quinta lâmpada",
      pedagogicalIntent: "Desconstruir a concepção equivocada de que novas lâmpadas só afetam as vizinhas ou as peças finais do circuito, reforçando a natureza coletiva da fila única.",
      hook: "Um circuito já possui 4 lâmpadas brilhando fracamente em série.",
      instruction: "Se conectarmos uma 5ª lâmpada no final dessa mesma fila, o que acontecerá com o brilho da primeira lâmpada da fila?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "O brilho da primeira lâmpada diminuirá, exatamente igual ao de todas as outras."}, {"id": "opt-2", "text": "Apenas a quinta lâmpada acenderá, pois roubará toda a energia das lâmpadas anteriores."}, {"id": "opt-3", "text": "O brilho da primeira lâmpada permanecerá inalterado, pois ela recebe a corrente da bateria antes."}, {"id": "opt-4", "text": "O brilho da primeira lâmpada aumentará para compensar o peso da nova lâmpada."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "O brilho da primeira lâmpada diminuirá, exatamente igual ao de todas as outras."}, {"id": "opt-2", "text": "Apenas a quinta lâmpada acenderá, pois roubará toda a energia das lâmpadas anteriores."}, {"id": "opt-3", "text": "O brilho da primeira lâmpada permanecerá inalterado, pois ela recebe a corrente da bateria antes."}, {"id": "opt-4", "text": "O brilho da primeira lâmpada aumentará para compensar o peso da nova lâmpada."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: true, title: 'Raciocínio sistêmico perfeito!', message: 'Muito bem! Como a corrente é idêntica em todos os pontos da fila, um obstáculo adicional reduz o fluxo geral, enfraquecendo o brilho de todas as lâmpadas igualmente.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'Cuidado com a ideia de prioridade', message: 'A corrente não sai com força máxima e depois vai se cansando. Ela se move como um anel fechado e rígido: se houver um obstáculo a mais em qualquer parte da volta, todo o anel gira mais devagar.' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: false, title: 'Pense no esforço do circuito', message: 'Com mais um obstáculo na fila, o caminho ficou mais difícil ou mais fácil? Uma passagem mais difícil não pode fazer o fluxo aumentar.' };
  }
  return { isCorrect: false, title: 'Analise a totalidade da fila', message: 'Em um circuito em série, nenhuma lâmpada atua de forma isolada; qualquer alteração afeta a corrente de todo o circuito simultaneamente.' };
}
    }
  ]
};
