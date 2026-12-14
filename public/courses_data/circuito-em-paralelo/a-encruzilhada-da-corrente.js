/**
 * Módulo de Lição Interativa: A Encruzilhada da Corrente
 * Curso: circuito-em-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-paralelo",
  lessonId: "a-encruzilhada-da-corrente",
  title: "A Encruzilhada da Corrente",
  description: "Descubra como a eletricidade se comporta quando encontra uma bifurcação no circuito e aprende a seguir por mais de um caminho ao mesmo tempo.",
  steps: [
    {
      stepId: "step-1-caminho-unico",
      stepType: "svg_interactive",
      title: "Uma única pista para a corrente",
      pedagogicalIntent: "",
      hook: "Pense na corrente elétrica como um desfile contínuo de patinetes em uma pista fechada.",
      instruction: "Arraste o plugue solto do fio até o terminal da lâmpada para fechar o circuito e liberar a passagem.",
      fillBlankTarget: "",
      initialState: {"plugPosition": 285, "targetSocket": 350, "connected": false},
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

  const targetX = typeof state.targetSocket === 'number' ? state.targetSocket : 350;
  const wireY = 55;
  if (typeof state.plugPosition !== 'number') state.plugPosition = 285;
  state.connected = Math.abs(state.plugPosition - targetX) <= 12;

  svg.appendChild(el('line', { x1: 180, y1: wireY, x2: targetX, y2: wireY, stroke: '#cbd5e1', 'stroke-width': 2.5, 'stroke-dasharray': '5,5' }));

  svg.appendChild(el('path', { d: 'M 75 74 L 75 55 L 180 55', fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const dynamicWire = el('line', { x1: 180, y1: wireY, x2: state.plugPosition, y2: wireY, stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round' });
  svg.appendChild(dynamicWire);

  svg.appendChild(el('path', { d: 'M ' + targetX + ' 55 L 395 55 L 395 100', fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  svg.appendChild(el('path', { d: 'M 395 162 L 395 215 L 75 215 L 75 184', fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));

  const batteryG = el('g', {});
  batteryG.appendChild(el('rect', { x: 52, y: 92, width: 52, height: 96, rx: 10, fill: '#0f172a', opacity: '0.15' }));
  batteryG.appendChild(el('rect', { x: 63, y: 74, width: 24, height: 12, rx: 3, fill: '#f59e0b', stroke: '#b45309', 'stroke-width': 1.5 }));
  batteryG.appendChild(el('rect', { x: 50, y: 86, width: 50, height: 98, rx: 10, fill: '#2563eb', stroke: '#1e40af', 'stroke-width': 2 }));
  batteryG.appendChild(el('rect', { x: 50, y: 86, width: 50, height: 22, rx: 8, fill: '#1d4ed8' }));
  const plusTxt = el('text', { x: 75, y: 118, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': 22, 'font-weight': 700, 'font-family': 'system-ui, -apple-system, sans-serif' });
  plusTxt.textContent = '+';
  batteryG.appendChild(plusTxt);
  const minusTxt = el('text', { x: 75, y: 162, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': 22, 'font-weight': 700, 'font-family': 'system-ui, -apple-system, sans-serif' });
  minusTxt.textContent = '−';
  batteryG.appendChild(minusTxt);
  svg.appendChild(batteryG);

  const lampG = el('g', {});
  const lampHalo = el('circle', { cx: 395, cy: 126, r: 42, fill: '#fde047', opacity: '0' });
  const lampBulb = el('circle', { cx: 395, cy: 126, r: 26, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 2.5 });
  const lampFilament = el('path', { d: 'M 387 144 L 387 124 Q 391 114 395 124 Q 399 114 403 124 L 403 144', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const lampBase = el('rect', { x: 382, y: 149, width: 26, height: 15, rx: 4, fill: '#64748b', stroke: '#334155', 'stroke-width': 1.5 });
  const lampRing = el('line', { x1: 384, y1: 155, x2: 406, y2: 155, stroke: '#cbd5e1', 'stroke-width': 1.5 });
  lampG.appendChild(lampHalo);
  lampG.appendChild(lampBulb);
  lampG.appendChild(lampFilament);
  lampG.appendChild(lampBase);
  lampG.appendChild(lampRing);
  svg.appendChild(lampG);

  const socketG = el('g', {});
  socketG.appendChild(el('circle', { cx: targetX, cy: wireY, r: 16, fill: '#eff6ff', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '4,3' }));
  socketG.appendChild(el('rect', { x: targetX - 4, y: wireY - 8, width: 12, height: 16, rx: 3, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }));
  svg.appendChild(socketG);

  const chargeLayer = el('g', {});
  svg.appendChild(chargeLayer);

  const loopPts = [
    { x: 75, y: 74 }, { x: 75, y: 55 }, { x: 395, y: 55 },
    { x: 395, y: 100 }, { x: 395, y: 162 }, { x: 395, y: 215 },
    { x: 75, y: 215 }, { x: 75, y: 184 }
  ];
  const segLens = [];
  let totalLen = 0;
  for (let i = 0; i < loopPts.length - 1; i++) {
    const dx = loopPts[i + 1].x - loopPts[i].x;
    const dy = loopPts[i + 1].y - loopPts[i].y;
    const d = Math.hypot(dx, dy);
    segLens.push(d);
    totalLen += d;
  }
  const getPtAt = (t) => {
    let dist = ((t % 1) + 1) % 1 * totalLen;
    for (let i = 0; i < segLens.length; i++) {
      if (dist <= segLens[i]) {
        const r = segLens[i] === 0 ? 0 : dist / segLens[i];
        return {
          x: loopPts[i].x + (loopPts[i + 1].x - loopPts[i].x) * r,
          y: loopPts[i].y + (loopPts[i + 1].y - loopPts[i].y) * r
        };
      }
      dist -= segLens[i];
    }
    return loopPts[0];
  };

  const particles = [];
  for (let i = 0; i < 10; i++) {
    const c = el('circle', { r: 5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': 1.5, opacity: '0' });
    chargeLayer.appendChild(c);
    particles.push(c);
  }

  const plugG = el('g', { style: 'cursor: grab;' });
  plugG.appendChild(el('circle', { cx: 0, cy: 0, r: 30, fill: 'transparent' }));
  plugG.appendChild(el('circle', { cx: 0, cy: 0, r: 22, fill: '#2563eb', opacity: '0.16' }));
  plugG.appendChild(el('rect', { x: -20, y: -10, width: 24, height: 20, rx: 5, fill: '#475569', stroke: '#1e293b', 'stroke-width': 2 }));
  plugG.appendChild(el('rect', { x: 4, y: -4, width: 10, height: 8, rx: 2, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.5 }));
  plugG.appendChild(el('circle', { cx: -8, cy: 0, r: 5, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 2 }));
  svg.appendChild(plugG);

  const updateCircuitVisuals = (px) => {
    dynamicWire.setAttribute('x2', px - 16);
    plugG.setAttribute('transform', 'translate(' + px + ',' + wireY + ')');
    const isClosed = Math.abs(px - targetX) <= 12;
    state.connected = isClosed;
    lampBulb.setAttribute('fill', isClosed ? '#fef08a' : '#f1f5f9');
    lampBulb.setAttribute('stroke', isClosed ? '#f59e0b' : '#94a3b8');
    lampFilament.setAttribute('stroke', isClosed ? '#d97706' : '#94a3b8');
    lampHalo.setAttribute('opacity', isClosed ? '0.45' : '0');
    particles.forEach(p => p.setAttribute('opacity', isClosed ? '1' : '0'));
  };

  updateCircuitVisuals(state.plugPosition);

  let phase = 0;
  const tick = () => {
    if (!svg.isConnected) return;
    if (state.connected) {
      phase = (phase + 0.004) % 1;
      for (let i = 0; i < particles.length; i++) {
        const pt = getPtAt(phase + i / particles.length);
        particles[i].setAttribute('cx', pt.x);
        particles[i].setAttribute('cy', pt.y);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  let lastTickX = state.plugPosition;
  helpers.makeDraggable(plugG, {
    svg: svg,
    bounds: { minX: 195, maxX: targetX + 4, minY: wireY, maxY: wireY },
    getPos: () => ({ x: state.plugPosition, y: wireY }),
    setPos: (x) => {
      updateCircuitVisuals(x);
    },
    onMove: (pos) => {
      state.plugPosition = Math.round(pos.x);
      updateCircuitVisuals(state.plugPosition);
      if (Math.abs(state.plugPosition - lastTickX) >= 16) {
        helpers.playSound('tick');
        lastTickX = state.plugPosition;
      }
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      let finalX = Math.round(pos.x);
      if (Math.abs(finalX - targetX) <= 12) {
        finalX = targetX;
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      state.plugPosition = finalX;
      updateCircuitVisuals(finalX);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const pos = state && typeof state.plugPosition === 'number' ? state.plugPosition : 0;
  const target = state && typeof state.targetSocket === 'number' ? state.targetSocket : 350;
  if (pos >= target - 12 && pos <= target + 12) {
    return {
      isCorrect: true,
      title: 'Circuito fechado',
      message: 'Com o plugue encaixado no terminal, o caminho ficou contínuo de ponta a ponta e as cargas puderam fluir até acender a lâmpada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Caminho ainda interrompido',
    message: 'A corrente só consegue circular se houver contato físico de ponta a ponta. Tente aproximar o plugue até encaixar no terminal da lâmpada.'
  };
}
    },
    {
      stepId: "step-2-criando-a-bifurcacao",
      stepType: "svg_interactive",
      title: "Abrindo um novo atalho",
      pedagogicalIntent: "",
      hook: "O que acontece se dermos aos patinetes uma segunda opção de trajeto?",
      instruction: "Arraste a ponta do novo fio condutor até o nó principal para criar uma bifurcação com uma segunda lâmpada.",
      fillBlankTarget: "",
      initialState: {"hookX": 175, "hookY": 126, "hookConnectedToJunction": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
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

  const jx = 175;
  const jy = 55;
  if (typeof state.hookX !== 'number') state.hookX = 175;
  if (typeof state.hookY !== 'number') state.hookY = 126;
  state.hookConnectedToJunction = Math.hypot(state.hookX - jx, state.hookY - jy) <= 18;

  svg.appendChild(el('path', { d: 'M 65 88 L 65 55 L 415 55 L 415 235 L 65 235 L 65 190', fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  svg.appendChild(el('path', { d: 'M 175 160 L 415 160', fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  svg.appendChild(el('circle', { cx: 415, cy: 160, r: 5, fill: '#1e293b' }));

  svg.appendChild(el('line', { x1: jx, y1: 160, x2: jx, y2: jy, stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5,5' }));
  const branchWire = el('path', { d: 'M 175 160 Q 175 140 ' + state.hookX + ' ' + state.hookY, fill: 'none', stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round' });
  svg.appendChild(branchWire);

  const batteryG = el('g', {});
  batteryG.appendChild(el('rect', { x: 43, y: 102, width: 48, height: 92, rx: 9, fill: '#0f172a', opacity: '0.15' }));
  batteryG.appendChild(el('rect', { x: 54, y: 86, width: 22, height: 11, rx: 3, fill: '#f59e0b', stroke: '#b45309', 'stroke-width': 1.5 }));
  batteryG.appendChild(el('rect', { x: 41, y: 97, width: 48, height: 93, rx: 9, fill: '#2563eb', stroke: '#1e40af', 'stroke-width': 2 }));
  const pTxt = el('text', { x: 65, y: 124, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': 20, 'font-weight': 700, 'font-family': 'system-ui, -apple-system, sans-serif' });
  pTxt.textContent = '+';
  batteryG.appendChild(pTxt);
  const mTxt = el('text', { x: 65, y: 166, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': 20, 'font-weight': 700, 'font-family': 'system-ui, -apple-system, sans-serif' });
  mTxt.textContent = '−';
  batteryG.appendChild(mTxt);
  svg.appendChild(batteryG);

  const createLamp = (cx, cy, lit) => {
    const g = el('g', {});
    const halo = el('circle', { cx: cx, cy: cy, r: 34, fill: '#fde047', opacity: lit ? '0.42' : '0' });
    const bulb = el('circle', { cx: cx, cy: cy, r: 21, fill: lit ? '#fef08a' : '#f1f5f9', stroke: lit ? '#f59e0b' : '#94a3b8', 'stroke-width': 2.5 });
    const fil = el('path', { d: 'M ' + (cx - 10) + ' ' + cy + ' L ' + (cx - 5) + ' ' + (cy - 7) + ' L ' + cx + ' ' + (cy + 5) + ' L ' + (cx + 5) + ' ' + (cy - 7) + ' L ' + (cx + 10) + ' ' + cy, fill: 'none', stroke: lit ? '#d97706' : '#94a3b8', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    g.appendChild(halo);
    g.appendChild(bulb);
    g.appendChild(fil);
    return { g, halo, bulb, fil };
  };

  const lamp1 = createLamp(295, 55, true);
  const lamp2 = createLamp(295, 160, state.hookConnectedToJunction);
  svg.appendChild(lamp1.g);
  svg.appendChild(lamp2.g);

  const junctionG = el('g', {});
  junctionG.appendChild(el('circle', { cx: jx, cy: jy, r: 16, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '4,3' }));
  junctionG.appendChild(el('circle', { cx: jx, cy: jy, r: 7, fill: '#94a3b8', stroke: '#ffffff', 'stroke-width': 2 }));
  svg.appendChild(junctionG);

  const chargeLayer = el('g', {});
  svg.appendChild(chargeLayer);

  const makeSampler = (pts) => {
    const lens = [];
    let sum = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const d = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
      lens.push(d);
      sum += d;
    }
    return (t) => {
      let dist = ((t % 1) + 1) % 1 * sum;
      for (let i = 0; i < lens.length; i++) {
        if (dist <= lens[i]) {
          const r = lens[i] === 0 ? 0 : dist / lens[i];
          return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * r, y: pts[i].y + (pts[i + 1].y - pts[i].y) * r };
        }
        dist -= lens[i];
      }
      return pts[0];
    };
  };

  const pathTop = makeSampler([
    { x: 65, y: 88 }, { x: 65, y: 55 }, { x: 415, y: 55 },
    { x: 415, y: 235 }, { x: 65, y: 235 }, { x: 65, y: 190 }
  ]);
  const pathBottom = makeSampler([
    { x: 65, y: 88 }, { x: 65, y: 55 }, { x: 175, y: 55 },
    { x: 175, y: 160 }, { x: 415, y: 160 }, { x: 415, y: 235 },
    { x: 65, y: 235 }, { x: 65, y: 190 }
  ]);

  const topParticles = [];
  const botParticles = [];
  for (let i = 0; i < 8; i++) {
    const c1 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': 1.2 });
    chargeLayer.appendChild(c1);
    topParticles.push(c1);
    const c2 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': 1.2, opacity: '0' });
    chargeLayer.appendChild(c2);
    botParticles.push(c2);
  }

  const hookG = el('g', { style: 'cursor: grab;' });
  hookG.appendChild(el('circle', { cx: 0, cy: 0, r: 30, fill: 'transparent' }));
  hookG.appendChild(el('circle', { cx: 0, cy: 0, r: 20, fill: '#2563eb', opacity: '0.16' }));
  hookG.appendChild(el('path', { d: 'M -8 6 L -8 -4 A 8 8 0 0 1 8 -4 L 8 1', fill: 'none', stroke: '#475569', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  hookG.appendChild(el('rect', { x: -11, y: 4, width: 14, height: 14, rx: 4, fill: '#475569', stroke: '#1e293b', 'stroke-width': 1.5 }));
  hookG.appendChild(el('circle', { cx: -4, cy: 11, r: 4, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 1.5 }));
  svg.appendChild(hookG);

  const updateVisuals = (hx, hy) => {
    hookG.setAttribute('transform', 'translate(' + hx + ',' + hy + ')');
    const ctrlY = Math.max(hy + 12, 130);
    branchWire.setAttribute('d', 'M 175 160 Q 175 ' + ctrlY + ' ' + hx + ' ' + (hy + 12));
    const isConnected = Math.hypot(hx - jx, hy - jy) <= 18;
    state.hookConnectedToJunction = isConnected;
    lamp2.bulb.setAttribute('fill', isConnected ? '#fef08a' : '#f1f5f9');
    lamp2.bulb.setAttribute('stroke', isConnected ? '#f59e0b' : '#94a3b8');
    lamp2.fil.setAttribute('stroke', isConnected ? '#d97706' : '#94a3b8');
    lamp2.halo.setAttribute('opacity', isConnected ? '0.42' : '0');
    botParticles.forEach(p => p.setAttribute('opacity', isConnected ? '1' : '0'));
  };

  updateVisuals(state.hookX, state.hookY);

  let phase = 0;
  const tick = () => {
    if (!svg.isConnected) return;
    phase = (phase + 0.0032) % 1;
    for (let i = 0; i < topParticles.length; i++) {
      const p1 = pathTop(phase + i / topParticles.length);
      topParticles[i].setAttribute('cx', p1.x);
      topParticles[i].setAttribute('cy', p1.y);
      if (state.hookConnectedToJunction) {
        const p2 = pathBottom(phase + (i + 0.5) / botParticles.length);
        botParticles[i].setAttribute('cx', p2.x);
        botParticles[i].setAttribute('cy', p2.y);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  let lastTickY = state.hookY;
  helpers.makeDraggable(hookG, {
    svg: svg,
    bounds: { minX: 120, maxX: 230, minY: 48, maxY: 145 },
    getPos: () => ({ x: state.hookX, y: state.hookY }),
    setPos: (x, y) => updateVisuals(x, y),
    onMove: (pos) => {
      state.hookX = Math.round(pos.x);
      state.hookY = Math.round(pos.y);
      updateVisuals(state.hookX, state.hookY);
      if (Math.abs(state.hookY - lastTickY) >= 16) {
        helpers.playSound('tick');
        lastTickY = state.hookY;
      }
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      let fx = Math.round(pos.x);
      let fy = Math.round(pos.y);
      if (Math.hypot(fx - jx, fy - jy) <= 18) {
        fx = jx;
        fy = jy;
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      state.hookX = fx;
      state.hookY = fy;
      updateVisuals(fx, fy);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.hookConnectedToJunction === true) {
    return {
      isCorrect: true,
      title: 'Bifurcação aberta',
      message: 'Ao conectar o gancho à linha principal, a corrente passou a se dividir no nó e alimentar as duas lâmpadas ao mesmo tempo.'
    };
  }
  return {
    isCorrect: false,
    title: 'Quase no ponto',
    message: 'Para a corrente se dividir, o novo fio precisa tocar a linha principal onde as cargas estão passando. Leve o gancho até a marca de junção no fio superior.'
  };
}
    },
    {
      stepId: "step-3-o-dilema-da-encruzilhada",
      stepType: "multiple_choice",
      title: "Para onde vão as cargas?",
      pedagogicalIntent: "",
      hook: "Imagine um rio caudaloso que encontra uma ilha no meio e se divide em dois canais idênticos.",
      instruction: "O que acontece com a quantidade total de água que desce pelo rio quando a correnteza se divide nesses dois braços?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "O volume de água em cada canal se duplica sozinho, gerando água a partir do nada."}, {"id": "opt-2", "text": "Metade da água desaparece misteriosamente durante o impacto com a bifurcação."}, {"id": "opt-3", "text": "Toda a água é forçada a escolher apenas um canal, secando completamente o outro."}, {"id": "opt-4", "text": "A água se reparte entre os dois canais, de modo que a soma dos dois ramos é igual ao que chegou antes da ilha."}]},
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "O volume de água em cada canal se duplica sozinho, gerando água a partir do nada."}, {"id": "opt-2", "text": "Metade da água desaparece misteriosamente durante o impacto com a bifurcação."}, {"id": "opt-3", "text": "Toda a água é forçada a escolher apenas um canal, secando completamente o outro."}, {"id": "opt-4", "text": "A água se reparte entre os dois canais, de modo que a soma dos dois ramos é igual ao que chegou antes da ilha."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma opção',
      message: 'Escolha uma das alternativas acima para verificar seu raciocínio sobre a divisão do fluxo.'
    };
  }
  if (state.selectedOption === 'opt-4') {
    return {
      isCorrect: true,
      title: 'Conservação exata',
      message: 'Perfeito! Cada gota que chega à bifurcação precisa continuar seu caminho. A soma das parcelas que seguem pelos dois braços é rigorosamente idêntica ao fluxo que chegou antes da divisão.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: false,
      title: 'Observe o fluxo contínuo',
      message: 'Se ambos os canais estão desimpedidos, por que uma barreira invisível bloquearia um deles? Lembre-se de que a água flui por onde encontra passagem livre.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: false,
      title: 'A matéria se conserva',
      message: 'Pode surgir mais líquido sem que haja outra fonte despejando água? O que entra na bifurcação precisa bater exatamente com o que sai dela.'
    };
  }
  return {
    isCorrect: false,
    title: 'Para onde foi a água?',
    message: 'Em um sistema fechado e sem perdas para o solo ou ar, a matéria não desaparece no impacto. Pense em como o volume total que chega deve se distribuir entre as rotas disponíveis.'
  };
}
    },
    {
      stepId: "step-4-comparando-fluxos",
      stepType: "before_after_slider",
      title: "O tronco e os galhos",
      pedagogicalIntent: "",
      hook: "Veja com os próprios olhos a diferença entre o fio que sai da pilha e os fios que passam por cada lâmpada.",
      instruction: "Mova o divisor central para comparar o fluxo no fio principal antes da bifurcação com o fluxo em um dos ramos individuais.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "Fio Principal", "afterLabel": "Ramo Superior", "beforeContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><text x=\"240\" y=\"74\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fio Principal (Antes do Nó)</text><rect x=\"32\" y=\"112\" width=\"416\" height=\"44\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"48\" y1=\"134\" x2=\"432\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,6\"/><circle cx=\"75\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"141\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"207\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"273\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"339\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"405\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 96 134 L 116 134 M 111 129 L 117 134 L 111 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 228 134 L 248 134 M 243 129 L 249 134 L 243 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 360 134 L 380 134 M 375 129 L 381 134 L 375 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"240\" y=\"206\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"20\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">6 cargas por segundo</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><text x=\"240\" y=\"74\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo Superior (Após o Nó)</text><rect x=\"32\" y=\"112\" width=\"416\" height=\"44\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"48\" y1=\"134\" x2=\"432\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,6\"/><circle cx=\"110\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"370\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 162 134 L 188 134 M 183 129 L 189 134 L 183 139\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 292 134 L 318 134 M 313 129 L 319 134 L 313 139\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"240\" y=\"206\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"20\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 cargas por segundo</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "Fio Principal", "afterLabel": "Ramo Superior", "beforeContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><text x=\"240\" y=\"74\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fio Principal (Antes do Nó)</text><rect x=\"32\" y=\"112\" width=\"416\" height=\"44\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"48\" y1=\"134\" x2=\"432\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,6\"/><circle cx=\"75\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"141\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"207\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"273\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"339\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"405\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 96 134 L 116 134 M 111 129 L 117 134 L 111 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 228 134 L 248 134 M 243 129 L 249 134 L 243 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 360 134 L 380 134 M 375 129 L 381 134 L 375 139\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"240\" y=\"206\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"20\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">6 cargas por segundo</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><text x=\"240\" y=\"74\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo Superior (Após o Nó)</text><rect x=\"32\" y=\"112\" width=\"416\" height=\"44\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"48\" y1=\"134\" x2=\"432\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,6\"/><circle cx=\"110\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"370\" cy=\"134\" r=\"11\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 162 134 L 188 134 M 183 129 L 189 134 L 183 139\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 292 134 L 318 134 M 313 129 L 319 134 L 313 139\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"240\" y=\"206\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"20\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 cargas por segundo</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && ((state.minSeen <= 25 && state.maxSeen >= 75) || state.sliderPosition <= 20 || state.sliderPosition >= 80)) {
    return {
      isCorrect: true,
      title: 'Fluxos comparados',
      message: 'Enquanto o fio principal transporta o fluxo inteiro antes do nó, cada ramo paralelo carrega apenas uma parcela das cargas.'
    };
  }
  return {
    isCorrect: false,
    title: 'Deslize até o fim',
    message: 'Arraste o comparador de uma ponta à outra para contrastar a densidade de cargas no tronco principal com a de um ramal isolado.'
  };
}
    },
    {
      stepId: "step-5-ponto-de-reuniao",
      stepType: "hotspot_click",
      title: "A reunião das correntes",
      pedagogicalIntent: "",
      hook: "Depois de viajar por estradas separadas, as cargas precisam voltar para casa na pilha.",
      instruction: "Toque na junção do circuito onde as duas correntes separadas voltam a se unir em um único fio condutor.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 280\" width=\"100%\"><path d=\"M 72 140 L 138 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 138 140 L 138 70 L 370 70 L 370 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 138 140 L 138 210 L 370 210 L 370 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 370 140 L 438 140 L 438 256 L 20 256 L 20 140 L 32 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"138\" cy=\"140\" r=\"5\" fill=\"#1e293b\"/><rect x=\"28\" y=\"122\" width=\"44\" height=\"36\" rx=\"7\" fill=\"#2563eb\" stroke=\"#1e40af\" stroke-width=\"2\"/><rect x=\"72\" y=\"131\" width=\"8\" height=\"18\" rx=\"2\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"43\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">−</text><text x=\"60\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><circle cx=\"240\" cy=\"70\" r=\"24\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><circle cx=\"240\" cy=\"210\" r=\"24\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 178 70 L 194 70 M 189 65 L 195 70 L 189 75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 304 70 L 320 70 M 315 65 L 321 70 L 315 75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 178 210 L 194 210 M 189 205 L 195 210 L 189 215\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 304 210 L 320 210 M 315 205 L 321 210 L 315 215\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 260 256 L 244 256 M 249 251 L 243 256 L 249 261\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "hotspots": [{"id": "spot-A", "cx": 80, "cy": 140, "label": "A"}, {"id": "spot-B", "cx": 240, "cy": 70, "label": "B"}, {"id": "spot-C", "cx": 370, "cy": 140, "label": "C"}, {"id": "spot-D", "cx": 240, "cy": 210, "label": "D"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 480 280\" width=\"100%\"><path d=\"M 72 140 L 138 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 138 140 L 138 70 L 370 70 L 370 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 138 140 L 138 210 L 370 210 L 370 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 370 140 L 438 140 L 438 256 L 20 256 L 20 140 L 32 140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"138\" cy=\"140\" r=\"5\" fill=\"#1e293b\"/><rect x=\"28\" y=\"122\" width=\"44\" height=\"36\" rx=\"7\" fill=\"#2563eb\" stroke=\"#1e40af\" stroke-width=\"2\"/><rect x=\"72\" y=\"131\" width=\"8\" height=\"18\" rx=\"2\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"43\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">−</text><text x=\"60\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><circle cx=\"240\" cy=\"70\" r=\"24\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><circle cx=\"240\" cy=\"210\" r=\"24\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 178 70 L 194 70 M 189 65 L 195 70 L 189 75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 304 70 L 320 70 M 315 65 L 321 70 L 315 75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 178 210 L 194 210 M 189 205 L 195 210 L 189 215\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 304 210 L 320 210 M 315 205 L 321 210 L 315 215\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 260 256 L 244 256 M 249 251 L 243 256 L 249 261\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "hotspots": [{"id": "spot-A", "cx": 80, "cy": 140, "label": "A"}, {"id": "spot-B", "cx": 240, "cy": 70, "label": "B"}, {"id": "spot-C", "cx": 370, "cy": 140, "label": "C"}, {"id": "spot-D", "cx": 240, "cy": 210, "label": "D"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Selecione um ponto',
      message: 'Toque em um dos quatro pontos marcados no circuito para indicar onde as duas correntes voltam a se unir.'
    };
  }
  if (state.selectedHotspot === 'spot-C') {
    return {
      isCorrect: true,
      title: 'Encontro das correntes',
      message: 'No ponto C os dois caminhos paralelos se convergem novamente em um único fio para seguir de volta à pilha.'
    };
  }
  if (state.selectedHotspot === 'spot-B' || state.selectedHotspot === 'spot-D') {
    return {
      isCorrect: false,
      title: 'Esse ponto fica dentro de uma das pistas',
      message: 'Aí as cargas ainda estão trafegando de forma independente por apenas um dos lados. Procure o local onde os dois fios realmente se encontram e viram uma pista só.'
    };
  }
  return {
    isCorrect: false,
    title: 'Início da jornada',
    message: 'Nesse ponto as cargas estão apenas partindo da fonte de energia. Procure a emenda onde os dois caminhos separados se abraçam novamente.'
  };
}
    },
    {
      stepId: "step-6-a-lei-da-encruzilhada",
      stepType: "conceptual_screen",
      title: "O balanço da encruzilhada",
      pedagogicalIntent: "",
      hook: "Em qualquer nó de um circuito elétrico, a corrente que chega é sempre igual à soma de todas as correntes que saem.",
      instruction: "Observe como os dois caminhos dividem a tarefa sem perder uma única carga pelo caminho.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><path d=\"M 40 124 L 222 124 M 222 124 L 222 66 L 420 66 M 222 124 L 222 182 L 420 182\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 40 120 L 220 120\" fill=\"none\" stroke=\"#334155\" stroke-width=\"26\" stroke-linecap=\"round\"/><path d=\"M 220 120 L 220 62 L 418 62\" fill=\"none\" stroke=\"#334155\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 220 120 L 220 178 L 418 178\" fill=\"none\" stroke=\"#334155\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 52 120 L 184 120\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"14\" stroke-linecap=\"round\"/><polygon points=\"182,107 204,120 182,133\" fill=\"#2563eb\"/><path d=\"M 248 62 L 382 62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"7\" stroke-linecap=\"round\"/><polygon points=\"378,53 398,62 378,71\" fill=\"#2563eb\"/><path d=\"M 248 178 L 382 178\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"7\" stroke-linecap=\"round\"/><polygon points=\"378,169 398,178 378,187\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"112\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"144\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"176\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"288\" cy=\"62\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"346\" cy=\"62\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"288\" cy=\"178\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"346\" cy=\"178\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"220\" cy=\"120\" r=\"15\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"4\"/><circle cx=\"220\" cy=\"120\" r=\"5\" fill=\"#2563eb\"/><text x=\"124\" y=\"84\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Corrente Total</text><text x=\"328\" y=\"34\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Caminho 1</text><text x=\"328\" y=\"216\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Caminho 2</text></svg>", "quote": "Em qualquer encruzilhada de um circuito, a corrente que chega se reparte entre os caminhos disponíveis e volta a se reunir adiante, sem que nenhuma carga desapareça no percurso."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><path d=\"M 40 124 L 222 124 M 222 124 L 222 66 L 420 66 M 222 124 L 222 182 L 420 182\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 40 120 L 220 120\" fill=\"none\" stroke=\"#334155\" stroke-width=\"26\" stroke-linecap=\"round\"/><path d=\"M 220 120 L 220 62 L 418 62\" fill=\"none\" stroke=\"#334155\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 220 120 L 220 178 L 418 178\" fill=\"none\" stroke=\"#334155\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 52 120 L 184 120\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"14\" stroke-linecap=\"round\"/><polygon points=\"182,107 204,120 182,133\" fill=\"#2563eb\"/><path d=\"M 248 62 L 382 62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"7\" stroke-linecap=\"round\"/><polygon points=\"378,53 398,62 378,71\" fill=\"#2563eb\"/><path d=\"M 248 178 L 382 178\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"7\" stroke-linecap=\"round\"/><polygon points=\"378,169 398,178 378,187\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"112\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"144\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"176\" cy=\"120\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"288\" cy=\"62\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"346\" cy=\"62\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"288\" cy=\"178\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"346\" cy=\"178\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"220\" cy=\"120\" r=\"15\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"4\"/><circle cx=\"220\" cy=\"120\" r=\"5\" fill=\"#2563eb\"/><text x=\"124\" y=\"84\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Corrente Total</text><text x=\"328\" y=\"34\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Caminho 1</text><text x=\"328\" y=\"216\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Caminho 2</text></svg>", "quote": "Em qualquer encruzilhada de um circuito, a corrente que chega se reparte entre os caminhos disponíveis e volta a se reunir adiante, sem que nenhuma carga desapareça no percurso."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Conceito assimilado',
    message: 'Continue explorando os próximos passos.'
  };
}
    }
  ]
};
