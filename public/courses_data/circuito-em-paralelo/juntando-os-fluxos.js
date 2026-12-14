/**
 * Módulo de Lição Interativa: Juntando os Fluxos de Corrente
 * Curso: circuito-em-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-paralelo",
  lessonId: "juntando-os-fluxos",
  title: "Juntando os Fluxos de Corrente",
  description: "Descubra como a corrente elétrica total que sai da bateria é exatamente a soma dos fluxos que percorrem cada ramo independente.",
  steps: [
    {
      stepId: "step-1-medindo-um-ramo",
      stepType: "svg_interactive",
      title: "O primeiro caminho",
      pedagogicalIntent: "Constatar que com apenas um caminho fechado, toda a corrente que sai da bateria vai diretamente para a primeira lâmpada.",
      hook: "Quando a corrente elétrica sai da bateria, ela precisa fazer o percurso completo para voltar.",
      instruction: "Toque na chave do primeiro ramo para fechar o circuito e observe a corrente registrada no medidor principal.",
      fillBlankTarget: "",
      initialState: {"switch1": false, "switch2": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  if (typeof state.switch1 !== 'boolean') state.switch1 = false;
  if (typeof state.switch2 !== 'boolean') state.switch2 = false;

  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => node.setAttribute(k, String(attrs[k])));
    return node;
  };

  const svg = el('svg', { viewBox: '0 0 480 260', width: '100%' });
  svg.style.display = 'block';
  svg.style.maxWidth = '540px';
  svg.style.margin = '0 auto';
  svg.style.userSelect = 'none';
  svg.style.touchAction = 'manipulation';

  const wireGroup = el('g', { fill: 'none', stroke: '#94a3b8', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const mainTopWire = el('path', { d: 'M 46 84 L 46 42 L 180 42 L 180 180' });
  const branch1Left = el('line', { x1: 180, y1: 78, x2: 222, y2: 78 });
  const branch1Right = el('path', { d: 'M 274 78 L 430 78 L 430 222 L 46 222 L 46 176' });
  const branch2Left = el('line', { x1: 180, y1: 180, x2: 222, y2: 180 });
  const branch2Right = el('line', { x1: 274, y1: 180, x2: 430, y2: 180 });
  wireGroup.appendChild(mainTopWire);
  wireGroup.appendChild(branch1Left);
  wireGroup.appendChild(branch1Right);
  wireGroup.appendChild(branch2Left);
  wireGroup.appendChild(branch2Right);
  svg.appendChild(wireGroup);

  const activeOverlayGroup = el('g', { fill: 'none', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const activeMainTop = el('path', { d: 'M 46 84 L 46 42 L 180 42 L 180 78', stroke: '#f59e0b', opacity: '0' });
  const activeMainSplit = el('line', { x1: 180, y1: 78, x2: 180, y2: 180, stroke: '#f59e0b', opacity: '0' });
  const activeB1 = el('path', { d: 'M 180 78 L 222 78 M 274 78 L 430 78 L 430 180', stroke: '#f59e0b', opacity: '0' });
  const activeB2 = el('path', { d: 'M 180 180 L 222 180 M 274 180 L 430 180', stroke: '#f59e0b', opacity: '0' });
  const activeReturn = el('path', { d: 'M 430 180 L 430 222 L 46 222 L 46 176', stroke: '#f59e0b', opacity: '0' });
  activeOverlayGroup.appendChild(activeMainTop);
  activeOverlayGroup.appendChild(activeMainSplit);
  activeOverlayGroup.appendChild(activeB1);
  activeOverlayGroup.appendChild(activeB2);
  activeOverlayGroup.appendChild(activeReturn);
  svg.appendChild(activeOverlayGroup);

  [[180, 78], [180, 180], [430, 78], [430, 180]].forEach(pt => {
    svg.appendChild(el('circle', { cx: pt[0], cy: pt[1], r: 5, fill: '#475569' }));
  });

  const chargesLayer = el('g');
  svg.appendChild(chargesLayer);

  const batteryG = el('g');
  batteryG.appendChild(el('rect', { x: 26, y: 95, width: 40, height: 82, rx: 8, fill: '#0f172a' }));
  batteryG.appendChild(el('rect', { x: 26, y: 90, width: 40, height: 82, rx: 8, fill: '#1e293b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 82, width: 20, height: 10, rx: 3, fill: '#f59e0b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 170, width: 20, height: 8, rx: 2, fill: '#94a3b8' }));
  batteryG.appendChild(el('rect', { x: 31, y: 97, width: 30, height: 12, rx: 3, fill: '#f59e0b', opacity: '0.22' }));
  const plusTxt = el('text', { x: 46, y: 112, fill: '#f59e0b', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  plusTxt.textContent = '+';
  const minusTxt = el('text', { x: 46, y: 154, fill: '#cbd5e1', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  minusTxt.textContent = '−';
  batteryG.appendChild(plusTxt);
  batteryG.appendChild(minusTxt);
  svg.appendChild(batteryG);

  const meterG = el('g');
  meterG.appendChild(el('circle', { cx: 112, cy: 45, r: 26, fill: '#0f172a', opacity: '0.18' }));
  meterG.appendChild(el('circle', { cx: 112, cy: 42, r: 26, fill: '#1e293b' }));
  meterG.appendChild(el('circle', { cx: 112, cy: 42, r: 21, fill: '#eff6ff', stroke: '#cbd5e1', 'stroke-width': '1.5' }));
  const meterText = el('text', { x: 112, y: 42, fill: '#0f172a', 'font-size': '17', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  meterText.textContent = '0 A';
  const meterLabel = el('text', { x: 112, y: 80, fill: '#475569', 'font-size': '13', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  meterLabel.textContent = 'Principal';
  meterG.appendChild(meterText);
  meterG.appendChild(meterLabel);
  svg.appendChild(meterG);

  const createLamp = (cx, cy) => {
    const g = el('g');
    const halo = el('circle', { cx: cx, cy: cy, r: 30, fill: '#fde047', opacity: '0' });
    const bulb = el('circle', { cx: cx, cy: cy, r: 20, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': '2.5' });
    const filament = el('path', { d: 'M ' + (cx - 9) + ' ' + (cy + 5) + ' L ' + (cx - 5) + ' ' + (cy - 6) + ' L ' + cx + ' ' + (cy + 2) + ' L ' + (cx + 5) + ' ' + (cy - 6) + ' L ' + (cx + 9) + ' ' + (cy + 5), fill: 'none', stroke: '#94a3b8', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const base = el('rect', { x: cx - 9, y: cy + 18, width: 18, height: 7, rx: 3, fill: '#475569' });
    g.appendChild(halo);
    g.appendChild(bulb);
    g.appendChild(filament);
    g.appendChild(base);
    svg.appendChild(g);
    return { halo, bulb, filament };
  };

  const lamp1 = createLamp(355, 78);
  const lamp2 = createLamp(355, 180);

  const createSwitch = (x1, x2, y, labelText, keyName) => {
    const g = el('g');
    g.style.cursor = 'pointer';
    const hit = el('rect', { x: x1 - 20, y: y - 38, width: (x2 - x1) + 40, height: 72, rx: 10, fill: 'transparent' });
    const blade = el('line', { x1: x1, y1: y, x2: x2 - 6, y2: y - 24, stroke: '#1e293b', 'stroke-width': '5', 'stroke-linecap': 'round' });
    const knob = el('circle', { cx: x2 - 6, cy: y - 24, r: 7, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' });
    const p1 = el('circle', { cx: x1, cy: y, r: 6, fill: '#1e293b', stroke: '#ffffff', 'stroke-width': '2' });
    const p2 = el('circle', { cx: x2, cy: y, r: 6, fill: '#1e293b', stroke: '#ffffff', 'stroke-width': '2' });
    const lbl = el('text', { x: (x1 + x2) / 2, y: y + 26, fill: '#475569', 'font-size': '13', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
    lbl.textContent = labelText;
    g.appendChild(hit);
    g.appendChild(blade);
    g.appendChild(knob);
    g.appendChild(p1);
    g.appendChild(p2);
    g.appendChild(lbl);
    g.addEventListener('click', () => {
      helpers.playSound('click');
      state[keyName] = !state[keyName];
      updateVisuals();
      onInteract(Object.assign({}, state));
    });
    svg.appendChild(g);
    return { blade, knob, x1, x2, y };
  };

  const sw1 = createSwitch(222, 274, 78, 'Chave 1', 'switch1');
  const sw2 = createSwitch(222, 274, 180, 'Chave 2', 'switch2');

  const pathB1 = [[46, 84], [46, 42], [180, 42], [180, 78], [430, 78], [430, 222], [46, 222], [46, 176]];
  const pathB2 = [[46, 84], [46, 42], [180, 42], [180, 180], [430, 180], [430, 222], [46, 222], [46, 176]];

  const buildSampler = (pts) => {
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0];
      const dy = pts[i + 1][1] - pts[i][1];
      const len = Math.hypot(dx, dy);
      segs.push({ x1: pts[i][0], y1: pts[i][1], dx, dy, len, start: total });
      total += len;
    }
    return (t) => {
      let d = ((t % 1) + 1) % 1 * total;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        if (d <= s.start + s.len || i === segs.length - 1) {
          const f = s.len > 0 ? (d - s.start) / s.len : 0;
          return { x: s.x1 + s.dx * f, y: s.y1 + s.dy * f };
        }
      }
      return { x: pts[0][0], y: pts[0][1] };
    };
  };

  const sample1 = buildSampler(pathB1);
  const sample2 = buildSampler(pathB2);

  const dots1 = [];
  const dots2 = [];
  for (let i = 0; i < 10; i++) {
    const c1 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.2', opacity: '0.85' });
    const c2 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.2', opacity: '0.85' });
    chargesLayer.appendChild(c1);
    chargesLayer.appendChild(c2);
    dots1.push({ node: c1, offset: i / 10 });
    dots2.push({ node: c2, offset: (i + 0.5) / 10 });
  }

  const updateVisuals = () => {
    const s1 = !!state.switch1;
    const s2 = !!state.switch2;
    const totalA = (s1 ? 2 : 0) + (s2 ? 2 : 0);
    meterText.textContent = totalA + ' A';

    sw1.blade.setAttribute('x2', s1 ? sw1.x2 : sw1.x2 - 6);
    sw1.blade.setAttribute('y2', s1 ? sw1.y : sw1.y - 24);
    sw1.knob.setAttribute('cx', s1 ? (sw1.x1 + sw1.x2) / 2 : sw1.x2 - 6);
    sw1.knob.setAttribute('cy', s1 ? sw1.y : sw1.y - 24);

    sw2.blade.setAttribute('x2', s2 ? sw2.x2 : sw2.x2 - 6);
    sw2.blade.setAttribute('y2', s2 ? sw2.y : sw2.y - 24);
    sw2.knob.setAttribute('cx', s2 ? (sw2.x1 + sw2.x2) / 2 : sw2.x2 - 6);
    sw2.knob.setAttribute('cy', s2 ? sw2.y : sw2.y - 24);

    lamp1.halo.setAttribute('opacity', s1 ? '0.48' : '0');
    lamp1.bulb.setAttribute('fill', s1 ? '#fef08a' : '#f8fafc');
    lamp1.bulb.setAttribute('stroke', s1 ? '#f59e0b' : '#64748b');
    lamp1.filament.setAttribute('stroke', s1 ? '#d97706' : '#94a3b8');

    lamp2.halo.setAttribute('opacity', s2 ? '0.48' : '0');
    lamp2.bulb.setAttribute('fill', s2 ? '#fef08a' : '#f8fafc');
    lamp2.bulb.setAttribute('stroke', s2 ? '#f59e0b' : '#64748b');
    lamp2.filament.setAttribute('stroke', s2 ? '#d97706' : '#94a3b8');

    activeMainTop.setAttribute('opacity', (s1 || s2) ? '0.35' : '0');
    activeMainSplit.setAttribute('opacity', s2 ? '0.35' : '0');
    activeB1.setAttribute('opacity', s1 ? '0.35' : '0');
    activeB2.setAttribute('opacity', s2 ? '0.35' : '0');
    activeReturn.setAttribute('opacity', (s1 || s2) ? '0.35' : '0');
  };

  let phase1 = 0;
  let phase2 = 0;
  let lastTime = performance.now();

  const tick = (now) => {
    if (!svg.isConnected) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (state.switch1) phase1 = (phase1 + dt * 0.14) % 1;
    if (state.switch2) phase2 = (phase2 + dt * 0.14) % 1;

    dots1.forEach(d => {
      const p = sample1(d.offset + phase1);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
      d.node.setAttribute('opacity', state.switch1 ? '0.95' : '0.45');
    });
    dots2.forEach(d => {
      const p = sample2(d.offset + phase2);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
      d.node.setAttribute('opacity', state.switch2 ? '0.95' : '0.45');
    });
    requestAnimationFrame(tick);
  };

  containerEl.appendChild(svg);
  updateVisuals();
  requestAnimationFrame(tick);
},
      validate: function(state) {
  const s1 = !!(state && state.switch1);
  const s2 = !!(state && state.switch2);
  if (s1 && !s2) {
    return {
      isCorrect: true,
      title: 'Primeiro caminho ativado!',
      message: 'Muito bem! Ao fechar apenas o ramo superior, o circuito se completa e o medidor principal registra uma corrente constante de 2 A saindo da bateria.'
    };
  }
  if (!s1 && s2) {
    return {
      isCorrect: false,
      title: 'Observe qual caminho foi ativado',
      message: 'Você fechou o segundo caminho. Para começarmos investigando passo a passo a partir do topo, experimente fechar apenas o primeiro ramo.'
    };
  }
  if (s1 && s2) {
    return {
      isCorrect: false,
      title: 'Um caminho de cada vez',
      message: 'Os dois caminhos estão fechados juntos. Abra a chave do ramo inferior para observar primeiro a corrente que circula apenas pelo primeiro ramo.'
    };
  }
  return {
    isCorrect: false,
    title: 'Circuito ainda aberto',
    message: 'Enquanto as chaves permanecerem abertas, o medidor continua em 0 A. Toque na chave do ramo superior para fechar o primeiro caminho.'
  };
}
    },
    {
      stepId: "step-2-abrindo-o-segundo-ramo",
      stepType: "svg_interactive",
      title: "Abrindo uma nova passagem",
      pedagogicalIntent: "Perceber que ao abrir um segundo caminho paralelo, a corrente do novo ramo se soma à corrente do tronco principal.",
      hook: "Na lição anterior, vimos que uma nova lâmpada em paralelo não diminui o brilho da primeira.",
      instruction: "Feche agora a chave do segundo ramo para descobrir o que acontece com a corrente total registrada na saída da bateria.",
      fillBlankTarget: "",
      initialState: {"switch1": true, "switch2": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  if (typeof state.switch1 !== 'boolean') state.switch1 = true;
  if (typeof state.switch2 !== 'boolean') state.switch2 = false;

  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => node.setAttribute(k, String(attrs[k])));
    return node;
  };

  const svg = el('svg', { viewBox: '0 0 480 260', width: '100%' });
  svg.style.display = 'block';
  svg.style.maxWidth = '540px';
  svg.style.margin = '0 auto';
  svg.style.userSelect = 'none';
  svg.style.touchAction = 'manipulation';

  const wireGroup = el('g', { fill: 'none', stroke: '#94a3b8', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  wireGroup.appendChild(el('path', { d: 'M 46 84 L 46 42 L 176 42 L 176 180' }));
  wireGroup.appendChild(el('line', { x1: 176, y1: 78, x2: 202, y2: 78 }));
  wireGroup.appendChild(el('path', { d: 'M 248 78 L 436 78 L 436 222 L 46 222 L 46 176' }));
  wireGroup.appendChild(el('line', { x1: 176, y1: 180, x2: 202, y2: 180 }));
  wireGroup.appendChild(el('line', { x1: 248, y1: 180, x2: 436, y2: 180 }));
  svg.appendChild(wireGroup);

  const activeOverlay = el('g', { fill: 'none', stroke: '#f59e0b', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const actTop = el('path', { d: 'M 46 84 L 46 42 L 176 42 L 176 78', opacity: '0' });
  const actSplit = el('line', { x1: 176, y1: 78, x2: 176, y2: 180, opacity: '0' });
  const actB1 = el('path', { d: 'M 176 78 L 202 78 M 248 78 L 436 78 L 436 180', opacity: '0' });
  const actB2 = el('path', { d: 'M 176 180 L 202 180 M 248 180 L 436 180', opacity: '0' });
  const actRet = el('path', { d: 'M 436 180 L 436 222 L 46 222 L 46 176', opacity: '0' });
  activeOverlay.appendChild(actTop);
  activeOverlay.appendChild(actSplit);
  activeOverlay.appendChild(actB1);
  activeOverlay.appendChild(actB2);
  activeOverlay.appendChild(actRet);
  svg.appendChild(activeOverlay);

  [[176, 78], [176, 180], [436, 78], [436, 180]].forEach(pt => {
    svg.appendChild(el('circle', { cx: pt[0], cy: pt[1], r: 5, fill: '#475569' }));
  });

  const chargesLayer = el('g');
  svg.appendChild(chargesLayer);

  const batteryG = el('g');
  batteryG.appendChild(el('rect', { x: 26, y: 95, width: 40, height: 82, rx: 8, fill: '#0f172a' }));
  batteryG.appendChild(el('rect', { x: 26, y: 90, width: 40, height: 82, rx: 8, fill: '#1e293b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 82, width: 20, height: 10, rx: 3, fill: '#f59e0b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 170, width: 20, height: 8, rx: 2, fill: '#94a3b8' }));
  const plusTxt = el('text', { x: 46, y: 112, fill: '#f59e0b', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  plusTxt.textContent = '+';
  const minusTxt = el('text', { x: 46, y: 154, fill: '#cbd5e1', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  minusTxt.textContent = '−';
  batteryG.appendChild(plusTxt);
  batteryG.appendChild(minusTxt);
  svg.appendChild(batteryG);

  const mainMeterG = el('g');
  mainMeterG.appendChild(el('circle', { cx: 110, cy: 45, r: 26, fill: '#0f172a', opacity: '0.18' }));
  mainMeterG.appendChild(el('circle', { cx: 110, cy: 42, r: 26, fill: '#1e293b' }));
  mainMeterG.appendChild(el('circle', { cx: 110, cy: 42, r: 21, fill: '#eff6ff', stroke: '#cbd5e1', 'stroke-width': '1.5' }));
  const mainMeterText = el('text', { x: 110, y: 42, fill: '#0f172a', 'font-size': '17', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  const mainMeterLbl = el('text', { x: 110, y: 80, fill: '#475569', 'font-size': '13', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  mainMeterLbl.textContent = 'Total';
  mainMeterG.appendChild(mainMeterText);
  mainMeterG.appendChild(mainMeterLbl);
  svg.appendChild(mainMeterG);

  const createBranchMeter = (cx, cy) => {
    const g = el('g');
    g.appendChild(el('rect', { x: cx - 26, y: cy - 15, width: 52, height: 34, rx: 10, fill: '#0f172a', opacity: '0.16' }));
    g.appendChild(el('rect', { x: cx - 26, y: cy - 17, width: 52, height: 34, rx: 10, fill: '#1e293b' }));
    g.appendChild(el('rect', { x: cx - 22, y: cy - 13, width: 44, height: 26, rx: 7, fill: '#eff6ff' }));
    const txt = el('text', { x: cx, y: cy, fill: '#0f172a', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
    g.appendChild(txt);
    svg.appendChild(g);
    return txt;
  };

  const b1MeterText = createBranchMeter(296, 78);
  const b2MeterText = createBranchMeter(296, 180);

  const createLamp = (cx, cy) => {
    const g = el('g');
    const halo = el('circle', { cx: cx, cy: cy, r: 29, fill: '#fde047', opacity: '0' });
    const bulb = el('circle', { cx: cx, cy: cy, r: 19, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': '2.5' });
    const filament = el('path', { d: 'M ' + (cx - 8) + ' ' + (cy + 5) + ' L ' + (cx - 4) + ' ' + (cy - 5) + ' L ' + cx + ' ' + (cy + 2) + ' L ' + (cx + 4) + ' ' + (cy - 5) + ' L ' + (cx + 8) + ' ' + (cy + 5), fill: 'none', stroke: '#94a3b8', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const base = el('rect', { x: cx - 8, y: cy + 17, width: 16, height: 7, rx: 3, fill: '#475569' });
    g.appendChild(halo);
    g.appendChild(bulb);
    g.appendChild(filament);
    g.appendChild(base);
    svg.appendChild(g);
    return { halo, bulb, filament };
  };

  const lamp1 = createLamp(376, 78);
  const lamp2 = createLamp(376, 180);

  const createSwitch = (x1, x2, y, labelText, keyName) => {
    const g = el('g');
    g.style.cursor = 'pointer';
    const hit = el('rect', { x: x1 - 16, y: y - 36, width: (x2 - x1) + 32, height: 70, rx: 10, fill: 'transparent' });
    const blade = el('line', { x1: x1, y1: y, x2: x2 - 5, y2: y - 22, stroke: '#1e293b', 'stroke-width': '5', 'stroke-linecap': 'round' });
    const knob = el('circle', { cx: x2 - 5, cy: y - 22, r: 7, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' });
    const p1 = el('circle', { cx: x1, cy: y, r: 5.5, fill: '#1e293b', stroke: '#ffffff', 'stroke-width': '2' });
    const p2 = el('circle', { cx: x2, cy: y, r: 5.5, fill: '#1e293b', stroke: '#ffffff', 'stroke-width': '2' });
    const lbl = el('text', { x: (x1 + x2) / 2, y: y + 25, fill: '#475569', 'font-size': '13', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
    lbl.textContent = labelText;
    g.appendChild(hit);
    g.appendChild(blade);
    g.appendChild(knob);
    g.appendChild(p1);
    g.appendChild(p2);
    g.appendChild(lbl);
    g.addEventListener('click', () => {
      helpers.playSound('click');
      state[keyName] = !state[keyName];
      updateVisuals();
      onInteract(Object.assign({}, state));
    });
    svg.appendChild(g);
    return { blade, knob, x1, x2, y };
  };

  const sw1 = createSwitch(202, 248, 78, 'Chave 1', 'switch1');
  const sw2 = createSwitch(202, 248, 180, 'Chave 2', 'switch2');

  const pathB1 = [[46, 84], [46, 42], [176, 42], [176, 78], [436, 78], [436, 222], [46, 222], [46, 176]];
  const pathB2 = [[46, 84], [46, 42], [176, 42], [176, 180], [436, 180], [436, 222], [46, 222], [46, 176]];

  const buildSampler = (pts) => {
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0];
      const dy = pts[i + 1][1] - pts[i][1];
      const len = Math.hypot(dx, dy);
      segs.push({ x1: pts[i][0], y1: pts[i][1], dx, dy, len, start: total });
      total += len;
    }
    return (t) => {
      let d = ((t % 1) + 1) % 1 * total;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        if (d <= s.start + s.len || i === segs.length - 1) {
          const f = s.len > 0 ? (d - s.start) / s.len : 0;
          return { x: s.x1 + s.dx * f, y: s.y1 + s.dy * f };
        }
      }
      return { x: pts[0][0], y: pts[0][1] };
    };
  };

  const sample1 = buildSampler(pathB1);
  const sample2 = buildSampler(pathB2);

  const dots1 = [];
  const dots2 = [];
  for (let i = 0; i < 10; i++) {
    const c1 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.2' });
    const c2 = el('circle', { r: 4.5, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.2' });
    chargesLayer.appendChild(c1);
    chargesLayer.appendChild(c2);
    dots1.push({ node: c1, offset: i / 10 });
    dots2.push({ node: c2, offset: (i + 0.5) / 10 });
  }

  const updateVisuals = () => {
    const s1 = !!state.switch1;
    const s2 = !!state.switch2;
    const c1 = s1 ? 2 : 0;
    const c2 = s2 ? 2 : 0;
    mainMeterText.textContent = (c1 + c2) + ' A';
    b1MeterText.textContent = c1 + ' A';
    b2MeterText.textContent = c2 + ' A';

    sw1.blade.setAttribute('x2', s1 ? sw1.x2 : sw1.x2 - 5);
    sw1.blade.setAttribute('y2', s1 ? sw1.y : sw1.y - 22);
    sw1.knob.setAttribute('cx', s1 ? (sw1.x1 + sw1.x2) / 2 : sw1.x2 - 5);
    sw1.knob.setAttribute('cy', s1 ? sw1.y : sw1.y - 22);

    sw2.blade.setAttribute('x2', s2 ? sw2.x2 : sw2.x2 - 5);
    sw2.blade.setAttribute('y2', s2 ? sw2.y : sw2.y - 22);
    sw2.knob.setAttribute('cx', s2 ? (sw2.x1 + sw2.x2) / 2 : sw2.x2 - 5);
    sw2.knob.setAttribute('cy', s2 ? sw2.y : sw2.y - 22);

    lamp1.halo.setAttribute('opacity', s1 ? '0.48' : '0');
    lamp1.bulb.setAttribute('fill', s1 ? '#fef08a' : '#f8fafc');
    lamp1.bulb.setAttribute('stroke', s1 ? '#f59e0b' : '#64748b');
    lamp1.filament.setAttribute('stroke', s1 ? '#d97706' : '#94a3b8');

    lamp2.halo.setAttribute('opacity', s2 ? '0.48' : '0');
    lamp2.bulb.setAttribute('fill', s2 ? '#fef08a' : '#f8fafc');
    lamp2.bulb.setAttribute('stroke', s2 ? '#f59e0b' : '#64748b');
    lamp2.filament.setAttribute('stroke', s2 ? '#d97706' : '#94a3b8');

    actTop.setAttribute('opacity', (s1 || s2) ? '0.35' : '0');
    actSplit.setAttribute('opacity', s2 ? '0.35' : '0');
    actB1.setAttribute('opacity', s1 ? '0.35' : '0');
    actB2.setAttribute('opacity', s2 ? '0.35' : '0');
    actRet.setAttribute('opacity', (s1 || s2) ? '0.35' : '0');
  };

  let phase1 = 0;
  let phase2 = 0;
  let lastTime = performance.now();

  const tick = (now) => {
    if (!svg.isConnected) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (state.switch1) phase1 = (phase1 + dt * 0.14) % 1;
    if (state.switch2) phase2 = (phase2 + dt * 0.14) % 1;

    dots1.forEach(d => {
      const p = sample1(d.offset + phase1);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
      d.node.setAttribute('opacity', state.switch1 ? '0.95' : '0.3');
    });
    dots2.forEach(d => {
      const p = sample2(d.offset + phase2);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
      d.node.setAttribute('opacity', state.switch2 ? '0.95' : '0.3');
    });
    requestAnimationFrame(tick);
  };

  containerEl.appendChild(svg);
  updateVisuals();
  requestAnimationFrame(tick);
},
      validate: function(state) {
  const s1 = !!(state && state.switch1);
  const s2 = !!(state && state.switch2);
  if (s1 && s2) {
    return {
      isCorrect: true,
      title: 'Correntes somadas no tronco principal!',
      message: 'Excelente observação! Cada ramo conduz 2 A para sua lâmpada, e a bateria passou a fornecer 4 A no tronco principal para alimentar ambos os caminhos simultaneamente.'
    };
  }
  if (!s1 && s2) {
    return {
      isCorrect: false,
      title: 'Mantenha ambos os caminhos funcionando',
      message: 'Queremos os dois caminhos ativos ao mesmo tempo. Certifique-se de que as duas lâmpadas fiquem acesas juntas.'
    };
  }
  if (!s1 && !s2) {
    return {
      isCorrect: false,
      title: 'Os dois ramos estão desligados',
      message: 'Nenhuma lâmpada está acesa no momento. Feche ambas as chaves para comparar a corrente de cada ramo com o medidor total.'
    };
  }
  return {
    isCorrect: false,
    title: 'Falta abrir a segunda passagem',
    message: 'O primeiro ramo já está ativo com 2 A. Toque na chave do ramo inferior para ligar a segunda lâmpada e acompanhar a mudança no medidor principal.'
  };
}
    },
    {
      stepId: "step-3-desconstruindo-o-mito",
      stepType: "multiple_choice",
      title: "A corrente é fixa ou aumenta?",
      pedagogicalIntent: "Desconstruir o erro conceitual comum de que a corrente da bateria seria fixa e se dividiria em partes menores quando novos ramos são adicionados.",
      hook: "Pense no encanamento de uma casa: se você abrir uma segunda torneira, o que acontece com a água que sai da caixa d'água?",
      instruction: "Com base no que você acabou de observar no circuito, o que realmente acontece quando ligamos mais aparelhos em caminhos paralelos?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A corrente só existe no ramo mais curto, deixando o outro caminho sem eletricidade."}, {"id": "opt-2", "text": "A corrente total que sai da fonte continua igual e as lâmpadas ficam mais fracas."}, {"id": "opt-3", "text": "A corrente no tronco principal diminui porque a eletricidade se perde nas curvas dos fios."}, {"id": "opt-4", "text": "A corrente total que sai da fonte aumenta, sendo a soma da corrente de cada caminho."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A corrente só existe no ramo mais curto, deixando o outro caminho sem eletricidade."}, {"id": "opt-2", "text": "A corrente total que sai da fonte continua igual e as lâmpadas ficam mais fracas."}, {"id": "opt-3", "text": "A corrente no tronco principal diminui porque a eletricidade se perde nas curvas dos fios."}, {"id": "opt-4", "text": "A corrente total que sai da fonte aumenta, sendo a soma da corrente de cada caminho."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: true, title: 'Compreensão exata!', message: 'Perfeito! Cada caminho em paralelo drena sua própria corrente de forma independente, e a fonte fornece a soma total de todos esses fluxos combinados.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Lembre-se da leitura do medidor', message: 'Quando você fechou o segundo caminho na etapa anterior, o medidor principal continuou em 2 A ou o visor subiu para 4 A? Como o brilho das lâmpadas se comportou?' };
  }
  return { isCorrect: false, title: 'Observe os caminhos independentes', message: 'Em paralelo, ambos os caminhos recebem a mesma força da bateria e nenhum deles é ignorado.' };
}
    },
    {
      stepId: "step-4-lupas-diferentes-ramos-desiguais",
      stepType: "svg_interactive",
      title: "Caminhos com fluxos diferentes",
      pedagogicalIntent: "Generalizar a regra da soma para ramos com intensidades de corrente diferentes (cargas desiguais).",
      hook: "Nem todas as lâmpadas puxam a mesma quantidade de corrente; algumas são mais potentes que outras.",
      instruction: "Arraste o sensor de corrente até o fio principal que sai da bateria para medir a corrente total do circuito.",
      fillBlankTarget: "",
      initialState: {"probeX": 240, "probeY": 222, "probePosition": "dock"},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  if (typeof state.probeX !== 'number') state.probeX = 240;
  if (typeof state.probeY !== 'number') state.probeY = 222;
  if (!state.probePosition) state.probePosition = 'dock';

  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => node.setAttribute(k, String(attrs[k])));
    return node;
  };

  const svg = el('svg', { viewBox: '0 0 480 260', width: '100%' });
  svg.style.display = 'block';
  svg.style.maxWidth = '540px';
  svg.style.margin = '0 auto';
  svg.style.userSelect = 'none';
  svg.style.touchAction = 'none';

  const wireGroup = el('g', { fill: 'none', stroke: '#94a3b8', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  wireGroup.appendChild(el('path', { d: 'M 46 72 L 46 36 L 180 36 L 180 152' }));
  wireGroup.appendChild(el('path', { d: 'M 180 64 L 434 64 L 434 184 L 46 184 L 46 158' }));
  wireGroup.appendChild(el('line', { x1: 180, y1: 152, x2: 434, y2: 152 }));
  svg.appendChild(wireGroup);

  const glowWires = el('g', { fill: 'none', stroke: '#f59e0b', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.32' });
  glowWires.appendChild(el('path', { d: 'M 46 72 L 46 36 L 180 36 L 180 152 M 180 64 L 434 64 L 434 184 L 46 184 L 46 158 M 180 152 L 434 152' }));
  svg.appendChild(glowWires);

  [[180, 64], [180, 152], [434, 64], [434, 152]].forEach(pt => {
    svg.appendChild(el('circle', { cx: pt[0], cy: pt[1], r: 5, fill: '#475569' }));
  });

  const targetX = 114;
  const targetY = 36;
  const targetZone = el('circle', { cx: targetX, cy: targetY, r: 28, fill: '#f8fafc', 'fill-opacity': '0.8', stroke: '#cbd5e1', 'stroke-width': '2.5', 'stroke-dasharray': '5,4' });
  svg.appendChild(targetZone);

  const chargesLayer = el('g');
  svg.appendChild(chargesLayer);

  const batteryG = el('g');
  batteryG.appendChild(el('rect', { x: 26, y: 81, width: 40, height: 78, rx: 8, fill: '#0f172a' }));
  batteryG.appendChild(el('rect', { x: 26, y: 76, width: 40, height: 78, rx: 8, fill: '#1e293b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 68, width: 20, height: 10, rx: 3, fill: '#f59e0b' }));
  batteryG.appendChild(el('rect', { x: 36, y: 152, width: 20, height: 8, rx: 2, fill: '#94a3b8' }));
  const plusTxt = el('text', { x: 46, y: 97, fill: '#f59e0b', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  plusTxt.textContent = '+';
  const minusTxt = el('text', { x: 46, y: 137, fill: '#cbd5e1', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  minusTxt.textContent = '−';
  batteryG.appendChild(plusTxt);
  batteryG.appendChild(minusTxt);
  svg.appendChild(batteryG);

  const drawBranchMeter = (cx, cy, valStr) => {
    const g = el('g');
    g.appendChild(el('rect', { x: cx - 26, y: cy - 14, width: 52, height: 32, rx: 9, fill: '#0f172a', opacity: '0.16' }));
    g.appendChild(el('rect', { x: cx - 26, y: cy - 16, width: 52, height: 32, rx: 9, fill: '#1e293b' }));
    g.appendChild(el('rect', { x: cx - 22, y: cy - 12, width: 44, height: 24, rx: 6, fill: '#eff6ff' }));
    const txt = el('text', { x: cx, y: cy, fill: '#0f172a', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
    txt.textContent = valStr;
    g.appendChild(txt);
    svg.appendChild(g);
  };
  drawBranchMeter(256, 64, '3 A');
  drawBranchMeter(256, 152, '1 A');

  const lamp1G = el('g');
  lamp1G.appendChild(el('circle', { cx: 362, cy: 64, r: 34, fill: '#fde047', opacity: '0.52' }));
  lamp1G.appendChild(el('circle', { cx: 362, cy: 64, r: 23, fill: '#fef08a', stroke: '#f59e0b', 'stroke-width': '2.5' }));
  lamp1G.appendChild(el('path', { d: 'M 351 70 L 356 56 L 362 66 L 368 56 L 373 70', fill: 'none', stroke: '#b45309', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  lamp1G.appendChild(el('rect', { x: 352, y: 85, width: 20, height: 8, rx: 3, fill: '#475569' }));
  svg.appendChild(lamp1G);

  const lamp2G = el('g');
  lamp2G.appendChild(el('circle', { cx: 362, cy: 152, r: 22, fill: '#fde047', opacity: '0.32' }));
  lamp2G.appendChild(el('circle', { cx: 362, cy: 152, r: 15, fill: '#fef9c3', stroke: '#f59e0b', 'stroke-width': '2' }));
  lamp2G.appendChild(el('path', { d: 'M 355 156 L 358 148 L 362 153 L 366 148 L 369 156', fill: 'none', stroke: '#d97706', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  lamp2G.appendChild(el('rect', { x: 355, y: 166, width: 14, height: 6, rx: 2, fill: '#475569' }));
  svg.appendChild(lamp2G);

  const dockG = el('g');
  dockG.appendChild(el('rect', { x: 148, y: 198, width: 184, height: 48, rx: 14, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': '2' }));
  const dockLbl = el('text', { x: 186, y: 222, fill: '#64748b', 'font-size': '13', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  dockLbl.textContent = 'Sensor';
  dockG.appendChild(dockLbl);
  svg.appendChild(dockG);

  const probeG = el('g');
  probeG.style.cursor = 'grab';
  probeG.appendChild(el('circle', { cx: 0, cy: 0, r: 32, fill: 'transparent' }));
  probeG.appendChild(el('circle', { cx: 0, cy: 0, r: 27, fill: '#2563eb', opacity: '0.18' }));
  probeG.appendChild(el('circle', { cx: 0, cy: 0, r: 23, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }));
  const probeScreen = el('rect', { x: -17, y: -11, width: 34, height: 22, rx: 6, fill: '#1e293b' });
  const probeText = el('text', { x: 0, y: 0, fill: '#cbd5e1', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'system-ui, -apple-system, sans-serif' });
  probeText.textContent = '--';
  probeG.appendChild(probeScreen);
  probeG.appendChild(probeText);
  svg.appendChild(probeG);

  const updateSensorDisplay = () => {
    const mounted = state.probePosition === 'main_wire';
    probeScreen.setAttribute('fill', mounted ? '#eff6ff' : '#1e293b');
    probeText.setAttribute('fill', mounted ? '#0f172a' : '#cbd5e1');
    probeText.textContent = mounted ? '4 A' : '--';
    targetZone.setAttribute('stroke', mounted ? '#2563eb' : '#cbd5e1');
  };

  probeG.setAttribute('transform', 'translate(' + state.probeX + ',' + state.probeY + ')');
  updateSensorDisplay();

  helpers.makeDraggable(probeG, {
    svg: svg,
    bounds: { minX: 34, maxX: 446, minY: 28, maxY: 232 },
    getPos: () => ({ x: state.probeX, y: state.probeY }),
    setPos: (x, y) => {
      probeG.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    },
    onMove: (pos) => {
      state.probeX = pos.x;
      state.probeY = pos.y;
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      targetZone.setAttribute('stroke', dist <= 44 ? '#2563eb' : '#cbd5e1');
      if (dist > 44 && state.probePosition === 'main_wire') {
        state.probePosition = 'other';
        updateSensorDisplay();
      }
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      if (dist <= 44) {
        state.probeX = targetX;
        state.probeY = targetY;
        state.probePosition = 'main_wire';
        probeG.setAttribute('transform', 'translate(' + targetX + ',' + targetY + ')');
        helpers.playSound('snap');
      } else {
        state.probeX = pos.x;
        state.probeY = pos.y;
        state.probePosition = 'other';
        helpers.playSound('release');
      }
      updateSensorDisplay();
      onInteract(Object.assign({}, state));
    }
  });

  const buildSampler = (pts) => {
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0];
      const dy = pts[i + 1][1] - pts[i][1];
      const len = Math.hypot(dx, dy);
      segs.push({ x1: pts[i][0], y1: pts[i][1], dx, dy, len, start: total });
      total += len;
    }
    return (t) => {
      let d = ((t % 1) + 1) % 1 * total;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        if (d <= s.start + s.len || i === segs.length - 1) {
          const f = s.len > 0 ? (d - s.start) / s.len : 0;
          return { x: s.x1 + s.dx * f, y: s.y1 + s.dy * f };
        }
      }
      return { x: pts[0][0], y: pts[0][1] };
    };
  };

  const sample1 = buildSampler([[46, 72], [46, 36], [180, 36], [180, 64], [434, 64], [434, 184], [46, 184], [46, 158]]);
  const sample2 = buildSampler([[46, 72], [46, 36], [180, 36], [180, 152], [434, 152], [434, 184], [46, 184], [46, 158]]);

  const dots1 = [];
  for (let i = 0; i < 15; i++) {
    const c = el('circle', { r: 4.2, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.1', opacity: '0.92' });
    chargesLayer.appendChild(c);
    dots1.push({ node: c, offset: i / 15 });
  }
  const dots2 = [];
  for (let i = 0; i < 5; i++) {
    const c = el('circle', { r: 4.2, fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.1', opacity: '0.92' });
    chargesLayer.appendChild(c);
    dots2.push({ node: c, offset: (i + 0.3) / 5 });
  }

  let phase1 = 0;
  let phase2 = 0;
  let lastTime = performance.now();
  const tick = (now) => {
    if (!svg.isConnected) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    phase1 = (phase1 + dt * 0.16) % 1;
    phase2 = (phase2 + dt * 0.08) % 1;
    dots1.forEach(d => {
      const p = sample1(d.offset + phase1);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
    });
    dots2.forEach(d => {
      const p = sample2(d.offset + phase2);
      d.node.setAttribute('cx', p.x.toFixed(1));
      d.node.setAttribute('cy', p.y.toFixed(1));
    });
    requestAnimationFrame(tick);
  };

  containerEl.appendChild(svg);
  requestAnimationFrame(tick);
},
      validate: function(state) {
  if (state && state.probePosition === 'main_wire') {
    return {
      isCorrect: true,
      title: 'Corrente total medida com sucesso!',
      message: 'Mesmo com ramos desiguais conduzindo 3 A e 1 A, a corrente total que sai da bateria continua sendo exatamente a soma dos fluxos: 4 A.'
    };
  }
  return {
    isCorrect: false,
    title: 'Posicione no tronco principal',
    message: 'Leve o sensor para o fio que conecta a bateria antes do ponto onde ele se divide em dois caminhos.'
  };
}
    },
    {
      stepId: "step-5-montando-a-regra-dos-fluxos",
      stepType: "formula_builder",
      title: "A regra da corrente total",
      pedagogicalIntent: "Formalizar matematicamente a relação aditiva da conservação de corrente em circuitos paralelos como síntese das etapas investigativas.",
      hook: "Como em dois riachos que desembocam no mesmo grande rio, nenhuma gota de eletricidade se perde no caminho.",
      instruction: "Monte a relação matemática que descreve a corrente total que sai da bateria a partir dos fluxos de cada ramo.",
      fillBlankTarget: "",
      declarativeConfig: {"equation": [{"type": "slot", "id": "slot-1"}, {"type": "symbol", "text": "="}, {"type": "slot", "id": "slot-2"}, {"type": "symbol", "text": "+"}, {"type": "slot", "id": "slot-3"}], "tokens": [{"id": "tok-total", "text": "Corrente Total"}, {"id": "tok-ramo1", "text": "Ramo 1"}, {"id": "tok-ramo2", "text": "Ramo 2"}, {"id": "tok-tensao", "text": "Tensão da Bateria"}]},
      initialState: {"slots": {"slot-1": null, "slot-2": null, "slot-3": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("formula_builder", {"equation": [{"type": "slot", "id": "slot-1"}, {"type": "symbol", "text": "="}, {"type": "slot", "id": "slot-2"}, {"type": "symbol", "text": "+"}, {"type": "slot", "id": "slot-3"}], "tokens": [{"id": "tok-total", "text": "Corrente Total"}, {"id": "tok-ramo1", "text": "Ramo 1"}, {"id": "tok-ramo2", "text": "Ramo 2"}, {"id": "tok-tensao", "text": "Tensão da Bateria"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const s = (state && state.slots) ? state.slots : {};
  if (!s['slot-1'] || !s['slot-2'] || !s['slot-3']) {
    return { isCorrect: false, title: 'Fórmula Incompleta', message: 'Preencha todos os espaços da equação antes de verificar.' };
  }
  if (s['slot-1'] === 'tok-tensao' || s['slot-2'] === 'tok-tensao' || s['slot-3'] === 'tok-tensao') {
    return { isCorrect: false, title: 'Foco na corrente', message: 'A tensão da bateria é a pressão elétrica que impulsiona as cargas. Aqui estamos somando a quantidade de fluxo (as correntes) que percorre cada caminho.' };
  }
  if (s['slot-1'] === 'tok-total' && ((s['slot-2'] === 'tok-ramo1' && s['slot-3'] === 'tok-ramo2') || (s['slot-2'] === 'tok-ramo2' && s['slot-3'] === 'tok-ramo1'))) {
    return { isCorrect: true, title: 'Regra consolidada!', message: 'Exato! A corrente total do tronco principal é igual à soma das correntes individuais que fluem por cada ramo em paralelo.' };
  }
  return { isCorrect: false, title: 'Qual valor representa o todo?', message: 'Pense em qual grandeza reúne todos os caminhos. O fluxo do tronco principal é o resultado da união das partes.' };
}
    },
    {
      stepId: "step-6-o-encontro-dos-rios",
      stepType: "conceptual_screen",
      title: "O grande rio da eletricidade",
      pedagogicalIntent: "Consolidar a intuição de conservação de carga através de um modelo visual memorável de confluência de rios de elétrons.",
      hook: "Em uma ligação em paralelo, os caminhos funcionam como afluentes de um rio.",
      instruction: "Observe como os fluxos se dividem na ida e se reencontram na volta ao polo oposto da bateria.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 260\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 44 84 L 44 44 L 156 44\" stroke=\"#93c5fd\" stroke-width=\"16\" opacity=\"0.85\"/><path d=\"M 156 44 C 176 44, 178 76, 202 76 L 368 76 C 392 76, 412 104, 412 146 L 412 184\" stroke=\"#93c5fd\" stroke-width=\"12\" opacity=\"0.85\"/><path d=\"M 156 44 C 166 102, 174 156, 202 156 L 368 156 C 392 156, 404 166, 412 184\" stroke=\"#93c5fd\" stroke-width=\"4\" opacity=\"0.95\"/><path d=\"M 412 184 L 412 220 L 44 220 L 44 176\" stroke=\"#93c5fd\" stroke-width=\"16\" opacity=\"0.85\"/><path d=\"M 44 84 L 44 44 L 156 44\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 156 44 C 176 44, 178 76, 202 76 L 368 76 C 392 76, 412 104, 412 146 L 412 184\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 156 44 C 166 102, 174 156, 202 156 L 368 156 C 392 156, 404 166, 412 184\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><path d=\"M 412 184 L 412 220 L 44 220 L 44 176\" stroke=\"#2563eb\" stroke-width=\"2\"/></g><polygon points=\"108,44 96,37 96,51\" fill=\"#1d4ed8\"/><polygon points=\"234,76 222,70 222,82\" fill=\"#1d4ed8\"/><polygon points=\"350,76 338,70 338,82\" fill=\"#1d4ed8\"/><polygon points=\"234,156 224,151 224,161\" fill=\"#1d4ed8\"/><polygon points=\"350,156 340,151 340,161\" fill=\"#1d4ed8\"/><polygon points=\"274,220 286,213 286,227\" fill=\"#1d4ed8\"/><polygon points=\"140,220 152,213 152,227\" fill=\"#1d4ed8\"/><circle cx=\"156\" cy=\"44\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/><circle cx=\"412\" cy=\"184\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/><g><rect x=\"24\" y=\"89\" width=\"40\" height=\"88\" rx=\"8\" fill=\"#0f172a\"/><rect x=\"24\" y=\"84\" width=\"40\" height=\"88\" rx=\"8\" fill=\"#1e293b\"/><rect x=\"34\" y=\"76\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#f59e0b\"/><rect x=\"34\" y=\"170\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#f59e0b\"/><text x=\"44\" y=\"106\" fill=\"#f59e0b\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><text x=\"44\" y=\"150\" fill=\"#f8fafc\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">−</text></g><g><circle cx=\"286\" cy=\"76\" r=\"26\" fill=\"#fde047\" opacity=\"0.42\"/><circle cx=\"286\" cy=\"76\" r=\"18\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 278 81 L 282 70 L 286 78 L 290 70 L 294 81\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"278\" y=\"92\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#475569\"/></g><g><circle cx=\"286\" cy=\"156\" r=\"19\" fill=\"#fde047\" opacity=\"0.28\"/><circle cx=\"286\" cy=\"156\" r=\"13\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M 280 160 L 283 152 L 286 157 L 289 152 L 292 160\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"280\" y=\"168\" width=\"12\" height=\"5\" rx=\"2\" fill=\"#475569\"/></g><text x=\"100\" y=\"20\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Saída: 4 A</text><text x=\"286\" y=\"44\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo 1: 3 A</text><text x=\"286\" y=\"128\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo 2: 1 A</text><text x=\"228\" y=\"246\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Retorno: 4 A</text></svg>", "quote": "Assim como um rio que se divide em canais e volta a se reunir mais adiante, a corrente elétrica se conserva ao longo do circuito: a soma dos fluxos nos ramos é igual à corrente total que sai e retorna à bateria."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 260\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 44 84 L 44 44 L 156 44\" stroke=\"#93c5fd\" stroke-width=\"16\" opacity=\"0.85\"/><path d=\"M 156 44 C 176 44, 178 76, 202 76 L 368 76 C 392 76, 412 104, 412 146 L 412 184\" stroke=\"#93c5fd\" stroke-width=\"12\" opacity=\"0.85\"/><path d=\"M 156 44 C 166 102, 174 156, 202 156 L 368 156 C 392 156, 404 166, 412 184\" stroke=\"#93c5fd\" stroke-width=\"4\" opacity=\"0.95\"/><path d=\"M 412 184 L 412 220 L 44 220 L 44 176\" stroke=\"#93c5fd\" stroke-width=\"16\" opacity=\"0.85\"/><path d=\"M 44 84 L 44 44 L 156 44\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 156 44 C 176 44, 178 76, 202 76 L 368 76 C 392 76, 412 104, 412 146 L 412 184\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 156 44 C 166 102, 174 156, 202 156 L 368 156 C 392 156, 404 166, 412 184\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><path d=\"M 412 184 L 412 220 L 44 220 L 44 176\" stroke=\"#2563eb\" stroke-width=\"2\"/></g><polygon points=\"108,44 96,37 96,51\" fill=\"#1d4ed8\"/><polygon points=\"234,76 222,70 222,82\" fill=\"#1d4ed8\"/><polygon points=\"350,76 338,70 338,82\" fill=\"#1d4ed8\"/><polygon points=\"234,156 224,151 224,161\" fill=\"#1d4ed8\"/><polygon points=\"350,156 340,151 340,161\" fill=\"#1d4ed8\"/><polygon points=\"274,220 286,213 286,227\" fill=\"#1d4ed8\"/><polygon points=\"140,220 152,213 152,227\" fill=\"#1d4ed8\"/><circle cx=\"156\" cy=\"44\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/><circle cx=\"412\" cy=\"184\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/><g><rect x=\"24\" y=\"89\" width=\"40\" height=\"88\" rx=\"8\" fill=\"#0f172a\"/><rect x=\"24\" y=\"84\" width=\"40\" height=\"88\" rx=\"8\" fill=\"#1e293b\"/><rect x=\"34\" y=\"76\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#f59e0b\"/><rect x=\"34\" y=\"170\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#f59e0b\"/><text x=\"44\" y=\"106\" fill=\"#f59e0b\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">+</text><text x=\"44\" y=\"150\" fill=\"#f8fafc\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">−</text></g><g><circle cx=\"286\" cy=\"76\" r=\"26\" fill=\"#fde047\" opacity=\"0.42\"/><circle cx=\"286\" cy=\"76\" r=\"18\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 278 81 L 282 70 L 286 78 L 290 70 L 294 81\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"278\" y=\"92\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#475569\"/></g><g><circle cx=\"286\" cy=\"156\" r=\"19\" fill=\"#fde047\" opacity=\"0.28\"/><circle cx=\"286\" cy=\"156\" r=\"13\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M 280 160 L 283 152 L 286 157 L 289 152 L 292 160\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"280\" y=\"168\" width=\"12\" height=\"5\" rx=\"2\" fill=\"#475569\"/></g><text x=\"100\" y=\"20\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Saída: 4 A</text><text x=\"286\" y=\"44\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo 1: 3 A</text><text x=\"286\" y=\"128\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Ramo 2: 1 A</text><text x=\"228\" y=\"246\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"system-ui, -apple-system, sans-serif\">Retorno: 4 A</text></svg>", "quote": "Assim como um rio que se divide em canais e volta a se reunir mais adiante, a corrente elétrica se conserva ao longo do circuito: a soma dos fluxos nos ramos é igual à corrente total que sai e retorna à bateria."}, containerEl, state, onInteract, helpers);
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
